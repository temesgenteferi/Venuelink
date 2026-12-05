# Adoption Data, Trends and Production Trade-offs for Web Frameworks and Backends in the AI/Vibe-Coding Era (as of 2026-12-05)

## 1. What do the latest surveys say about usage and satisfaction?

### Takeaway
React, Next.js and TypeScript lead on usage, but satisfaction with Next.js keeps falling (complexity, ties to Vercel). Vite and Astro top satisfaction. TypeScript became GitHub's #1 language in August 2025 and stayed #1 in Octoverse 2026, a lead GitHub links directly to AI agents. The 2026 Stack Overflow framework tables were not available in the sources I could reach.

### Cited Findings
**GitHub Octoverse 2025 (data Sep 2024 to Aug 2025, published 2025-10-28)**
- TypeScript passed Python and JavaScript as the most used language on GitHub (by monthly contributors) in August 2025. GitHub called this AI-driven ("AI leads TypeScript to #1"). — [GitHub Blog](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/)
- About 2.64M monthly TypeScript contributors, up about 1.05M year on year (+66.6%), the largest absolute gain of any language. — [Visual Studio Magazine](https://visualstudiomagazine.com/Articles/2025/10/31/TypeScript-Tops-GitHub-Octoverse-as-AI-Era-Reshapes-Language-Choices.aspx)
- Nearly 80% of new repos use just six languages (Python, JS, TS, Java, C++, C#). — [GitHub Blog](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/)

**GitHub Octoverse 2026 (data to Sep 2026, published 2026-10-28)**
- Ranking: TypeScript #1, Python #2, JavaScript #3. From Sep 2025 to Sep 2026, TypeScript added 3.62M monthly contributors, Python 3.23M and JavaScript 1.82M. TypeScript grew 134%, and 44.1% of merged TypeScript PRs showed AI involvement (Python 41.1%, Rust 40.4%, Java 21.2%). — [GitHub Blog](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- Among repos created in 2026, TypeScript was the primary language in 35% of repos with a detected agent signal vs 24% without (pre-2026 repos: 27% vs 17%). GitHub suggests agents may favour a narrower set of languages when developers don't specify one. — [GitHub Blog](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- More than 40% of PRs started from an agent's first draft by Sep 2026, up from 17% in March. That was about 110M agent-started PRs in September. Agent PRs merged within two weeks rose to 90% vs about 86% for non-agent PRs. — [GitHub Blog](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- The fastest-growing and most-engaged repo lists are dominated by AI tools (claude-code, codex, opencode, gemini-cli, vLLM, llama.cpp, LiteLLM). No web frameworks appear in them. — [GitHub Blog](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- Security signals: push protection ran 5.8B scans (about 4x 2025's pace). GitHub Advanced Security and AI code review usage each grew more than 90% year on year. — [GitHub Blog](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)

**Stack Overflow Developer Survey 2025**
- Per Pagepro's analysis of the 2025 survey: React usage 39% to 44%, admired 62% to 52%, desired 33% to 30%. Next.js usage 17% to 20%, admired 50% to 45%, desired 18% to 14%. — [Pagepro](https://pagepro.co/blog/react-tldr/stack-overflow-2025-react-and-next-js-grow-in-use-drop-in-admiration/). Other secondary sources give slightly different usage figures (React 44.7% to 46.9%, Next.js 20.8% to 21.5%), probably because they use different respondent bases (all vs professional). I could not verify these against the official tables, because the fetch of survey.stackoverflow.co/2025/technology failed.
- Phoenix was the most admired web framework (79%), and has been since 2023. — [Stack Overflow Survey 2025](https://survey.stackoverflow.co/2025/technology/)

**Stack Overflow Developer Survey 2026 (published 2026-10-06, 30,903 responses, 169 countries)**
- JavaScript leads language usage at 62% for the 12th year. SQL 58.4%, HTML/CSS 58.3%, Python 58.1%. — [Stack Overflow Blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/); [Visual Studio Magazine](https://visualstudiomagazine.com/articles/2026/10/06/stack-overflow-2026-survey-vs-code-leads-visual-studio-takes-third.aspx)
- TypeScript usage 43.8%. PostgreSQL usage 57.9%, MongoDB 19.0%. Supabase and Firebase are not in the top-10 database list on the summary page. — [Stack Overflow Survey 2026](https://survey.stackoverflow.co/2026/technology)
- Web framework order for usage: Node.js, React and Next.js are the top three, ahead of ASP.NET Core (19.9%). For desire, React and Node.js lead. — [Visual Studio Magazine](https://visualstudiomagazine.com/articles/2026/10/06/stack-overflow-2026-survey-vs-code-leads-visual-studio-takes-third.aspx)
- AI: 73% of AI-assistant users use them daily, and coding agents are used by 66% of AI users. Claude Code is the most-used agent (66%), followed by GitHub Copilot (59%). Only 20% use AI for deploying or operating production systems. 93% say source attribution is required to trust AI output. — [Stack Overflow Blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)

**State of JavaScript 2025 (Devographics, fielded Sep to Nov 2025, 13,002 respondents, published about Feb to Mar 2026)**
- 40% write only TypeScript (up from 34% in 2024 and 28% in 2022). 6% write only plain JS. — [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)
- React 83.6% usage. Next.js 59% usage, but only 21% positive and 17% negative sentiment. — [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)
- Vite: 84% usage, 98% positive opinion (top of the awards). Vitest 97%. Webpack: 87% usage but 26% satisfaction (down from 36%). Turbopack 28% usage, inflated because it is the default in Next.js 15+. — [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025); [State of JS 2025 Awards](https://2025.stateofjs.com/en-US/awards/)
- Astro leads meta-framework satisfaction, and Next.js keeps gaining usage while losing satisfaction. — [Strapi summary](https://strapi.io/blog/state-of-javascript-2025-key-takeaways) (secondary)
- Solid.js has the highest front-end framework satisfaction for the 5th year (no figure given). — [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)
- AI tools among JS devs: Claude 22% to 44%, Cursor 11% to 26%, ChatGPT 68% to 60%. Runtimes: Node 90%, Bun 21%, Deno 11%. — [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)

**State of React 2025 (3,700+ respondents, reported Feb 2026)**
- Next.js: 80% have used it. 27% positive vs 17% negative sentiment. The main complaints are complexity and tight Vercel integration. Server Components got a "cool" reception. TanStack Query has 68% usage (42% positive, 1% negative). TanStack Start has 15% usage. — [The Register](https://www.theregister.com/2026/02/17/react_survey_shows_tanstack_gains/)

### Inferences
- The usage-vs-satisfaction gap for Next.js shows up in three independent surveys (State of JS, State of React, Stack Overflow admired). AI builders default to it, but developers who maintain it are less happy. Vite-based SPAs and Astro score far higher on satisfaction.
- TypeScript is now the "AI default" language. Agent-active repos skew heavily toward it, so a TS stack works best with the AI tools.

### Gaps
- Exact Stack Overflow 2026 web framework percentages (React, Next.js, Vue, Svelte, Astro) and admired scores. The summary page did not include them, and the full data page was not fetched.
- I found no quantitative 2025 or 2026 survey data on Tailwind or shadcn/ui satisfaction (State of CSS 2025 was not searched). A DEV post claiming "70% use Tailwind 4 + shadcn" cites an unverifiable firm and should not be used.
- I found no JetBrains State of Developer Ecosystem 2025 or 2026 framework figures (not searched within the tool budget).
- No survey usage numbers for Svelte, Vue/Nuxt or Astro specifically were captured.

## 2. Download and growth trends attributable to AI builders

### Takeaway
The clearest AI-builder effect is on Supabase: about $170M ARR (est.), $10B+ valuation, and 60%+ of new databases reportedly created by AI agents. TypeScript's GitHub rise is explicitly tied to agents. I did not find reliable figures linking shadcn/Tailwind growth to AI builders.

### Cited Findings
- Supabase raised $200M at a $2B valuation in April 2025, explicitly credited to vibe coding. — [TechCrunch](https://techcrunch.com/2025/04/22/vibe-coding-helps-supabase-nab-200m-at-2b-valuation-just-seven-months-after-its-last-raise/)
- $100M at a $5B valuation in October 2025. — [Fortune](https://fortune.com/2025/10/03/exclusive-supabase-raises-100-million-at-5-billion-valuation-as-vibe-coding-soars/); [TechCrunch](https://techcrunch.com/2025/10/03/supabase-nabs-5b-valuation-four-months-after-hitting-2b/)
- $500M Series F at a $10B pre-money valuation (about $10.5B post) in June 2026. TechCrunch calls Supabase "the open source database of choice for the vibe-coding world" and the database of choice for Bolt, Figma, Lovable and Replit. — [TechCrunch](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/)
- Sacra (third-party estimate) puts Supabase at about $170M ARR in May 2026 (+221% YoY, from about $101M), and says AI coding agents (Claude Code, Codex) spin up 60%+ of new Supabase databases. Sacra also notes that Lovable and Bolt launched native backends that white-label Supabase. — [Sacra](https://sacra.com/research/supabase-170m-year-growing-221-yoy/)
- Lovable: $6.6B valuation in December 2025, then $400M Series C at $13.3B in August 2026. Lovable Cloud runs on Supabase infrastructure. — [TechCrunch](https://techcrunch.com/2025/12/18/vibe-coding-startup-lovable-raises-330m-at-a-6-6b-valuation/); [TechRepublic](https://www.techrepublic.com/article/news-lovable-400m-funding-13-3b-valuation/)
- TypeScript: +1.05M contributors in Octoverse 2025 and +3.62M in 2026. It is the primary language in 35% of agent-active new repos vs 24% of others. — [GitHub Blog 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- AI framework npm downloads (2026, figures vary by package counted): Vercel AI SDK (`ai`) from about 2.8M/week (Jan 2026) to 4.5M+ for the core package, with some guides claiming 12.6M across packages. Mastra about 150K to 300K+/week (1.0 released Jan 2026), described as the fastest-growing. LangChain.js about 0.8M to 3.1M/week depending on the package. The AI SDK is consistently the most downloaded of the three. — [PkgPulse](https://www.pkgpulse.com/guides/langchainjs-vs-vercel-ai-sdk-2026); [DEV](https://dev.to/ialijr/top-5-typescript-ai-agent-frameworks-you-should-know-in-2026-139c) (secondary aggregators; verify on npmjs.com)
- Supabase, Firebase and Convex all ship MCP servers or agent skills so that Cursor, Claude Code and Codex can provision projects. — [Appwrite blog](https://appwrite.io/blog/post/best-backend-for-vibe-coding-apps) (vendor-competitor source)

### Inferences
- Supabase is effectively the default backend of the AI-builder ecosystem: Lovable, Bolt and Replit run on it, and coding agents provision it. That brings wide community and agent familiarity, but also makes it the single most common place for vibe-coded misconfigurations (see section 3).

### Gaps
- No reliable npm download or GitHub star numbers for shadcn/ui, Tailwind v4, Next.js or Vite tied to AI builders. The searches returned only setup guides.
- No current Bolt valuation or ARR (latest found: $40M ARR, Feb 2025, which is old). No Convex growth metrics.

## 3. Known production problems with vibe-coded apps, and mitigations

### Takeaway
The dominant real-world failure is broken authorization at the data layer: Supabase tables with RLS missing or misconfigured, reachable with the public anon key. Hardcoded or exposed secrets in JS bundles come next. Independent studies find insecure AI code in about 45% of test tasks. Lock-in and maintainability are real but less quantified.

### Cited Findings
**Security incidents and research**
- CVE-2025-48757 (Lovable): insufficient Supabase RLS in Lovable-generated apps allowed unauthenticated read/write of database tables (versions through 2025-04-15). CVSS 9.3 (critical). Published by NVD 2025-05-30. Credited to researcher Matt Palmer. — [NVD](https://nvd.nist.gov/vuln/detail/CVE-2025-48757)
- Scope as widely reported: of 1,645 Lovable apps scanned, 170 (10.3%) had exposed databases across 303 vulnerable endpoints, leaking emails, payment details and API keys. The root cause was missing RLS policies, not the public anon key itself. — [Superblocks](https://www.superblocks.com/blog/lovable-rls-breach) (secondary; original scan methodology not verified)
- Moltbook (Feb 2026, vibe-coded AI-agent social network): a Supabase key in client JS plus no RLS gave unauthenticated full read/write to the production DB. Exposed: about 1.5M API keys, about 35K emails and 4,060 private DM conversations. Fixed within hours of disclosure. — [Wiz](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys); [Infosecurity Magazine](https://infosecurity-magazine.com/news/moltbook-exposes-user-data-api)
- Escape.tech scanned more than 5,600 public apps built on vibe-coding platforms and found 2,000+ vulnerabilities, 400+ exposed secrets and 175 instances of PII. Secrets were often exposed in JS bundles. — [Escape.tech](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/)
- Invicti generated about 20K LLM apps and found hardcoded secrets recurring, with models reusing the same "common" secrets across apps. — [Invicti](https://www.invicti.com/es/blog/security-labs/security-issues-in-vibe-coded-web-apps-analyzed)
- Veracode 2025 GenAI Code Security Report (Jul 2025; 80 tasks, 100+ LLMs): AI code introduced vulnerabilities in 45% of cases. XSS defence failed in 86% of relevant samples and log injection in 88%. JavaScript fell in the 38 to 45% range and Java above 70%. Security did not improve as models got better at syntax. — [Veracode](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/); [TechRadar](https://www.techradar.com/pro/nearly-half-of-all-code-generated-by-ai-found-to-contain-security-flaws-even-big-llms-affected)
- Only 20% of developers use AI for deploying or operating production systems, and 93% require attribution to trust AI output. — [Stack Overflow Blog 2026](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)

**Vendor lock-in and backend trade-offs**
- Supabase is standard Postgres (portable, any ORM) per the vendor. Firebase's downsides are the Firestore data model, lock-in, pricing at scale and not being open source. Convex runs on a proprietary document DB with TypeScript-defined schemas and functions (agent-friendly but proprietary). — [Supabase](https://supabase.com/solutions/switch-from-convex); [Encore](https://encore.dev/articles/supabase-alternatives); [Encore](https://encore.dev/articles/convex-alternatives)
- In a Convex-published test where Claude Code and Codex built the same app, agents scored 40/40 on Convex and Supabase, while Firebase failed through gaps in its security rules. This is a vendor-biased source. — [Convex Stack](https://stack.convex.dev/codex-vs-claude-code)
- Next.js complaints in State of React 2025 centre on complexity and tight Vercel integration, which is a hosting lock-in concern. — [The Register](https://www.theregister.com/2026/02/17/react_survey_shows_tanstack_gains/)

**Mitigations (drawn from the sources above)**
- Enable RLS on every Supabase table, with explicit policies per operation (select, insert, update, delete). Treat the anon key as public and never ship the service-role key to the client. — [NVD](https://nvd.nist.gov/vuln/detail/CVE-2025-48757); [Wiz](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys)
- Scan built JS bundles and public paths for secrets and `.env` exposure, and use push protection or secret scanning. — [Escape.tech](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/); [GitHub Blog](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- Run SAST/DAST on AI output, because security quality does not track model capability. — [Veracode](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/)

### Inferences
- For a small business site built with AI, the biggest risk is not the framework but any backend that holds user data. A static or marketing site with no database (and form handling through a third-party service) avoids the main failure class almost entirely.
- Prefer Postgres-based backends (Supabase or plain Postgres) over proprietary ones if portability matters. That portability only pays off if RLS and auth are audited.

### Gaps
- Next.js and React framework-level CVEs (for example the 2025 Next.js middleware authorization-bypass CVE and the late-2025 React Server Components RCE) are known to me but were not verified with sources in this session, so they are excluded from the cited findings.
- I found no quantitative data on scalability or maintainability failures of vibe-coded apps (technical debt, rewrite rates). The evidence is anecdotal.
- No Lovable remediation statement was found. Lovable has since added security scanning features, but this is unverified here.

## 4. Which stack choices suit which use cases?

### Takeaway
The survey and incident evidence points to: Astro or Vite-based static sites for marketing pages (highest satisfaction, no backend attack surface); Next.js (or a Vite SPA, or TanStack Start) plus Postgres/Supabase with audited RLS for SaaS dashboards; TypeScript across the board for AI compatibility; and the Vercel AI SDK (most adopted) or Mastra (fastest-growing agent framework) for TS LLM apps, with LangChain/LangGraph when Python or complex graphs are needed.

### Cited Findings
- Marketing and content sites: Astro leads meta-framework satisfaction and Vite has 98% satisfaction. — [State of JS 2025 Awards](https://2025.stateofjs.com/en-US/awards/); [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)
- SaaS dashboards: Next.js is the dominant meta-framework (59% State of JS usage, 80% among React devs), but has low net sentiment. TanStack Query is the most-liked data layer (68% usage, 1% negative), and TanStack Start is rising (15%). — [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025); [The Register](https://www.theregister.com/2026/02/17/react_survey_shows_tanstack_gains/)
- Backend for AI-built apps: Supabase is the de facto default (Lovable, Bolt, Replit, Figma). Postgres is the most-used database (57.9%, Stack Overflow 2026). — [TechCrunch](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/); [Stack Overflow Survey 2026](https://survey.stackoverflow.co/2026/technology)
- Mobile: Firebase ships an MCP server covering Firestore, Auth, Cloud Messaging and Crashlytics (mobile-oriented services), but carries the most lock-in. — [Appwrite blog](https://appwrite.io/blog/post/best-backend-for-vibe-coding-apps); [Encore](https://encore.dev/articles/supabase-alternatives)
- AI/LLM apps: Vercel AI SDK is the most downloaded TS AI library. Mastra (1.0 in Jan 2026) is the fastest-growing TS agent framework. LangChain.js is mid-range. — [PkgPulse](https://www.pkgpulse.com/guides/langchainjs-vs-vercel-ai-sdk-2026); [DEV](https://dev.to/alexcloudstar/ai-agent-frameworks-in-2026-langgraph-vs-mastra-vs-vercel-ai-sdk-vs-openai-agents-sdk-vs-pydantic-539b)
- Python remains the backbone of applied AI work (training, inference, orchestration). — [GitHub Blog](https://github.blog/ai-and-ml/generative-ai/how-ai-is-reshaping-developer-choice-and-octoverse-data-proves-it/)

### Inferences
- For a venue or events marketing site with an enquiry form (like Venuelink's current static HTML plus Web3Forms setup), adding a framework or BaaS buys little and adds attack surface. Astro is the natural upgrade path if componentisation or a CMS is needed later.
- Moving to Next.js plus Supabase is only justified once there are logged-in users or dynamic data (bookings, dashboards), and then RLS auditing is mandatory.

### Gaps
- I found no rigorous comparative data on mobile stacks (React Native/Expo vs Flutter) in AI builders. This was not searched within the tool budget.
- The use-case mapping is partly inference. No source provides a measured "best stack per use case" study.
