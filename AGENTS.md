# Memory

## Project Overview

See @README.md for project overview and @package.json for available npm/pnpm commands for this project.

# Core Principles

1. Never break existing functionality.
2. Prefer modification over replacement.
3. Keep components small and composable.
4. Follow existing code style.
5. Avoid unnecessary dependencies.
6. Always preserve TypeScript compatibility.
7. Mobile-first UI.

---

# Development Workflow

Before writing code:

1. Read relevant files.
2. Understand current architecture.
3. Create implementation plan.
4. Validate plan.
5. Write code.
6. Run validation.
7. Refactor only if necessary.

---

# File Modification Rules

## Allowed

- Add new components
- Add new hooks
- Add new utilities
- Extend existing types

## Avoid

- Massive rewrites
- Renaming existing APIs
- Breaking schema changes

---

# UI/UX Rules

Use:

- Consistent spacing
- Accessible forms
- Loading states
- Error states
- Empty states

Every new feature must support:

- Desktop
- Tablet
- Mobile

---

# State Management Rules

Prefer:

1. Local State
2. Context
3. React Query

Avoid:

- Prop drilling > 3 levels
- Duplicate state

---

# Supabase Rules

Always:

- Use RLS
- Use typed queries
- Handle errors

Never:

- Expose service role key
- Skip auth validation

---

# Component Structure

Example:

src/
├─ components/
├─ features/
├─ hooks/
├─ lib/
├─ services/
├─ types/
├─ utils/

---

# Feature Development Process

For every feature:

1. Create plan
2. Create data model
3. Create UI
4. Create business logic
5. Add validation
6. Add tests
7. Add documentation

---

# Definition of Done

A feature is complete when:

- Code builds successfully
- No lint errors
- No console errors
- Mobile responsive
- Supabase compatible
- Documentation updated
- Feature tested manually
