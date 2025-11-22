<template>
  <div class="inner-panel">
    <InnerLink :to="'/tips/' + props.data.Name">
      <h3 class="font-size-xl">{{ props.data.Name }}</h3>
    </InnerLink>
    <div>設定数：{{ props.data.TipsNum }}件</div>
    <div v-if="props.data.LatestTip.length > 0">
      最新公開：<InnerLink
        :to="'/tips/' + props.data.Name + '/' + props.data.LatestTip[0].Name"
        :text="props.data.LatestTip[0].Name"
      />&nbsp;<CommonNote :text="props.data.LatestTip[0].PublicationDateTime" />
    </div>
    <div v-if="props.data.LatestTip.length > 1">
      最終更新：<InnerLink
        :to="'/tips/' + props.data.Name + '/' + props.data.LatestTip[1].Name"
        :text="props.data.LatestTip[1].Name"
      />&nbsp;<CommonNote :text="props.data.LatestTip[1].PublicationDateTime" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CategoryPublicInfo } from "~/utils/types/tip/category";

interface Props {
  data: CategoryPublicInfo;
}
const props = withDefaults(defineProps<Props>(), {
  //
});
</script>

<style scoped lang="scss">
@use "sass:map";
</style>
