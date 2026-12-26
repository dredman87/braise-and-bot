// Serverless endpoint for Vercel (/api/ai-chef)
// Keeps GEMINI_API_KEY secret on the server ($0/month on Gemini Free Tier)

const VALID_CATEGORIES = ['Mains', 'Sides', 'Baking', 'Breakfast', 'Sauces & Rubs', 'Drinks & Cocktails'];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured on Vercel' });
  }

  try {
    const { mode, promptText, category, restrictions, rawText, fileNameHint, recipe, userQuery } = req.body || {};

    if (mode === 'dietitian' && recipe) {
      const goals = req.body?.goals || {};
      const estMacros = req.body?.estimatedMacros || null;
      const dietPrompt = [
        'You are a practical culinary dietitian for Braise & Bot.',
        `Goal: ${goals.goalType || 'maintain'}.`,
        goals.dailyCalories ? `Daily calorie target: ${goals.dailyCalories} kcal.` : '',
        goals.dailyProtein ? `Daily protein target: ${goals.dailyProtein}g.` : '',
        restrictions?.length ? `Strictly exclude: ${restrictions.join(', ')}.` : 'No dietary exclusions.',
        estMacros ? `Estimated per-serving macros: ${estMacros.kcal} kcal, P ${estMacros.protein}g, C ${estMacros.carbs}g, F ${estMacros.fat}g.` : '',
        `Recipe: ${recipe.title}. Ingredients: ${(recipe.ingredients || []).map(i => `${i.usQty || ''} ${i.usUnit || ''} ${i.name}`.trim()).join(', ')}.`,
        `Request: ${userQuery || 'Suggest practical ingredient swaps and portion tweaks to better match my goal.'}`,
        'Return JSON only: { "summary": string, "swaps": [{ "originalMatch": string, "replacementName": string, "usQty": number, "usUnit": string, "grams": number, "reason": string }] }'
      ].filter(Boolean).join('\n');

      const geminiRes = await callGeminiWithFallback(apiKey, {
        contents: [{ parts: [{ text: dietPrompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      });
      const data = await geminiRes.json().catch(() => ({}));
      if (!geminiRes.ok) {
        return res.status(geminiRes.status).json({ error: data?.error?.message || 'Gemini dietitian error' });
      }
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      return res.status(200).json(JSON.parse(text));
    }
    
    if (mode === 'coach' && recipe) {
      const exclusionNote =
        restrictions && restrictions.length > 0
          ? `User dietary exclusions (MUST NEVER recommend these): ${restrictions.join(', ')}.`
          : 'No dietary exclusions.';

      const coachPrompt = `You are Braise & Bot, a friendly, practical AI Sous-Chef.
The user is looking at the recipe "${recipe.title}" with these ingredients:
${(recipe.ingredients || []).map(i => `- ${i.usQty} ${i.usUnit} (${i.grams}g) ${i.name}`).join('\n')}

${exclusionNote}
User's question or request: "${userQuery || 'Suggest helpful ingredient swaps'}"

Answer their question clearly and concisely in "summary" (2-3 sentences max). If specific ingredients in the recipe should be replaced based on their question or dietary exclusions, include them in "swaps". For each swap, "originalMatch" MUST be a substring that appears in the existing ingredient's name so the app can match and replace it.`;

      const coachPayload = {
        contents: [{ parts: [{ text: coachPrompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              summary: { type: 'STRING' },
              swaps: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    originalMatch: { type: 'STRING' },
                    replacementName: { type: 'STRING' },
                    usQty: { type: 'NUMBER' },
                    usUnit: { type: 'STRING' },
                    grams: { type: 'NUMBER' },
                    reason: { type: 'STRING' }
                  },
                  required: ['originalMatch', 'replacementName', 'usQty', 'usUnit', 'grams', 'reason']
                }
              }
            },
            required: ['summary', 'swaps']
          }
        }
      };

      const coachRes = await callGeminiWithFallback(apiKey, coachPayload);

      if (!coachRes.ok) {
        const errText = await coachRes.text();
        return res.status(coachRes.status).json({ error: errText });
      }

      const coachData = await coachRes.json();
      const coachJson = coachData?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!coachJson) {
        return res.status(500).json({ error: 'Empty AI coach response' });
      }

      return res.status(200).json(JSON.parse(coachJson));
    }

    const instruction =
      mode === 'doc'
        ? `Extract a structured cooking or cocktail recipe from the following document text (filename: "${fileNameHint || 'Google Doc'}"). Set "category" to one of: ${VALID_CATEGORIES.join(', ')}. Write a brief, appetizing 1-2 sentence description in "notes", convert measurements accurately, estimate gram weights for each ingredient, and suggest 2-4 concise tags (such as "Japanese", "Meal Prep", "BBQ", "Cocktail").\n\nDOCUMENT TEXT:\n${(rawText || '').slice(0, 14000)}`
        : `You are an expert family chef and mixologist. The user wrote: "${promptText || ''}".
Preferred Category: "${category || 'Mains'}".
${
  restrictions && restrictions.length > 0
    ? `CRITICAL DIETARY GUARDRAIL: You MUST strictly exclude these ingredients and any derivatives: ${restrictions.join(', ')}.`
    : 'No dietary exclusions.'
}

Create a delicious, authentic recipe or cocktail matching what the user asked for (if they asked for a drink or cocktail like an Old Fashioned, set category to "Drinks & Cocktails" and make a proper cocktail recipe). Set "category" to one of: ${VALID_CATEGORIES.join(', ')}. Include a mouthwatering 1-2 sentence brief description in "notes", accurate US measurements AND estimated weight in grams for every ingredient, plus 2-4 concise tags.`;

    const payload = {
      contents: [{ parts: [{ text: instruction }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            category: { type: 'STRING' },
            tags: { type: 'ARRAY', items: { type: 'STRING' } },
            baseServings: { type: 'NUMBER' },
            prepTime: { type: 'NUMBER' },
            cookTime: { type: 'NUMBER' },
            advancePrepHint: { type: 'STRING' },
            notes: { type: 'STRING' },
            ingredients: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  name: { type: 'STRING' },
                  usQty: { type: 'NUMBER' },
                  usUnit: { type: 'STRING' },
                  grams: { type: 'NUMBER' }
                },
                required: ['name', 'usQty', 'usUnit', 'grams']
              }
            },
            steps: { type: 'ARRAY', items: { type: 'STRING' } }
          },
          required: ['title', 'category', 'baseServings', 'prepTime', 'cookTime', 'notes', 'ingredients', 'steps']
        }
      }
    };

    const geminiRes = await callGeminiWithFallback(apiKey, payload);

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      return res.status(geminiRes.status).json({ error: errText });
    }

    const data = await geminiRes.json();
    const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawJson) {
      return res.status(500).json({ error: 'Empty AI response' });
    }

    const parsed = JSON.parse(rawJson);
    if (!VALID_CATEGORIES.includes(parsed.category)) {
      parsed.category = VALID_CATEGORIES.includes(category) ? category : 'Mains';
    }

    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}

async function callGeminiWithFallback(apiKey, payload) {
  const models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
  let lastRes = null;
  for (const model of models) {
    lastRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    );
    if (lastRes.ok) return lastRes;
  }
  return lastRes;
}
