# Default and Supported Tech Stacks of Hosted AI App Builders (as of Dec 2026)

Research date: 2026-12-05. Older facts (2024 to early 2025) are flagged **[OLDER]**. Third-party facts (not vendor docs) are flagged **[3P]**.

## Q1. Default stack per builder (frontend, styling, backend/DB/auth, hosting, mobile)

### Takeaway
By late 2026 almost every builder generates React + TypeScript. Tailwind is common, and shadcn/ui is common where it is documented. The 2026 shift is from client-only Vite SPAs to server-capable React frameworks: Lovable and Base44 moved new projects to TanStack Start, and v0 stays on Next.js. Most builders now bundle a managed Postgres-style backend (Lovable Cloud on Supabase, Bolt Cloud, Replit DB on Postgres, Anything on Neon). Google's builders use Firebase. Mobile almost always means Expo/React Native.

### Cited Findings

**Lovable**
- Frontend: apps created from May 13, 2026 use TanStack Start with server rendering (June 22, 2026 for Enterprise workspaces). Older apps use React + Vite and render in the browser — [Lovable docs FAQ](https://docs.lovable.dev/introduction/faq)
- Before the switch, projects were Vite + React Router single-page apps. Now each publish builds a server-rendered app and deploys it as a Cloudflare Worker. Before, apps were static files on Cloudflare Pages. Server logic runs as TanStack Server Functions, and secrets are Cloudflare Workers bindings (post dated June 1, 2026) — [Lovable blog: Building apps using TanStack Start](https://lovable.dev/blog/building-apps-using-tanstack-start)
- Backend: "a PostgreSQL database through the built-in backend or Supabase". The built-in backend includes managed Postgres, login and file storage. "Lovable does not offer a choice of framework or database." Next.js is not offered — [Lovable docs FAQ](https://docs.lovable.dev/introduction/faq)
- Lovable Cloud and Lovable AI launched Sept 29, 2025. Lovable AI is powered by Google Gemini models — [Lovable blog](https://lovable.dev/blog/introducing-lovable-cloud-and-ai). Every Lovable Cloud project is powered by Supabase behind the scenes — [Supabase blog](https://supabase.com/blog/lovable-cloud-launch). There is no one-click migration from Cloud to your own Supabase — [Lovable Cloud docs](https://docs.lovable.dev/features/cloud)
- Styling: Tailwind + shadcn/ui (+ Radix) per **[3P]** reviews — [lowcode.agency](https://www.lowcode.agency/blog/lovable-tech-stack). The official FAQ page does not name a styling library.
- Mobile: no native apps. "Lovable builds web applications." The options are a PWA or a Capacitor wrapper outside Lovable — [Lovable docs FAQ](https://docs.lovable.dev/introduction/faq)
- Conflict: one **[3P]** search summary dated "Lovable 2.0 / Cloud" to Feb 2026. The primary sources give Sept 29, 2025 for Cloud. Trust the primary sources.

**Bolt.new (StackBlitz)**
- Bolt is JavaScript-only. It uses Node.js on the backend and "any JavaScript frontend framework that runs in the browser". PHP and Python backends are not supported. The page names no default framework — [Bolt supported technologies](https://support.bolt.new/building/supported-technologies.md)
- Bolt Cloud was announced Aug 14, 2025. Hosting runs on Netlify with SEO pre-rendering, and custom domains are included. A managed database, auth, Stripe payments, edge functions, file storage and analytics were announced as private beta. Partners: Netlify and Supabase — [Bolt blog: Bolt Cloud](https://bolt.new/blog/bolt-cloud)
- Today Bolt Cloud covers hosting, databases and domains. Bolt creates a database automatically when a project needs one. Users can connect Supabase instead for advanced database management — [Bolt Cloud docs](https://support.bolt.new/cloud/bolt-cloud), [Bolt database docs](https://support.bolt.new/cloud/database)
- **[3P]** Bolt Database is Postgres-based, with email/Google auth, storage and server functions — [Playcode comparison 2026](https://playcode.io/de/bolt-alternative)
- Mobile: through the Expo integration. Putting "mobile app" in the first prompt sets up an Expo project — [Bolt supported technologies](https://support.bolt.new/building/supported-technologies.md)
- **[OLDER]** In 2024 to early 2025, Bolt mostly scaffolded Vite + React + Tailwind in WebContainers. I did not verify this against primary sources in this pass (see Gaps).

**Vercel v0**
- "v0 defaults to Next.js… While v0 can use other frameworks, Next.js provides the most reliable results." Backend endpoints use App Router conventions. Databases: Supabase, Neon, Upstash and Vercel Blob, "without ORMs by default" — [v0 docs: Full-stack apps](https://v0.app/docs/full-stack-apps)
- The "new v0" launched Feb 3, 2026. It runs on a sandbox runtime, can import any GitHub repo, and pulls env vars and config from Vercel. It has a Git panel (a branch per chat, PRs, deploy on merge) and Snowflake/AWS database integrations — [Vercel blog](https://vercel.com/blog/introducing-the-new-v0)
- AWS databases (Aurora PostgreSQL, Aurora DSQL, DynamoDB) arrived on v0 in Jan 2026 — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/01/aws-databases-available-vercel-v0). Vercel Marketplace integrations (Upstash, Neon, Supabase) are also available in v0 — [Vercel changelog](https://vercel.com/changelog/vercel-marketplace-integrations-now-available-in-v0). Each v0 environment gets its own Neon branch — [Neon blog](https://neon.com/blog/the-new-v0-is-ready-for-production-apps-and-agents)
- Hosting: Vercel — [Vercel blog](https://vercel.com/blog/introducing-the-new-v0)
- **[3P]** A vendor-adjacent launch comment lists Svelte, Astro, Vite and Nuxt support — [Product Hunt](https://www.producthunt.com/p/v0/the-new-v0). Vercel says v0 "can work in frameworks other than" Next.js, especially for imported repos — [Vercel v0 vs Lovable](https://vercel.com/i/v0-vs-lovable)

**Replit Agent**
- Web is the default artifact. Agent builds a full-stack app with a frontend and backend, plus API routes, a database and server logic. The docs name no framework — [Replit docs: Web apps](https://docs.replit.com/replitai/web-apps)
- Agent provisions PostgreSQL, defines schemas with Drizzle ORM and manages migrations — [Replit: How Replit works](https://docs.replit.com/core-concepts/how-replit-works.md). The new Replit Database became the default for all new apps in Dec 2025 — [Replit changelog 2025-12-05](https://docs.replit.com/updates/2025/12/05/changelog)
- **[3P]** The default is React + Vite + Tailwind + shadcn/ui with an Express server and Postgres — [RapidDevelopers](https://www.rapidevelopers.com/md/replit-tutorial/how-to-set-up-a-full-stack-javascript-application-on-replit-with-proper-routing). **[3P]** One user's project ran Expo SDK 54 + Express 5 + Drizzle — [DEV](https://dev.to/product_manthan_185b4b09d/i-built-documind-mobile-in-one-day-not-months-thanks-to-replit-agent-3gdb)
- Mobile: "Expo is what Agent uses to build your mobile app" (React Native, TypeScript/JS). Preview runs in Expo Go, and EAS CLI/Build are not supported. A guided TestFlight-to-App Store flow is available. Google Play publishing is not yet supported, but Android internal testing is — [Replit docs: Mobile apps](https://docs.replit.com/replitai/building-mobile-apps.md)
- Hosting: Replit's own cloud (Deployments) — same doc.

**Figma Make**
- Make produces React code that Figma says works with Next.js, Remix and Vite — [Figma AI React generator](https://www.figma.com/solutions/ai-react-generator/). Conflict: another Figma page says it outputs "HTML, CSS, and JavaScript" — [Figma design-to-code](https://www.figma.com/solutions/design-to-code/)
- App.tsx is the default file for Make web apps — [Figma developer docs](https://developers.figma.com/docs/code/iterate-your-code-with-ai)
- Backend: a Supabase integration for auth and data storage — [Figma Make page](https://www.figma.com/make?via=toools)
- Export: "Download code" requires a Full or Dev seat — [Figma Help](https://help.figma.com/hc/articles/33649966245783). **[3P]** Exports have lacked package.json/tailwind config — [Figma forum](https://forum.figma.com/suggest-a-feature-11/need-a-way-to-export-figma-make-and-make-it-run-locally-43659)

**Google AI Studio (Build mode) / Firebase Studio**
- AI Studio Build: React is the default web frontend. Angular and (since the Mar 18, 2026 relaunch) Next.js can be chosen in Settings — [AI Studio Build docs](https://ai.google.dev/gemini-api/docs/aistudio-build-mode), [Google blog, Mar 18 2026](https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/)
- Backend: built-in Firebase (Cloud Firestore + Firebase Auth/Google sign-in) and a Secrets Manager. The Antigravity agent detects when an app needs a database or login. A one-click path to Antigravity was "in development" — [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/)
- Firebase Studio is **being sunset**. The shutdown was announced Mar 19, 2026, new workspaces were disabled Jun 22, 2026, and final shutdown is Mar 22, 2027. Users are pointed to AI Studio (browser prototyping) or Antigravity (local agentic IDE) — [Firebase migration doc](https://firebase.google.com/docs/studio/migrating-project)
- **[OLDER]** Firebase Studio (2025) had templates for Flutter, Angular, React, Next.js and Web. The App Prototyping agent defaulted to Next.js — [Google Developers Blog](https://developers.googleblog.com/en/new-ai-capabilities-for-popular-frameworks-in-firebase-studio/), [Firebase Studio docs](https://firebase.google.com/docs/studio). (I did not re-verify the Next.js default in this pass.)

**Base44 (owned by Wix)**
- New apps default to TanStack Start (TanStack Router + Vite). Older apps use React Router. Styling is Tailwind with a components.json UI config (the shadcn pattern). Data models are JSON-schema entities, backend functions live in `base44/functions/*/entry.ts`, and auth config is built in. Apps use the `@base44/sdk` client and a `wrangler.jsonc` file, which implies Cloudflare Workers hosting — [Base44 project structure](https://docs.base44.com/developers/app-code/overview/project-structure)
- Another doc page lists React Router + Vite + Tailwind + shadcn/ui, a managed NoSQL DB, built-in auth and Deno serverless functions (probably the older page) — [Base44 intro](https://docs.base44.com/developers/app-code/overview/introduction)
- **[3P]** One guide says exports have a Node backend and Postgres. This conflicts with the official docs — [lowcode.agency](https://www.lowcode.agency/blog/base44-tech-stack). **[3P, competitor]** says exports stay Wix-dependent — [Lovable guide](https://eqt.lovable.dev/guides/base44-vs-lovable)

**Anything (formerly Create.xyz)**
- Rebranded to Anything (createanything.com) in Aug 2025 — [Neon blog](https://neon.com/blog/anything-the-new-ai-agent-for-building-mobile-and-web-apps)
- Backend, auth and database are built in, "powered by Neon" (Postgres branching) — same source. Mobile generates Expo (React Native) code and shares the web app's database — [Create/Anything mobile docs](https://www.create.xyz/docs/builder/mobile)

**Same.new**
- **[3P only]** It generates Next.js + React + Tailwind/shadcn/ui and deploys to Netlify (one source says Vercel). It connects Neon, Supabase, Upstash and Clerk through MCP — [designrevision](https://designrevision.com/blog/copy-website-with-ai.md), [knowara review](https://knowara.com/ai-tools/coding/same-new-review/)

**Newer notable builders**
- Emergent **[3P]**: multi-agent. Backend is Python FastAPI + MongoDB, frontend is React + Tailwind, and mobile is Expo/React Native with EAS — [toolquestor](https://toolquestor.com/vs/emergent-vs-rork), [mastra.ai](https://mastra.ai/articles/vibe-coding-platforms)
- Rork **[3P]**: a mobile-first builder using React Native + Expo. Backend not found — [DEV review](https://dev.to/momen_hq/rork-ai-review-what-it-is-and-how-it-works-50fm)

### Inferences
- Rough stack families: (a) Lovable and Base44 use TanStack Start + Vite + Tailwind + shadcn, with Postgres/Supabase or their own backend on Cloudflare Workers; (b) v0 and Same use Next.js + shadcn + Tailwind on Vercel/Netlify; (c) Replit uses React/Vite + Express + Drizzle + Postgres on Replit; (d) Google uses React/Angular/Next.js + Firebase; (e) Emergent is the outlier with Python FastAPI + MongoDB.
- All the mobile-capable builders (Bolt, Replit, Anything, Emergent, Rork) use Expo/React Native. Lovable, v0 and Figma Make do not generate native apps.

### Gaps
- I found no primary doc naming Bolt's current default web framework (Vite+React was the 2024 norm) or the engine behind Bolt Database.
- Figma Make's default styling (Tailwind version, shadcn) is not confirmed in official docs I could read.
- Replit's official docs do not name React/Express as the default. Only third-party sources do.
- Same.new, Emergent and Rork have no primary-source stack docs found.

## Q2. Switching/export options and 2025–2026 changes

### Takeaway
Most builders lock in one opinionated stack and offer code export or Git sync as the exit. v0 is the most open: it imports any repo, and Next.js is a default rather than a requirement. The big 2025–2026 changes are bundled backends (Lovable Cloud Sept 2025, Bolt Cloud Aug 2025, Replit DB Dec 2025), the move to SSR frameworks (Lovable May 2026, Base44), v0's repo-centric relaunch (Feb 2026), Google's consolidation (AI Studio Build Mar 2026, Firebase Studio sunset), and Create.xyz becoming Anything (Aug 2025).

### Cited Findings
- **Lovable:** no framework or DB choice. Paid plans get a ZIP download. Git sync works with GitHub/GitLab/Bitbucket but only creates new repos and cannot connect existing ones. ZIP import is possible. Database export is separate and excludes files, edge function code and secrets — [Lovable FAQ](https://docs.lovable.dev/introduction/faq). Old Vite projects were not migrated to TanStack Start — [Lovable blog](https://lovable.dev/blog/building-apps-using-tanstack-start)
- **v0:** imports any GitHub repo, with PR-based workflows — [Vercel blog](https://vercel.com/blog/introducing-the-new-v0). Other frameworks are possible but "Next.js provides the most reliable results" — [v0 docs](https://v0.app/docs/full-stack-apps)
- **Bolt:** any browser JS framework works, and Supabase is an alternative to Bolt Cloud DB — [Bolt docs](https://support.bolt.new/building/supported-technologies.md). To avoid the database being paused, you must publish with Bolt hosting — [Bolt Cloud docs](https://support.bolt.new/cloud/bolt-cloud)
- **Base44:** GitHub 2-way integration and a `base44 dev` CLI for local work. React Router projects' entities stay managed in Base44 — [Base44 docs](https://docs.base44.com/developers/app-code/overview/project-structure)
- **Google:** AI Studio projects can be exported to Antigravity. Firebase Studio users must migrate before Mar 22, 2027 — [Firebase migration doc](https://firebase.google.com/docs/studio/migrating-project)
- **Figma Make:** code download for Full/Dev seats — [Figma Help](https://help.figma.com/hc/articles/33649966245783)
- **Replit:** mobile builds are locked to Replit's flow (no EAS) — [Replit docs](https://docs.replit.com/replitai/building-mobile-apps.md)

### Inferences
- "Export" usually means the frontend code. The managed backends (Lovable Cloud, Bolt DB, Base44 entities and functions) are harder to move.

### Gaps
- I found no detail on Bolt or Replit framework switching beyond prompting.

## Q3. Convergence patterns and vendor rationale

### Takeaway
The convergent default is React + TypeScript + Vite-based tooling + Tailwind + shadcn/ui + managed Postgres (often Supabase or Neon), with Expo for mobile. In 2026 the convergence is moving toward SSR-capable React frameworks (TanStack Start, Next.js) deployed to edge/serverless runtimes. Vendors cite SEO/SSR, type safety as AI guardrails, reliability of the model's output, and removing infrastructure friction.

### Cited Findings
- Lovable chose TanStack Start for SSR/SEO, end-to-end type safety that gives the AI clearer guardrails, server logic co-located with components, and an open framework "designed to be deployed on any platform that can run a JavaScript server" — [Lovable blog](https://lovable.dev/blog/building-apps-using-tanstack-start)
- v0: Next.js because it "provides the most reliable results" — [v0 docs](https://v0.app/docs/full-stack-apps)
- Bolt Cloud: vibe-coding tools "fall apart the moment you try to scale". The goal is to build and scale "to millions" without integration setup — [Bolt blog](https://bolt.new/blog/bolt-cloud)
- Supabase positions itself as "the default platform for AI builders" behind Lovable Cloud — [Supabase blog](https://supabase.com/blog/lovable-cloud-launch). Neon powers Anything and v0 database branches — [Neon blog](https://neon.com/blog/anything-the-new-ai-agent-for-building-mobile-and-web-apps), [Neon blog v0](https://neon.com/blog/the-new-v0-is-ready-for-production-apps-and-agents)
- Anything's co-founder cites Neon branching for testing schema changes in isolation — [Neon blog](https://neon.com/blog/anything-the-new-ai-agent-for-building-mobile-and-web-apps)

### Inferences
- Lovable and Base44 both picked TanStack Start (with Cloudflare Workers config) in 2026. This suggests a trend among non-Vercel builders to adopt an SSR React framework other than Next.js, likely to avoid being tied to Vercel. This is my inference, not something the vendors stated.
- Postgres won over NoSQL in most builders. The exceptions are Google (Firestore), Emergent (MongoDB) and older Base44 (NoSQL).

### Gaps
- I found no official rationale from Replit, Bolt, Figma or Base44 for their framework choices.
- I found no market-share data on which stack produces the most apps.
