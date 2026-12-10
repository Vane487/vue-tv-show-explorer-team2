import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import './app/styles/global.scss'
import App from './App.vue'
import { pinia } from './app/providers/pinia'
import { router } from './app/router'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(PrimeVue, { theme: { preset: Aura } })
app.mount('#app')
