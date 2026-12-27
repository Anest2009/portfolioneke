# Anest Petollari — Portfolio

Anest’s portfolio includes Home, Projects, Design Work, Experience, and Contact in a layout inspired by samworks.vercel.app.

## Run and verify

```sh
npm install
npm run dev
npm run check
npm run build
```

## Content

- `src/data/portfolio.ts`: work experience, recent products, skills, and certifications from the original portfolio.
- `src/data/reference.ts`: project card presentation and technology links for Anest.
- Projects include MEGAFONI, SANAMY, Energy Demand Forecasting, Kohela, ArtCoffe, and Nano Chat.
- `src/pages/DesignWork.tsx` lists the illustrated footers and website concepts in the gallery.
- Rove (`/design-work/rove`) and Valle (`/design-work/valle`) open as standalone travel concepts. Rove saves trips in local storage. Prices and itineraries are illustrative.
- Education is preserved from the original portfolio.
- Contact links point to Anest’s GitHub, LinkedIn, email, and Google Calendar booking page.
- GitHub activity is a snapshot for Anest2009, fetched November 9, 2026 from https://github-contributions-api.jogruber.de/v4/Anest2009?y=last. The chart displays its date; it does not refresh automatically.
- The contact form opens a draft to anestpetollari44@gmail.com in the visitor’s mail app. Direct server-side email delivery is not configured.
- No view count or third-party testimonials are presented as Anest’s.

The rendering check covers routes, personal identity, projects, the design gallery, experience, certifications, navigation, form requirements, images, fonts, and activity. Vercel deploys the `main` branch to https://anestpetollari.vercel.app.

## Travel photography

The photos in `public/travel` are from Unsplash.

- Rove features [@fabiomontello](https://unsplash.com/photos/pagoda-with-mount-fuji-and-cherry-blossoms-Y0A9rXbn4x0), [@mehdi_el_marouazi](https://unsplash.com/photos/people-riding-camels-across-vast-sand-dunes-in-the-desert-AGA5j_XKXfw), [@simonsez](https://unsplash.com/photos/a-beach-with-a-bunch-of-boats-in-the-water-EJLwV5mwaSs), [@tronle_sg](https://unsplash.com/photos/aerial-photography-of-houses-on-green-hill-aAn-_iTks4E), [@timgarifov](https://unsplash.com/photos/hot-air-balloons-on-the-sky-during-daytime-p2RbLnqWPVY), [@luk10](https://unsplash.com/photos/waterfalls-on-green-grass-covered-mountain-during-daytime-54Pfu4EK4pc), [@julianphoto](https://unsplash.com/photos/aerial-view-of-boats-on-sea-during-daytime-d-0aXM8cm6o) and [@ziechedelic](https://unsplash.com/photos/a-field-of-grass-with-a-row-of-trees-on-top-of-it-0CaHnK7PVCo).
- Valle features [@okcode_es](https://unsplash.com/photos/village-nestled-in-green-valley-below-jagged-mountain-peaks-Fbel32cRj9k), [@malcoo](https://unsplash.com/photos/brown-wooden-house-on-green-grass-field-near-brown-rocky-mountain-during-daytime-NgIE_FF0vMY), [@trancepole](https://unsplash.com/photos/brown-wooden-house-beside-body-of-water-overlooking-rocky-mountain-during-daytime-v5ehDfMpUyA) and [@danielakokina](https://unsplash.com/photos/seceda-mountains-in-ortisei-italy-hOhlYhAiizc).
