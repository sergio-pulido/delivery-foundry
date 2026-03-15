# Post-generate steps

1. Replace:
   - `{{appTitle}}`
   - `{{dashboardTitle}}`
   - `{{workspaceLabel}}`

2. Confirm these routes are reachable:
   - `/`
   - `/dashboard`
   - `/workspace`
   - `/account/profile`
   - `/account/security`
   - `/account/preferences`

3. If a dedicated auth kit exists, wire protected route behavior later without replacing the shell structure.

4. Run:
   - install
   - typecheck
   - build
