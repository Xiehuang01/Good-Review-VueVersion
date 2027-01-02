import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/style.css'
import './styles/mobile.css'
import './styles/animatedIcons.css'
import { installIconHoverDelegate } from './components/icons/iconHoverDelegate'
import { installPressFeedback, installVisibilityPause } from './utils/motion'
import { prepareDefaultBanks } from './stores/bankStore'
import './styles/performance.css'

const app = createApp(App)

installVisibilityPause()

const defaultsReady = prepareDefaultBanks()
app.use(router)

defaultsReady.then(() => {
  app.mount('#app')
  installIconHoverDelegate()
  installPressFeedback()
})
