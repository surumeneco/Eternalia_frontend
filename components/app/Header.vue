<template>
  <header class="sticky-top header-container">
    <Row align="center">
      <Col column="auto">
        <!-- TODO: 仮 -->
        <h1 style="margin: 0px 20px">Eternalia</h1>
      </Col>
      <Col>
        <NavMenuContainer font-size="l">
          <NavMenuItem text="ホーム" link="/" />
          <NavMenuItem text="ストーリー" link="/stories" />
          <NavMenuItem text="設定集" link="/tips" />
          <NavMenuItem text="辞書" link="/dictionaries" />
          <!-- <NavMenuItem text="二次創作ガイドライン" link="/guideline" /> -->
        </NavMenuContainer>
      </Col>
      <Col column="auto">
        <AppHamburgerMenu />
      </Col>
    </Row>
  </header>
</template>

<script setup lang="ts">
// no scripts
</script>

<style scoped lang="scss">
@use "sass:map";

.header-container {
  background-color: map.get($eternalia-color, "background", "header");
  border-bottom: 2px solid map.get($eternalia-color, "border", "soft");
}
</style>
