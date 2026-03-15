# Post-generate steps

1. Replace:
   - `{{projectName}}`
   - `{{packageScope}}`
   - `{{appTitle}}`
   - `{{appDescription}}`
   - `{{defaultLocale}}`

2. Ensure app package is linked into the root workspace.

3. Run:
   - install
   - typecheck
   - build

4. If shell or auth kits are added later, extend route groups rather than replacing core structure.
