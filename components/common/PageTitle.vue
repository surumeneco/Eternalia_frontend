<template>
  <div class="title-container">
    <h1 class="title-text">{{ props.text }}</h1>
  </div>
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

.title-container {
  margin: 0px -10px;
  padding: 5px;
  background-color: map.get($eternalia-color, "background", "bold");
  margin-bottom: 1rem;
}

.title-text {
  font-size: map.get($eternalia-font, "size", "xxl");
  border: 1px dashed map.get($eternalia-color, "concept", "main");
  margin: 0px;
  padding: 5px 15px;
}
</style>
