<template>
  <a :href="props.to">{{ props.text }}</a>
</template>

<script setup lang="ts">
interface Props {
  to: string;
  text?: string;
}
const props = withDefaults(defineProps<Props>(), {
  to: "",
  text: "",
});
</script>

<style scoped lang="scss">
// TODO
</style>
