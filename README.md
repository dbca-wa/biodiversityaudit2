# WA Biodiversity Portal

An interactive web portal to explore the conservation status, threats and
management of Western Australia's biodiversity assets, from the Biodiversity
Audit II.

## Modernised

The portal has been rebuilt on a current stack: React, TypeScript, Vite and
Tailwind CSS, built with bun and served by nginx. It keeps the same pages and
content as before and has no backend.

It started life as a hand-assembled static site of browser libraries copied
into the repository. The rebuild means dependencies are installed and updated
with one command, the code is typed and tested, and the build, image and CI
follow the same pattern as the department's other web applications.

Along the way it gained phone friendly layouts, keyboard and screen reader
support for the search boxes, tabs and tables, a stricter content security
policy, and working links straight to a subregion or species.

## Pages

| Path                     | Content                                                                     |
| ------------------------ | --------------------------------------------------------------------------- |
| `/`                      | Introduction                                                                |
| `/regions`               | IBRA subregion map and the profile of the selected subregion                |
| `/regions/species/CAR01` | A subregion's fauna, flora or community tab (`fauna`, `flora`, `community`) |
| `/assets`                | Search for a species or community and see where it occurs                   |
| `/assets/species/<name>` | The same, with a species or community preselected                           |
| `/tnm`                   | Trends and metrics questions by subregion                                   |
| `/about`                 | About the audit and the running version                                     |

Links that use a hash route, such as `/#regions/species/CAR01`, redirect to the
matching path.

## How it works

The site is static. The data are CSV, GeoJSON and PDF files in `public/data`,
served by nginx next to the compiled app. The browser loads a dataset once,
parses it, and every page works from that in-memory copy. There is no server
side code and no database.

To update the data, replace the files in `public/data` with the same column
layout (first row column ids, second row display labels) and release.

## Development

Requires [bun](https://bun.sh/).

```bash
bun install
bun run dev
```

| Command               | Purpose                                                    |
| --------------------- | ---------------------------------------------------------- |
| `bun run dev`         | Dev server with hot reload                                 |
| `bun run lint`        | ESLint                                                     |
| `bun run typecheck`   | TypeScript project build                                   |
| `bun run test`        | Unit tests (Vitest)                                        |
| `bun run build`       | Production build into `dist/`                              |
| `bun run deps:check`  | Show outdated dependencies                                 |
| `bun run deps:update` | Update dependencies, then lint, type check, test and build |

## Updating dependencies

Dependabot opens weekly pull requests for npm packages, GitHub Actions and the
Docker base images. To update locally:

```bash
bun run deps:update
```

This runs `bun update` (within the ranges in `package.json`) and then the full
check and build, so a green run means the update is safe to commit. Commit
`package.json` and `bun.lock` together. To move to new major versions, run `bun update --latest` and then
`bun run deps:update` to check the result.

The app builds with TypeScript 7. ESLint's TypeScript support (typescript-eslint)
does not yet run on TypeScript 7, so linting uses a TypeScript 6 copy
(`typescript-6` in `package.json`, wired in by `scripts/use-ts6.cjs`). This is
why `bun run deps:check` lists TypeScript 6.0.3 as outdated; leave that entry
until typescript-eslint supports TypeScript 7, then remove the alias, the
script and the `NODE_OPTIONS` part of the `lint` command.

## Structure

```
src/
  app/                  router and query client
  features/<domain>/    components, utils and tests for one area of the site
    home  about  regions  assets  tnm
  shared/
    components/         layout, data table, tabs, accordion, autocomplete,
                        asset summary and detail tables
    constants/          routes, image and data paths, build version
    services/data/      CSV loading, grouping and React Query hooks
    types/  utils/
  pages/                route level components
public/                 data/ and images/, served as /data and /images
```

Features do not import from each other. Code used by more than one feature
lives in `shared/`.

## Container

```bash
docker build -t biodiversityaudit2 --build-arg APP_VERSION=local .
docker run --rm -p 8080:8080 --read-only --tmpfs /tmp biodiversityaudit2
```

The image builds with bun, then copies `dist/` into the official nginx image,
configured to run as uid 101 on port 8080 with a read-only root filesystem.
`nginx.conf` sets the security headers (strict content security policy, HSTS),
compression and cache policy: hashed bundles under `/static/` are immutable,
datasets and images are cached for an hour, and the app shell is never cached.

The About page shows the version baked in at build time. CI sets it to the
release tag (or the nearest tag plus commit for untagged builds), and a local
`bun run dev` shows `dev`.

`docker-bake.hcl` builds the multi-architecture image used by CI.

## Deployment

Kubernetes manifests are in `kustomize/` with `uat` and `prod` overlays. CI
(`.github/workflows`) runs lint, type check, unit tests and a build in
`test.yml`, builds and scans the image in `multi-build.yml`, and pins the prod
overlay to each release tag.

## Licence

MIT. See `LICENSE`.

- Original Work: copyright (c) 2015 Florian Mayer
- Modernisation: copyright (c) 2026 Jarid Prince
