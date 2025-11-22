<template>
  <div class="topic-path-container font-size-s">
    <template v-if="(path?.length ?? 0) <= 0">
      <span>ホーム</span>
    </template>
    <template v-else>
      <InnerLink to="/" text="ホーム" />
    </template>
    <template v-if="path">
      <template v-for="(p, index) in path" :key="p">
        <span class="path">
          <Icon icon="caret-right" class="path-divider" />
          <template v-if="path.length <= index + 1">
            {{ pages?.[index] || p }}
          </template>
          <template v-else>
            <InnerLink :to="FullPathList[index]" :text="pages?.[index] || p" />
          </template>
        </span>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
interface Props {
  pages: Array<string> | undefined;
  path: Array<string> | undefined;
}
const props = withDefaults(defineProps<Props>(), {
  pages: undefined,
  path: undefined,
});

const FullPathList = computed(() => {
  let links: Array<string> = [];
  let nowPath = "";
  props.path?.forEach((p: string) => {
    nowPath += "/" + p;
    links.push(nowPath);
  });
  return links;
});
</script>

<style scoped lang="scss">
@use "sass:map";

.topic-path-container {
  margin: map.get($eternalia-margin, "content");
  padding: map.get($eternalia-padding, "topic-path");
  background-color: map.get($eternalia-color, "background", "bold");
  border-top: 2px solid map.get($eternalia-color, "border", "bold");
  border-bottom: 2px solid map.get($eternalia-color, "border", "bold");
  box-shadow: 0px 0px 15px 5px map.get($eternalia-color, "background", "bold");
  color: map.get($eternalia-color, "text", "note");
}

.path-divider {
  margin: map.get($eternalia-margin, "topic-path-divider");
}

.path {
  display: inline-block;
}
</style>
