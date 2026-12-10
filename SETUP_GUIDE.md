# Braise & Bot — GitHub, Firebase & Vercel PWA Setup ($0/Month)

## 1. Verify Your Folder Structure
Make sure your `braise-and-bot` folder has these exact 11 files in their exact folders:
- `package.json` ✅ *(Already good!)*
- `vite.config.js` ✅ *(Already good!)*
- `index.html` ✅ *(Already good!)*
- `SETUP_GUIDE.md`
- `api/ai-chef.js`
- `public/braise-bot.svg` *(Save the SVG icon we generated earlier here)*
- `src/main.jsx`
- `src/index.css`
- `src/firebase.js`
- `src/components/BraiseBotMascot.jsx`
- `src/App.jsx`

## 2. Create a Free Firebase Firestore Database
1. Go to [console.firebase.google.com](https://console.firebase.google.com) and click **Add project** (`braise-and-bot`).
2. In the left menu, click **Build → Firestore Database → Create database**.
3. Choose **Start in test mode** (or set rules to allow read/write for `users`, `recipes`, and `events`).
4. Click the **Gear icon → Project settings**, scroll to **Your apps**, click the **`</>` (Web)** icon, register the app, and copy your `firebaseConfig` values.

## 3. Get a Free Gemini API Key (for AI Chef & Doc Importer)
1. Go to [aistudio.google.com](https://aistudio.google.com) and click **Get API key → Create API key**.

## 4. Push to GitHub & Deploy on Vercel
1. Push your `braise-and-bot` folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your `braise-and-bot` repository.
3. Open **Environment Variables** in Vercel and add:
   - `GEMINI_API_KEY` = *(your Google AI Studio key)*
   - `VITE_FIREBASE_API_KEY` = *(from Firebase)*
   - `VITE_FIREBASE_AUTH_DOMAIN` = *(from Firebase)*
   - `VITE_FIREBASE_PROJECT_ID` = *(from Firebase)*
   - `VITE_FIREBASE_STORAGE_BUCKET` = *(from Firebase)*
   - `VITE_FIREBASE_MESSAGING_SENDER_ID` = *(from Firebase)*
   - `VITE_FIREBASE_APP_ID` = *(from Firebase)*
4. Click **Deploy**! Once live, open the URL on your iPhone/Android and tap **Share → Add to Home Screen** (or **Install App**) to install **Braise & Bot** as a standalone PWA.