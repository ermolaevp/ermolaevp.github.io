# Pavel Ermolaev — Product Builder CV

Standalone, static bilingual CV published at
[https://ermolaevp.github.io/](https://ermolaevp.github.io/).

Russian is the static default. English is shown only when the page is opened
with `?lang=en`; missing, empty, or unsupported values keep Russian. Both
translations are generated into the HTML, and a small early script switches the
visible version before the page paints. Without JavaScript, Russian remains
visible.

## Development

```bash
pnpm install
pnpm dev
```

Quality checks:

```bash
pnpm test
pnpm lint
pnpm typecheck
pnpm build   # includes scripts/verify-build.mjs
```

`pnpm build` verifies the generated HTML, portrait, selected-language metadata,
print isolation, language links, and Metrika integration.

## Deployment

`.github/workflows/deploy.yml` validates the project and deploys `dist/` to
GitHub Pages on every push to `main` and on manual dispatch. The site is served
from the repository root at `https://ermolaevp.github.io/`.

Yandex Metrika counter `44405575` initializes only on `ermolaevp.github.io`,
once per page load, with Webvisor disabled. The print button sends the
`print_cv` goal; analytics failures never block language selection or printing.
