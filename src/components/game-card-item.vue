<template>
  <div
    class="game-card-item-root"
    :focusable="true"
    :focusScale="1.06"
    :enableFocusBorder="true"
    eventClick
    :clipChildren="false"
  >
    <qt-text
      class="game-card-item-badge"
      text="${badge}"
      gravity="center"
      :focusable="false"
    />
    <qt-text
      class="game-card-item-title"
      text="${title}"
      gravity="left|center"
      :duplicateParentState="true"
      :focusable="false"
    />
    <qt-text
      class="game-card-item-meta"
      text="${meta}"
      gravity="left|center"
      :duplicateParentState="true"
      :focusable="false"
    />
    <qt-text
      class="game-card-item-desc"
      text="${desc}"
      gravity="left|center"
      :lines="2"
      :focusable="false"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'GameCardItem',
})
</script>

<style>
.game-card-item-root {
  width: 300px;
  height: 248px;
  background-color: #1e2635;
  border-radius: 20px;
  padding-top: 16px;
  padding-left: 20px;
  padding-right: 20px;
  padding-bottom: 16px;
  focus-background-color: #30415e;
}

.game-card-item-badge {
  width: 92px;
  height: 36px;
  background-color: #f5a623;
  color: #1d1f26;
  border-radius: 18px;
  font-size: 20px;
}

.game-card-item-title {
  width: 250px;
  height: 48px;
  margin-top: 18px;
  color: #ffffff;
  focus-color: #ffffff;
  font-size: 30px;
}

.game-card-item-meta {
  width: 250px;
  height: 36px;
  margin-top: 6px;
  color: #8ea2c2;
  focus-color: #c7d8f0;
  font-size: 24px;
}

.game-card-item-desc {
  width: 250px;
  height: 64px;
  margin-top: 12px;
  color: #9faec5;
  font-size: 22px;
}
</style>
