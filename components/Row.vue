<template>
  <div class="row m-0 p-0" :class="[RowClass]">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  align?: "start" | "center" | "end";
  justify?: "start" | "center" | "end" | "around" | "between";
}
const props = withDefaults(defineProps<Props>(), {
  align: "start",
  justify: "center",
});

const RowClass = computed(() => {
  let classes = "";
  classes += ` align-items-${props.align}`;
  classes += ` justify-content-${props.justify}`;
  return classes;
});
</script>

<style scoped lang="scss">
@use "sass:map";
</style>
