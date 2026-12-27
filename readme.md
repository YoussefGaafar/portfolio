# ygaafar.dev

My portfolio, built with [Astro](https://astro.build) and [Three.js](https://threejs.org).

## Run it

You need Node 22 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321. The page updates as you save.

`npm run build` writes the finished site to `dist/`, and `npm run preview` serves that version.

## Where things are

- `src/data/site.js`: my details, skills, jobs, projects and links
- `src/components/`: one file per section, with its title and short intro text
- `src/scripts/`: `ui.js` for the page, `stage.js` for the emblem and particles, `diorama.js` for the 3D maps used by `career.js` and `world.js`
- `src/styles/global.css`: all styles
- `public/`: files served as they are, including the CV

Pushing to `main` builds and publishes the site through GitHub Actions.

## Credits

Technology logos come from [Simple Icons](https://simpleicons.org). The Angular, NgRx and OpenTelemetry logos are used under CC BY 4.0, and the Git logo by Jason Long under CC BY 3.0. All logos are trademarks of their owners.
