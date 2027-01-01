# Paul's Central Aluminum digital business card on BreakMyWallet

## Serving the page
The original landing page is copied from private source `Breakmywallet/central-aluminum-digital` (design branch), with source assets preserved (original CA logos and Paul's real headshot). Served from `public/paul/index.html`.

`next.config.js` rewrites **/paul** to **/paul/index.html** so an existing BreakMyWallet Next.js deployment can serve `https://breakmywallet.com/paul`. This is a rewrite, not a redirect. The existing home page and routes are unchanged.

No Netlify, Cloudflare or new hosting needed **if the BreakMyWallet site at breakmywallet.com is currently deployed from this GitHub repository**. The README identifies Vercel as its deployment host; verify domain assignment before merging. A Vercel deployment of the main branch is required.

## Preflight
1. Verify in Vercel dashboard that the active deployment of `breakmywallet.com` is connected to `Breakmywallet/breakmywallet-basic`.
2. Review PR files and test preview `/paul`; if a preview deployment is available, visit `/paul` and `/paul/index.html`.
3. Check photos, original logos, 390px mobile view, PDF catalog page-15 color chart, Save Contact vCard, phone and email links and inquiry mailto.
4. Merge to `main`, wait for successful Vercel deployment, verify actual `https://breakmywallet.com/paul` (and mobile HTTPS), then generate the QR.
5. Consider making an eventual redirect from the future company-owned approved URL to the same location; do not engrave any QR until final URL is approved.

## Limits
The page still contains a clearly labeled **independent concept** disclaimer; it is not an official company ordering portal, contains no live inventory/prices or back-end contact submission, and does not store customer details. The HTML still contains `noindex,nofollow` to discourage search indexing (does not limit public access).

Company approval for public use of logo and content is still pending/unknown. Make sure the company authorizes the public display before distributing a permanent company-branded sales page. The branch office sales address remains unverified and links to the official contact page rather than an invented email.
