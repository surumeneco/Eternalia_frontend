<template>
  <div class="m-0 p-0" :class="[RowClass]">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  column?: number | "auto" | undefined;
  align?: "start" | "center" | "end" | undefined;
  // TODO: breakpointどうする？
}
const props = withDefaults(defineProps<Props>(), {
  column: undefined,
  align: undefined,
});

const RowClass = computed(() => {
  let classes = "";
  classes += " col" + (props.column ? `-${props.column}` : "");
  if (props.align) {
    classes += ` align-self-${props.align}`;
  }
  return classes;
});
</script>

<style scoped lang="scss">
@use "sass:map";
</style>
