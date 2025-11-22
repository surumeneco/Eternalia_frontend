<template>
  <ul :class="fontSizeClass">
    <template v-if="props.align == 'horizontal'">
      <Row justify="start" class="nav-menu-container-horizontal">
        <slot />
      </Row>
    </template>
    <template v-if="props.align == 'vertical'">
      <!-- TODO: スタイル作ってない -->
      <slot />
    </template>
  </ul>
</template>

<script setup lang="ts">
interface Props {
  align?: "horizontal" | "vertical";
  fontSize?: "xs" | "s" | "m" | "l" | "xl" | "xxl";
}
const props = withDefaults(defineProps<Props>(), {
  align: "horizontal",
  fontSize: "m",
});

const fontSizeClass = computed(() => {
  return `font-size-${props.fontSize}`;
});
</script>

<style scoped lang="scss">
@use "sass:map";

.nav-menu-container-horizontal {
  padding: map.get($eternalia-padding, "menu-item-container") !important; // Rowのpm-0に消されるのでimportant
}

ul {
  margin: 0px;
  padding: 0px;
}
</style>
