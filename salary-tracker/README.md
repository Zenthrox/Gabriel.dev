# Private Work & Salary Tracker

Standalone Vercel application for the administrator-only attendance and salary utility.

- Root route opens the administrator sign-in page.
- `/salary` is protected by a Vercel proxy and a server-side Supabase session check.
- Sign-in is restricted to the configured administrator email.
- Session cookies are HttpOnly, Secure, SameSite=Lax and short-lived.
- Attendance records and settings remain in this browser's local storage; this app does not currently sync records to a database.
- Salary figures are estimates only; configured SSNIT is subtracted, while PAYE and Tier 2 are not included.

Do not add passwords, access tokens, or service-role keys to this repository. The Supabase publishable key is intended for browser use and does not grant admin access by itself.
