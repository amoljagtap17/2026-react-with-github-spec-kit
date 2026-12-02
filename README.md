# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Backend and configuration

The blog reads its data from a dummy [json-server](https://github.com/typicode/json-server) backed by `db.json`.

```bash
npm run server   # json-server on http://localhost:3000
npm run dev      # Vite dev server
```

The API address defaults to `http://localhost:3000`. To point the app at a different backend, set `VITE_API_URL` (for example in `.env.local`):

```bash
VITE_API_URL=http://localhost:3001
```

## Creating posts

The Posts page has a **Create new post** button that opens a drawer on the right with a form (title, content, category, featured). Submitting sends `POST /posts` to the backend, so new posts are written to the json-server `db.json`; the drawer closes, a success snackbar appears and the new post is shown first in the list. If the save fails, an error snackbar appears and the drawer stays open with your input. Posts marked **Featured** appear on the Home page (up to 6, newest first).

The form is built from reusable controls in `src/components/form/` (`FormTextField`, `FormTextArea`, `FormSelect`, `FormCheckbox`) that read their state from the surrounding `FormProvider` with `useController`. The drawer lives in `src/features/posts/`.

Note: the lazy-loaded Posts page chunk grew from about 13.7 kB to about 150 kB (about 5 kB to 48 kB gzip) because it now includes the MUI Drawer, Select and Snackbar plus `react-hook-form`; the initial bundle is unchanged.

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
