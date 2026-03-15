# Post-generate steps

1. Replace all template variables:
   - `{{projectName}}`
   - `{{packageScope}}`
   - `{{packageManager}}`
   - `{{defaultPortWeb}}`
   - `{{defaultPortApi}}`

2. Confirm root scripts exist:
   - `dev`
   - `build`
   - `test`
   - `typecheck`
   - `check`
   - `verify`

3. If the target blueprint is frontend-only or api-only, remove unused root app commands if desired.

4. Run:
   - install
   - typecheck
   - build
