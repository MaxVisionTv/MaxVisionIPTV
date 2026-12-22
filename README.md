# Max Vision USA

Website for TV mounting, streaming device setup and home theater installation. Built with Next.js (JSX) and Tailwind CSS. There is no backend: every form and button opens WhatsApp with a message filled in.

## Run it

    npm install
    npm run dev

Open http://localhost:3000. For production: `npm run build`, then `npm start`.

## Before launch

1. `lib/site.js`: check the WhatsApp number and email (copied from maxvisiontv.au), then add phone, service area and hours. Anything left as `null` is hidden.
2. `lib/services.js` (single jobs) , `lib/packages.js` (Sports, Films, Series setups) and `lib/plans.js` (3/4/5 device plans): prices, times and visit counts are placeholders. Replace them with real ones.
3. Set `NEXT_PUBLIC_SITE_URL` to the live address (see `.env.example`).

Questions are in `lib/faqs.js` and the installation steps in `lib/installation.js`.
