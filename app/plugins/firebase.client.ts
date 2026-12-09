import { getAnalytics, isSupported } from 'firebase/analytics'
import { initializeApp } from 'firebase/app'

export default defineNuxtPlugin(async () => {
  const { firebase } = useRuntimeConfig().public
  const firebaseApp = initializeApp(firebase)
  const firebaseAnalytics = await isSupported() ? getAnalytics(firebaseApp) : null

  return {
    provide: {
      firebaseApp,
      firebaseAnalytics,
    },
  }
})
