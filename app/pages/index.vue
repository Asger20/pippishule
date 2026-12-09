<script setup lang="ts">
import '@fontsource-variable/bricolage-grotesque'
import '~/assets/css/landing.css'
import flowerFieldImage from '~/assets/images/blomstermark.jpg'

const introVisible = ref(false)
const introPhase = ref<'falling' | 'lining-up'>('falling')
const introLetters = Array.from('Pippis Hule')
const introSkipButton = ref<HTMLButtonElement | null>(null)
let lineUpTimer: number | undefined
let finishTimer: number | undefined

function finishIntro() {
  introVisible.value = false
  window.sessionStorage.setItem('pippishule-intro-seen', 'true')
  nextTick(() => document.getElementById('indhold')?.focus())
}

onMounted(async () => {
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
    || window.sessionStorage.getItem('pippishule-intro-seen') === 'true'
  ) {
    return
  }

  introVisible.value = true
  await nextTick()
  introSkipButton.value?.focus()

  lineUpTimer = window.setTimeout(() => {
    introPhase.value = 'lining-up'
    finishTimer = window.setTimeout(finishIntro, 1100)
  }, 2900)
})

onUnmounted(() => {
  if (lineUpTimer) {
    window.clearTimeout(lineUpTimer)
  }
  if (finishTimer) {
    window.clearTimeout(finishTimer)
  }
})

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
    <div v-if="introVisible" class="intro-overlay">
      <div class="intro-scene" :class="`is-${introPhase}`" aria-hidden="true">
        <svg class="intro-waterfall" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="waterfall-flow" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stop-color="#9be5df" stop-opacity=".24" />
              <stop offset=".48" stop-color="#e0fff8" stop-opacity=".86" />
              <stop offset="1" stop-color="#72c6cf" stop-opacity=".28" />
            </linearGradient>
            <radialGradient id="waterfall-pool">
              <stop offset="0" stop-color="#9de9dc" stop-opacity=".78" />
              <stop offset="1" stop-color="#3d9b9d" stop-opacity=".15" />
            </radialGradient>
          </defs>
          <path class="intro-cliff" d="M0 0h430l28 105-54 66 44 91-50 86 43 112-66 87 27 101L0 690z" />
          <path class="intro-cliff intro-cliff-right" d="M1440 0h-400l-31 93 48 92-58 72 39 106-53 93 48 97-37 137 36 80h408z" />
          <path class="intro-water" d="M467 0c-22 135 45 184 4 303s52 177 23 286 35 132 55 190h336c10-86 63-147 30-249s55-183 14-293 24-164-5-237z" />
          <path class="intro-stream" d="M535-20c-4 126 36 202 7 305s29 170 15 267 30 134 52 235" />
          <path class="intro-stream intro-stream-two" d="M760-20c-13 139 40 193 22 311s20 175 7 260 40 145 47 228" />
          <ellipse class="intro-pool" cx="720" cy="750" rx="480" ry="118" />
          <path class="intro-ripple" d="M384 758c86-34 154-31 238 0s158 33 246-1 144-29 208 1" />
          <path class="intro-ripple intro-ripple-two" d="M474 798c67-20 112-17 172 2s129 19 196-2 108-18 159 0" />
        </svg>
        <div class="intro-wordmark">
          <span
            v-for="(letter, index) in introLetters"
            :key="index"
            class="intro-letter"
            :class="[`intro-letter-${index}`, { 'intro-letter-space': letter === ' ' }]"
          >{{ letter === ' ' ? '\u00a0' : letter }}</span>
        </div>
        <p class="intro-caption">Et sted at lande</p>
      </div>
      <button ref="introSkipButton" class="intro-skip" type="button" @click="finishIntro">
        Spring intro over
      </button>
    </div>

    <a class="skip-link" href="#indhold" :inert="introVisible">Gå til indhold</a>

    <header class="site-header" :inert="introVisible">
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

    <main id="indhold" tabindex="-1" :inert="introVisible">
      <section class="hero" aria-labelledby="hero-title">
        <div class="container hero-content">
          <div>
            <p class="eyebrow">Terapi for børn og unge</p>
            <h1 id="hero-title">Plads til <span>det, du føler.</span></h1>
            <p class="hero-description">
              Hos Pippis Hule kan du tale om det, der fylder i skolen, derhjemme eller indeni.
            </p>
            <a class="button button-primary" href="#samtaler">
              Jeg kan hjælpe med <span aria-hidden="true">↓</span>
            </a>
          </div>
          <figure class="hero-photo">
            <img
              :src="flowerFieldImage"
              alt="Farverig blomstermark med orange, røde, lilla og hvide blomster"
              width="1600"
              height="1067"
              fetchpriority="high"
            >
          </figure>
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

    <footer class="container site-footer" :inert="introVisible">
      <span>Pippis Hule</span>
      <a href="#top">Til toppen <span aria-hidden="true">↑</span></a>
    </footer>
  </div>
</template>
