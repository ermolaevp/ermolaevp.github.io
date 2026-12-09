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

## Experience gallery

The Amitable entry includes six real screenshots with fictional store data.
Assets are stored in `public/cv/amitable/`; localized captions are defined in
`src/data/gallery.ts`. The horizontal gallery supports keyboard navigation,
an enlarged dialog, and a collapsible description overlay below 900px. It is
hidden when printing.

To refresh the screenshots, use the separate **Демо-магазин** workspace. It
contains products, fictional customers, orders, and order items, plus the
**Требуют внимания** and **Новые заказы** dashboard views. The AI screenshot
documents the actual addition and population of the **Остаток** field.

The communications screenshot uses the owner's test message through the
existing MAX channel in the original workspace. A synthetic **Алексей Демо**
order for RUB 6,400 is linked to that conversation. Crop out the workspace
sidebar before saving this screenshot: it contains real collection names.
Do not include real customer conversations, credentials, or booking data.

The automation image shows configuration, not successful execution: during
capture, execution remained queued. Chart previews rendered, but saving a
chart to the dashboard failed; the dashboard screenshot uses saved filters.

## Deployment

`.github/workflows/deploy.yml` validates the project and deploys `dist/` to
GitHub Pages on every push to `main` and on manual dispatch. The site is served
from the repository root at `https://ermolaevp.github.io/`.

Yandex Metrika counter `44405575` initializes only on `ermolaevp.github.io`,
once per page load, with Webvisor disabled. The print button sends the
`print_cv` goal; analytics failures never block language selection or printing.
