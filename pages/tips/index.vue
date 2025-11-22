<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->
<!-- 設定集ホーム画面 (カテゴリ一覧画面) -->
<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->

<template>
  <div>
    <AppMainContents title="設定集" :pages="['設定集']" :path="['tips']">
      <!-- TODO: 管理機能 -->
      <div v-show="false" class="content-divider">
        <CommonCardButton text="カテゴリ管理" to="/manages/tips/category" />
      </div>
      <div class="content-divider">
        <CommonHeader text="最終更新カテゴリ" />
        <template v-if="latest_category">
          <CategoryInfoPanel :data="latest_category" />
        </template>
        <template v-else>更新情報を取得できませんでした。</template>
      </div>
      <div>
        <CommonHeader text="カテゴリ一覧" />
        <template v-if="(categories?.length ?? 0) > 0">
          <template v-for="category in categories" :key="category.Name">
            <CategoryInfoPanel :data="category" />
          </template>
        </template>
        <template v-else>カテゴリ情報を取得できませんでした。</template>
      </div>
    </AppMainContents>
  </div>
</template>

<script setup lang="ts">
import { CategoryLatestInfo, CategoryPublicInfo } from "~/utils/types/tip/category";

const latest_category = ref<CategoryPublicInfo | null>(null);
const categories = ref<Array<CategoryPublicInfo>>([]);

onMounted(() => {
  createMock(); // Temp

  chooseLatestCategory();
});

const chooseLatestCategory = () => {
  latest_category.value = null;
  if ((categories.value?.length ?? 0) < 1) return;
  categories.value.forEach((info: CategoryPublicInfo) => {
    // 最終更新が設定されてない or 新たな最終更新があったら置き換え
    if (
      !latest_category.value ||
      new Date(latest_category.value.LatestTip[1].PublicationDateTime) < new Date(info.LatestTip[1].PublicationDateTime)
    ) {
      latest_category.value = info;
      return;
    }
  });
};

// temp: mock
const createMock = () => {
  categories.value = [];
  for (let i = 0; i < 10; i++) {
    const info = new CategoryPublicInfo();
    info.Name = "カテゴリ" + i;
    info.TipsNum = Math.round(Math.random() * 100);
    info.LatestTip.push(new CategoryLatestInfo());
    info.LatestTip.push(new CategoryLatestInfo());
    info.LatestTip[0].Name = "最新設定" + i;
    info.LatestTip[1].Name = "最終設定" + i;
    const date = new Date();
    date.setDate(Math.floor(Math.random() * 29) + 1);
    info.LatestTip[0].PublicationDateTime = date.toLocaleString();
    date.setDate(Math.floor(Math.random() * 29) + 1);
    info.LatestTip[1].PublicationDateTime = date.toLocaleString();
    categories.value?.push(info);
  }
};
</script>

<style scoped lang="scss">
@use "sass:map";
</style>
