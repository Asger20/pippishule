export default defineNuxtConfig({
  compatibilityDate: '2026-03-19',
  app: {
    head: {
      htmlAttrs: { lang: 'da' },
      title: 'Pippis Hule',
    },
  },
  runtimeConfig: {
    public: {
      firebase: {
        apiKey: 'AIzaSyCcOykWD7KER_aYGxdDOzyJxihpMte1gx0',
        authDomain: 'pippishule.firebaseapp.com',
        projectId: 'pippishule',
        storageBucket: 'pippishule.firebasestorage.app',
        messagingSenderId: '386344230554',
        appId: '1:386344230554:web:0fbafdafa52431f7080923',
        measurementId: 'G-Q3MPCRCDB2',
      },
    },
  },
})
