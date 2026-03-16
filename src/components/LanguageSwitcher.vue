<!-- src/components/LanguageSwitcher.vue -->
<template>
  <div class="language-switcher">
    <button class="switcher-btn" type="button" aria-label="切换语言" @click="focusSelect">
      <img src="@/assets/images/icon-globe.svg" alt="globe" class="globe-icon">
    </button>
    <select 
      id="language-select"
      v-model="currentLocale" 
      class="language-select"
      @change="handleLocaleChange"
      ref="selectEl"
    >
      <option value="zh-CN">简体中文</option>
      <option value="zh-TW">繁体中文</option>
      <option value="en">English</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, watch } from 'vue'

const { locale } = useI18n()
// 初始化当前语言（同步i18n的locale）
const currentLocale = ref(locale.value)
const selectEl = ref<HTMLSelectElement | null>(null)

// 监听语言变化，同步到localStorage
const handleLocaleChange = () => {
  locale.value = currentLocale.value
  localStorage.setItem('app-locale', currentLocale.value)
}

const focusSelect = () => {
  selectEl.value?.focus()
}

// 同步i18n的locale变化到组件
watch(locale, (newVal) => {
  currentLocale.value = newVal
})
</script>

<style scoped>
.language-switcher {
  position: relative;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.switcher-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: var(--switcher-btn-bg);
  cursor: pointer;
  padding: 6px;
  border-radius: 12px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
}

.switcher-btn:hover {
  background: var(--switcher-btn-bg-hover);
}

.globe-icon {
  width: 24px;
  height: 24px;
  filter: var(--icon-filter);
}

.language-select {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(-4px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s ease;
  padding: 8px 10px;
  border: 1px solid var(--border-primary);
  border-radius: 10px;
  background: var(--bg-card);
  color: var(--text-primary);
  cursor: pointer;
  font-size: 14px;
  min-width: 130px;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.12);
}

.language-switcher:hover .language-select,
.language-switcher:focus-within .language-select {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0);
}
</style>
