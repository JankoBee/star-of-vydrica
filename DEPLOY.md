# Nasadenie na Cloudflare Pages + Stripe

Web je statický HTML/CSS/JS (index.html, book.html, …) doplnený o Cloudflare Pages
Functions v `/functions` (API pre rezervácie) a D1 databázu (`/migrations`). Lokálne
demo dáta (`localStorage`) fungujú aj bez tohto backendu – keď `/api/availability`
nie je dostupné, web si sám sadne späť do režimu `local`.

## 0. Čo už existuje v repozitári
- `wrangler.toml` – meno projektu, naviazanie D1 databázy (`DB`)
- `migrations/0001_init.sql` – schéma (bookings, blocks, settings)
- `functions/api/*` – verejné API (dostupnosť, checkout, Stripe webhook, stav rezervácie podľa kódu)
- `functions/api/admin/*` – admin API chránené jedným zdieľaným kľúčom (`ADMIN_API_KEY`)
- `.dev.vars.example` – zoznam premenných na lokálne testovanie (skopírovať na `.dev.vars`, nekomitovať)

## 1. Cloudflare – vytvorenie D1 databázy
```bash
npx wrangler login
npx wrangler d1 create star-of-vydrica-db
```
Výstup obsahuje `database_id` – vlož ho do `wrangler.toml` namiesto
`REPLACE_WITH_REAL_D1_DATABASE_ID`. Potom spusti schému na ostrú databázu:
```bash
npx wrangler d1 execute star-of-vydrica-db --remote --file=./migrations/0001_init.sql
```

## 2. Cloudflare Pages – projekt
Najjednoduchšie cez dashboard: Workers & Pages → Create → Pages → Connect to Git →
vyber tento repozitár (`JankoBee/star-of-vydrica`), branch `main`. Build command
nechaj prázdny (statický web, žiadny build krok), output directory `/`.

V nastaveniach projektu (Settings → Functions → D1 database bindings) priviaž
binding `DB` na databázu `star-of-vydrica-db` (ak to dashboard neprevzal
automaticky z `wrangler.toml`).

Alternatíva cez CLI (bez prepojenia na Git, priamy deploy z tohto počítača):
```bash
npm run deploy
```

## 3. Stripe – test mód
1. V Stripe dashboarde (test mode) skopíruj **Secret key** (`sk_test_…`).
2. V sekcii Developers → Webhooks vytvor endpoint:
   `https://<tvoja-domena>/api/webhook`, udalosť `checkout.session.completed`
   (voliteľne aj `checkout.session.expired`). Skopíruj **Signing secret** (`whsec_…`).

## 4. Nastavenie secrets na Cloudflare
Secrets sa nedávajú do `wrangler.toml` ani do repozitára. Buď cez dashboard
(Settings → Environment variables → Encrypt), alebo cez CLI:
```bash
npx wrangler pages secret put STRIPE_SECRET_KEY
npx wrangler pages secret put STRIPE_WEBHOOK_SECRET
npx wrangler pages secret put ADMIN_API_KEY   # vymysli dlhý náhodný reťazec
```

`ADMIN_API_KEY` je dočasná ochrana admin panela (jeden zdieľaný kľúč namiesto
prihlásenia – pozri CLAUDE.md, bod 10.5 "Admin dashboard bez loginu"). Admin sa
pri prvom otvorení `/admin/` opýta naň cez prompt a uloží si ho do prehliadača.

## 5. Lokálne testovanie pred nasadením
```bash
npm install
npx wrangler d1 execute star-of-vydrica-db --local --file=./migrations/0001_init.sql
cp .dev.vars.example .dev.vars   # a vyplň skutočné test kľúče
npm run dev
```
Otvor `http://localhost:8788`. V `/admin/` zadaj hodnotu `ADMIN_API_KEY` z
`.dev.vars` ako admin kľúč.

## 6. Po nasadení – over
- `https://<domena>/api/availability` vracia JSON (nie 404/500).
- Rezervácia na `/book.html` v teste prejde na skutočnú Stripe Checkout stránku.
- Po zaplatení testovacou kartou (`4242 4242 4242 4242`) webhook rezerváciu
  označí ako zaplatenú – over v `/admin/` → Rezervácie.
- Admin panel vyžiada `ADMIN_API_KEY` a zobrazí dáta z D1 (nie "Lokálne demo dáta").

## Čo chýba pred ostrou prevádzkou (mimo rozsahu tohto kroku)
- Skutočné prihlásenie do admina namiesto zdieľaného kľúča.
- E-mailové potvrdenia hosťom a hostiteľovi.
- Prechod zo Stripe test na live kľúče až po reálnom odsúhlasení cien/podmienok.
