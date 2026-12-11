# Project architecture

- Keep profile-entry recommendation copy and pet associations in `src/config/profileRecommendations.ts`, separate from animal metadata and match rankings, so personalized messages do not change the catalog.
- Use the existing Radix dialog for recommendation popups, with selection and contact navigation owned by `src/pages/Index.tsx`, to preserve the existing results and adoption flow.
- Keep Vitest tests beside the module they cover, with shared browser stubs in `src/test/setup.ts`.