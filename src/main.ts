import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/style.css'
import './styles/mobile.css'
import './styles/animatedIcons.css'
import { installIconHoverDelegate } from './components/icons/iconHoverDelegate'
import { installPressFeedback } from './utils/motion'

const app = createApp(App)

app.use(router)

app.mount('#app')
installIconHoverDelegate()
installPressFeedback()
