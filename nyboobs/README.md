# NYBOOBS website

The site for **nyboobs.com**: a very simple shop for limited-edition shirts,
released in small **drops** of one or two shirts at a time. Each shirt is a
new stylization of the NYBOOBS name, printed in a fixed number and never
restocked.

It's plain HTML and CSS, hosted free on GitHub Pages. Checkout is handled by
**Stripe Payment Links**, so there's no server, no database and no monthly shop
fee. Stripe takes a small fee per sale.

## What's in this folder

```
nyboobs/
├── index.html        ← the shop: current drop + archive of past drops
├── info.html         ← about the brand, sizing, shipping, returns, contact
├── 404.html          ← "page not found"
├── css/style.css     ← the look (colors and spacing at the top)
├── js/drop.js        ← ★ THE CURRENT DROP: the only file you edit to sell
├── js/site.js        ← turns drop.js into the page (no need to edit)
├── images/           ← shirt photos/mockups (placeholders for now)
├── CNAME             ← tells GitHub Pages the domain: nyboobs.com
├── robots.txt, sitemap.xml ← for search engines
```

## How a drop works

Everything is in `js/drop.js`:

1. **Get ready.** Fill in the drop number, a title, a one-line note, and one or
   two shirts (name, color, price, edition size, sizes, image). Set each
   shirt's `status` to `"soon"`. The site shows the shirts with
   "Coming soon", which works as a teaser.
2. **Launch.** Paste each shirt's Stripe link into `buyLink` and change
   `status` to `"available"`. The button becomes "Buy — $40".
3. **Sold out.** Change `status` to `"soldout"`.
4. **Next drop.** Add the finished shirts to `ARCHIVE` at the bottom of the
   file, then replace the shirts in `DROP` with the new ones. The archive
   shows on the home page as soon as it has something in it.

With one shirt, the page shows it large with the details beside it. With two,
they sit side by side (stacked on phones).

## Keeping editions truly limited

In Stripe, each Payment Link has a setting to **limit the number of payments**.
Set it to the edition size (e.g. 50), and Stripe stops taking orders when it's
reached, so you can't oversell. You then switch the shirt to `"soldout"` in
`drop.js`.

Stripe counts orders, not shirts. If someone can buy 2 in one order, you could
sell a few over the edition size. To prevent that, leave quantity
adjustment off on the link, so every order is exactly one shirt.

## Step 1: Move this folder into its own repository

This folder currently lives inside the Hoffer Warehouses repo, and each GitHub
Pages site can have only one domain, so NYBOOBS needs its own repo:

1. On GitHub, click **+ → New repository**, name it `nyboobs`, make it
   **Public**, and click **Create repository**.
2. Click **uploading an existing file**, then drag in **everything inside** the
   `nyboobs` folder (not the folder itself). `index.html` must be at the top
   level. Click **Commit changes**.
3. **Settings → Pages**: Source = **Deploy from a branch**, Branch = **main**,
   folder = **/ (root)**, **Save**. The custom domain should show `nyboobs.com`
   (from the `CNAME` file).

## Step 2: Point nyboobs.com at GitHub (Namecheap)

Namecheap → **Domain List → Manage** next to nyboobs.com → **Advanced DNS**.
Delete the default parking records, then add:

| Type     | Host  | Value                              |
|----------|-------|------------------------------------|
| A Record | `@`   | `185.199.108.153`                  |
| A Record | `@`   | `185.199.109.153`                  |
| A Record | `@`   | `185.199.110.153`                  |
| A Record | `@`   | `185.199.111.153`                  |
| CNAME    | `www` | `YOUR-GITHUB-USERNAME.github.io.`  |

After DNS updates (minutes to 24 hours), go back to **Settings → Pages** and
tick **Enforce HTTPS**.

**Email:** the site shows `hello@nyboobs.com`. To receive it, in Namecheap open
the domain → **Domain** tab → **Redirect Email** → forward `hello` to your
normal inbox.

## Step 3: Set up Stripe, one Payment Link per shirt

1. Sign up at **stripe.com** and finish activation (bank details for payouts).
2. **Product catalog → Add product**: name (e.g. "Drop 001 Wordmark Tee,
   Black"), price and photo.
3. **Payment Links → New**, choose the product, then:
   - **Collect customers' addresses**: on, so you know where to ship.
   - **Add custom field → Dropdown**, label `Size`, add your sizes, **Required**.
   - **Limit the number of payments**: the edition size.
   - Leave **customers can adjust quantity** off.
   - Optional: a flat **shipping rate**; after payment, redirect to
     `https://nyboobs.com`.
4. **Create link**, copy it (`https://buy.stripe.com/...`) into `buyLink`.

Test first in Stripe's **Test mode** with card `4242 4242 4242 4242`, any
future date and any CVC, then make the real links with Test mode off.

## Step 4: Your designs

- Make a square mockup (about 1200×1200) of each shirt. Printful's and
  Printify's free mockup generators work well. Plain, light backgrounds
  suit the site best.
- Put the images in `images/` and point each shirt's `image` at them. Delete
  the placeholder images when you're done with them.
- To use one of your logos in the header instead of the text wordmark, see the
  comment in the header of `index.html`.

## Before you launch

- Rewrite the About text and policies in `info.html` to match what you'll
  actually do.
- Check every price in `drop.js` matches its Stripe price.

## Ideas for later

- **"Notify me" email sign-up** for the next drop (Buttondown or Mailchimp
  free plans). This matters most for a drop-based brand.
- **A countdown** to the next drop's launch time.
- **Printful/Printify automatic fulfillment** via a Shopify Starter shop
  (about $5/month), once orders pick up.
