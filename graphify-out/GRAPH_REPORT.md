# Graph Report - Healthcove  (2026-12-04)

## Corpus Check
- 33 files · ~27,125 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 470 nodes · 807 edges · 40 communities (30 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Express Controllers and Routes
- GitHub Pages Deploy Workflow
- Backend Package Dependencies
- MongoDB Models and Seeders
- Auth Context and Client Routing
- Main App Shell and Home Page
- Shared UI Icons and Backgrounds
- TypeScript App Configuration
- ESLint and Build Tooling
- Frontend Package Metadata
- Frontend Runtime Dependencies
- TypeScript Node Configuration
- Consultation and Review Pages
- AI Chatbot Widget and Service
- Root Mount and Auth Provider
- Appointment Scheduling Calendar
- AI Meal Planner Feature
- Express Server Entrypoint
- Backend Gemini AI Proxy
- Admin Services CRUD
- Passport Google OAuth Strategy
- Frontend NPM Scripts
- Admin Profile and Sign Up
- Admin Appointments Manager
- Admin Blog Manager
- Admin Dashboard Overview
- Vite Build Configuration
- Health Calculators Page
- Service Detail Page
- Admin Review Moderator
- Public Blog Listing
- Vercel Serverless Rewrites
- Public Services Listing
- Vite Environment Types
- Root TypeScript References
- ESLint Dependency
- GH Pages Deploy Dependency

## God Nodes (most connected - your core abstractions)
1. `react` - 29 edges
2. `lucide-react` - 26 edges
3. `AppContent()` - 24 edges
4. `useAuth()` - 18 edges
5. `compilerOptions` - 16 edges
6. `react-router-dom` - 15 edges
7. `compilerOptions` - 14 edges
8. `mongoose` - 11 edges
9. `express` - 10 edges
10. `AdminServices()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `AppContent()` --calls--> `BookingSuccess()`  [EXTRACTED]
  src/App.tsx → src/pages/BookingSucess.tsx
- `AdminLayout()` --calls--> `useAuth()`  [EXTRACTED]
  src/components/AdminLayout.tsx → src/Authenticator/AuthContext.tsx
- `Profile()` --calls--> `useAuth()`  [EXTRACTED]
  src/pages/MyProfile.tsx → src/Authenticator/AuthContext.tsx
- `Profile()` --calls--> `User`  [EXTRACTED]
  src/pages/MyProfile.tsx → src/Authenticator/AuthContext.tsx
- `run()` --calls--> `connectDB()`  [EXTRACTED]
  healthcove_server/scripts/seedBlogs.js → healthcove_server/config/db.js

## Import Cycles
- None detected.

## Communities (40 total, 10 thin omitted)

### Community 0 - "Express Controllers and Routes"
Cohesion: 0.06
Nodes (48): book(), deleteAppointment(), getAll(), getMyBookings(), updateStatus(), generateToken(), getMe(), googleCallback() (+40 more)

### Community 1 - "GitHub Pages Deploy Workflow"
Cohesion: 0.06
Nodes (33): concurrency, cancel-in-progress, group, environment, runs-on, steps, VITE_API_URL, VITE_FACEBOOK_APP_ID (+25 more)

### Community 2 - "Backend Package Dependencies"
Cohesion: 0.07
Nodes (29): author, dependencies, bcryptjs@^3.0.2, cors@^2.8.5, dotenv@^16.4.7, google-auth-library@^9.15.1, jsonwebtoken@^9.0.2, passport@^0.7.0 (+21 more)

### Community 3 - "MongoDB Models and Seeders"
Cohesion: 0.09
Nodes (24): connectDB(), mongoose, appointmentSchema, mongoose, blogSchema, mongoose, mongoose, reviewSchema (+16 more)

### Community 4 - "Auth Context and Client Routing"
Cohesion: 0.21
Nodes (10): react, react-router-dom, AuthContext, AuthContextType, ReviewItem, SharePlatform, SingleArticle, API_BASE_URL (+2 more)

### Community 5 - "Main App Shell and Home Page"
Cohesion: 0.16
Nodes (13): AppContent(), FeatureCard, FEATURES, Home, HomeReview, Navigation(), About(), STATS (+5 more)

### Community 6 - "Shared UI Icons and Backgrounds"
Cohesion: 0.15
Nodes (11): lucide-react, BlogPost, ICON_OPTIONS, ServiceItem, Review, Particle, ParticleBackground(), BookingSuccess() (+3 more)

### Community 7 - "TypeScript App Configuration"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleDetection, moduleResolution (+9 more)

### Community 8 - "ESLint and Build Tooling"
Cohesion: 0.16
Nodes (15): devDependencies, autoprefixer@^10.4.18, @eslint/js@^9.9.1, eslint-plugin-react-hooks@^5.1.0-rc.0, eslint-plugin-react-refresh@^0.4.11, globals@^15.9.0, @types/react@^18.3.5, typescript-eslint@^8.3.0 (+7 more)

### Community 9 - "Frontend Package Metadata"
Cohesion: 0.12
Nodes (15): cross-env@^10.1.0, postcss@^8.4.35, tailwindcss@^3.4.1, @types/react-dom@^18.3.0, typescript@^5.5.3, homepage, name, private (+7 more)

### Community 10 - "Frontend Runtime Dependencies"
Cohesion: 0.12
Nodes (16): dependencies, axios@^1.8.3, framer-motion@^12.0.6, @greatsumini/react-facebook-login@^3.4.0, lucide-react@^0.344.0, passport-facebook@^3.0.0, react@^18.3.1, react-icons@^5.5.0 (+8 more)

### Community 11 - "TypeScript Node Configuration"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 12 - "Consultation and Review Pages"
Cohesion: 0.18
Nodes (7): useAuth(), AdminLayout(), BookConsultation(), ReviewsPage(), fetchReviews(), handleSubmit(), SignIn()

### Community 13 - "AI Chatbot Widget and Service"
Cohesion: 0.19
Nodes (9): ChatMessage, ChatSession, GeminiResponse, ChatBot(), handleSendMessage(), GeminiMessage, faqResponses, GeminiMessage (+1 more)

### Community 14 - "Root Mount and Auth Provider"
Cohesion: 0.24
Nodes (9): react-dom@^18.3.1, react-dom, App(), ScrollToTop(), AuthProvider(), fetchUser(), handleLogoutLogic(), login() (+1 more)

### Community 15 - "Appointment Scheduling Calendar"
Cohesion: 0.22
Nodes (6): AppointmentScheduling(), AVAILABLE_TIMES, BookingData, CalendarView(), CONSULTATION_TYPES, TimeSlots()

### Community 16 - "AI Meal Planner Feature"
Cohesion: 0.31
Nodes (8): MealCard(), MealPlanner(), handleGeneratePlan(), PreferenceForm(), generateMealPlanWithAI(), MealItem, MealPlan, UserPreferences

### Community 17 - "Express Server Entrypoint"
Cohesion: 0.22
Nodes (8): allowedOrigins, app, cors, dotenv, express, passport, dotenv@^16.4.7, dotenv

### Community 18 - "Backend Gemini AI Proxy"
Cohesion: 0.42
Nodes (7): callGemini(), generateMealPlan(), getGeminiEndpoint(), sendGeminiError(), sendMessage(), express, router

### Community 19 - "Admin Services CRUD"
Cohesion: 0.36
Nodes (5): AdminServices(), fetchServices(), handleDelete(), handleSubmit(), resetForm()

### Community 20 - "Passport Google OAuth Strategy"
Cohesion: 0.29
Nodes (6): jwt, passport, passport@^0.7.0, passport-google-oauth20@^2.0.0, passport, passport-google-oauth20

### Community 21 - "Frontend NPM Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, deploy, dev, lint, predeploy, preview

### Community 22 - "Admin Profile and Sign Up"
Cohesion: 0.29
Nodes (3): AdminProfile(), User, SignUp()

### Community 24 - "Admin Blog Manager"
Cohesion: 0.53
Nodes (5): AdminBlogs(), fetchBlogs(), handleDelete(), handleSubmit(), resetForm()

### Community 25 - "Admin Dashboard Overview"
Cohesion: 0.47
Nodes (5): AdminDashboard(), fetchDashboardData(), handleDelete(), Appointment, StatCard()

### Community 26 - "Vite Build Configuration"
Cohesion: 0.40
Nodes (4): vite@^5.4.2, @vitejs/plugin-react@^4.3.1, vite, @vitejs/plugin-react

### Community 27 - "Health Calculators Page"
Cohesion: 0.60
Nodes (3): Calculators(), Input(), ResultCard()

### Community 28 - "Service Detail Page"
Cohesion: 0.50
Nodes (4): ICONS, SectionCard(), ServiceData, ServiceDetail()

### Community 29 - "Admin Review Moderator"
Cohesion: 0.83
Nodes (4): ManageReviews(), fetchStatusReviews(), handleApprove(), handleDelete()

### Community 30 - "Public Blog Listing"
Cohesion: 0.67
Nodes (3): Blog(), BlogCard(), BlogPost

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dotenv` connect `Express Server Entrypoint` to `Express Controllers and Routes`, `Frontend Package Metadata`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Should `Express Controllers and Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.058469945355191254 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Auth Context and Client Routing` to `Public Services Listing`, `Main App Shell and Home Page`, `Shared UI Icons and Backgrounds`, `Frontend Package Metadata`, `Frontend Runtime Dependencies`, `AI Chatbot Widget and Service`, `Root Mount and Auth Provider`, `Appointment Scheduling Calendar`, `AI Meal Planner Feature`, `Admin Appointments Manager`, `Admin Dashboard Overview`, `Health Calculators Page`, `Service Detail Page`, `Public Blog Listing`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `GitHub Pages Deploy Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Why does `passport` connect `Passport Google OAuth Strategy` to `Express Controllers and Routes`, `Express Server Entrypoint`, `Frontend Package Metadata`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `Backend Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07308377896613191 - nodes in this community are weakly interconnected._
- **Should `MongoDB Models and Seeders` be split into smaller, more focused modules?**
  _Cohesion score 0.08712121212121213 - nodes in this community are weakly interconnected._