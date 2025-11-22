<template>
  <div class="main-contents-container" id="page-top">
    <AppTopicPath :pages="props.pages" :path="props.path" />
    <CommonContentsBox>
      <CommonPageTitle :text="props.title" />
      <slot />
    </CommonContentsBox>
    <Row justify="end">
      <Col column="auto">
        <div style="padding: 10px 0px">
          <!-- styleが独自すぎるのでPageJumperは使わない -->
          <NuxtLink to="#page-top" class="background-panel page-top-jumper">
            ページ最上部に戻る
            <Icon icon="arrow-up-circle" />
          </NuxtLink>
        </div>
      </Col>
    </Row>
    <AppTopicPath :pages="props.pages" :path="props.path" />
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string;
  pages: Array<string> | undefined;
  path: Array<string> | undefined;
}
const props = withDefaults(defineProps<Props>(), {
  title: "",
  pages: undefined,
  path: undefined,
});
</script>

<style scoped lang="scss">
@use "sass:map";

.main-contents-container {
  // ページ内ジャンプ用
  // 固定ヘッダ分ズレるのでとにかくデカい値でOK
  padding-top: 1000px;
  margin-top: -1000px;

  // TODO: 幅の設定
  // 画面縦横比で決める？breakpoint？
  max-width: 800px; // 仮
  min-width: 800px; // 仮
}

.page-top-jumper {
  margin: map.get($eternalia-margin, "content");
  padding: map.get($eternalia-padding, "content");
  background-color: map.get($eternalia-color, "background", "input");
  border: 1px solid map.get($eternalia-color, "border", "soft");
  border-radius: map.get($eternalia-radius, "button");
  color: map.get($eternalia-color, "text", "base");
  text-align: center;
  text-decoration: none;
  &:hover {
    background-color: map.get($eternalia-color, "background", "input-focus");
  }
  &:active {
    background-color: map.get($eternalia-color, "background", "active");
  }
}
</style>
