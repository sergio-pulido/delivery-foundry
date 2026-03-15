# Post-generate steps

1. Replace:
   - `{{currency}}`
   - `{{defaultPackName}}`

2. Register billing routes in `src/app.ts`.

3. Keep this module generic until real provider/payment wiring is implemented.

4. Run:
   - typecheck
   - test
   - build
