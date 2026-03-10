import { defineStore } from 'pinia'
import { IPersonal, IStep3 } from '@/types/items'
import { restoreFromStorage, clearStorage } from '@/hooks/useFormPersistence'

export const useCommonsStore = defineStore('commonsStore', {
    state: () => {
        // 尝试从 localStorage 恢复数据
        const savedData = restoreFromStorage()
        
        if (savedData) {
            // 恢复保存的数据
            return {
                nowTab: savedData.nowTab,
                personalInfo: savedData.personalInfo,
                plan: savedData.plan,
                addons: savedData.addons
            }
        }
        
        // 默认初始状态
        return {
            nowTab: '1' as string,
            personalInfo: {
                name: '',
                email: '',
                phone: ''
            } as IPersonal,
            plan: '1' as string,
            addons: [] as Array<IStep3>
        }
    },
    actions: {
        setTabActive(tabId:string) {
            this.nowTab = tabId
        },
        setPlanItem(planId:string) {
            this.plan = planId
        },
        setAddonItems(addon:IStep3) {
            if(this.addons.indexOf(addon) === -1) {
                this.addons.push(addon)
            }
            else {
                this.addons.splice(this.addons.indexOf(addon), 1)
            }
        },
        // 恢复表单数据（用于从 localStorage 恢复）
        restoreFormData(data: {
            nowTab: string
            personalInfo: IPersonal
            plan: string
            addons: Array<IStep3>
        }) {
            this.nowTab = data.nowTab
            this.personalInfo = data.personalInfo
            this.plan = data.plan
            this.addons = data.addons
        },
        // 清除表单数据（用于订单提交后）
        clearFormData() {
            this.nowTab = '1'
            this.personalInfo = { name: '', email: '', phone: '' }
            this.plan = '1'
            this.addons = []
            clearStorage()
        }
    }
})