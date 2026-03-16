<template>
  <button class="btn">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
defineOptions({ name: 'BaseButton' })

defineProps({
  type: {
    type: String,
    default: 'primary'
  }
})
</script>

<style scoped>
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.btn-primary {
  background-color: #007bff;
  color: #fff;
}
</style>
