<template>
  <div class="accordion-container">
    <button class="accordion-title" @click="onTitleClick">
      <h2 class="accordion-header">{{ props.title }} <Icon class="font-size-m" :icon="isOpen ? 'chevron-up' : 'chevron-down'" /></h2>
    </button>
    <div v-show="isOpen" class="accordion-body">
      <slot />
    </div>
    <button v-if="isOpen" class="accordion-closer" @click="onTitleClick">閉じる</button>
  </div>
</template>

<script setup lang="ts">
import { ValuableBooleanString } from "~/utils/functions/propsCheck";

interface Props {
  title?: string;
  isOpen?: string | boolean;
}
const props = withDefaults(defineProps<Props>(), {
  title: "",
  isOpen: false,
});

const isOpen = ref<boolean>(ValuableBooleanString(props.isOpen));

const onTitleClick = () => {
  isOpen.value = !isOpen.value;
};
</script>

<style scoped lang="scss">
@use "sass:map";

.accordion-title {
  background: none;
  border: none;
  margin: 0px;
  padding: 0px;
  width: 100%;
  text-align: left;
}

.accordion-header {
  background: map.get($eternalia-color, "background", "bold");
  font-size: map.get($eternalia-font, "size", "l");
  border-left: 5px solid map.get($eternalia-color, "concept", "main");
  border-bottom: 1px dashed map.get($eternalia-color, "concept", "main");
  padding-left: 10px;
}

.accordion-body {
  margin-top: 0.5rem;
}

.accordion-closer {
  background: none;
  border: none;
  color: map.get($eternalia-color, "text", "link");
  cursor: pointer;
  text-decoration: underline;
  margin-top: 0.5rem;
  padding: 0px;
}
</style>
