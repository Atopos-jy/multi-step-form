import { defineStore } from 'pinia'
import { IPersonal, IStep3 } from '@/types/items'
import { restoreFromStorage, clearStorage } from '@/hooks/useFormPersistence'

export const useCommonsStore = defineStore('commonsStore', {
    state: () => {
        // 默认初始状态（不再自动恢复，改为通过 syncUserData 手动恢复）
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
        /**
         * 根据手机号同步用户数据
         * 输入手机号后调用，自动恢复该手机号的历史数据
         * @param phone 手机号
         */
        syncUserData(phone: string) {
            if (!phone) return
            
            // 如果已经在感谢页面（步骤5），不再恢复数据，避免跳回
            if (this.nowTab === '5') return
            
            // 如果当前手机号和传入的手机号相同，且已经有数据，不再重复恢复
            if (this.personalInfo.phone === phone && this.personalInfo.name) {
                return
            }
            
            // 从 localStorage 恢复该手机号的数据
            const savedData = restoreFromStorage(phone)
            
            if (savedData) {
                // 只在步骤1（输入信息阶段）恢复步骤位置，其他情况保持当前步骤
                if (this.nowTab === '1') {
                    this.nowTab = savedData.nowTab
                }
                // 恢复其他表单数据（不触发不必要的更新）
                this.personalInfo.name = savedData.personalInfo.name
                this.personalInfo.email = savedData.personalInfo.email
                // phone 已经在 watch 中设置，这里不再重复设置
                this.plan = savedData.plan
                this.addons = savedData.addons
            }
            // 不在这里设置 phone，避免触发 watch 循环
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
            const currentPhone = this.personalInfo.phone
            this.nowTab = '1'
            this.personalInfo = { name: '', email: '', phone: '' }
            this.plan = '1'
            this.addons = []
            // 清除当前手机号对应的数据
            clearStorage(currentPhone)
        }
    }
})