<template>
  <div class="contents-container">
    <Row justify="center">
      <slot />
    </Row>
  </div>
</template>

<script setup lang="ts">
// 未作成
</script>

<style scoped lang="scss">
@use "sass:map";

.contents-container {
  margin: map.get($eternalia-margin, "page") !important;
  padding: map.get($eternalia-padding, "page") !important;
}
</style>
