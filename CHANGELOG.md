# Changelog — Braise & Bot

All notable changes, features, UI refinements, and bug fixes for the **Braise & Bot** Family Cookbook & AI Sous-Chef PWA are documented in this file.

---

## [v1.4.0] — Macro Accuracy Fix & Dietitian Goal Swaps
### Added
- **Nutrition Goal Targets & `GoalTargetIcon`:** Added optional goal type (`maintain`, `cut`, `recomp`, `bulk`), daily calorie, and daily protein targets in the Profile tab with a themed SVG target icon.
- **Dietitian AI Mode (`mode: 'dietitian'`):** Added a goal-aware prompt branch in `api/ai-chef.js`, wired profile goals and estimated per-serving macros into `handleRunAICoach`, and added a **Goal swaps** quick action in the AI Sous-Chef modal.

### Fixed
- **Recipe Macro Estimation (`estimateRecipeMacros`):** Fixed a bug where cottage cheese fat-tier checks returned early inside `.reduce()`, bypassing gram scaling and overwriting running totals; now accumulates `0%`/fat-free/nonfat, `1%`, `2%` (default), and `4%`/full-fat/whole per-gram macros accurately across all ingredients[cite: 2, 3, 4, 7].

---

## [v1.3.0] — Owner Permissions & Modal UX Polish
### Added
- **App Owner Direct Starter Photo Editing:** App Owners (`isCurrentUserOwner`) can now update starter recipe photos directly in place (syncing to Firestore for all family members), while non-owner users automatically save a personal copy (`(My Version)`) without altering the shared starter recipe.
- **Click-Outside-to-Close Backdrops:** Added click-outside-to-close support on modal backdrops (`AI Sous-Chef`, `Owner Admin Portal`, `All Tags Directory`, `Recipe Detail`, and `Event Meal Planner`) while preventing clicks inside the modal card from closing it.

### Changed
- **AI Sous-Chef Quick Chips:** Removed the recipe-specific `"No buttermilk swap"` quick chip in favor of a universal `"Pantry substitute"` quick action alongside `"Swap restricted ingredients"`.
- **Custom Warm Kitchen SVG Iconography:**
  - Replaced default OS emojis in the bottom navigation bar with custom SVG icons (`CookbookNavIcon`, `EventsNavIcon`, `CommunityNavIcon`, `AddAiNavIcon`, `ProfileNavIcon`).
  - Added `SearchKitchenIcon` (magnifying glass) to the recipe search bar.
  - Added `SharedClocheIcon` and `PrivateLockIcon` to the recipe card privacy/sharing toggle so shared recipes match the Community serving-cloche icon.
- **UTF-8 Text & Encoding Cleanup:** Standardized button and photo upload labels to prevent character encoding corruption across editors and builds.

### Fixed
- Resolved a JSX closing tag/fragment mismatch around the recipe card footer (`isAuthor && !recipe.isStarter`) that caused `vite build` / `vite-plugin-pwa` deployment failures on Vercel.
- Cleaned up duplicate/commented JSX blocks in modals to keep production builds clean.

---

## [v1.2.0] — PWA Architecture, Cloud Sync & Mascot Integration
### Added
- **Braise & Bot Mascot (`BraiseBotMascot`):** Designed and integrated the custom terracotta Dutch oven mascot with brushed-brass hardware, sage gingham neckerchief, wooden spoon, and animated simmering states for AI recipe generation and document parsing.
- **Firebase Firestore Cloud Sync + Offline Cache:** Added real-time Firestore listeners (`users`, `recipes`, `events`) with automatic `localStorage` fallback so the app works both offline and across family devices.
- **Account Governance & Recovery:**
  - Private profiles with Display Name, Username, and 4-Digit PIN.
  - First-account App Ownership claiming with an **Owner Admin Portal** (`👑`) to manage family admin roles, reset forgotten logins without data loss, or delete accounts.
  - Self-service recovery for forgotten PINs or Usernames.
- **Event Meal Planner:** Multi-course dinner planner that combines recipes into a guest-scaled master grocery list, day-before prep guide, and reverse-scheduled cooking timeline.
- **Document Importer (`.docx`, `.doc`, `.txt`, Google Docs paste):** Added `mammoth.js` extraction and AI/local parsing to turn existing recipe documents into structured, scalable recipes.
- **Cuisine & Prep Tag Directory:** Added A–Z tag filtering pills and an `All Tags` directory modal with global tag deletion.
- **Custom Dish Photo Uploads:** Client-side image compression (`compressDishImage`) for uploading dish photos when creating, editing, or viewing recipes.

---

## [v1.1.0] — Interactive Prototype & Core Kitchen Tools
### Added
- **Branding & Warm Rustic Theme:** Established the **Braise & Bot** identity with a warm cream (`#FAF6F0`), parchment (`#F3ECE1`), terracotta (`#C85A32`), olive (`#4A5D4E`), and espresso (`#2C221E`) palette.
- **Private vs. Community Cookbooks:** Pre-loaded starter family recipes for all accounts, private user-created recipes, and opt-in sharing to the Family Community Board.
- **Live Serving Scaler & US / Grams Toggle:** Interactive `- / +` serving adjuster with automatic fraction formatting and instant switching between **US Standard** and **Grams (g)**.
- **Kitchen Cook Mode:** High-contrast dark mode with large typography, checkable ingredients/steps, and `navigator.wakeLock` screen wake-lock support.
- **Dietary Guardrails & AI Sous-Chef:** Profile-level ingredient exclusions that trigger dietary alert banners on flagged recipes and offer 1-click AI ingredient substitutions.

---

## [v1.0.0] — Initial Concept & Project Scaffolding
### Added
- Initial project setup using **React + Vite + Tailwind CSS + vite-plugin-pwa** configured for `$0/month` deployment on **GitHub + Vercel**.
