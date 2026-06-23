import { app } from '@storybook/vue3'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import { createPinia } from 'pinia'

// Import our styles
import './assets/css/main.css'

// Setup PrimeVue
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      prefix: 'p',
      darkModeSelector: 'system'
    }
  }
})

// Setup Pinia for stories that need state management
app.use(createPinia())