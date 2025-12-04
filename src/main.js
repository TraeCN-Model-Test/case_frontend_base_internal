import { createApp } from 'vue'
import './style.scss'
import App from './App.vue'

// 配置 Element Plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as Icons from '@element-plus/icons-vue'

// 配置 Pinia
import { createPinia } from 'pinia'

const app = createApp(App)

// 注册 Element Plus 图标
for (const [key, component] of Object.entries(Icons)) {
  app.component(key, component)
}

app.use(ElementPlus)
app.use(createPinia())
app.mount('#app')
