# Emir of Ilorin

An independent website about Ibrahim Sulu-Gambari, eleventh Emir of Ilorin, and the Ilorin Emirate. The layout is modelled on peterobi.online.

Live: https://bn-bushra.github.io/emir-of-ilorin/

- `node build.mjs` writes the site to `dist/`. It needs no packages. An entry without a source, or a picture without a credit, stops the build.
- `src/content.mjs` holds his life, offices, questions and sources. `src/reign.mjs` holds the years, visits, openings, turbanings, council, Baloguns and associations.
- `src/photos.json` holds the credit, date and link for every picture.
- `src/tour.mjs` holds the chapters and stops of the palace tour, with each camera view and the way there from the stop before. After moving a view or a wall, play the tour through and check that the camera passes no wall. `src/palace3d.mjs` is the 3D model, traced from satellite pictures, photographs and film. `src/town3d.mjs` holds the roofs and trees of the town around it, traced by program from a satellite picture. `public/media/model/` holds the wall lettering and medallion it uses, cut from CC0 photographs on Wikimedia Commons. `public/media/model/skin/` holds eleven surface scans from Poly Haven (CC0: painted_plaster_wall, plastered_wall, asphalt_04, red_sand, red_laterite_soil_stones, worn_concrete_floor, rusty_corrugated_iron, rusty_painted_metal, wood_table_worn, japanese_camphor_bark, palm_tree_bark), with their own colour taken out; `skin()` in the model lays them on in true size, and `blender/scene.py` uses the same files.
- `public/` holds styles, scripts, fonts and pictures.
- Pushing to `main` publishes the site.

## Rendering the 3D model in Blender

`blender/export.mjs` saves the web model as `palace.glb`; `blender/scene.py` adds relief, wear, leaves, sun and sky, and renders it with no window. After `node build.mjs`, add the export page to `dist/`, open `export.html` there through a local server and press the link:

```bash
npx esbuild blender/export.mjs --bundle --format=esm --outfile=dist/export.js && cp blender/export.html dist/
```

```bash
blender --background --python-exit-code 1 --python blender/scene.py -- palace.glb out --size 1920x1080 --samples 128 front=22.1,3.6,80.9,45.8,5,66.1
```

To explore the model by hand, save a lighter Blender file and open it (about seven minutes to build; git ignores it). `views.json` is a list of `[name, [x, y, z, X, Y, Z]]`, taken from the stops in `src/tour.mjs`:

```bash
blender --background --python-exit-code 1 --python blender/scene.py -- palace.glb out --light --blend "$PWD/blender/palace.blend" && blender --background blender/palace.blend --python-exit-code 1 --python blender/explore.py -- views.json
```

Add `--clay` to judge the shapes alone. The pictures on the tour page are in `public/media/renders/`.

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
