import  debounce  from 'lodash'

export const useLocalStorage = (key: string, initialValue: any) => {
    const getStorage = () => {
        const storedValue = localStorage.getItem(key)
        return storedValue ? JSON.parse(storedValue) : initialValue
    }
}
