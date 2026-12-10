import 'onyks-web-ui'
import 'onyks-web-ui/onyks-web-ui.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { setup_bloodstone } from '@onyks/shared-ui/setup.js'

import App from './App.vue'
import router from './router'

const pinia = createPinia()
const app = createApp(App)

setup_bloodstone(app, { router })

app.use(router)
app.use(pinia)
app.mount('#app')