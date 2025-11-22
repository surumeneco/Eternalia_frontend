<template>
  <Col column="auto">
    <li>
      <InnerLink v-if="!outerLink" :to="props.link" :text="props.text" class="nav-menu-item" />
      <OuterLink v-if="outerLink" :to="props.link" :text="props.text" class="nav-menu-item" />
    </li>
  </Col>
</template>

<script setup lang="ts">
interface Props {
  text: string;
  link: string;
  isOuterLink?: boolean | "true" | "false";
}
const props = withDefaults(defineProps<Props>(), {
  text: "",
  link: "#",
  isOuterLink: false,
});

const outerLink = computed(() => {
  return props.isOuterLink !== "false" || props.isOuterLink;
});
</script>

<style scoped lang="scss">
@use "sass:map";

.nav-menu-item {
  padding: map.get($eternalia-padding, "menu-item") !important; // Colのpm-0に消されるのでimportant
  color: map.get($eternalia-color, "text", "base");
  font-weight: bold;
  position: relative;
  &::before {
    content: attr(data);
    display: block;
  }
  &::after {
    content: "";
    display: block;
    position: absolute;
    bottom: 0;
    right: 0;
    left: 0;
    margin: auto;
    justify-content: center;
    height: 5px;
    background-color: map.get($eternalia-color, "concept", "heavy");
    transition: width 250ms;
    width: 0;
  }
  &:hover {
    background-color: map.get($eternalia-color, "concept", "bold");
    &::after {
      width: 100%;
    }
  }
}

li,
a {
  display: inline-block;
  text-decoration: none;
}
</style>
