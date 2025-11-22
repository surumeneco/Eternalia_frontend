<template>
  <div class="inner-panel">
    <InnerLink :to="'/tips/' + props.data.Category + '/' + props.data.Name">
      <h3 class="font-size-xl">{{ props.data.Name }}</h3>
    </InnerLink>
    <div v-if="props.data.Tags.length > 0"><Icon icon="tag" />{{ TagLine(props.data.Tags) }}</div>
    <div>
      <div>公開日：{{ props.data.PublicationDateTime }}</div>
      <div>更新日：{{ props.data.UpdateDateTime }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { TagLine } from "~/utils/functions/utils";
import type { TipPublicInfo } from "~/utils/types/tip/tip";

interface Props {
  data: TipPublicInfo;
}
const props = withDefaults(defineProps<Props>(), {
  //
});
</script>

<style scoped lang="scss">
@use "sass:map";
</style>
