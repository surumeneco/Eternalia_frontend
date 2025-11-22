<template>
  <div class="side-menu-container">
    <CommonContentsBox>
      <CommonHeader text="管理者情報" />
      <!-- TODO: 写真かなんか入れる -->
      <span>ここに写真</span>
      <p>管理者：スルメねこ。</p>
    </CommonContentsBox>
    <CommonContentsBox>
      <CommonHeader text="リンク" />
      <!-- TODO: 仮 -->
      <!-- DBに入れてそっから取ってくる -->
      <ul>
        <li>Twitter</li>
        <li>YouTube</li>
        <li>Blog</li>
      </ul>
    </CommonContentsBox>
    <CommonContentsBox>
      <CommonHeader text="更新情報" />
      <!-- TODO: 更新情報パネル -->
      <template v-for="num in 5" :key="num">
        <div style="margin: 10px 0px; padding: 5px 10px">
          ここに更新情報パネル{{ num }}<br />
          更新内容更新内容更新内容更新内容<br />
          更新内容更新内容更新内容更新内容
        </div>
      </template>
    </CommonContentsBox>
  </div>
</template>

<script setup lang="ts">
// TODO: 未作成
</script>

<style scoped lang="scss">
// TODO: 仮
.side-menu-container {
  width: 400px;
}
</style>
