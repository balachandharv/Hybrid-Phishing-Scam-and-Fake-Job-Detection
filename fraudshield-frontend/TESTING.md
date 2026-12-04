# FraudShield Testing Guide & Checklists

## 1. Automated Verification Commands

Run inside `fraudshield-frontend/`:

```bash
npm run lint          # ESLint check across JS/JSX files
npm test              # Vitest + React Testing Library unit & contract tests
npm run build         # Production Vite bundle check
npm run format:check  # Prettier formatting check
```

## 2. Phase 1 Manual Verification Checklist

1. Start the dev server: `npm run dev` and open `http://localhost:5173`.
2. Open browser DevTools -> Console & Network:
   - Verify zero console errors or React warnings.
   - Confirm no requests go to `fonts.googleapis.com` (Inter loads locally via `@fontsource/inter`).
3. Verify the **Demo mode** banner appears at the top (`VITE_API_MODE=mock`).
4. Test keyboard navigation (`Tab` / `Shift+Tab`):
   - Press `Tab` once at the top of the page to confirm the `"Skip to main content"` link becomes visible with a cyan outline.
   - Tab across header navigation links (`Foundation`, `403 Check`) and verify visible `2px` cyan focus rings.
5. Click `403 Check` to confirm `/403` renders `403 • Access Restricted` and returns cleanly to `/`.
6. Visit an invalid URL such as `http://localhost:5173/missing-page` and verify `404 • Not Found` renders cleanly.
7. Check responsive layout at `320px`, `768px`, `1024px`, and `1440px` widths with zero horizontal page scroll.
