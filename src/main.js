import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import './assets/main.css'

/**
 * Application entry point.
 *
 * Bootstraps the Vue app with:
 *  - Pinia  — global state management (game store + stats store)
 *  - App    — root component
 */
const app = createApp(App)

app.use(createPinia())
app.mount('#app')
