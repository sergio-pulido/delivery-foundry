# Post-generate steps

1. Replace:
   - `{{projectName}}`
   - `{{packageScope}}`
   - `{{apiTitle}}`
   - `{{defaultPortApi}}`

2. Ensure the API package is included in the root workspace.

3. Run:
   - install
   - typecheck
   - test
   - build

4. Keep health and env validation stable even as domain modules grow.
