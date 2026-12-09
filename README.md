# Pippis Hule

Projektet bruger Nuxt 4, Vue 3 og Firebase. Kør det lokalt med Node.js 24.15 eller nyere i 24-serien.

```sh
npm ci
npm run dev
```

Åbn <http://localhost:3000>. Brug `npm run typecheck` til at tjekke typer og `npm run build` til at bygge til produktion.

Firebase-projektet `pippishule` er konfigureret i `nuxt.config.ts`. Browserpluginet gør Firebase-appen tilgængelig som `useNuxtApp().$firebaseApp` i kode, der kører i browseren. `useNuxtApp().$firebaseAnalytics` indeholder Analytics-instansen eller `null`, hvis browseren ikke understøtter Analytics.

Firebase-konfigurationen kan overskrives med Nuxts miljøvariabler, for eksempel `NUXT_PUBLIC_FIREBASE_PROJECT_ID`.
