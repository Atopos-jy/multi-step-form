import { createI18n } from "vue-i18n";
import type { App } from "vue";
// 导入语言包
import zhCN from "./lang/zh-CN";
import zhTW from "./lang/zh-TW";
import en from "./lang/en";
// 从localStorage读取用户语言偏好，默认简体中文
const getDefaultLocale = () => {
  const saved = localStorage.getItem("app-locale");
  return saved && ["zh-CN", "zh-TW", "en"].includes(saved) ? saved : "zh-CN";
};

// 创建i18n实例（Vue I18n v9 组合式API模式）
const i18n = createI18n({
  legacy: false, // 禁用传统模式（支持组合式API useI18n）
  locale: getDefaultLocale(), // 默认语言
  fallbackLocale: "zh-CN", // 兜底语言
  messages: {
    "zh-CN": zhCN,
    "zh-TW": zhTW,
    en: en,
  },
});

// 全局注册i18n
export function setupI18n(app: App) {
  app.use(i18n);
}

export default i18n;
