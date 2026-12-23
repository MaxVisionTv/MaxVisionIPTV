# Max Vision

Website and admin dashboard. Built with Next.js (JSX), Tailwind CSS, Supabase (words, sign-in) and ImageKit (pictures).

## Set it up

1. Copy `.env.example` to `.env` and fill in the keys.
2. `npm install`
3. `npm run db:migrate` makes the tables.
4. `npm run db:seed` fills them with the original words and pictures. It never overwrites changes made in the admin.
5. `npm run admin` makes the admin's sign-in and writes it to `.env`.
6. `npm run dev`, then open http://localhost:3000 and http://localhost:3000/admin.

To set a new admin password from here, change `ADMIN_PASSWORD` in `.env` and run `npm run admin` again.

## Hosting

Add every key from `.env.example` except `Direct_connection_str`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`: only the scripts use those. Set `NEXT_PUBLIC_SITE_URL` to the live address.

## Adding an editable field

Add it to `lib/content/schema.js` with a value in `lib/content/defaults.js`, then use it on the page. The admin form, the checks on save and the search follow by themselves.
