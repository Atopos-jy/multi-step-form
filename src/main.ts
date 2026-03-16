import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import { formPersistencePlugin } from "@/hooks/useFormPersistence";
import { setupI18n } from "./locales";

const pinia = createPinia();

// 注册持久化插件
pinia.use(formPersistencePlugin);

// 配置i18n
setupI18n(createApp(App));

createApp(App).use(router).use(pinia).mount("#app");
