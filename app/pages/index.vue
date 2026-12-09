<script setup lang="ts">
import forestPhoto from '~/assets/images/skovsti-ved-soeen.webp'

useSeoMeta({
  description: 'Pippis Hule er et sted for terapi og samtaler. Hjemmesiden er på vej.',
})
</script>

<template>
  <main class="landing">
    <div class="content">
      <div class="emblem" aria-hidden="true"></div>

      <p class="eyebrow">Terapi og samtaler</p>
      <h1>Pippis <em>Hule</em></h1>
      <p class="description">Et roligt sted til samtaler om det, der fylder.</p>

      <p class="status">Hjemmesiden er på vej</p>
    </div>

    <div class="photo">
      <img :src="forestPhoto" alt="" width="1122" height="1402" fetchpriority="high">
    </div>
  </main>
</template>

<style scoped>
:global(body) {
  margin: 0;
  background: #f6f2e9;
}

.landing {
  --page-padding: clamp(2rem, 4.5vw, 4rem);
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(2.5rem, 7vw, 7rem);
  max-inline-size: 87rem;
  min-block-size: 100svh;
  margin-inline: auto;
  padding: var(--page-padding);
  color: #333d2e;
  font-family: system-ui, sans-serif;
}

.content {
  padding-inline-start: clamp(0rem, 2.5vw, 2.5rem);
}

.emblem {
  display: grid;
  place-items: center;
  inline-size: 1.875rem;
  block-size: 2.45rem;
  margin-block-end: clamp(2rem, 4.5vw, 4rem);
  border: 1px solid #6b745e;
  border-radius: 50% 50% 0.125rem 0.125rem / 38% 38% 0.125rem 0.125rem;
}

.emblem::after {
  inline-size: 0.45rem;
  block-size: 0.45rem;
  border: 1px solid #6b745e;
  border-radius: 50%;
  content: '';
}

.eyebrow {
  margin: 0 0 1.125rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.17em;
  line-height: 1.4;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(4.5rem, 8.6vw, 8rem);
  font-weight: 400;
  letter-spacing: -0.07em;
  line-height: 0.97;
}

h1 em {
  display: block;
  color: #556349;
}

.description {
  max-inline-size: 25ch;
  margin: 1.875rem 0 0;
  color: #485344;
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
  line-height: 1.6;
}

.status {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  max-inline-size: 17rem;
  margin: clamp(2rem, 4.5vw, 4rem) 0 0;
  padding-block-start: 1.125rem;
  border-block-start: 1px solid #cdcbbd;
  color: #485344;
  font-size: 0.875rem;
  line-height: 1.5;
}

.status::before {
  flex: 0 0 0.4rem;
  block-size: 0.4rem;
  border-radius: 50%;
  background: #677957;
  content: '';
}

.photo {
  overflow: hidden;
  aspect-ratio: 4 / 5;
  max-block-size: clamp(28rem, 100svh - 2 * var(--page-padding), 52rem);
  border-radius: 50% 50% 0.25rem 0.25rem / 38% 38% 0.25rem 0.25rem;
  background: #ded8c4;
}

.photo img {
  display: block;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  object-position: center 62%;
}

@media (max-width: 46rem) {
  .landing {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 2rem;
    max-inline-size: 36rem;
    padding: 2rem clamp(1.25rem, 6vw, 2.5rem);
  }

  .content {
    padding-inline-start: 0;
  }

  h1 {
    font-size: clamp(3.2rem, 12vw, 5.5rem);
  }

  h1 em {
    display: inline;
  }

  .description {
    margin-block-start: 1.25rem;
  }

  .status {
    margin-block-start: 1.5rem;
  }

  .photo {
    aspect-ratio: 8 / 7;
    max-block-size: none;
    border-radius: 50% 50% 0.25rem 0.25rem / 48% 48% 0.25rem 0.25rem;
  }
}
</style>
