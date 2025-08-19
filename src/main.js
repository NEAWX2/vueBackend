import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'   // ✅ จะไปหา src/router/index.js อัตโนมัติ

const app = createApp(App)
app.use(router)
app.mount('#app')