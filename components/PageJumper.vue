<template>
  <div>
    <InnerLink :to="`#${props.to}`" :text="props.text">
      <slot />
    </InnerLink>
  </div>
</template>

<script setup lang="ts">
interface Props {
  to: string;
  text: string;
}
const props = withDefaults(defineProps<Props>(), {
  to: "",
  text: "",
});
</script>

<style scoped lang="scss">
// no styles
</style>
