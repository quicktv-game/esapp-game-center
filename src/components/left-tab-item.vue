<template>
  <div
    class="left-tab-item-root"
    :focusable="true"
    :focusScale="1.05"
    :enableFocusBorder="true"
    eventClick
    eventFocus
    :clipChildren="false"
  >
    <div
      class="left-tab-item-focus-bg"
      :focusable="false"
      :duplicateParentState="true"
      :showOnState="['focused', 'selected']"
    />
    <qt-text
      class="left-tab-item-text"
      text="${text}"
      gravity="center"
      :duplicateParentState="true"
      :focusable="false"
    />
    <div
      class="left-tab-item-select-line"
      :focusable="false"
      :duplicateParentState="true"
      showOnState="selected"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'LeftTabItem',
})
</script>

<style>
.left-tab-item-root {
  width: 280px;
  height: 72px;
  background-color: transparent;
  justify-content: center;
  align-items: center;
  border-radius: 36px;
  margin-top: 12px;
  margin-bottom: 12px;
  margin-left: 24px;
  margin-right: 24px;
}

.left-tab-item-focus-bg {
  width: 280px;
  height: 72px;
  position: absolute;
  left: 0px;
  top: 0px;
  background-color: #2f3f5a;
  border-radius: 36px;
}

.left-tab-item-text {
  width: 220px;
  height: 48px;
  color: #bfc8d7;
  focus-color: #ffffff;
  select-color: #ffffff;
  font-size: 30px;
}

.left-tab-item-select-line {
  width: 10px;
  height: 42px;
  position: absolute;
  left: 0px;
  top: 15px;
  background-color: #f5a623;
  border-top-right-radius: 6px;
  border-bottom-right-radius: 6px;
}
</style>
