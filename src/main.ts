import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { formPersistencePlugin } from '@/hooks/useFormPersistence'

const pinia = createPinia()

// 注册持久化插件
pinia.use(formPersistencePlugin)

createApp(App).use(router).use(pinia).mount('#app')
