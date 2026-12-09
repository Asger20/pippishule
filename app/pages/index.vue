<script setup lang="ts">
import '@fontsource-variable/bricolage-grotesque'
import '~/assets/css/landing.css'
import conversationImage from '~/assets/images/samtale-i-hulen.webp'

useSeoMeta({
  title: 'Pippis Hule – Terapi for børn og unge',
  description: 'Pippis Hule er et sted for børn og unge. Læs om terapi og samtaler, og få svar på spørgsmål om at komme i gang.',
})

const audiences = [
  {
    theme: 'peach',
    symbol: '✿',
    title: 'For børn',
    description: 'Er det svært med vennerne, eller bliver du tit ked af det eller vred? Her må du fortælle, hvordan det er at være dig.',
    question: 'Hvad hvis jeg ikke har ordene?',
    answer: 'Du kan begynde med at fortælle om noget helt almindeligt fra din dag. Det er også okay at tænke lidt, før du siger noget.',
  },
  {
    theme: 'lilac',
    symbol: '✦',
    title: 'For unge',
    description: 'Når skole, relationer eller forventninger fylder, kan det hjælpe at sætte ord på, hvad der sker lige nu.',
    question: 'Hvad kan jeg tage op?',
    answer: 'Du kan starte med det, du tænker mest på. Det kan for eksempel være presset for at passe ind eller følelsen af at stå alene.',
  },
  {
    theme: 'mint',
    symbol: '♥',
    title: 'For forældre',
    description: 'Er du bekymret for dit barn eller din teenager? Her er en indgang til at tale sammen om, hvad der fylder.',
    question: 'Hvordan kan jeg åbne samtalen?',
    answer: 'Vælg et roligt øjeblik. Fortæl, hvad du har lagt mærke til, og spørg, hvordan dit barn selv oplever det. Giv plads til svaret.',
  },
]

const topics = [
  {
    title: 'Tanker, der kører rundt',
    description: 'Bekymringer, uro eller de samme tanker, der bliver ved med at vende tilbage.',
  },
  {
    title: 'Venner og fællesskab',
    description: 'Skænderier, nye venskaber eller følelsen af at stå udenfor.',
  },
  {
    title: 'Skole og forventninger',
    description: 'Når lektier, karakterer eller forventninger bliver svære at overskue.',
  },
  {
    title: 'Forandringer derhjemme',
    description: 'For eksempel en flytning, en skilsmisse eller savnet af nogen, du holder af.',
  },
]

const questions = [
  {
    question: 'Hvad kan en første samtale handle om?',
    answer: 'En første samtale kan handle om, hvordan din hverdag ser ud, og hvad du gerne vil have hjælp til. Du kan også stille spørgsmål om det, du er i tvivl om.',
  },
  {
    question: 'Skal jeg vide, hvad jeg vil sige?',
    answer: 'Du kan begynde med det, du ved lige nu. Nogle gange er det nok at sige, at noget føles svært, selvom du endnu ikke ved hvorfor.',
  },
  {
    question: 'Hvordan tager jeg det første skridt?',
    answer: 'Hvis du har brug for hjælp til at komme i gang, kan du fortælle det til en voksen, du stoler på. I kan finde ud af sammen, hvad næste skridt kunne være.',
  },
]
</script>

<template>
  <div id="top" class="site">
    <a class="skip-link" href="#indhold">Gå til indhold</a>

    <header class="site-header">
      <div class="container header-content">
        <a class="brand" href="#top">
          <span class="brand-mark" aria-hidden="true"></span>
          Pippis Hule
        </a>
        <nav class="navigation" aria-label="Hovedmenu">
          <a href="#samtaler">Samtaler</a>
          <a href="#om">Om stedet</a>
          <a href="#spoergsmaal">Spørgsmål</a>
          <a class="button button-outline" href="#kontakt">Kontakt</a>
        </nav>
      </div>
    </header>

    <main id="indhold" tabindex="-1">
      <section class="hero" aria-labelledby="hero-title">
        <div class="container hero-content">
          <div>
            <p class="eyebrow">Terapi for børn og unge</p>
            <h1 id="hero-title">Plads til <span>det, du føler.</span></h1>
            <p class="hero-description">
              Hos Pippis Hule kan du tale om det, der fylder i skolen, derhjemme eller indeni.
            </p>
            <a class="button button-primary" href="#samtaler">
              Se, hvem vi er her for <span aria-hidden="true">↓</span>
            </a>
          </div>
          <img
            class="hero-image"
            :src="conversationImage"
            alt=""
            width="1280"
            height="960"
            fetchpriority="high"
          >
        </div>
      </section>

      <section id="samtaler" class="container section" aria-labelledby="samtaler-title">
        <h2 id="samtaler-title">Hvem er Pippis Hule for?</h2>
        <div class="audience-grid">
          <article
            v-for="audience in audiences"
            :key="audience.title"
            class="audience-card"
            :class="audience.theme"
          >
            <span class="card-symbol" aria-hidden="true">{{ audience.symbol }}</span>
            <h3>{{ audience.title }}</h3>
            <p>{{ audience.description }}</p>
            <details>
              <summary>{{ audience.question }}</summary>
              <p>{{ audience.answer }}</p>
            </details>
          </article>
        </div>
      </section>

      <section class="topics section" aria-labelledby="topic-title">
        <div class="container topics-content">
          <div>
            <h2 id="topic-title">Hvad kan vi tale om?</h2>
            <p>Her er nogle eksempler på det, der kan fylde i hverdagen.</p>
          </div>
          <ul class="topic-list">
            <li v-for="topic in topics" :key="topic.title">
              <h3>{{ topic.title }}</h3>
              <p>{{ topic.description }}</p>
            </li>
          </ul>
        </div>
      </section>

      <div class="container section information-grid">
        <section id="om" class="about" aria-labelledby="about-title">
          <h2 id="about-title">Om Pippis Hule</h2>
          <p>
            Pippis Hule er tænkt som et sted, hvor børn og unge kan få tid til at tale om deres hverdag og følelser.
            Det kan handle om noget bestemt eller om en følelse, der har været der længe.
          </p>
        </section>

        <section id="spoergsmaal" class="questions" aria-labelledby="questions-title">
          <h2 id="questions-title">Spørgsmål om samtaler</h2>
          <details v-for="item in questions" :key="item.question">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </section>
      </div>

      <section id="kontakt" class="contact" aria-labelledby="contact-title">
        <div class="container contact-content">
          <h2 id="contact-title">Kontakt</h2>
          <p>Hjemmesiden er stadig på vej. Her kommer kontaktoplysninger og mere om samtalerne.</p>
        </div>
      </section>
    </main>

    <footer class="container site-footer">
      <span>Pippis Hule</span>
      <a href="#top">Til toppen <span aria-hidden="true">↑</span></a>
    </footer>
  </div>
</template>
