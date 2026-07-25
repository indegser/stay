# Stay Agent Guide

For non-trivial work:

1. Read `tasks/lessons.md`.
2. Inspect the relevant code and `docs/ui-contract.md`.
3. Keep a short checklist in `tasks/todo.md`.
4. Make scoped changes and verify with `pnpm run lint` and `pnpm run build`.
5. Record the result in `tasks/todo.md`.

## Product boundaries

- Stay has its own repository, data model, deployment, storage, and automation.
- Public places require a traceable source; the initial product is centered on
  accommodations introduced in YouTube videos.
- Do not introduce restaurant-specific naming or schema from Tastyroad.

## Interface family

- Tastyroad is the current visual reference.
- Follow `docs/ui-contract.md` for shared style and UX.
- Keep domain-specific fields separate instead of forcing restaurants and
  accommodations into one generic model.
