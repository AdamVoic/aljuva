# Aljuva – automobilių aptarnavimo centro svetainės demonstracija

Tai UAB „Aljuva“ (Kauno g. 49A, LT-20118 Ukmergė) svetainės atnaujinimo demonstracija, sukurta su React, TypeScript, Vite, Tailwind CSS ir Three.js (interaktyvus 3D automobilio modelis).

Projektas paruoštas publikuoti per GitHub ir **Cloudflare Workers Assets** atskiru demonstraciniu adresu (`*.workers.dev`), nekeičiant esamos `aljuva.lt` svetainės domeno ar DNS įrašų.

---

## Vietinis paleidimas

Reikalavimai: Node.js (20+) ir npm.

```bash
npm install
npm run dev
```

Gamybinė versija ir jos peržiūra:

```bash
npm run build
npm run preview
```

Tipų patikra:

```bash
npm run lint
```

---

## Pagrindiniai failai

- `src/data/businessData.ts` — visi redaguojami įmonės kontaktai, darbo laikas, paslaugos, DUK, galerijos elementai, demo įvertinimo nustatymai ir nuomos pasiūlymų sąrašas.
- `public/favicon.svg` ir `src/components/AljuvaLogo.tsx` — demonstracinis ALJUVA geometrinis SVG logotipas.
- `src/components/vehicle3d/` — procedūrinis 3D automobilio modelis ir Three.js WebGL scena (su atsarginiu statiniu vaizdu, kai WebGL nepalaikomas).
- `src/utils/analytics.ts` — pasirenkama Google Analytics 4 integracija (neįkeliama be `VITE_GA_MEASUREMENT_ID` ir vartotojo sutikimo).
- `wrangler.jsonc` — Cloudflare Workers Assets konfigūracija.

---

## Cloudflare Workers publikavimo nustatymai

Projekto šaknyje yra `wrangler.jsonc`:

```jsonc
{
  "name": "aljuva-website",
  "compatibility_date": "2025-01-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```

Cloudflare Builds nustatymai:
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`

Į GitHub nekelkite `node_modules`, `dist`, `.env`, `.env.local` ir `.wrangler` (šie keliai įtraukti į `.gitignore`).

---

## Google Analytics 4 ir Google Search Console

### GA4 integracija
1. Sukurkite `.env.local` failą (pagal `.env.example`) arba nustatykite aplinkos kintamąjį Cloudflare aplinkoje:
   ```
   VITE_GA_MEASUREMENT_ID="G-XXXXXXXXXX"
   ```
2. Kol kintamasis tuščias arba lankytojas nedavė sutikimo poraštės skiltyje „Privatumo ir analitikos informacija“, GA4 scenarijus nėra įkeliamas.
3. Siunčiami įvykiai: `phone_click`, `service_select`, `booking_open`. Asmens duomenys ar gedimų aprašymai nesiunčiami.
4. Norėdami suteikti prieigą įmonės savininkui: GA4 administravimo skiltyje (*Admin → Property access management*) pridėkite savininko el. pašto adresą su atitinkama role (pvz., *Administrator* arba *Editor*).

### Google Search Console ir indeksavimas
1. Kol svetainė yra demonstracinė, `index.html` faile įjungta `<meta name="robots" content="noindex, nofollow" />`.
2. Tik savininkui patvirtinus galutinį domeną ir visą turinį:
   - Pašalinkite `noindex` žymą iš `index.html`.
   - Pridėkite tikrą `<link rel="canonical" href="https://galutinis-domenas.lt/" />`.
   - Google Search Console pridėkite domeno nuosavybę (*Domain property*) ir patvirtinkite DNS TXT įrašu domeno valdymo pulte.
   - Pateikite svetainės žemėlapį (jei jį pridėsite) ir stebėkite indeksavimo būseną.

---

## Kontrolinis sąrašas prieš realų viešinimą

Prieš perkeliant svetainę į pagrindinį domeną, UAB „Aljuva“ savininkas turi patvirtinti:
- [ ] Visus telefonų numerius, el. pašto adresus ir skyrių paskirtį.
- [ ] Darbo laiką (24/7 palikti tik pagalbai kelyje).
- [ ] Paslaugų sąrašą, kainoraštį (arba palikti „Kaina derinama įvertinus automobilį“) ir ar teikiama techninės ekspertizės pažymų paslauga.
- [ ] Veiklos pradžios metus (1991 m.).
- [ ] Tikrąjį įmonės logotipą (pakeisti `public/favicon.svg` ir `AljuvaLogo.tsx`).
- [ ] Tikras autoserviso, parduotuvės ir pagalbos kelyje nuotraukas (pakeisti demonstracines iliustracijas `src/data/businessData.ts`).
- [ ] Užsakovo pateiktą įvertinimą (`4,5 / 5`, `373 atsiliepimai`) ir tikrą Google profilio URL.
- [ ] Aktualius automobilių nuomos pasiūlymus ir kainas (`RENTAL_OFFERS`).
