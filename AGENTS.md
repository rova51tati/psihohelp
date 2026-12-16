# Project rules
- Use `BrandLogo` and its asset pointer for the public brand so all placements share one identity.
- Keep collective team competencies in `src/data/team.ts` so About and legal pages cannot diverge or duplicate qualifications.
- Preserve existing psychologist booking IDs when changing display names because stored reservations depend on those identifiers.
- Keep real email delivery addresses separate from public contact copy; do not invent or change a verified sender domain as part of a visual rebrand.
- Public booking, contact, results and report endpoints use the body-free shared demo response so bypassing the UI cannot save submissions or send emails.
- Test scoring runs only in React memory and results render locally; do not persist or transmit answers in the demonstrative project.
- Run Vitest with at most two workers; demo-mode tests exercise the shared body-free public response to enforce no persistence or email calls.
- Demo booking pages use the illustrative catalog and generated slots locally, independent of live service prices and reservations, so the demo works without seeded data.
