# Graph Report - Healthcove  (2026-12-04)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 454 nodes · 831 edges · 34 communities (21 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3d937470`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.tsx
- authMiddleware.js
- server.js
- healthcove_server/package.json
- steps
- compilerOptions
- compilerOptions
- devDependencies
- dependencies
- AppointmentScheduling.tsx
- eslint.config.js
- AuthProvider
- ChatBot.tsx
- package.json
- MealPlanner.tsx
- AdminServices
- scripts
- AdminBlogs
- vite
- Calculators.tsx
- ManageReviews
- vercel.json
- vite-env.d.ts
- tsconfig.json

## God Nodes (most connected - your core abstractions)
1. `ParticleBackground()` - 43 edges
2. `react` - 29 edges
3. `AppContent()` - 28 edges
4. `lucide-react` - 26 edges
5. `API` - 18 edges
6. `compilerOptions` - 16 edges
7. `react-router-dom` - 15 edges
8. `compilerOptions` - 14 edges
9. `useAuth()` - 12 edges
10. `AdminServices()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `dotenv@^16.4.7` --declares--> `dotenv`  [EXTRACTED]
  healthcove_server/package.json → package.json
- `passport@^0.7.0` --declares--> `passport`  [EXTRACTED]
  healthcove_server/package.json → package.json
- `passport-facebook@^3.0.0` --declares--> `passport-facebook`  [EXTRACTED]
  healthcove_server/package.json → package.json
- `passport-google-oauth20@^2.0.0` --declares--> `passport-google-oauth20`  [EXTRACTED]
  healthcove_server/package.json → package.json
- `AppContent()` --calls--> `AdminBlogs()`  [EXTRACTED]
  src/App.tsx → src/Admin/AdminBlog.tsx

## Import Cycles
- None detected.

## Communities (34 total, 13 thin omitted)

### Community 0 - "App.tsx"
Cohesion: 0.07
Nodes (50): lucide-react, react, react-router-dom, AdminAppointments(), AdminDashboard(), fetchDashboardData(), handleDelete(), StatCard() (+42 more)

### Community 1 - "authMiddleware.js"
Cohesion: 0.06
Nodes (47): book(), deleteAppointment(), getAll(), getMyBookings(), updateStatus(), generateToken(), getMe(), googleCallback() (+39 more)

### Community 2 - "server.js"
Cohesion: 0.06
Nodes (31): connectDB(), mongoose, jwt, passport, appointmentSchema, mongoose, blogSchema, mongoose (+23 more)

### Community 3 - "healthcove_server/package.json"
Cohesion: 0.06
Nodes (38): author, dependencies, bcryptjs@^3.0.2, cors@^2.8.5, dotenv@^16.4.7, google-auth-library@^9.15.1, jsonwebtoken@^9.0.2, mongoose@^8.12.1 (+30 more)

### Community 4 - "steps"
Cohesion: 0.06
Nodes (34): concurrency, cancel-in-progress, group, environment, runs-on, steps, VITE_API_URL, VITE_FACEBOOK_APP_ID (+26 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleDetection, moduleResolution (+9 more)

### Community 6 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 7 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, autoprefixer@^10.4.18, cross-env@^10.1.0, gh-pages@^6.3.0, postcss@^8.4.35, @types/react@^18.3.5, @types/react-dom@^18.3.0, typescript@^5.5.3 (+7 more)

### Community 8 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, axios@^1.8.3, framer-motion@^12.0.6, @greatsumini/react-facebook-login@^3.4.0, lucide-react@^0.344.0, react@^18.3.1, react-icons@^5.5.0, @react-oauth/google@^0.12.1 (+6 more)

### Community 9 - "AppointmentScheduling.tsx"
Cohesion: 0.20
Nodes (7): AppointmentScheduling(), AppointmentSlot, AVAILABLE_TIMES, BookingData, CalendarView(), CONSULTATION_TYPES, TimeSlots()

### Community 10 - "eslint.config.js"
Cohesion: 0.18
Nodes (10): @eslint/js@^9.9.1, eslint-plugin-react-hooks@^5.1.0-rc.0, eslint-plugin-react-refresh@^0.4.11, globals@^15.9.0, typescript-eslint@^8.3.0, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh (+2 more)

### Community 11 - "AuthProvider"
Cohesion: 0.24
Nodes (9): react-dom@^18.3.1, react-dom, App(), ScrollToTop(), AuthProvider(), fetchUser(), handleLogoutLogic(), login() (+1 more)

### Community 12 - "ChatBot.tsx"
Cohesion: 0.22
Nodes (8): ChatMessage, ChatSession, GeminiResponse, handleSendMessage(), GeminiMessage, faqResponses, GeminiMessage, sendMessageToChatbot()

### Community 13 - "package.json"
Cohesion: 0.20
Nodes (9): eslint@^9.9.1, tailwindcss@^3.4.1, homepage, name, private, type, version, eslint (+1 more)

### Community 14 - "MealPlanner.tsx"
Cohesion: 0.31
Nodes (7): generateMealPlanWithAI(), MealCard(), MealPlan, MealPlanner(), handleGeneratePlan(), PreferenceForm(), UserPreferences

### Community 15 - "AdminServices"
Cohesion: 0.36
Nodes (5): AdminServices(), fetchServices(), handleDelete(), handleSubmit(), resetForm()

### Community 16 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, deploy, dev, lint, predeploy, preview

### Community 17 - "AdminBlogs"
Cohesion: 0.53
Nodes (5): AdminBlogs(), fetchBlogs(), handleDelete(), handleSubmit(), resetForm()

### Community 18 - "vite"
Cohesion: 0.40
Nodes (4): vite@^5.4.2, @vitejs/plugin-react@^4.3.1, vite, @vitejs/plugin-react

### Community 19 - "Calculators.tsx"
Cohesion: 0.60
Nodes (3): Calculators(), Input(), ResultCard()

### Community 20 - "ManageReviews"
Cohesion: 0.83
Nodes (4): ManageReviews(), fetchStatusReviews(), handleApprove(), handleDelete()

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `express` connect `authMiddleware.js` to `server.js`, `healthcove_server/package.json`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06999522216913522 - nodes in this community are weakly interconnected._
- **Why does `react` connect `App.tsx` to `dependencies`, `AppointmentScheduling.tsx`, `AuthProvider`, `ChatBot.tsx`, `package.json`, `MealPlanner.tsx`, `Calculators.tsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `authMiddleware.js` be split into smaller, more focused modules?**
  _Cohesion score 0.061367621274108705 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `App.tsx` to `dependencies`, `AppointmentScheduling.tsx`, `ChatBot.tsx`, `package.json`, `MealPlanner.tsx`, `Calculators.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `server.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05990338164251208 - nodes in this community are weakly interconnected._
- **Should `healthcove_server/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0620782726045884 - nodes in this community are weakly interconnected._