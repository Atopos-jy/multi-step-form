import debounce from 'lodash/debounce'
import type { PiniaPluginContext } from 'pinia'
import type { IPersonal, IStep3 } from '@/types/items'

// localStorage key
const STORAGE_KEY = 'multi-step-form-data'
// 数据过期时间：7天（毫秒）
const EXPIRE_TIME = 7 * 24 * 60 * 60 * 1000

// 存储的数据结构
interface PersistedData {
  nowTab: string
  personalInfo: IPersonal
  plan: string
  addons: Array<IStep3>
  timestamp: number
}

/**
 * 保存数据到 localStorage（防抖处理，500ms）
 */
const saveToStorage = debounce((data: PersistedData) => {
  try {
    const dataToSave = {
      ...data,
      timestamp: Date.now()
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave))
  } catch (error) {
    console.warn('Failed to save form data to localStorage:', error)
  }
}, 500)

/**
 * 从 localStorage 恢复数据
 */
export function restoreFromStorage(): PersistedData | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return null

    const data: PersistedData = JSON.parse(saved)
    
    // 检查数据是否过期（超过7天）
    if (Date.now() - data.timestamp > EXPIRE_TIME) {
      localStorage.removeItem(STORAGE_KEY)
      return null
    }

    return data
  } catch (error) {
    console.warn('Failed to restore form data from localStorage:', error)
    return null
  }
}

/**
 * 清除 localStorage 中的数据
 */
export function clearStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.warn('Failed to clear form data from localStorage:', error)
  }
}

/**
 * Pinia Plugin：自动持久化表单数据
 */
export function formPersistencePlugin({ store }: PiniaPluginContext) {
  // 只在 commonsStore 上启用持久化
  if (store.$id !== 'commonsStore') return

  // 监听状态变化，自动保存（防抖500ms）
  store.$subscribe((mutation, state) => {
    const data: PersistedData = {
      nowTab: state.nowTab,
      personalInfo: state.personalInfo,
      plan: state.plan,
      addons: state.addons,
      timestamp: Date.now()
    }
    saveToStorage(data)
  })
}

export { STORAGE_KEY, EXPIRE_TIME }
export type { PersistedData }
