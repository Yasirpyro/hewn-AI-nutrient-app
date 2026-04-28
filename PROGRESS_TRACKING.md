# Progress Tracking

## Day 1 & Day 2 Sprint
- Initialized React/Vite project with Tailwind CSS.
- Defined application design guidelines and aesthetic parameters.
- Implemented `AppLayout.tsx` for mobile-responsive navigation.
- Built **Feature 1: MealPlanner** screen layout.
- Added dummy data for initial layout testing.
- Built **Feature 2: SnapToSwap** layout with drag-and-drop placeholder and macro breakdown components.
- Added base routing and layout components (`Lucide` icons, basic `Card`, `Button`).
- Implemented a basic draft of the Leaderboard UI.

## Day 3 Sprint
- Integrated Gemini SDK (`@google/genai`) into `geminiService.ts`.
- Configured prompt structures and model calls to replace mock data with dynamic generation.
- **Meal Planner**: Hooked up `getMealOptionsJSON` down to `getRecipeJSON`. Now successfully generates healthy desi meal ideas.
- **Snap to Swap**: Added base logic for image upload handling (base64 stringification). Implemented `analyzeFoodImageJSON` using the vision capabilities of Gemini 1.5 Flash.
- **Coach / Chat**: Started groundwork for conversational UI.
- Handled UI loading states whenever Gemini models are processing data.

## Day 4 Sprint
- Handled Edge cases: Set fallback mock data in `geminiService.ts` when users hit API limits or quotas.
- Implemented **Feature 4: Micro-lessons Context**. Added an app-wide context (`MicroLessonContext`) to show modal popups that offer 3-line educational snippets whenever users tap on macros (like "Protein", "Calories").
- Implemented **Feature 3: Coach Chat**. Connected history-aware conversational agent `chatWithHewn` directly to the `Coach.tsx` UI allowing for dynamic fitness advice using daily mock context.
- Fixed environment variable logic (`vite.config.ts`) dynamically handling the user-provided API key from secrets, preventing UI crashes.

## Day 5 Sprint (Current)
- Completed **Feature 5: Leaderboard UI polish**.
- Updated `/src/pages/Leaderboard.tsx` to include realistic rankings with dummy avatars.
- Enhanced styling with new gradients, loading states, and sticky mobile footprint indicating current user rank.
- Ensured responsiveness and fluid design across the entire application before finalizing the prototype.
- **Progress Tracking MD File**: Created this tracking markdown document to continuously log future work.
- **Feature 6: User Profiles & Firebase Integration**: 
  - Provisioned Firebase with Firestore and Authentication (Google Provider) using `set_up_firebase`.
  - Built `GlobalContext.tsx` to manage User state, Firestore profile synchronization, and an active Daily Log context.
  - Implemented `/profile` page with form fields for Name, Age, Weight, and Fitness Goals, persisted to `/users/{userId}`.
  - Updated `AppLayout.tsx` structure to navigate to the new `Profile.tsx` view on mobile and desktop menus.
  - Wired `MealPlanner.tsx` to the new `dailyLog` action, allowing users to hit "Add to Daily Log" on recipes they generate.
  - Modified `Coach.tsx` to read the global `dailyLog` context to actively use real user actions and `profile` guidelines instead of mock references during chat.
