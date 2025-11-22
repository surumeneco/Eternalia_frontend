<template>
  <footer class="footer-container">
    <Row>
      <Col column="auto">
        <div><InnerLink text="ホーム" to="/" /></div>
        <div><InnerLink text="ストーリー" to="/stories" /></div>
        <div><InnerLink text="設定集" to="/tips" /></div>
        <div><InnerLink text="辞書" to="/dictionaries" /></div>
        <!-- <div><InnerLink text="二次創作ガイドライン" to="/guideline" /></div> -->
      </Col>
      <Col column="auto">
        <!-- TODO: 仮 -->
        <!-- DBに入れてそっから取ってくる -->
        <div><InnerLink text="Twitter" to="#" /></div>
        <div><InnerLink text="YouTube" to="#" /></div>
        <div><InnerLink text="Blog" to="#" /></div>
      </Col>
    </Row>
  </footer>
</template>

<script setup lang="ts">
// 未作成
</script>

<style scoped lang="scss">
@use "sass:map";

.footer-container {
  background-color: map.get($eternalia-color, "background", "footer");
}
</style>
