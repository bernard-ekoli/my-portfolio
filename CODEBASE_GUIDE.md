# Portfolio Codebase Guide

This guide describes the repository as it is implemented today. It focuses on architectural behavior and trade-offs rather than explaining React, Next.js, TypeScript, or REST fundamentals.

## 1. Application architecture and folder structure

### How it works

The application is a Next.js App Router project using React 18, TypeScript, Tailwind CSS 4, Geist, `next-themes`, Lucide icons, and a collection of Radix-based UI primitives. Pages and most section components are server-rendered; browser-dependent behavior is isolated in client components.

```text
app/                 Root layout, homepage, projects pages, robots and sitemap routes
components/          Site sections, reusable project/resume components, UI primitives
content/             Profile/navigation data and JSON catalogs for projects, skills,
                     experience, and résumés
lib/                 Content validation/accessors, SEO helpers, and class-name utility
types/               TypeScript content model interfaces and unions
public/              Public image assets and résumé PDFs
hooks/, styles/      Additional project support directories
```

Relevant files: [package.json](./package.json), [app/layout.tsx](./app/layout.tsx), [app/page.tsx](./app/page.tsx), [components/](./components/), [content/](./content/), [lib/](./lib/), [types/](./types/), [public/](./public/).

`components/ui/` contains reusable interface primitives, largely built on Radix UI. Feature-level components compose those primitives rather than implementing a separate design system per route. `lib/utils.ts` exports `cn`, which merges conditional class names with Tailwind-aware conflict resolution.

### Why it is structured this way

The App Router provides route-level rendering and metadata APIs. JSON content separates frequently edited portfolio data from component presentation. Small data-access modules centralize filtering and validation. Shared section and card components keep the homepage and projects routes visually consistent.

### Alternatives and trade-offs

- A CMS/database would support non-developer editing and runtime updates, but adds infrastructure, authentication, and failure modes for a mostly static portfolio.
- MDX would make long-form case studies more expressive, but weakens the current uniform JSON schema and data-driven page generation.
- Moving all page components to the client would simplify interactive state placement but increase JavaScript shipped to the browser and give up server rendering for static content.

## 2. Application execution and rendering flow

### How it works

At startup, Next.js loads the root layout, global styles, Geist font variables, metadata, theme provider, page content, and global footer. On `/`, `app/page.tsx` composes the site navigation and ordered sections: Hero, Projects, Expertise, Experience, About, Résumé Centre, and Contact. Project routes use separate App Router page files.

```tsx
<ThemeProvider
  attribute="class"
  defaultTheme="dark"
  enableSystem={false}
  storageKey="portfolio-theme"
>
  {children}
  <SiteFooter />
</ThemeProvider>
```

The root layout is a Server Component by default. It wraps client islands such as `Navigation`, `ThemeToggle`, and `Contact`, while the content-heavy sections stay server-rendered. On a project page, the async route component reads `params`, looks up published content, calls `notFound()` for invalid entries, and returns the case study with project navigation.

Relevant files: [app/layout.tsx](./app/layout.tsx), [app/page.tsx](./app/page.tsx), [app/projects/page.tsx](./app/projects/page.tsx), [app/projects/[slug]/page.tsx](./app/projects/%5Bslug%5D/page.tsx).

### Why it is structured this way

The root layout owns site-wide concerns; route files own route-specific composition and metadata. Server-rendering static content reduces client-side work and keeps the browser bundle focused on actual interactions.

### Alternatives and trade-offs

- A single client-side shell with route-dependent components would centralize transitions but ship more code and complicate server metadata.
- A separate API layer for local JSON content would add network requests and serialization without a current multi-client or dynamic-data requirement.

## 3. JSON-driven content architecture and validation

### How it works

`content/projects.json`, `content/skills.json`, `content/experience.json`, and `content/resumes.json` are imported by server-side utilities. `content/profile.ts` holds the approved, small set of profile copy and links; `content/navigation.ts` defines section labels and IDs. TypeScript interfaces in `types/` describe the expected data shape, while the `lib/` modules expose presentation-oriented accessors.

Project configuration is validated in `lib/projects.ts` as a module is loaded. It checks project object shape, required strings, publish and status fields, project type, technologies, case-study fields, duplicate IDs and slugs, external HTTP(S) URLs, and local public image paths. Images are checked with `existsSync`/`statSync` and path containment checks so a configured path cannot escape `public/`. Invalid or unpublished featured references are warned about and skipped. The homepage reads at most the first three configured IDs, in order; it does not fill vacancies with other projects.

```ts
export function getFeaturedProjects(): Project[] {
  return projectConfig.featuredProjects
    .slice(0, 3)
    .flatMap((id) => {
      const project = projectsById.get(id)
      return project?.published ? [project] : []
    })
}
```

Skills and experience are filtered by `published` and sorted by `displayOrder`. Experience links resolve IDs through the published-project accessor; unavailable IDs are omitted from display. Résumé validation checks supported Lucide icon names, unique IDs, fields, file-name safety, and the invariant that exactly one published résumé is primary. A missing PDF is represented as unavailable so components suppress its view/download actions; it is not silently replaced by another file.

Relevant files: [content/projects.json](./content/projects.json), [content/skills.json](./content/skills.json), [content/experience.json](./content/experience.json), [content/resumes.json](./content/resumes.json), [content/profile.ts](./content/profile.ts), [lib/projects.ts](./lib/projects.ts), [lib/skills.ts](./lib/skills.ts), [lib/experience.ts](./lib/experience.ts), [lib/resumes.ts](./lib/resumes.ts), [types/](./types/).

### Why it is structured this way

The content is small, version-controlled, and deployed with the application. This gives content edits reviewable diffs and lets project pages, filters, cards, résumé actions, and the sitemap share the same source.

### Alternatives and trade-offs

- A runtime schema library such as Zod could reduce handwritten validation and improve error aggregation, but adds a dependency and does not remove the need for domain-specific path and cross-reference rules.
- Generating TypeScript types from JSON Schema could reduce drift between schema and types, but adds generation tooling.
- Current validators run when the data modules are imported; failures surface in the build/server path rather than as an editor form with field-level feedback.

### Validation limitations

Validation strength differs by domain. Project and résumé checks are comparatively thorough. The skills and experience modules use type assertions after partial runtime checks; they do not prove every property represented in the TypeScript interfaces is present and valid. There is also no general JSON Schema shared with external editors. Keep `npm run build` in the content-edit workflow.

## 4. Dynamic routing and static page generation

### How it works

`app/projects/[slug]/page.tsx` exports `generateStaticParams()` from the published project collection. That gives the production build the known case-study paths. `generateMetadata()` derives titles, descriptions, canonical URLs, and social metadata from the matching JSON entry. The page also performs a published-only lookup and invokes `notFound()` when there is no match.

Previous/next links are computed from the published project array, with wrap-around at either end. New published JSON entries therefore enter the static route set and navigation on the next build, without a React component edit.

The `/projects` page derives category and status options from published data. Its native GET form stores filter selections in the URL query string (`category` and `status`), making filters refreshable and shareable. The route consumes async `searchParams`, so it is rendered dynamically rather than as one fixed static response.

Relevant files: [app/projects/[slug]/page.tsx](./app/projects/%5Bslug%5D/page.tsx), [app/projects/page.tsx](./app/projects/page.tsx), [components/projects/project-navigation.tsx](./components/projects/project-navigation.tsx), [lib/projects.ts](./lib/projects.ts).

### Why it is structured this way

Case studies are known at build time and are good static-generation candidates. Query-string filtering is simple, bookmarkable, and works without a client-side filtering framework.

### Alternatives and trade-offs

- `dynamicParams = false` could make the set of supported slugs explicitly build-time-only. The current page instead has an explicit `notFound()` guard for unknown or unpublished content.
- A client-side filter could update cards without navigation, but would add hydration/state code and make the query string synchronization another concern.
- A database-backed route would support runtime project edits, at the cost of a data service and runtime availability.

## 5. Server versus client component decisions

### How it works

Most section components (`Hero`, `Projects`, `Expertise`, `Experience`, `About`, and `ResumeCentre`) are server components. They import static content and render HTML without local interactive state. The navigation is client-side because it tracks active sections with `IntersectionObserver`, opens/closes the mobile menu, handles Escape, and includes the theme toggle. `Contact` is client-side because it manages input state and invokes EmailJS in the browser. `ThemeProvider` is a client wrapper required by `next-themes`.

The case-study and projects pages are server components; filters submit as standard HTML GET forms, not React state.

Relevant files: [components/navigation.tsx](./components/navigation.tsx), [components/contact.tsx](./components/contact.tsx), [components/theme-provider.tsx](./components/theme-provider.tsx), [components/hero.tsx](./components/hero.tsx), [components/sections/](./components/sections/), [app/projects/](./app/projects/).

### Why it is structured this way

The `"use client"` boundary is kept near browser APIs and event-driven behavior. Static content and filtering can execute/render on the server, limiting client JavaScript and reducing state duplication.

### Alternatives and trade-offs

- A client-side project filter could offer immediate filtering but would hydrate the project collection and require explicit state/URL handling.
- A server action could handle contact submissions without browser-side service credentials, but would require a backend delivery path and server-side abuse controls.
- Putting the theme provider at a narrower subtree could reduce provider scope, but theme state is a site-wide concern.

## 6. Theme management and persistence

### How it works

`next-themes` is configured in the root layout to attach the selected theme as a class on `<html>`, default to dark, ignore the operating-system preference, disable transition effects during a theme switch, and persist the setting under `portfolio-theme`. `ThemeToggle` reads `resolvedTheme`, switches between light and dark, and renders a Sun/Moon icon and an action-oriented accessible name.

The theme tokens live in `app/globals.css`: light values are declared in `:root`, while the `.dark` class overrides semantic CSS custom properties such as `--background`, `--foreground`, `--card`, `--border`, and `--primary`. Tailwind's custom dark variant and CSS-variable-backed utility aliases allow shared components to use semantic classes such as `bg-background` and `text-foreground`.

```css
:root { color-scheme: light; --background: #fafafa; --foreground: #18181b; }
.dark { color-scheme: dark; --background: #09090b; --foreground: #fafafa; }
```

Relevant files: [components/theme-provider.tsx](./components/theme-provider.tsx), [components/theme-toggle.tsx](./components/theme-toggle.tsx), [app/globals.css](./app/globals.css), [app/layout.tsx](./app/layout.tsx).

### Why it is structured this way

Semantic tokens avoid duplicating light/dark styling in every component. Persisting the choice gives stable repeat visits; `enableSystem={false}` makes the requested dark-by-default behavior deterministic.

### Alternatives and trade-offs

- CSS `prefers-color-scheme` would follow the OS and remove explicit persistence, but gives users less independent control.
- A custom inline bootstrap script or cookie-backed server theme could avoid the initial theme-class correction, but requires additional hydration/security handling. `next-themes` owns that behavior here.
- Storing preference in a cookie would make it available to server rendering, but requires cookie parsing and a different persistence contract.

## 7. Contact form, EmailJS, and error handling

### How it works

`components/contact.tsx` maintains controlled field state, validation messages, loading state, a honeypot value, and an accessible status message. It trims values, validates email shape, applies per-field length limits, and requires a minimum message length. A ref prevents duplicate submissions in the same mounted form before React state updates.

On submission, the component checks the `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` values, then calls `emailjs.send()` with name, email, subject, and message. A successful 2xx result clears the form and announces success. Missing configuration, honeypot activation, a non-2xx response, or a rejected request produces an error message and a direct email fallback.

```ts
const result = await emailjs.send(serviceId, templateId, {
  name: formData.name.trim(),
  email: formData.email.trim(),
  subject: formData.subject.trim(),
  message: formData.message.trim(),
}, { publicKey })
```

Relevant files: [components/contact.tsx](./components/contact.tsx), [.env.example](./.env.example), [content/profile.ts](./content/profile.ts), [next.config.mjs](./next.config.mjs).

### Why it is structured this way

EmailJS avoids a custom mail API/server for this small static portfolio. The public identifiers are intended for browser use, and configuration absence has a user-visible fallback instead of a broken or success-shaped submission.

### Security and reliability limitations

- `NEXT_PUBLIC_*` values are exposed in browser bundles. They must not contain private credentials.
- Validation and honeypots are client-side controls and can be bypassed. The duplicate-submit ref is local to one component instance and is not a distributed rate limiter.
- EmailJS is an external processor for submitted contact details. Its allowed origins and usage limits need configuration in the provider dashboard.
- The UI catches send failures and provides a generic message, but there is no server-side delivery log, retry queue, or durable submission record.

### Alternatives and trade-offs

A server endpoint or server action with a private mail provider credential would hide that credential and permit server-side rate limiting, but introduces server operation, secret management, and abuse-protection responsibilities. A third-party form endpoint is another low-ops option, with the same external data-processing consideration.

## 8. SEO, metadata, sitemap, and structured data

### How it works

`lib/seo.ts` centralizes metadata generation: title, description, canonical URL (when configured), Open Graph fields, Twitter card metadata, and a default portrait image. Route-specific metadata is supplied by the homepage layout, projects index, and dynamic case-study `generateMetadata()`.

`lib/site-url.ts` validates `SITE_URL` as a production HTTPS origin with no credentials, path, query, or fragment. `app/sitemap.ts` emits the homepage, projects index, and each published project case-study URL only when `SITE_URL` exists. `app/robots.ts` allows crawling and includes the sitemap reference only when a configured origin is available.

`components/seo/structured-data.tsx` emits Person and WebSite JSON-LD on the homepage and CreativeWork JSON-LD on a case study. The JSON serializer escapes `<` as `\\u003c` before inserting JSON-LD into a script element.

```ts
const siteUrl = getSiteUrl()
if (!siteUrl) return []
```

Relevant files: [lib/seo.ts](./lib/seo.ts), [lib/site-url.ts](./lib/site-url.ts), [app/layout.tsx](./app/layout.tsx), [app/projects/page.tsx](./app/projects/page.tsx), [app/projects/[slug]/page.tsx](./app/projects/%5Bslug%5D/page.tsx), [app/sitemap.ts](./app/sitemap.ts), [app/robots.ts](./app/robots.ts), [components/seo/structured-data.tsx](./components/seo/structured-data.tsx).

### Why it is structured this way

One validated site origin prevents canonical and sitemap URLs from drifting across routes or accidentally using a development host. Structured data and sitemap entries reuse the same published project collection as the UI.

### Alternatives and trade-offs

- A hard-coded domain is simpler, but can silently become incorrect across preview and production deployments.
- Next.js file-based metadata routes could be replaced by static files, but static files cannot derive case-study entries from JSON.
- A dedicated SEO library could model more metadata types, but current requirements fit the framework's Metadata API.

## 9. Security implementations and limitations

### How it works

`next.config.mjs` applies global response headers: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, and a Content Security Policy. The CSP limits default resources to same-origin, permits the EmailJS API for connections, allows inline scripts/styles needed by the current Next.js application, and forbids objects and framing. Project external URLs are checked for HTTP(S) schemes. Project image paths and résumé PDF paths are constrained under their expected `public/` directories.

The contact form trims and bounds its fields and communicates that submissions are sent through EmailJS. `.gitignore` excludes local environment files; `.env.example` contains variable names without secret values. Public static files, including PDFs, are served directly from `public/`.

### Why it is structured this way

Headers provide baseline browser hardening without adding a middleware layer. Path and URL checks protect content configuration from accidentally generating unsafe links or escaping the static asset directories.

### Limitations and future improvements

- `unsafe-inline` in CSP weakens script/style restrictions. A nonce/hash-based CSP would be stricter but requires coordinating nonces with Next.js rendering and any inline code.
- The EmailJS integration has no server-side rate limit or authoritative honeypot validation. Use provider-level origin restrictions and usage controls; consider a server-mediated endpoint if abuse becomes material.
- A public asset cannot be made private by setting a JSON `published` flag. Any PDF or image under `public/` is fetchable by path.
- Response security headers do not replace dependency updates, content review, or deployment secret hygiene.
- External URLs are constrained by scheme, not by an allowlist of hostnames; that is acceptable for editable portfolio links but would be insufficient for a trust-boundary-sensitive redirect feature.

Relevant files: [next.config.mjs](./next.config.mjs), [.gitignore](./.gitignore), [.env.example](./.env.example), [lib/projects.ts](./lib/projects.ts), [lib/resumes.ts](./lib/resumes.ts), [components/contact.tsx](./components/contact.tsx).

## 10. Performance optimization techniques

### How it works

Static content sections render on the server. Published case studies use static params, allowing the build to pre-render known slugs. The portrait and project imagery use `next/image`; the portrait is marked `priority`, has responsive `sizes`, and uses `fill` inside an aspect-ratio container. Project previews use responsive `sizes` and render a lightweight placeholder when there is no image. `next.config.mjs` enables WebP output.

Client-side JavaScript is concentrated in navigation/theme and contact interactions. The projects filter uses a GET form rather than hydrating a client-side filter model.

### Why it is structured this way

The portfolio content changes infrequently and does not need client fetching. Optimized responsive images and static HTML reduce work on the initial visit while preserving useful browser-native navigation.

### Alternatives and trade-offs

- Lazy loading every image would reduce initial transfer, but the above-the-fold portrait is a reasonable eager/priority candidate.
- A client-side route transition/filter library could create more immediate interactions but increases code and state complexity.
- A CDN/image service could add transformations and caching controls, but adds external infrastructure beyond Next's built-in image optimizer.

### Potential performance improvements

Audit installed dependencies and retained UI primitives for actual imports before removing anything. Measure production routes with Lighthouse/Web Vitals in a deployment environment; do not infer performance from build success alone. Add caching or revalidation only if content moves to a runtime data source.

Relevant files: [components/hero.tsx](./components/hero.tsx), [components/projects/project-preview.tsx](./components/projects/project-preview.tsx), [components/projects/project-gallery.tsx](./components/projects/project-gallery.tsx), [next.config.mjs](./next.config.mjs), [app/projects/[slug]/page.tsx](./app/projects/%5Bslug%5D/page.tsx).

## 11. Important architectural decisions and trade-offs

| Decision | Benefit | Cost / trade-off |
|---|---|---|
| Version-controlled JSON content | One editable source for cards, routes, filters, and sitemap | Content schema changes require code review and a rebuild |
| Static case-study generation | Fast, crawlable known routes with no database dependency | New/changed content needs a production build and deploy |
| Dynamic `/projects` query filters | Native forms, shareable URLs, low client JavaScript | Filter submissions navigate/re-render the route |
| Server components by default | Smaller interactive client surface | Browser-only behavior must be isolated behind client boundaries |
| EmailJS in the browser | No custom mail server to operate | Public config, third-party processing, no server-side rate limiting |
| `next-themes` with local persistence | User choice survives visits and tokens support both themes | Initial rendering depends on client theme resolution |
| Public static PDFs in `public/resumes/` | Native browser PDF viewing and simple downloads | Files are publicly addressable regardless of UI visibility |
| Central `SITE_URL` validation | Consistent canonical, sitemap, and JSON-LD origins | SEO absolute URLs are absent until deployment config is supplied |
| Handwritten runtime validators | No schema-library dependency; useful domain-specific checks | Repeated checks can drift from interfaces; coverage differs by content type |

Important references: [lib/projects.ts](./lib/projects.ts), [lib/resumes.ts](./lib/resumes.ts), [lib/site-url.ts](./lib/site-url.ts), [components/contact.tsx](./components/contact.tsx), [app/projects/[slug]/page.tsx](./app/projects/%5Bslug%5D/page.tsx), [next.config.mjs](./next.config.mjs).

## 12. Potential weaknesses and future improvements

1. **Unify runtime validation.** Adopt a schema definition (or a small shared validation layer) for projects, skills, experience, and résumés. Ensure TypeScript types are inferred from the same source or add checks for every interface field.
2. **Validate cross-references and semantics.** Validate experience project IDs and duplicates; optionally validate slug format and featured ID duplication. Current display code safely omits unavailable experience project links, but does not report those references during validation.
3. **Strengthen contact abuse controls if needed.** Move delivery behind a server endpoint with validation, rate limiting, and protected provider credentials, or keep EmailJS and enforce dashboard origin/usage controls.
4. **Review CSP strictness.** Test whether inline allowances can be removed or replaced with a nonce strategy for the deployed Next.js version.
5. **Add automated tests.** `package.json` currently defines dev/build/start/lint but no test script. Focused tests could cover JSON invariants, published/featured filtering, route 404s, missing résumé files, contact validation, and theme toggling.
6. **Measure deployed behavior.** Add a repeatable Lighthouse/Web Vitals workflow and test real production headers, canonical origins, image delivery, keyboard flows, and email delivery configuration.
7. **Inventory dependencies/assets.** The repository contains many UI primitives, hooks/styles directories, and public assets. Confirm actual imports/references before removing dependencies or files; avoid speculative cleanup.
8. **Improve content editing feedback.** A schema validator can aggregate errors with JSON paths rather than failing on the first invalid record.
9. **Consider content scale.** If the project collection grows substantially, split long case-study narratives into MDX or structured files while retaining a generated index and validating public metadata separately.

## Technical interview questions

Questions progress from intermediate to advanced. The answer key is intentionally separated below; read the questions first if using this as a self-test.

1. **Intermediate:** Trace a homepage request from the App Router entry point through the root layout and section components. Which components execute on the server, and where does the client boundary begin?
2. **Intermediate:** Why are project descriptions in JSON while the owner’s profile copy is in a typed TypeScript module? What consistency risks does this split create?
3. **Intermediate:** Explain how `getFeaturedProjects()` preserves configured order and why it may return fewer than three cards even if more projects are published.
4. **Intermediate:** Which project configuration errors fail loading/building, and which featured-reference problems only produce a warning?
5. **Intermediate:** How does the project image validator prevent a content entry from escaping the `public/` directory?
6. **Intermediate:** Why does `/projects` use query parameters and a GET form instead of a client-side filter component? What does that imply for rendering?
7. **Intermediate:** How does `generateStaticParams()` interact with `notFound()` for the case-study route? What happens after a new published project is added?
8. **Intermediate:** How are previous and next case studies selected, and what edge case does the current wrap-around logic handle?
9. **Intermediate:** Identify the browser APIs and state that justify `Navigation` being a Client Component. What would be lost if the entire site were moved to the client?
10. **Intermediate:** Describe how `next-themes` stores the theme and how semantic tokens let components remain theme-agnostic.
11. **Intermediate:** Explain the duplicate-submission guard in the contact form. Why is it not equivalent to server-side idempotency or rate limiting?
12. **Intermediate:** What data is sent to EmailJS, and why are the configured EmailJS identifiers not treated as server secrets?
13. **Advanced:** Compare the runtime validation depth in `lib/projects.ts`, `lib/skills.ts`, `lib/experience.ts`, and `lib/resumes.ts`. Where can TypeScript assertions create false confidence?
14. **Advanced:** Why can a résumé have `published: false` in JSON yet still be fetched by URL? What would be required to make the document private?
15. **Advanced:** Describe how `SITE_URL` affects canonical metadata, Open Graph/Twitter image URLs, sitemap output, robots output, and JSON-LD.
16. **Advanced:** What risk is reduced by escaping `<` in JSON-LD serialization, and what security controls still apply to that script?
17. **Advanced:** Explain the intent and limitation of the current CSP, especially its inline allowances and the EmailJS `connect-src` exception.
18. **Advanced:** Which routes are pre-rendered and which route depends on request query state? How would you change the design if filters needed live updates without navigation?
19. **Advanced:** Propose a testing strategy for content configuration that catches schema drift, broken image paths, bad featured IDs, unknown slugs, and missing PDFs without coupling tests to component implementation.
20. **Advanced:** If the portfolio moved from JSON files to a remote CMS, which boundaries would you preserve, and how would caching, validation, build-time route generation, and failure handling change?

## Answer key

1. `app/page.tsx` composes the page. `app/layout.tsx` provides global styles/fonts, metadata, `ThemeProvider`, and `SiteFooter`. Most sections are server components. `Navigation` and `Contact` are client components; `ThemeToggle` and `ThemeProvider` also require a client boundary.
2. Project/skill/experience/résumé collections have repeated structured records and benefit from JSON editing. Profile copy is small and statically typed in `content/profile.ts`. The split can duplicate facts or drift if the same fact is represented in both profile and project/experience JSON.
3. It iterates the configured ID array, takes only its first three entries, then resolves each ID to a published project. Missing/unpublished IDs are removed and no other project is substituted.
4. Malformed project fields, duplicate IDs/slugs, unsupported project or technology statuses/types, invalid external URL schemes, invalid image references, and malformed case-study sections throw. Featured IDs that are missing or point to unpublished projects emit `console.warn` and are skipped.
5. It resolves the configured path against the absolute public directory, derives a relative path, rejects parent traversal/absolute escape, then requires the target to exist and be a file.
6. GET provides refreshable/shareable filters without client state or JavaScript. Reading `searchParams` makes the route depend on the request query, so it is dynamically rendered.
7. Published project slugs become build-time params. The page still performs a published-only lookup and calls `notFound()` if the slug is unknown/unpublished. Adding a published JSON entry makes its route available after a new build.
8. It indexes the published array and selects adjacent entries modulo the collection length. Modulo arithmetic wraps from first to last and last to first; the current data set has multiple projects.
9. `Navigation` uses pathname state, React state/effects, `IntersectionObserver`, `window` keyboard events, and focus management. Moving all content client-side would add hydration and JavaScript for static copy and remove much of the server-rendering benefit.
10. `next-themes` applies a class to `<html>` and persists it in local storage under `portfolio-theme`. CSS variables change under `.dark`; components consume semantic Tailwind tokens rather than hardcoding light/dark values.
11. A `useRef` lock is set before awaiting EmailJS and released in `finally`, preventing repeated submits from the same component instance while the request is pending. It is not authoritative across tabs, users, servers, or malicious clients and does not deduplicate provider-side processing.
12. The trimmed name, email, subject, and message are sent with configured service/template identifiers and the public key. `NEXT_PUBLIC_*` values are included in client code by design and cannot be treated as confidential credentials.
13. Projects and résumés have comparatively extensive guards before asserting typed configuration. Skills and experience validate selected fields, then cast a generic object/config to the interface; omitted or incorrectly typed unvalidated fields may pass runtime checks while appearing safe to the compiler.
14. `public/` is served as a static public directory independently of whether a UI component links to the file. Private documents need protected storage and access control, such as authenticated server delivery or private object storage with authorized links. A `published` flag is not access control.
15. A valid HTTPS origin enables absolute canonical URLs, social image URLs, sitemap entries, the robots sitemap URL, and absolute profile/project JSON-LD URLs. When unset, those absolute URLs are omitted and the sitemap is empty.
16. Escaping `<` prevents a JSON string containing a script-closing sequence from terminating the JSON-LD script element. The script still relies on correct serialization and CSP; structured data should not be built by concatenating untrusted raw HTML.
17. The CSP constrains resource origins and blocks objects/framing, while allowing EmailJS connections. `unsafe-inline` for scripts/styles weakens injection defenses; a nonce/hash approach would be stricter but must be integrated and tested with Next’s inline runtime behavior.
18. Case-study pages are generated from published projects; `/projects` is dynamic because it consumes query parameters. Live filtering could use a small client component with controlled filters and URL synchronization, at the cost of client state/hydration and more test cases.
19. Test the data-access functions against fixtures for invalid entries and expected filtered ordering; test referenced images/PDF paths against a temporary or known public fixture; test generated route params and an unknown slug response; add a build-level validation check. Keep presentation assertions limited to user-visible contracts.
20. Preserve the data-access interface and typed domain models, but replace static imports with a server-only CMS client. Decide whether routes are built from CMS data or rendered on demand; add cache tags/revalidation or explicit fetch caching; validate responses at the boundary; define fallback behavior for CMS outages; and avoid turning the client-side bundle into a CMS credential/data transport.
