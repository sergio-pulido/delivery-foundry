# Feature / System Spec

## 1. Metadata
- Title: Invite organization members
- ID: SPEC-001
- Author: Engineering
- Date: 2026-03-15
- Status: Approved
- Project type: web-app + api-service
- Maturity target: L2
- Owner: Platform
- Reviewers: Product, Security

## 2. Problem
Admins cannot invite new users without manual database work.

## 3. Desired outcome
Org admins can send invitations safely through the product UI.

## 4. Scope
### In scope
- invite form
- backend invite endpoint
- email send job
### Out of scope
- SCIM
- bulk CSV import

## 10. Verification plan
### Tests
- integration test for invite creation
- integration test for org boundary
- E2E for invite flow
