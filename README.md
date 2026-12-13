# @mosetta/ui-kit-react

The `@mosetta/ui-kit-react` tile palette — the everyday blocks of a page: text, headings, images and video,
buttons and links, lists and tables, cards, sections and columns, themes and a dock layout.

Each block is a tile with its component and editor sides and a settings schema; the palette is
built and released like any other (`mosetta build`), and a site takes it automatically from its
`package.json` `dependencies`:

```json
{
  "name": "shop",
  "mosetta": {},
  "dependencies": {
    "@mosetta/ui-kit-react": "0.0.15"
  }
}
```

The blocks are styled from outside through the styler: a page's theme gives them colours, fonts
and corner radius as CSS variables.

## Development

Use Node.js 24 and pnpm 9.15.9. All dependencies come from npm. The pinned CLI
supports packaging managed documents. The test harness uses the same SDK versions
as the palette so both code paths share one React and dependency injection context.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build --standalone
```

Testing runs lint, type checking, unit tests, both preview modes for each tile,
and a standalone build in a temporary directory. The last command also produces
a local showcase in `dist/public`.

## Release

Bump the patch version and record the changes before merging to `main`.
In npm, configure this GitHub repository and `publish-npm.yml` as the package's
trusted publisher. Run **Publish npm package** on `main` to publish with OIDC.

After npm lists the release, run **Publish stage palette** on the same commit
once for each target. Each GitHub environment (`stage-cf` and `stage-vps`) needs
its own `MOSETTA_API_TOKEN` with permission to release the shared platform catalog.
The workflow checks the installed npm files against this checkout with `bash tools/checkRelease.sh`,
then builds against that stage's catalog and pushes the new version there.
