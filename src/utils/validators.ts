import { debounce } from 'lodash'
import type { DebouncedFunc } from 'lodash'

// 验证结果类型
export interface ValidationResult {
    valid: boolean
    message: string
}

// 字段验证状态
export interface FieldValidationState {
    valid: boolean
    message: string
    touched: boolean
}

// 防抖延迟时间
const DEBOUNCE_DELAY = 300

// ===== 验证函数 =====

export const validateName = (value: string): ValidationResult => {
    if (!value || value.trim() === '') {
        return { valid: false, message: '请输入姓名' }
    }
    return { valid: true, message: '' }
}

export const validateEmail = (value: string): ValidationResult => {
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!value) {
        return { valid: false, message: '请输入电子邮箱地址' }
    }
    if (!emailReg.test(value)) {
        return { valid: false, message: '请输入有效的邮箱地址' }
    }
    return { valid: true, message: '' }
}

export const validatePhone = (value: string): ValidationResult => {
    const phoneReg = /^1[3-9]\d{9}$/
    if (!value) {
        return { valid: false, message: '请输入手机号码' }
    }
    if (!phoneReg.test(value)) {
        return { valid: false, message: '请输入有效的11位手机号' }
    }
    return { valid: true, message: '' }
}

// ===== 防抖验证创建器 =====

export type ValidationCallback = (result: ValidationResult) => void

export interface DebouncedValidator {
    validate: DebouncedFunc<(value: string, callback: ValidationCallback) => void>
    cancel: () => void
}

/**
 * 创建防抖验证器
 * 使用单一防抖实例，避免手机号变化时创建多个函数
 */
export const createDebouncedValidator = (
    validator: (value: string) => ValidationResult
): DebouncedValidator => {
    const debouncedFn = debounce(
        (value: string, callback: ValidationCallback) => {
            const result = validator(value)
            callback(result)
        },
        DEBOUNCE_DELAY
    )

    return {
        validate: debouncedFn,
        cancel: () => debouncedFn.cancel()
    }
}

// ===== 批量验证 =====

export interface BatchValidationResult {
    valid: boolean
    errors: Record<string, string>
}

export const validateFields = (
    fields: Record<string, () => ValidationResult>
): BatchValidationResult => {
    const errors: Record<string, string> = {}
    let isValid = true

    Object.entries(fields).forEach(([fieldName, validator]) => {
        const result = validator()
        if (!result.valid) {
            isValid = false
            errors[fieldName] = result.message
        }
    })

    return { valid: isValid, errors }
}