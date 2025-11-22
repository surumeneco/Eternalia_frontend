<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->
<!-- カテゴリホーム画面 (設定一覧画面) -->
<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->

<template>
  <div>
    <AppMainContents :title="category_name" :pages="['設定集', category_name]" :path="['tips', category_name]">
      <!-- TODO: 検索機能 -->
      <div class="content-divider">
        <CommonAccordion title="検索" is-open="true">
          <div>ここにアコーディオン</div>
        </CommonAccordion>
      </div>
      <!-- TODO: 管理機能 -->
      <div v-show="false" class="content-divider">
        <CommonCardButton text="カテゴリ管理" to="/manages/tips/category/edit" />
      </div>
      <div>
        <CommonHeader text="設定一覧" />
        <!-- TODO: 並び替え機能 -->
        <div class="content-divider">
          <div>ここに並び替えボタン</div>
        </div>
        <template v-if="(tips?.length ?? 0) > 0">
          <template v-for="tip in tips" :key="tip">
            <TipInfoPanel :data="tip" />
          </template>
        </template>
        <template v-else>設定情報を取得できませんでした。</template>
      </div>
    </AppMainContents>
  </div>
</template>

<script setup lang="ts">
import { TipPublicInfo } from "~/utils/types/tip/tip";

const router = useRoute();
const category_name = Array.isArray(router.params.category) ? router.params.category[0] : router.params.category;

const tips = ref<Array<TipPublicInfo>>();
const displayingTips = ref<Array<TipPublicInfo>>(); // Todo: ページングすべき？

onMounted(() => {
  // Todo: データ取得

  createMock(); // Temp
});

// temp: mock
const createMock = () => {
  tips.value = [];
  for (let i = 0; i < 50; i++) {
    const info = new TipPublicInfo();
    info.Category = category_name;
    info.Name = "設定" + i;
    info.Tags = [];
    const tag_num = Math.floor(Math.random() * 10) + 1;
    for (let j = 0; j < tag_num; j++) {
      info.Tags.push("タグ" + j);
    }
    const date = new Date();
    date.setDate(Math.floor(Math.random() * 29) + 1);
    info.PublicationDateTime = date.toLocaleString();
    date.setDate(Math.floor(Math.random() * 29) + 1);
    info.UpdateDateTime = date.toLocaleString();
    tips.value?.push(info);
  }
};
</script>

<style scoped lang="scss">
/* 未作成 */
</style>
