<!-- src/components/ThemeToggle.vue -->
<template>
  <div class="theme-toggle">
    <!-- 切换按钮：根据当前主题显示太阳/月亮 SVG -->
    <button 
      class="theme-toggle-btn" 
      @click="toggleTheme"
      :aria-label="isDarkMode ? '切换为日间模式' : '切换为夜间模式'"
    >
      <img 
        v-if="!isDarkMode" 
        src="@/assets/images/icon-sun.svg" 
        alt="日间模式" 
        class="theme-icon"
      >
      <img 
        v-else 
        src="@/assets/images/icon-moon.svg" 
        alt="夜间模式" 
        class="theme-icon"
      >
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// 组件命名（和你保持一致）
defineOptions({ name: 'ThemeToggle' })

// 1. 响应式变量：控制当前是否为暗黑模式
const isDarkMode = ref(false)

// 2. 初始化主题（优先读取 localStorage，其次读取系统偏好）
const initTheme = () => {
  // 从本地存储读取已保存的主题
  const savedTheme = localStorage.getItem('app-theme')
  // 检测系统是否偏好暗黑模式
  const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  // 确定初始主题
  if (savedTheme === 'dark' || (savedTheme === null && isSystemDark)) {
    isDarkMode.value = true
    document.documentElement.classList.add('dark')
  } else {
    isDarkMode.value = false
    document.documentElement.classList.remove('dark')
  }
}

// 3. 切换主题核心逻辑
const toggleTheme = () => {
  // 切换状态
  isDarkMode.value = !isDarkMode.value
  const newTheme = isDarkMode.value ? 'dark' : 'light'

  // 1. 持久化到本地存储（刷新不丢失）
  localStorage.setItem('app-theme', newTheme)
  
  // 2. 给 html 根元素添加/移除 dark 类（全局主题生效的核心）
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }

  // 3. 可选：派发自定义事件，供其他组件监听主题变化
  window.dispatchEvent(new CustomEvent('app-theme-change', { 
    detail: { theme: newTheme } 
  }))
}

// 4. 组件挂载时初始化主题
onMounted(() => {
  initTheme()
})
</script>
