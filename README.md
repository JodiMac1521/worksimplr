# Work Simplr

Work Simplr is a managed project service for teams that need product testing, data cleanup, or market research without staffing and running the project themselves. The public site explains the service, lets buyers browse example projects, and offers a short scoping call.

## What this repository contains

This repository contains an earlier Work Simplr Next.js and React application, including public pages, a student-facing area, an admin area, and project routes backed by Supabase. The public site and Project Library are deployed separately from this checked-in snapshot. This repository is not an exact mirror of the current deployment. This review branch restores the deployed Project Library; see the [website sync plan](docs/website-sync.md) for the remaining work.

- [Public site](https://worksimplr.vercel.app/)
- [Project Library](https://worksimplr.vercel.app/project-library)
- [Scoping workflow design and trade-offs](https://github.com/JodiMac1521/ai-scoping-agent-product-architecture)

## Local development

From the repository root:

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Use a separate development Supabase project and test data for database-backed features. Configure the variables in `.env.local` from that development project. Do not commit local credentials, production data, or customer records. Review `supabase-setup.sql` before applying it to a disposable development database.

Use `npm run build` to check the production build before proposing application changes.

## Public-site smoke test

Use a signed-out browser at 320, 375 and 390 pixels in portrait, then repeat on desktop. These checks are for the current public deployment, not the local snapshot.

1. Verify the brand, menu and booking button are visible and separately tappable. The narrow header can say “Book 15 min”; the full wording belongs elsewhere on the page.
2. Check that the comparison section wraps without hiding text or scrolling sideways.
3. Verify the illustrative CRM demo and the related U.S. News data collection case read as separate examples.
4. Open the Project Library, choose a category and open an example. Verify the booking button reaches the scheduling page without making an appointment.
