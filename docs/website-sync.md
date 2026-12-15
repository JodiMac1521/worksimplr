# Public website sync plan

This branch restores the deployed Project Library and the shared header source it uses. The March baseline remains on main. The current homepage and case studies are not part of this specific checkpoint.

1. Recover the complete original homepage and case studies source, styles, and approved public assets from the Vercel source or the deployment checkout. Verify bytes against Vercel's source checksums where available. Do not commit partial files, environment files, secrets, operational records, or production data.
2. Map source changes to the existing Next.js app. Keep API, login, and dashboard changes outside this public-site sync unless separately reviewed.
3. Run a clean build with non-production configuration and test home, case studies and the Library signed out at 320, 375 and 390 pixels and desktop. Verify the booking destination without making an appointment. Review dependency security warnings before any deployment.
4. Review the branch diff. Do not merge or publish it as part of source recovery.

## Project Library verification

The restored source files match Vercel's source digests. A local production build served the same Project Library response bytes as the live site. Full browser interaction testing and full site parity are separate gates.
