<template>
  <h2 class="header-text">{{ props.text }}</h2>
</template>

<script setup lang="ts">
interface Props {
  text: string;
}
const props = withDefaults(defineProps<Props>(), {
  text: "",
});
</script>

<style scoped lang="scss">
@use "sass:map";

.header-text {
  font-size: map.get($eternalia-font, "size", "l");
  border-left: 5px solid map.get($eternalia-color, "concept", "main");
  border-bottom: 1px dashed map.get($eternalia-color, "concept", "main");
  padding-left: 10px;
}
</style>
