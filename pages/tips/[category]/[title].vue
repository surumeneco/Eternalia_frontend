<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->
<!-- 設定詳細画面 -->
<!-- -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- -->

<template>
  <div>
    <AppMainContents :title="tip_name" :pages="['設定集', category_name, tip_name]" :path="['tips', category_name, tip_name]">
      <div v-if="tip.Tags.length > 0"><Icon icon="tag" />{{ TagLine(tip.Tags) }}</div>
      <div class="content-divider">
        <div>公開日：{{ tip.PublicationDateTime }}</div>
        <div>更新日：{{ tip.UpdateDateTime }}</div>
      </div>
      <div v-if="tip.OverView">
        <CommonHeader text="概要" />
        <!-- TODO: 表現方法 -->
        <p style="white-space: pre-wrap">{{ tip.OverView }}</p>
      </div>
      <template v-if="tip.Descriptions.length > 0">
        <div v-for="description in tip.Descriptions" :key="description.Name" class="tip-description">
          <CommonAccordion :title="description.Name" is-open="true">
            <!-- TODO: 表現方法 -->
            <p style="white-space: pre-wrap">{{ description.Text }}</p>
          </CommonAccordion>
        </div>
      </template>
      <template v-if="tip.Relates.length > 0">
        <CommonHeader text="関連設定" class="tip-relates" />
        <div v-for="relate in tip.Relates" :key="relate.Category + '/' + relate.Name">
          <InnerLink :to="'/tips/' + relate.Category + '/' + relate.Name" :text="relate.Category + ' / ' + relate.Name" />
        </div>
      </template>
    </AppMainContents>
  </div>
</template>

<script setup lang="ts">
import { TagLine } from "~/utils/functions/utils";
import { Tip, TipDescription, TipPublicDetail } from "~/utils/types/tip/tip";

const router = useRoute();
const category_name = Array.isArray(router.params.category) ? router.params.category[0] : router.params.category;
const tip_name = Array.isArray(router.params.title) ? router.params.title[0] : router.params.title;

const tip = ref<TipPublicDetail>(new TipPublicDetail());

onMounted(() => {
  // Todo: データ取得

  createMock(); // Temp
});

// temp: mock
const createMock = () => {
  tip.value.Category = category_name;
  tip.value.Name = tip_name;
  tip.value.Tags = [];
  const tag_num = Math.floor(Math.random() * 10) + 1;
  for (let i = 0; i < tag_num; i++) {
    tip.value.Tags.push("タグ" + i);
  }
  tip.value.OverView = "マジでどうしよう" + randomText();
  tip.value.Descriptions = [];
  const description_num = Math.floor(Math.random() * 10) + 1;
  for (let i = 0; i < description_num; i++) {
    const description = new TipDescription();
    description.Name = "項目" + i;
    description.Text = randomText();
    tip.value.Descriptions.push(description);
  }
  tip.value.Relates = [];
  const relates_num = Math.floor(Math.random() * 10);
  for (let i = 0; i < relates_num; i++) {
    const relate_tip = new Tip();
    relate_tip.Category = "カテゴリ" + Math.floor(Math.random() * 10);
    relate_tip.Name = "設定" + Math.floor(Math.random() * 10);
    tip.value.Relates.push(relate_tip);
  }
  const date = new Date();
  date.setDate(Math.floor(Math.random() * 29) + 1);
  tip.value.PublicationDateTime = date.toLocaleString();
  date.setDate(Math.floor(Math.random() * 29) + 1);
  tip.value.UpdateDateTime = date.toLocaleString();
};

// Temp: mock
const randomText = () => {
  let result = "項目詳細の説明。";
  let pattern = 0;
  let times = 0;
  while (true) {
    pattern = Math.floor(Math.random() * 100);
    if (times < 20) pattern += 5;
    if (pattern < 5) return result;
    else if (pattern < 30) result += "改行入り項目詳細の説明。\n";
    else result += "項目詳細の説明。";
    times++;
  }
};
</script>

<style scoped lang="scss">
.tip-description {
  margin-top: 2rem;
}

.tip-relates {
  margin-top: 2rem;
}
</style>
