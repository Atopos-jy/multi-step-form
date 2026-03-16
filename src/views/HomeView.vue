<template>
  <div class="home">
    <div id="container">
      <div class="box">
        <div class="navbar">
          <ul>
            <li
              v-for="tab in tabs"
              :key="tab.id"
              :class="['step', { disabled: !isTabClickable(tab.id) }]"
              @click="onTabClick(tab.id)"
            >
              <div :class="['num', { clicked: tab.id === commonsStore.nowTab }]">
                {{ tab.id }}
                <img v-if="isStepCompleted(tab.id)" src="@/assets/images/icon-checkmark.svg" class="step-check-icon" />
              </div>
              <div class="item">
                <div class="step-nm">{{ tab.step }}</div>
                <div class="name">{{ tab.name }}</div>
              </div>
            </li>
          </ul>
        </div>

        <div class="content">
          <div class="title top-area" v-if="nowContent.title">{{nowContent.title}}</div>
          <div class="semi-title" v-if="nowContent.semititle">{{ nowContent.semititle }}</div>
          <div class="forms">

              <!--          STEP 1          -->
              <div v-if="commonsStore.nowTab === '1'">
                <div class="form form-name">
                  <div class="labels">
                    <label for="name" class="label-name">姓名</label>
                  </div>
                  <div class="input-wrapper">
                    <input 
                      v-model="commonsStore.personalInfo.name" 
                      type="text" 
                      id="name" 
                      placeholder="例如：张三" 
                      :class="[{'error': validation.name.touched && !validation.name.valid}]" 
                      @blur="validation.name.touched = true"
                      required 
                    />
                    <img v-if="validation.name.valid && validation.name.touched" src="@/assets/images/icon-checkmark.svg" class="check-icon" />
                  </div>
                  <label for="name" v-if="validation.name.touched && !validation.name.valid" class="alert">{{ validation.name.message }}</label>
                </div>
                
                <div class="form form-email">
                  <div class="labels">
                    <label for="email" class="label-name">电子邮件地址</label>
                  </div>
                  <div class="input-wrapper">
                    <input 
                      v-model="commonsStore.personalInfo.email" 
                      type="text" 
                      id="email" 
                      placeholder="例如：zhangsan@example.com" 
                      :class="[{'error': validation.email.touched && !validation.email.valid}]" 
                      @blur="validation.email.touched = true"
                      required 
                    />
                    <img v-if="validation.email.valid && validation.email.touched" src="@/assets/images/icon-checkmark.svg" class="check-icon" />
                  </div>
                  <label for="email" v-if="validation.email.touched && !validation.email.valid" class="alert">{{ validation.email.message }}</label>
                </div>
                
                <div class="form form-phone">
                  <div class="labels">
                    <label for="phone" class="label-name">电话号码</label>
                  </div>
                  <div class="input-wrapper">
                    <input 
                      v-model="commonsStore.personalInfo.phone" 
                      type="text" 
                      id="phone" 
                      placeholder="例如：+86 138 0000 0000" 
                      :class="[{'error': validation.phone.touched && !validation.phone.valid}]" 
                      @blur="validation.phone.touched = true"
                      required
                    />
                    <img v-if="validation.phone.valid && validation.phone.touched" src="@/assets/images/icon-checkmark.svg" class="check-icon" />
                  </div>
                  <label for="phone" v-if="validation.phone.touched && !validation.phone.valid" class="alert">{{ validation.phone.message }}</label>
                </div>
              </div>

              <!--          STEP 2          -->
              <div v-else-if="commonsStore.nowTab === '2'">

                <!-- 3 buttons -->
                <div class="options">
                  <button v-for="item in items.STEP2" :key="item.name" :class="['option non-selected', {'selected': item.id === commonsStore.plan}]" @click="commonsStore.setPlanItem(item.id)">
                    <img :src="getIconUrl(item.icon)" class="icon" />
                    <div class="info">
                      <div class="option-nm card-nm">{{ item.name }}</div>
                      <div class="dollar card-des" v-if="!isYearly">{{ item.monthly }}</div>
                      <div class="dollar card-des" v-if="isYearly">{{ item.yearly }}</div>
                      <div v-if="isYearly" class="discount">{{ item.discount }}</div>
                    </div>
                  </button>
                </div>

                <!-- toggle -->
                <div class="select-area">
                  <div class="btn-area">
                    <span :class="['period', {'m-or-y':!isYearly}]">月度</span>
                    <span class="toggle">
                      <input type="checkbox" id="toggle" :value="isYearly" @change="setOptions" hidden/>
                      <label for="toggle" class="switch" >
                        <span class="toggle-btn"></span>
                      </label>
                    </span>
                    <span :class="['period', {'m-or-y':isYearly}]">年度</span>
                  </div>
                </div>
              </div>

              <!--          STEP 3          -->
              <div v-else-if="commonsStore.nowTab === '3'" class="third-step">
                <div class="addons">
                  <button v-for="addon in items.STEP3" :key="addon.id" :class="['addon non-selected', {'selected': isAddonSelected(addon)}]" @click="commonsStore.setAddonItems(addon)">
                    <span :class="['checkbox', {'check': isAddonSelected(addon)}]">
                      <img src="@/assets/images/icon-checkmark.svg">
                    </span>
                    <div class="txts">
                      <div class="card-nm">{{ addon.title }}</div>
                      <div class="card-des">{{ addon.semititle }}</div>
                    </div>
                    <div class="price" v-if="!isYearly">{{ addon.monthly }}</div>
                    <div class="price" v-if="isYearly">{{ addon.yearly }}</div>
                  </button>
                </div>
              </div>

              <!--          STEP 4          -->
              <div v-else-if="commonsStore.nowTab === '4'" class="finishing">
                <div class="costs">

                  <div :class="['plan-wrap', {'plus' : commonsStore.addons.length !== 0}]">
                    <div class="plan">
                      <div class="name impt-txt">
                        <div>{{ nowPlan.name }}</div>
                        <div v-if="!isYearly">&nbsp;（月度）</div>
                        <div v-if="isYearly">&nbsp;（年度）</div>
                      </div>
                      <div @click="()=>commonsStore.setTabActive('2')" class="change-plan">更改</div>
                    </div>
                    <div class="plan-cost mg-lft impt-txt">
                      <span class="">{{ isYearly ? nowPlan.yearly : nowPlan.monthly }}</span>
                    </div>
                  </div>

                  <div class="addon-wrap" v-if="commonsStore.addons.length !== 0">
                    <div v-for="addon in commonsStore.addons" :key="addon.id" class="addons">
                      <span>{{ addon.title }}</span>
                      <div class="addon-cost mg-lft">
                        <span v-if="!isYearly">{{ addon.monthly }}</span>
                        <span v-if="isYearly">{{ addon.yearly }}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="total">
                  <span v-if="!isYearly">总计（每月）</span>
                  <span v-if="isYearly">总计（每年）</span>
                  <span class="total-cost mg-lft">{{ totalCost }}</span>
                </div>
              </div>

              <!--          Thank you page          -->
              <div v-if="commonsStore.nowTab === '5'">
                <div class="appreciate">
                  <img src="@/assets/images/icon-thank-you.svg" class="thankyou-icon">
                  <div class="thank-you">感谢您的订阅！</div>
                  <div class="notice">
                    感谢您确认订阅！我们希望您使用愉快。如果您需要任何支持，请随时发送电子邮件至 support@loremgaming.com 联系我们。
                  </div>
                  <button class="thankyou-btn" @click="goToEdit">编辑信息</button>
                </div>
              </div>
              
            </div>
            <div :class="['btns', {'none': commonsStore.nowTab === '5'}]" v-if="commonsStore.nowTab !== '5'">
              <button class="lft-btn" @click="goBack" v-if="commonsStore.nowTab !== '1'">返回</button>
              <button class="rgt-btn" v-if="commonsStore.nowTab !== '4'" @click="onSubmit">下一步</button>
              <button class="rgt-btn confirm" v-else-if="commonsStore.nowTab === '4'" @click="onSubmit">确认</button>
            </div>
        </div>

      </div>
      <div id="switcher">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onUnmounted, onMounted } from 'vue'
import { useCommonsStore } from '@/stores/modules/commons'
import type { IContent } from '@/types/content'
import type { IStep2, IStep3, StepType } from '@/types/items'
import _ from 'lodash'
import { validateName, validateEmail, validatePhone, type FieldValidationState } from '@/utils/validators'
import { createDebouncedValidator, type ValidationCallback } from '@/utils/validators'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'

import tabs from '@/assets/data/tabs-info.json'
import contentJson from '@/assets/data/content.json'
import items from '@/assets/data/items.json'

const commonsStore = useCommonsStore()
const content = contentJson as IContent[]

// ========== 计算属性 ==========

const nowContent = computed<IContent>(() => 
  content.find(item => item.id === commonsStore.nowTab) || { id: '', title: '', semititle: '' }
)

const isYearly = ref(false)
const setOptions = () => { isYearly.value = !isYearly.value }

// 获取图标 URL
const getIconUrl = (iconName: string): string => {
  return require(`@/assets/images/${iconName}`)
}

const isAddonSelected = (addon: IStep3): boolean => 
  commonsStore.addons.some(a => a.id === addon.id)

const nowPlan = computed<IStep2>(() => 
  items.STEP2.find((item: IStep2) => item.id === commonsStore.plan) || items.STEP2[0]
)

const totalCost = computed<string>(() => {
  if (commonsStore.nowTab !== '4') return ''
  const plan = nowPlan.value
  const planCost = Number((isYearly.value ? plan.yearly : plan.monthly).replace(/[^0-9]/g, ''))
  const addonCosts = commonsStore.addons.map((a: IStep3) => 
    Number((isYearly.value ? a.yearly : a.monthly).replace(/[^0-9]/g, ''))
  )
  const total = planCost + _.sum(addonCosts)
  return isYearly.value ? `$${total}/yr` : `$${total}/mo`
})

// ========== 表单验证 ==========

const validation = reactive<{
  name: FieldValidationState
  email: FieldValidationState
  phone: FieldValidationState
}>({
  name: { valid: null, message: '', touched: false },
  email: { valid: null, message: '', touched: false },
  phone: { valid: null, message: '', touched: false }
})

// 创建防抖验证器（单一实例）
const nameValidator = createDebouncedValidator(validateName)
const emailValidator = createDebouncedValidator(validateEmail)
const phoneValidator = createDebouncedValidator(validatePhone)

// 统一的验证回调
const handleValidationResult = (field: 'name' | 'email' | 'phone'): ValidationCallback => 
  (result) => {
    validation[field].valid = result.valid
    validation[field].message = result.message
  }

// 监听输入变化
watch(() => commonsStore.personalInfo.name, (val) => {
  if (validation.name.touched) nameValidator.validate(val, handleValidationResult('name'))
})
watch(() => commonsStore.personalInfo.email, (val) => {
  if (validation.email.touched) emailValidator.validate(val, handleValidationResult('email'))
})
watch(() => commonsStore.personalInfo.phone, (val) => {
  if (validation.phone.touched) phoneValidator.validate(val, handleValidationResult('phone'))
})

// 清理
onUnmounted(() => {
  nameValidator.cancel()
  emailValidator.cancel()
  phoneValidator.cancel()
})

// 提交验证
const checkForm = (): boolean => {
  (['name', 'email', 'phone'] as const).forEach(field => { validation[field].touched = true })
  
  const nameResult = validateName(commonsStore.personalInfo.name)
  const emailResult = validateEmail(commonsStore.personalInfo.email)
  const phoneResult = validatePhone(commonsStore.personalInfo.phone)
  
  validation.name = { ...validation.name, ...nameResult }
  validation.email = { ...validation.email, ...emailResult }
  validation.phone = { ...validation.phone, ...phoneResult }
  
  return nameResult.valid && emailResult.valid && phoneResult.valid
}

// ========== 步骤控制 ==========

const setTabContent = (tabId: string, options?: { force?: boolean }) => commonsStore.setTabActive(tabId, options)

const isStepCompleted = (tabId: string): boolean => commonsStore.completedSteps.includes(tabId as StepType)

const isTabClickable = (tabId: string): boolean => {
  if (tabId === commonsStore.nowTab) return true
  return Number(tabId) < Number(commonsStore.nowTab) || isStepCompleted(tabId)
}

const onTabClick = (tabId: string): void => {
  if (!isTabClickable(tabId)) return
  setTabContent(tabId)
}

const onSubmit = (): void => {
  const canProceed = commonsStore.nowTab === '1' ? checkForm() : true
  if (canProceed && ['1', '2', '3', '4'].includes(commonsStore.nowTab)) {
    commonsStore.markStepCompleted(commonsStore.nowTab as StepType)
    setTabContent(String(Number(commonsStore.nowTab) + 1), { force: true })
  }
}

const goBack = (): void => {
  setTabContent(String(Number(commonsStore.nowTab) - 1), { force: true })
}

const goToEdit = (): void => {
  setTabContent('1', { force: true })
}

// ========== 手机号同步 ==========

watch(() => commonsStore.personalInfo.phone, (newPhone) => {
  if (newPhone?.length === 11) {
    commonsStore.syncUserData(newPhone)
  }
})

// 初始化
onMounted(() => {
  setTabContent('1', { force: true })
})
</script>
