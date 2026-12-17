# Miao Sando Tennis Club

Official storefront and court community for **miaosanduo.com**. Bilingual (English / 简体中文), static, and ready for GitHub Pages.

Miao Sando (喵三哆) is a pure-white male cat with deep sapphire-blue eyes. His big sister — the club’s owner — keeps the clothes, the notes, and the rally plan.

## Pages

The site lives at the repository root, so the same files serve both:

- `https://9988sabrina.github.io/miaosanduo-website/`
- `https://miaosanduo.com/`

Paths are relative (`assets/...`, `config.js`). `CNAME` contains `miaosanduo.com`. `.nojekyll` is at the root. `.github/workflows/pages.yml` deploys `main` with `actions/upload-pages-artifact` and `actions/deploy-pages`.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** once. After that, every push to `main` publishes the site.

## Run locally

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

## Checkout

Edit `config.js`:

- `ETSY_SHOP_URL` — the Etsy shop, used when the bag needs a shop checkout.
- `STRIPE_PAYMENT_LINKS` — one Payment Link per product id.
- `COMMUNITY_FORM_ENDPOINT` — optional JSON endpoint for the club list.
- `CONTACT_EMAIL` — used by the bag’s email action.

Leave a URL empty and the bag stays in a preview state: the order remains on the device, and the shopper can email it. A single linked piece opens Stripe. Several pieces open Etsy when that shop URL is set, or one Stripe link per piece when every piece has one.

Product names, prices, sizes, and bilingual copy live in `products.js`. An `id` there must match a key in `STRIPE_PAYMENT_LINKS`.

## Club

The community section is `#网球主理人`. It carries the Xiaohongshu tags `#网球主理人` and `#网友涨球计划`, a short club program, and a signup list. Without `COMMUNITY_FORM_ENDPOINT`, names stay in this browser only.

The language switch translates the interface, product names, notes, badges, and club copy. The choice is remembered on the device.
