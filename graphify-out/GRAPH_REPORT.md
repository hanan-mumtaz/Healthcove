# Graph Report - Healthcove  (2026-12-04)

## Corpus Check
- 76 files · ~27,179 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 5, .example 2)

## Summary
- 469 nodes · 821 edges · 39 communities (30 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1ebbf2a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- authMiddleware.js
- steps
- healthcove_server/package.json
- User.js
- react
- ParticleBackground.tsx
- lucide-react
- compilerOptions
- devDependencies
- package.json
- dependencies
- compilerOptions
- AppContent
- ChatBot.tsx
- AuthProvider
- AppointmentScheduling.tsx
- MealPlanner.tsx
- server.js
- chatController.js
- AdminServices
- passport.js
- scripts
- SingleBlog.tsx
- AdminAppointments.tsx
- AdminBlogs
- AdminDashboard.tsx
- vite
- Calculators.tsx
- ServiceDetail.tsx
- App.tsx
- vercel.json
- Services.tsx
- vite-env.d.ts
- tsconfig.json
- eslint@^9.9.1
- gh-pages@^6.3.0

## God Nodes (most connected - your core abstractions)
1. `react` - 29 edges
2. `AppContent()` - 28 edges
3. `lucide-react` - 26 edges
4. `useAuth()` - 18 edges
5. `compilerOptions` - 16 edges
6. `react-router-dom` - 15 edges
7. `compilerOptions` - 14 edges
8. `mongoose` - 11 edges
9. `AdminServices()` - 10 edges
10. `express` - 10 edges

## Surprising Connections (you probably didn't know these)
- `AppContent()` --calls--> `BookingSuccess()`  [EXTRACTED]
  src/App.tsx → src/pages/BookingSucess.tsx
- `Home` --calls--> `ParticleBackground()`  [EXTRACTED]
  src/App.tsx → src/components/ParticleBackground.tsx
- `AppContent()` --calls--> `AdminAppointments()`  [EXTRACTED]
  src/App.tsx → src/Admin/AdminAppointments.tsx
- `AppContent()` --calls--> `AdminBlogs()`  [EXTRACTED]
  src/App.tsx → src/Admin/AdminBlog.tsx
- `AppContent()` --calls--> `AdminDashboard()`  [EXTRACTED]
  src/App.tsx → src/Admin/AdminDashboard.tsx

## Import Cycles
- None detected.

## Communities (39 total, 9 thin omitted)

### Community 0 - "authMiddleware.js"
Cohesion: 0.06
Nodes (48): book(), deleteAppointment(), getAll(), getMyBookings(), updateStatus(), generateToken(), getMe(), googleCallback() (+40 more)

### Community 1 - "steps"
Cohesion: 0.06
Nodes (33): concurrency, cancel-in-progress, group, environment, runs-on, steps, VITE_API_URL, VITE_FACEBOOK_APP_ID (+25 more)

### Community 2 - "healthcove_server/package.json"
Cohesion: 0.07
Nodes (29): author, dependencies, bcryptjs@^3.0.2, cors@^2.8.5, dotenv@^16.4.7, google-auth-library@^9.15.1, jsonwebtoken@^9.0.2, passport@^0.7.0 (+21 more)

### Community 3 - "User.js"
Cohesion: 0.09
Nodes (24): connectDB(), mongoose, appointmentSchema, mongoose, blogSchema, mongoose, mongoose, reviewSchema (+16 more)

### Community 4 - "react"
Cohesion: 0.23
Nodes (10): react, react-router-dom, AuthContext, AuthContextType, Booking, ReviewItem, API, API_BASE_URL (+2 more)

### Community 5 - "ParticleBackground.tsx"
Cohesion: 0.29
Nodes (7): Particle, ParticleBackground(), About(), STATS, Contact(), Input(), Textarea()

### Community 6 - "lucide-react"
Cohesion: 0.16
Nodes (10): lucide-react, BlogPost, ICON_OPTIONS, ServiceItem, ManageReviews(), fetchStatusReviews(), handleApprove(), handleDelete() (+2 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleDetection, moduleResolution (+9 more)

### Community 8 - "devDependencies"
Cohesion: 0.16
Nodes (15): devDependencies, autoprefixer@^10.4.18, @eslint/js@^9.9.1, eslint-plugin-react-hooks@^5.1.0-rc.0, eslint-plugin-react-refresh@^0.4.11, globals@^15.9.0, @types/react@^18.3.5, typescript-eslint@^8.3.0 (+7 more)

### Community 9 - "package.json"
Cohesion: 0.12
Nodes (15): cross-env@^10.1.0, postcss@^8.4.35, tailwindcss@^3.4.1, @types/react-dom@^18.3.0, typescript@^5.5.3, homepage, name, private (+7 more)

### Community 10 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, axios@^1.8.3, framer-motion@^12.0.6, @greatsumini/react-facebook-login@^3.4.0, lucide-react@^0.344.0, passport-facebook@^3.0.0, react@^18.3.1, react-icons@^5.5.0 (+8 more)

### Community 11 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 12 - "AppContent"
Cohesion: 0.12
Nodes (14): AdminProfile(), AppContent(), Navigation(), useAuth(), User, AdminLayout(), AuthSuccess(), BookConsultation() (+6 more)

### Community 13 - "ChatBot.tsx"
Cohesion: 0.19
Nodes (9): ChatMessage, ChatSession, GeminiResponse, ChatBot(), handleSendMessage(), GeminiMessage, faqResponses, GeminiMessage (+1 more)

### Community 14 - "AuthProvider"
Cohesion: 0.24
Nodes (9): react-dom@^18.3.1, react-dom, App(), ScrollToTop(), AuthProvider(), fetchUser(), handleLogoutLogic(), login() (+1 more)

### Community 15 - "AppointmentScheduling.tsx"
Cohesion: 0.22
Nodes (6): AppointmentScheduling(), AVAILABLE_TIMES, BookingData, CalendarView(), CONSULTATION_TYPES, TimeSlots()

### Community 16 - "MealPlanner.tsx"
Cohesion: 0.31
Nodes (8): MealCard(), MealPlanner(), handleGeneratePlan(), PreferenceForm(), generateMealPlanWithAI(), MealItem, MealPlan, UserPreferences

### Community 17 - "server.js"
Cohesion: 0.22
Nodes (8): allowedOrigins, app, cors, dotenv, express, passport, dotenv@^16.4.7, dotenv

### Community 18 - "chatController.js"
Cohesion: 0.42
Nodes (7): callGemini(), generateMealPlan(), getGeminiEndpoint(), sendGeminiError(), sendMessage(), express, router

### Community 19 - "AdminServices"
Cohesion: 0.36
Nodes (5): AdminServices(), fetchServices(), handleDelete(), handleSubmit(), resetForm()

### Community 20 - "passport.js"
Cohesion: 0.29
Nodes (6): jwt, passport, passport@^0.7.0, passport-google-oauth20@^2.0.0, passport, passport-google-oauth20

### Community 21 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, deploy, dev, lint, predeploy, preview

### Community 22 - "SingleBlog.tsx"
Cohesion: 0.40
Nodes (3): SharePlatform, SingleArticle, SingleBlog()

### Community 24 - "AdminBlogs"
Cohesion: 0.53
Nodes (5): AdminBlogs(), fetchBlogs(), handleDelete(), handleSubmit(), resetForm()

### Community 25 - "AdminDashboard.tsx"
Cohesion: 0.47
Nodes (5): AdminDashboard(), fetchDashboardData(), handleDelete(), Appointment, StatCard()

### Community 26 - "vite"
Cohesion: 0.40
Nodes (4): vite@^5.4.2, @vitejs/plugin-react@^4.3.1, vite, @vitejs/plugin-react

### Community 27 - "Calculators.tsx"
Cohesion: 0.60
Nodes (3): Calculators(), Input(), ResultCard()

### Community 28 - "ServiceDetail.tsx"
Cohesion: 0.50
Nodes (4): ICONS, SectionCard(), ServiceData, ServiceDetail()

### Community 30 - "App.tsx"
Cohesion: 0.31
Nodes (6): FeatureCard, FEATURES, Home, Blog(), BlogCard(), BlogPost

### Community 32 - "Services.tsx"
Cohesion: 0.40
Nodes (3): ICONS, ServiceItem, Services()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dotenv` connect `server.js` to `authMiddleware.js`, `package.json`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Should `authMiddleware.js` be split into smaller, more focused modules?**
  _Cohesion score 0.058469945355191254 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Services.tsx`, `ParticleBackground.tsx`, `lucide-react`, `package.json`, `dependencies`, `ChatBot.tsx`, `AuthProvider`, `AppointmentScheduling.tsx`, `MealPlanner.tsx`, `SingleBlog.tsx`, `AdminAppointments.tsx`, `AdminDashboard.tsx`, `Calculators.tsx`, `ServiceDetail.tsx`, `App.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Why does `passport` connect `passport.js` to `authMiddleware.js`, `server.js`, `package.json`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `healthcove_server/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07308377896613191 - nodes in this community are weakly interconnected._
- **Should `User.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08712121212121213 - nodes in this community are weakly interconnected._