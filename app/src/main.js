import { createApp } from "vue";
import App from "./App.vue";
import router from './router/index.js'
import { createPinia } from 'pinia'
import 'onyks-web-ui'
import 'onyks-web-ui/onyks-web-ui.css'
import { setup_bloodstone } from '@onyks/shared-ui/setup.js'

const pinia = createPinia()
const app = createApp(App)

setup_bloodstone(app, { router })

app.use(router)
app.use(pinia)
app.mount('#app')