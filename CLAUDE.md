# CLAUDE.md – Rezidencia Vydrica (web na prenájom apartmánov)

*Kontext pre Claude Code. Verzia 0.2 · 21. 12. 2026. Živý dokument, dopĺňať podľa postupu. Jan komunikuje po slovensky, odpovedaj po slovensky; kód, názvy premenných a commity po anglicky.*

## 1. O čom projekt je
Web na prenájom apartmánov v rezidenčnom dome Vydrica v Bratislave (štvrť pod hradom, pri Dunaji). Web prezentuje apartmán(y), umožňuje hosťom rezerváciu a majiteľ/správca ich spravuje v samostatnom admin dashboarde.

Autor: Jan Benčko (senior IxD/UI designer, 20+ rokov UX). Je to samostatný projekt mimo Siemens Healthineers.

## 2. Čo je už rozhodnuté
- **Typ prenájmu:** krátkodobý prenájom apartmánov (hostia, nie dlhodobý nájom).
- **Dve časti:** (1) verejný web s rezerváciou pre hostí, (2) admin dashboard na správu rezervácií. Prihlásenie do adminu sa pridá neskôr.
- **Dizajn:** vychádza z webu **Nový Hviezdoslavov** (štýl, tón). Logo veľmi podobné tomu, ktoré dodá zadávateľ, príde neskôr, zatiaľ placeholder.
- **Hosting:** Cloudflare (web aj admin).
- **Platby:** Stripe.
- **Jazyky:** SK + EN (pôvodný návrh, potvrdiť).

## 3. Nejasnosti na overenie (pýtaj sa Jana, nehádaj)
- **Kto je prenajímateľ:** v zadaní vystupuje p. Robert Drobný, novšie poznámky hovoria, že prenajímateľom je developer. Overiť pred textami o prevádzkovateľovi, v pätičke a v obchodných podmienkach.
- Jeden apartmán alebo viac? Záväzná online rezervácia s platbou, alebo žiadosť potvrdzovaná majiteľom?
- Kalendár dostupnosti a iCal sync s Airbnb/Booking (v pláne ako možnosť).
- Presný stack (framework, databáza, autentifikácia) zatiaľ nie je zafixovaný, navrhnúť a dať Janovi na schválenie.
- Doména, texty, ceny, fotografie, pôdorysy dodá zadávateľ.

## 4. Pracovné priečinky
- Projekt na Janovom Macu: `/Users/jan.bencko/Projekty/Rezidencia Vydrica`
- Claude Project „Residencia Vydrica" obsahuje research (viď nižšie).

## 5. Čo už existuje (research, nie kód)
| Dokument | Obsah |
|---|---|
| `kontext-projektu.md` | ciele, cieľová skupina, MVP rozsah, funkčné požiadavky, otvorené otázky |
| `research-benchmark-webov.md` | 15 slovenských prémiových rezidenčných/hotelových webov (napr. Residence Jurská, Kaskady) |
| `research-prenajom-weby.md` | weby na prenájom bytov (skypark4rent.sk, herrys.sk, pergo.sk, …) |
| `research-jeden-apartman-weby.md` | weby jedného apartmánu: likeahome.sk, villaseverka.sk, casamomo.at a ďalšie |

Vzory na prenesenie: štruktúra a pravidlá z likeahome.sk (kotvy, galéria s popiskami + pôdorys, depozit), polohy a ceny „od" z villaseverka.sk, vizuál a karty apartmánov z casamomo.at.

## 6. Rozsah webu (MVP)
1. Úvod (hero, cena od, CTA)
2. Apartmán (galéria s popiskami, pôdorys, vybavenie, výmera)
3. Lokalita (mapa, vzdialenosti)
4. Podmienky a cena (depozit, poplatky, storno, pravidlá)
5. Rezervácia (kalendár dostupnosti, formulár, platba cez Stripe)
6. Kontakt, právne (ochrana údajov, cookies)

**Admin:** zoznam rezervácií, stav platby, blokovanie termínov, ručné pridanie rezervácie.

## 7. Kvalitatívne požiadavky
- Mobile-first, rýchle načítanie (optimalizované obrázky, lazy loading).
- WCAG 2.1 AA: popisné alt texty, kontrast, klávesnica, dostatočné zväčšenie na mobile (nezakazovať zoom).
- Kalendár a cena musia byť viditeľné a funkčné hneď, bez textového CAPTCHA.
- Základné SEO a Open Graph náhľad.
- Platby: žiadne kľúče ani tajomstvá v repozitári; Stripe kľúče a webhook secret len ako Cloudflare secrets/env premenné, najprv test mód.

## 8. Autorské práva a obsah
- vydrica.com je web developera, nie zadávateľa. Jeho logo, texty a fotografie nepoužívať bez povolenia.
- Logo Nového Hviezdoslavova ani jeho materiály nekopírovať, len sledovať štýl; vlastné logo dodá zadávateľ.

## 9. Ako pracovať s Janom
- Jan je dizajnér: pri UI zmenách ukázať výsledok (screenshot/preview), vysvetľovať stručne.
- Pred väčšími architektonickými rozhodnutiami (stack, DB, auth, platby) navrhnúť 2 možnosti s odporúčaním a počkať na schválenie.
- Pred commitom/pushom/deployom sa spýtať, nič nenasadzovať na produkciu bez súhlasu.

## 10. Odporúčané prvé kroky
1. Potvrdiť s Janom body z časti 3 (hlavne prenajímateľa a online platbu vs. žiadosť).
2. Navrhnúť stack a štruktúru repozitára na Cloudflare + Stripe, dať na schválenie.
3. Založiť skeleton: verejný web (mobil/desktop) s placeholder obsahom a logom.
4. Rezervačný tok + kalendár + Stripe v test móde.
5. Admin dashboard (bez loginu), potom autentifikácia.
