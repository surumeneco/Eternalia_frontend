<template>
  <NuxtLink :to="props.to" class="card-button-container">
    <div class="background-panel card-button">
      {{ props.text }}
      <Icon icon="arrow-right-circle" class="card-button-icon" />
    </div>
  </NuxtLink>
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
@use "sass:map";

.card-button-container {
  text-decoration: none;
}

.card-button {
  margin: 20px 0px;
  padding: 30px 15px;
  background-color: map.get($eternalia-color, "background", "input");
  border: 1px solid map.get($eternalia-color, "border", "soft");
  font-size: map.get($eternalia-font, "size", "xxl");
  color: map.get($eternalia-color, "text", "base");
  transition: 250ms;
  .card-button-icon {
    transition: 250ms;
  }

  &:hover {
    padding-left: 50px;
    background: linear-gradient(to right, map.get($eternalia-color, "background", "input-focus"), map.get($eternalia-color, "background", "input"));
    .card-button-icon {
      margin-left: 150px;
    }
  }
  &:active {
    padding-left: 250px;
    background: linear-gradient(to right, map.get($eternalia-color, "background", "active"), map.get($eternalia-color, "background", "focus"));
    .card-button-icon {
      margin-left: 50px;
    }
  }
}
</style>
