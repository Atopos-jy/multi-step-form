import form from "../modules/form";
import steps from "../modules/steps";
import common from "../modules/common";

export default {
  form: {
    personalInfo: {
      title: "個人資訊",
      desc: "請提供您的姓名、電子郵件地址和電話號碼。",
      name: "姓名",
      namePlaceholder: "例如：張三",
      email: "電子郵件地址",
      emailPlaceholder: "例如：zhangsan@example.com",
      phone: "電話號碼",
      phonePlaceholder: "例如：+86 138 0000 0000",
    },
    button: {
      next: "下一步",
      prev: "上一步",
      submit: "提交",
      confirm: "確認",
    },
  },
  steps: {
    step1: "您的資訊",
    step2: "選擇套餐",
    step3: "附加服務",
    step4: "摘要確認",
  },
  common: {
    confirm: "確認",
    cancel: "取消",
  },
};
