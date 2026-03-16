import { defineStore } from "pinia";
import { IPersonal, IStep3 } from "@/types/items";
import { restoreFromStorage, clearStorage } from "@/hooks/useFormPersistence";
import { StepType } from "@/types/items";
export const useCommonsStore = defineStore("commonsStore", {
  state: () => {
    // 默认初始状态（不再自动恢复，改为通过 syncUserData 手动恢复）
    return {
      nowTab: "1" as string,
      completedSteps: [] as Array<StepType>,
      personalInfo: {
        name: "",
        email: "",
        phone: "",
      } as IPersonal,
      plan: "1" as string,
      addons: [] as Array<IStep3>,
      isRestoring: false, // 恢复状态锁
    };
  },
  actions: {
    // 标记步骤为已完成
    markStepCompleted(step: StepType) {
      if (!this.completedSteps.includes(step)) {
        this.completedSteps.push(step);
        // 按数字排序
        this.completedSteps.sort((a, b) => Number(a) - Number(b));
      }
    },
    setTabActive(tabId: string, options?: { force?: boolean }) {
      const currentStepNum = Number(this.nowTab);
      const targetStepNum = Number(tabId);

      if (tabId === this.nowTab) return;

      if (options?.force) {
        this.nowTab = tabId;
        return;
      }

      if (targetStepNum < currentStepNum) {
        this.nowTab = tabId;
        return;
      }

      if (this.completedSteps.includes(tabId as StepType)) {
        this.nowTab = tabId;
      }
    },
    setPlanItem(planId: string) {
      this.plan = planId;
    },
    setAddonItems(addon: IStep3) {
      if (this.addons.indexOf(addon) === -1) {
        this.addons.push(addon);
      } else {
        this.addons.splice(this.addons.indexOf(addon), 1);
      }
    },
    /**
     * 根据手机号同步用户数据
     * 输入手机号后调用，自动恢复该手机号的历史数据
     * @param phone 手机号
     */
    syncUserData(phone: string) {
      if (!phone || phone.length < 11) return;

      // 如果已经在感谢页面（步骤5），不再恢复数据，避免跳回
      if (this.nowTab === "5") return;

      // 从 localStorage 恢复该手机号的数据
      const savedData = restoreFromStorage(phone);

      if (savedData) {
        this.isRestoring = true; // 开启恢复锁，防止恢复过程中的数据变化触发保存

        try {
          // 使用 $patch 进行批量更新，不包含 nowTab，避免意外跳转步骤
          this.$patch({
            personalInfo: {
              ...savedData.personalInfo,
              phone: phone, // 保持当前输入的手机号
            },
            plan: savedData.plan,
            addons: [...savedData.addons],
          });
        } finally {
          // 异步解除锁，确保当前的订阅周期已结束
          setTimeout(() => {
            this.isRestoring = false;
          }, 100);
        }
      }
      // 如果没有找到数据，保持当前表单内容，不进行清空
    },
    // 恢复表单数据（用于从 localStorage 恢复）
    restoreFormData(data: {
      nowTab: string;
      personalInfo: IPersonal;
      plan: string;
      addons: Array<IStep3>;
    }) {
      this.nowTab = data.nowTab;
      this.personalInfo = JSON.parse(JSON.stringify(data.personalInfo));
      this.plan = data.plan;
      this.addons = [...data.addons];
    },
    // 清除表单数据（用于订单提交后）
    clearFormData() {
      const currentPhone = this.personalInfo.phone;
      this.nowTab = "1";
      this.personalInfo = { name: "", email: "", phone: "" };
      this.plan = "1";
      this.addons = [];
      // 清除当前手机号对应的数据
      clearStorage(currentPhone);
    },
  },
});
