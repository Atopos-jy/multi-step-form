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
                    <label for="name" class="label-name">{{ t('form.name.label') }}</label>
                  </div>
                  <div class="input-wrapper">
                    <input 
                      v-model="commonsStore.personalInfo.name" 
                      type="text" 
                      id="name" 
                      :placeholder="t('form.name.placeholder')" 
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
                    <label for="email" class="label-name">{{ t('form.email.label') }}</label>
                  </div>
                  <div class="input-wrapper">
                    <input 
                      v-model="commonsStore.personalInfo.email" 
                      type="text" 
                      id="email" 
                      :placeholder="t('form.email.placeholder')" 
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
                    <label for="phone" class="label-name">{{ t('form.phone.label') }}</label>
                  </div>
                  <div class="input-wrapper">
                    <input 
                      v-model="commonsStore.personalInfo.phone" 
                      type="text" 
                      id="phone" 
                      :placeholder="t('form.phone.placeholder')" 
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
                      <div class="option-nm card-nm">{{ getPlanLabel(item.id) }}</div>
                      <div class="dollar card-des" v-if="!isYearly">{{ item.monthly }}</div>
                      <div class="dollar card-des" v-if="isYearly">{{ item.yearly }}</div>
                      <div v-if="isYearly" class="discount">{{ t('form.planDiscount') }}</div>
                    </div>
                  </button>
                </div>

                <!-- toggle -->
                <div class="select-area">
                  <div class="btn-area">
                    <span :class="['period', {'m-or-y':!isYearly}]">{{ t('common.monthly') }}</span>
                    <span class="toggle">
                      <input type="checkbox" id="toggle" :value="isYearly" @change="setOptions" hidden/>
                      <label for="toggle" class="switch" >
                        <span class="toggle-btn"></span>
                      </label>
                    </span>
                    <span :class="['period', {'m-or-y':isYearly}]">{{ t('common.yearly') }}</span>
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
                      <div class="card-nm">{{ getAddonTitle(addon.id) }}</div>
                      <div class="card-des">{{ getAddonDesc(addon.id) }}</div>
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
                        <div>{{ getPlanLabel(commonsStore.plan) }}</div>
                        <div v-if="!isYearly">&nbsp;({{ t('common.monthly') }})</div>
                        <div v-if="isYearly">&nbsp;({{ t('common.yearly') }})</div>
                      </div>
                      <div @click="()=>commonsStore.setTabActive('2')" class="change-plan">{{ t('common.change') }}</div>
                    </div>
                    <div class="plan-cost mg-lft impt-txt">
                      <span class="">{{ isYearly ? nowPlan.yearly : nowPlan.monthly }}</span>
                    </div>
                  </div>

                  <div class="addon-wrap" v-if="commonsStore.addons.length !== 0">
                    <div v-for="addon in commonsStore.addons" :key="addon.id" class="addons">
                      <span>{{ getAddonTitle(addon.id) }}</span>
                      <div class="addon-cost mg-lft">
                        <span v-if="!isYearly">{{ addon.monthly }}</span>
                        <span v-if="isYearly">{{ addon.yearly }}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="total">
                  <span v-if="!isYearly">{{ t('common.totalMonthly') }}</span>
                  <span v-if="isYearly">{{ t('common.totalYearly') }}</span>
                  <span class="total-cost mg-lft">{{ totalCost }}</span>
                </div>
              </div>

              <!--          Thank you page          -->
              <div v-if="commonsStore.nowTab === '5'">
                <div class="appreciate">
                  <img src="@/assets/images/icon-thank-you.svg" class="thankyou-icon">
                  <div class="thank-you">{{ t('steps.thankYou.title') }}</div>
                  <div class="notice">
                    {{ t('steps.thankYou.desc') }}
                  </div>
                  <button class="thankyou-btn" @click="goToEdit">{{ t('common.editInfo') }}</button>
                </div>
              </div>
              
            </div>
            <div :class="['btns', {'none': commonsStore.nowTab === '5'}]" v-if="commonsStore.nowTab !== '5'">
              <button class="lft-btn" @click="goBack" v-if="commonsStore.nowTab !== '1'">{{ t('common.back') }}</button>
              <button class="rgt-btn" v-if="commonsStore.nowTab !== '4'" @click="onSubmit">{{ t('common.next') }}</button>
              <button class="rgt-btn confirm" v-else-if="commonsStore.nowTab === '4'" @click="onSubmit">{{ t('common.confirm') }}</button>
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
import { useI18n } from 'vue-i18n'
import { useCommonsStore } from '@/stores/modules/commons'
import type { IContent } from '@/types/content'
import type { IStep2, IStep3, StepType } from '@/types/items'
import _ from 'lodash'
import { createDebouncedValidator } from '@/utils/validators'
import type { FieldValidationState, ValidationResult } from '@/utils/validators'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'

import items from '@/assets/data/items.json'

const { t, locale } = useI18n()
const commonsStore = useCommonsStore()

// ========== 计算属性 ==========

const tabs = computed(() => [
  { id: '1', step: t('steps.step1.step'), name: t('steps.step1.name') },
  { id: '2', step: t('steps.step2.step'), name: t('steps.step2.name') },
  { id: '3', step: t('steps.step3.step'), name: t('steps.step3.name') },
  { id: '4', step: t('steps.step4.step'), name: t('steps.step4.name') }
])

const nowContent = computed<IContent>(() => {
  switch (commonsStore.nowTab) {
    case '1':
      return { id: '1', title: t('steps.step1.title'), semititle: t('steps.step1.desc') }
    case '2':
      return { id: '2', title: t('steps.step2.title'), semititle: t('steps.step2.desc') }
    case '3':
      return { id: '3', title: t('steps.step3.title'), semititle: t('steps.step3.desc') }
    case '4':
      return { id: '4', title: t('steps.step4.title'), semititle: t('steps.step4.desc') }
    default:
      return { id: '', title: '', semititle: '' }
  }
})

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

const planKeyById: Record<string, 'arcade' | 'advanced' | 'pro'> = {
  '1': 'arcade',
  '2': 'advanced',
  '3': 'pro'
}

const addonKeyById: Record<string, 'onlineService' | 'largerStorage' | 'customProfile'> = {
  '1': 'onlineService',
  '2': 'largerStorage',
  '3': 'customProfile'
}

const getPlanLabel = (planId: string): string => {
  const key = planKeyById[planId]
  return key ? t(`form.plan.${key}`) : planId
}

const getAddonTitle = (addonId: string): string => {
  const key = addonKeyById[addonId]
  return key ? t(`form.addon.${key}`) : addonId
}

const getAddonDesc = (addonId: string): string => {
  const key = addonKeyById[addonId]
  return key ? t(`form.addonDesc.${key}`) : ''
}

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

const validateNameLocalized = (value: string): ValidationResult => {
  if (!value || value.trim() === '') return { valid: false, message: t('validation.name.required') }
  return { valid: true, message: '' }
}

const validateEmailLocalized = (value: string): ValidationResult => {
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!value) return { valid: false, message: t('validation.email.required') }
  if (!emailReg.test(value)) return { valid: false, message: t('validation.email.invalid') }
  return { valid: true, message: '' }
}

const validatePhoneLocalized = (value: string): ValidationResult => {
  const phoneReg = /^1[3-9]\d{9}$/
  if (!value) return { valid: false, message: t('validation.phone.required') }
  if (!phoneReg.test(value)) return { valid: false, message: t('validation.phone.invalid') }
  return { valid: true, message: '' }
}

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
const nameValidator = createDebouncedValidator(validateNameLocalized)
const emailValidator = createDebouncedValidator(validateEmailLocalized)
const phoneValidator = createDebouncedValidator(validatePhoneLocalized)

// 统一的验证回调
const handleValidationResult = (field: 'name' | 'email' | 'phone') => (result: ValidationResult) => {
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

watch(locale, () => {
  if (validation.name.touched) nameValidator.validate(commonsStore.personalInfo.name, handleValidationResult('name'))
  if (validation.email.touched) emailValidator.validate(commonsStore.personalInfo.email, handleValidationResult('email'))
  if (validation.phone.touched) phoneValidator.validate(commonsStore.personalInfo.phone, handleValidationResult('phone'))
})

// 提交验证
const checkForm = (): boolean => {
  (['name', 'email', 'phone'] as const).forEach(field => { validation[field].touched = true })
  
  const nameResult = validateNameLocalized(commonsStore.personalInfo.name)
  const emailResult = validateEmailLocalized(commonsStore.personalInfo.email)
  const phoneResult = validatePhoneLocalized(commonsStore.personalInfo.phone)
  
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
