// src/utils/debounce.ts
import { debounce, DebouncedFunc } from 'lodash'

/**
 * 创建防抖函数
 * @param func 执行函数
 * @param wait 延迟时间(ms)
 * @param immediate 是否立即执行
 * @returns 防抖函数
 */
export function createDebounce<T extends (...args: any[]) => any>(
    func: T,
    wait = 300,
    immediate = false
): DebouncedFunc<T> {
    return debounce(func, wait, { leading: immediate, trailing: !immediate })
}

/**
 * 取消防抖执行
 * @param debouncedFunc 防抖函数
 */
export function cancelDebounce<T extends (...args: any[]) => any>(
    debouncedFunc: DebouncedFunc<T> | undefined
): void {
    if (debouncedFunc) {
        debouncedFunc.cancel()
    }
}