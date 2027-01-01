# LINK Dashboard

A responsive, single-admin LINK application launcher built with Next.js. It uses the original supplied LINK logo unchanged and the supplied ocean sunrise background.

## Features
- Email/password login with a signed, HTTP-only session cookie (12-hour expiry).
- Four initial portal shortcuts: Emails, Q.I.R.P, F.L.A.M and POS.
- Portal cards navigate in the same browser tab after an animated wobble/expansion transition.
- Add custom portals. Custom portal entries are saved in that browser's local storage.
- Responsive layout and reduced-motion support.

## Run locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set all three values.
4. Run `npm run dev` and open http://localhost:3000.

## Dependency security update
- Next.js and eslint-config-next are both pinned to 15.5.31.
- This project archive does not include a package-lock.json. Vercel will resolve dependencies from package.json during installation.

## Deploy with GitHub and Vercel
1. Create a new GitHub repository named `LINK-Dashboard` (or `LINK-DASHBOARD`).
2. Upload/push the contents of this folder to the repository root.
3. In Vercel, import the GitHub repository. Framework preset should be Next.js.
4. In Vercel Project Settings → Environment Variables, add:
   - `ADMIN_EMAIL`: the email address used to sign in.
   - `ADMIN_PASSWORD`: a long, unique password.
   - `SESSION_SECRET`: a random secret of at least 32 characters.
5. Redeploy after adding environment variables.

Do not commit `.env.local` or publish your password. The dashboard's login protects this dashboard only. It does not automatically sign you into the linked portal applications. The custom portal list is currently stored per browser/device, not shared across devices.

## Important notes
- Existing portal destinations are configured in `components/Dashboard.tsx`.
- The original logo file is `public/link-logo-original.jpeg` and is intentionally used as supplied without editing.
- Background image is `public/ocean-sunrise.png`.
