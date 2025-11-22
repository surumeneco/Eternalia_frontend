<template>
  <span class="note-text">{{ props.text }}</span>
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

.note-text {
  font-size: map.get($eternalia-font, "size", "s");
  color: map.get($eternalia-color, "text", "note");
}
</style>
