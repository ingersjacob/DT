# Web Customizer

A browser tool for editing the database model and the language model stored in `.a05` files.
It opens an `.a05` file (or `CREATE TABLE` statements), shows both models as diagrams you can edit, and saves an `.a05` file.

Everything happens in the browser. There is no server, database or login, and opened files never leave the user's computer.

## Run it

You need [Node.js](https://nodejs.org) 24 or later.

```sh
npm install
npm run dev
```

Open the address it prints, normally <http://localhost:5173>.

| Command            | What it does                                                              |
| ------------------ | ------------------------------------------------------------------------- |
| `npm run dev`      | Starts the app for development and reloads it when you change a file      |
| `npm run build`    | Checks the types and creates the production version in `dist/`            |
| `npm run preview`  | Serves `dist/` locally, to try the production version                     |
| `npm test`         | Runs the unit tests and the comparison with the old app                   |
| `npm run test:e2e` | Runs the browser tests in installed Chrome, on both the dev and built app |
| `npm run check`    | Types, lint, formatting and unit tests                                    |
| `npm run format`   | Formats the code                                                          |

## Put it online

Run `npm run build` and upload the contents of `dist/` to any static host (Firebase Hosting, GitHub Pages, Netlify, a company web server).

Every push to the branch `modernize` also publishes the app on GitHub Pages, if all checks pass (`.github/workflows/publish.yml`). This needs
Settings → Pages → Deploy from a branch → `gh-pages`, once.
All paths are relative, so it also works in a subfolder. Anyone with the address can open the app, but not anyone else's files.

## How the code is organised

| Folder         | Contents                                                                   | May use          |
| -------------- | -------------------------------------------------------------------------- | ---------------- |
| `src/core/`    | The logic: reading and writing `.a05`, SQL, the models, relationship rules | Nothing else     |
| `src/dialogs/` | What each dialog does, without how it looks                                | `core`           |
| `src/canvas/`  | The diagrams                                                               | `core`, d3       |
| `src/app/`     | Connects the menus, diagrams and dialogs                                   | All of the above |
| `src/ui/`      | React components: how it looks                                             | All of the above |

ESLint enforces the last column, so the user interface can be replaced without touching the logic.

User actions go through `run` (`src/core/runtime.ts`), which redraws the page afterwards. Texts are in `src/core/data/en.json`.

## History

This is a port of an AngularJS 1.4 app, which is kept in git under the tag `legacy-angularjs`. The logic was moved over without changes,
including its bugs: see [KNOWN_ISSUES.md](KNOWN_ISSUES.md) before "fixing" something that looks odd.
`tests/reference/` checks that the results are still the same as the old app's.

`tests/unit/` holds the old app's own tests with their original assertions. `tests/support/old-test-adapter.ts` connects them to the new code.
Tests marked `xit` were already switched off in the old app. Write new tests in the other `tests/` folders.
