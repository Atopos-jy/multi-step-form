import debounce from 'lodash/debounce'
import type { PiniaPluginContext } from 'pinia'
import type { IPersonal, IStep3 } from '@/types/items'
import { validateName, validateEmail, validatePhone } from '@/utils/validators'

// localStorage key - 多用户数据结构
const ROOT_STORAGE_KEY = 'multi_form_user_data'
// 数据过期时间：7天（毫秒）
const EXPIRE_TIME = 7 * 24 * 60 * 60 * 1000

// 单个用户的表单数据结构
export interface UserFormData {
  nowTab: string
  personalInfo: IPersonal
  plan: string
  addons: Array<IStep3>
  timestamp: number
}

// 多用户数据结构：{手机号: 用户数据}
interface MultiUserData {
  [phone: string]: UserFormData
}

/**
 * 保存指定手机号的用户数据到 localStorage（防抖处理，500ms）
 * @param phone 手机号作为用户唯一标识
 * @param data 用户表单数据
 */
const saveToStorageInternal = (phone: string, data: UserFormData) => {
  try {
    const allUserData: MultiUserData = JSON.parse(localStorage.getItem(ROOT_STORAGE_KEY) || '{}')
    allUserData[phone] = {
      ...data,
      timestamp: Date.now()
    }
    localStorage.setItem(ROOT_STORAGE_KEY, JSON.stringify(allUserData))
  } catch (error) {
    console.warn('Failed to save form data to localStorage:', error)
  }
}

// 防抖包装：500ms 内多次调用只保存一次
// 使用单一防抖函数，避免手机号变化时创建多个函数
let debouncedSaveInstance: ReturnType<typeof debounce> | null = null
let lastPhone = ''

function getDebouncedSave(phone: string) {
  // 如果手机号变化了，需要创建新的防抖函数
  if (phone !== lastPhone || !debouncedSaveInstance) {
    // 取消旧的防抖（如果有）
    if (debouncedSaveInstance) {
      debouncedSaveInstance.cancel()
    }
    lastPhone = phone
    debouncedSaveInstance = debounce((data: UserFormData) => {
      saveToStorageInternal(phone, data)
    }, 500)
  }
  return debouncedSaveInstance
}

/**
 * 保存数据到 localStorage（带防抖）
 * @param phone 手机号
 * @param data 用户表单数据
 */
export function saveToStorage(phone: string, data: UserFormData): void {
  if (!phone) return
  const debouncedSave = getDebouncedSave(phone)
  debouncedSave(data)
}

/**
 * 从 localStorage 恢复指定手机号的数据
 * @param phone 手机号
 * @returns 该手机号的历史数据，不存在或过期则返回 null
 */
export function restoreFromStorage(phone: string): UserFormData | null {
  try {
    if (!phone) return null
    
    const saved = localStorage.getItem(ROOT_STORAGE_KEY)
    if (!saved) return null

    const allUserData: MultiUserData = JSON.parse(saved)
    const userData = allUserData[phone]
    
    if (!userData) return null
    
    // 检查数据是否过期（超过7天）
    if (Date.now() - userData.timestamp > EXPIRE_TIME) {
      // 删除过期数据
      delete allUserData[phone]
      localStorage.setItem(ROOT_STORAGE_KEY, JSON.stringify(allUserData))
      return null
    }

    return userData
  } catch (error) {
    console.warn('Failed to restore form data from localStorage:', error)
    return null
  }
}

/**
 * 清除指定手机号的 localStorage 数据
 * @param phone 手机号
 */
export function clearStorage(phone?: string): void {
  try {
    if (phone) {
      // 清除指定用户数据
      const saved = localStorage.getItem(ROOT_STORAGE_KEY)
      if (saved) {
        const allUserData: MultiUserData = JSON.parse(saved)
        delete allUserData[phone]
        localStorage.setItem(ROOT_STORAGE_KEY, JSON.stringify(allUserData))
      }
    } else {
      // 清除所有数据
      localStorage.removeItem(ROOT_STORAGE_KEY)
    }
  } catch (error) {
    console.warn('Failed to clear form data from localStorage:', error)
  }
}

/**
 * Pinia Plugin：自动持久化表单数据
 * 根据当前用户的手机号自动关联保存
 */
export function formPersistencePlugin({ store }: PiniaPluginContext) {
  // 只在 commonsStore 上启用持久化
  if (store.$id !== 'commonsStore') return

  // 监听状态变化，自动保存（防抖500ms）
  store.$subscribe((mutation, state) => {
    if ((state as any).isRestoring) return
    const phone = (state as any).personalInfo?.phone
    if (!phone) return
    const nameValid = validateName((state as any).personalInfo?.name || '').valid
    const emailValid = validateEmail((state as any).personalInfo?.email || '').valid
    const phoneValid = validatePhone(phone || '').valid
    if (!(nameValid && emailValid && phoneValid)) return
    
    const data: UserFormData = {
      nowTab: state.nowTab,
      personalInfo: state.personalInfo,
      plan: state.plan,
      addons: state.addons,
      timestamp: Date.now()
    }
    saveToStorage(phone, data)
  })
}

export { ROOT_STORAGE_KEY, EXPIRE_TIME }
