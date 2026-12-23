# Rigatonny

Træning af italienske verber, pronominer og præpositioner med gentagelse med stigende mellemrum (Leitner-kasser).

- **Frontend:** React + Vite + TypeScript, udgives på GitHub Pages
- **Login og status:** Supabase (Auth + Postgres med Row Level Security)
- Login og status gemmes i Supabase.

## Opsætning

Siden udgives på https://talbiwise.github.io/italiensk-traeningshjemmeside/ ved hvert push til `main` (GitHub Actions → GitHub Pages).

Supabase-projektets adresse og *publishable key* står i `src/lib/supabase.ts`. Nøglen er beregnet til at være offentlig; Row Level Security sikrer, at hver bruger kun ser sine egne data. Læg aldrig den hemmelige nøgle (`secret`/`service_role`) i repoet.

Databaseskemaet står i `supabase/schema.sql`.

Under *Authentication → URL Configuration* i Supabase skal **Site URL** og **Redirect URLs** være sidens adresse. Når din egen konto er oprettet, kan nye tilmeldinger slås fra under *Authentication → Sign In / Providers*.

På telefonen: åbn siden og vælg "Føj til hjemmeskærm".

## Udvikling

```bash
npm install
npm run dev      # lokal udvikling (demo-tilstand uden .env.local)
npm test         # tests af data, svartjek og gentagelseslogik
```

## Indhold

- `src/data/verbs.ts`: verber med alle bøjninger skrevet ud
- `src/data/pronouns.ts`, `src/data/prepositions.ts`: hul-øvelser med forklaring
- Nye øvelser tilføjes ved at tilføje en linje i disse filer. Id'er må ikke ændres, da status er knyttet til dem.
