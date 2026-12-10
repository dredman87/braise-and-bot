// Serverless endpoint for Vercel (/api/ai-chef)
// Keeps GEMINI_API_KEY secret on the server ($0/month on Gemini Free Tier)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured on Vercel' });
  }

  try {
    const { mode, promptText, category, restrictions, rawText, fileNameHint } = req.body || {};

    const instruction =
      mode === 'doc'
        ? `Extract a structured cooking recipe from the following document text (filename: "${fileNameHint || 'Google Doc'}"). Write a brief, appetizing 1-2 sentence description of the meal in "notes", convert measurements accurately, estimate gram weights for each ingredient, and suggest 2-4 concise cuisine/prep tags (such as "Japanese", "Meal Prep", "BBQ", "Baking").\n\nDOCUMENT TEXT:\n${(rawText || '').slice(0, 14000)}`
        : `You are an expert family chef. The user wrote: "${promptText || ''}".
Preferred Category: "${category || 'Mains'}".
${
  restrictions && restrictions.length > 0
    ? `CRITICAL DIETARY GUARDRAIL: You MUST strictly exclude these ingredients and any derivatives: ${restrictions.join(', ')}.`
    : 'No dietary exclusions.'
}

Create a delicious, practical recipe primarily using the ingredients the user mentioned (plus basic pantry staples like oil, salt, pepper, garlic, or broth). Include a mouthwatering 1-2 sentence brief description of the finished dish in "notes", accurate US measurements AND estimated weight in grams for every ingredient, plus 2-4 concise cuisine/prep tags (e.g., "Japanese", "Meal Prep", "One-Pot", "BBQ").`;

    const payload = {
      contents: [{ parts: [{ text: instruction }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            category: {
              type: 'STRING',
              enum: ['Mains', 'Sides', 'Baking', 'Breakfast', 'Sauces & Rubs', 'Drinks & Cocktails']
            },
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

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      return res.status(geminiRes.status).json({ error: errText });
    }

    const data = await geminiRes.json();
    const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawJson) {
      return res.status(500).json({ error: 'Empty AI response' });
    }

    return res.status(200).json(JSON.parse(rawJson));
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}