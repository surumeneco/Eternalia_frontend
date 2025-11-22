<template>
  <div class="d-flex flex-column vh-100">
    <AppHeader />

    <AppContentsContainer>
      <Col column="auto">
        <AppSideMenu />
      </Col>

      <Col column="auto">
        <slot />
      </Col>
    </AppContentsContainer>

    <div class="mt-auto">
      <AppFooter />
    </div>
  </div>
</template>

<script setup lang="ts">
// no scripts
</script>

<style scoped lang="scss">
// no styles
</style>
