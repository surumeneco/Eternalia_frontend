<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->
<!-- サイトホーム画面 -->
<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->

<template>
  <div>
    <AppMainContents title="ホーム" :pages="[]" :path="[]">
      <CommonCardButton text="ストーリー" to="/stories" />
      <CommonCardButton text="設定集" to="/tips" />
      <CommonCardButton text="辞書" to="/dictionaries" />
      <CommonCardButton text="管理" to="/manages" />
    </AppMainContents>
  </div>
</template>

<script setup lang="ts">
// 未作成
</script>

<style scoped lang="scss">
/* 未作成 */
</style>
