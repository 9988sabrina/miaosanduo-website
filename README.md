# Miao Sando Tennis Club

Official storefront and court community for **miaosanduo.com**. Bilingual (English / 简体中文), static, and ready for GitHub Pages.

The storefront is a Seoul minimalist tennis editorial: cream and forest court clothes, a lookbook, and a seven-piece collection. Checkout stays on the live Etsy shop.

Miao Sando (喵三哆) is a pure-white male cat with deep sapphire-blue eyes. His big sister — the club’s owner — keeps the clothes, the notes, and the rally plan. The relationship is 姐弟: big sister and little brother.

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

Live checkout is Etsy, shop [PhoebieCreates](https://www.etsy.com/shop/PhoebieCreates). Edit `config.js`:

- `ETSY_SHOP_URL` — the Etsy shop. A bag with more than one piece opens this URL.
- `ETSY_LISTING_URLS` — one live listing per product id. Buy on a product card, Checkout for a one-piece bag, and each line in the bag open that listing.
- `STRIPE_PAYMENT_LINKS` — optional. Used only when that piece has no Etsy listing.
- `COMMUNITY_FORM_ENDPOINT` — optional JSON endpoint for the club list.
- `CONTACT_EMAIL` — used if a bag has nowhere to check out.

Product names, prices, sizes, and bilingual copy live in `products.js`. An `id` there must match a key in `ETSY_LISTING_URLS`. Lookbook links use the same listing URLs through `data-listing`.

## Club

The community section is `#网球主理人`. It carries the Xiaohongshu tags `#网球主理人` and `#网友涨球计划`, a short club program, and a signup list. Without `COMMUNITY_FORM_ENDPOINT`, names stay in this browser only.

The language switch translates the interface, product names, notes, badges, and club copy. The choice is remembered on the device.
