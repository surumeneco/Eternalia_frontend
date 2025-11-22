<template>
  <i class="bi" :class="iconClass">{{ props.text }}<slot /></i>
</template>

<script setup lang="ts">
interface Props {
  icon: string;
  text?: string;
}
const props = withDefaults(defineProps<Props>(), {
  icon: "bootstrap-fill",
  text: "",
});

const iconClass = computed(() => {
  return `bi-${props.icon}`;
});
</script>

<style scoped lang="scss">
// no styles
</style>
