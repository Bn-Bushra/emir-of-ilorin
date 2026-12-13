# Emir of Ilorin

An independent website about Ibrahim Sulu-Gambari, eleventh Emir of Ilorin, and the Ilorin Emirate. The layout is modelled on peterobi.online.

Live: https://bn-bushra.github.io/emir-of-ilorin/

- `node build.mjs` writes the site to `dist/`. It needs no packages. An entry without a source, or a picture without a credit, stops the build.
- `src/content.mjs` holds his life, offices, questions and sources. `src/reign.mjs` holds the years, visits, openings, turbanings, council, Baloguns and associations.
- `src/photos.json` holds the credit, date and link for every picture.
- `src/tour.mjs` holds the stops of the palace tour. `src/palace3d.mjs` is the 3D model, shaped by eye from photographs.
- `public/` holds styles, scripts, fonts and pictures.
- Pushing to `main` publishes the site.

## Changing the 3D model

The site serves a ready-made bundle, `public/js/palace3d.js`, so the normal build still needs no packages. After editing `src/palace3d.mjs`, make the bundle again:

```bash
npm install --no-save three@0.187.0 esbuild
```

```bash
npx esbuild src/palace3d.mjs --bundle --minify --format=esm --legal-comments=none "--banner:js=/* Includes three.js 0.187.0, MIT licence, (c) three.js authors, https://threejs.org/license */" --outfile=public/js/palace3d.js
```

## Fonts

Headlines are Oswald and text is Instrument Sans, both under the SIL Open Font License. If `private/mustopha.otf` exists on your machine, the build uses Mustopha for headlines instead. That font needs a licence before it can be published, so git ignores the folder. `OSWALD=1 node build.mjs` builds the public version.

## Pictures

Pictures of the Emir and his chiefs belong to the people and newsrooms that published them. They are shown with credit and are **not** under an open licence. Pictures of the city and the Durbar come from Wikimedia Commons, under the licences listed on the Sources page.

Is one of them yours? Open an issue and ask for a credit or a removal. Corrections, and pictures from 1996 to 1999, 2003 and 2004, are welcome the same way.
