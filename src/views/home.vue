<template>
  <div class="game-center-root" :clipChildren="false" :clipPadding="false">
    <qt-tabs
      class="game-center-tabs"
      tabClass="game-center-tabs"
      tabNavBarClass="game-center-tab-nav"
      tabPageClass="game-center-tab-page"
      :horizontal="false"
      :autofocus="true"
      :tabs="tabDatas"
      :tabConfig="tabConfig"
      :tabContentBlockFocusDirections="['right']"
      :verticalFadingEdgeEnabled="true"
      :fadingEdgeLength="100"
      :clipChildren="false"
      :clipPadding="false"
    >
      <template #tab-item>
        <left-tab-item :type="20000" />
      </template>

      <template #waterfall-item>
        <game-card-item :type="1" />
      </template>
    </qt-tabs>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { qtTabsRef } from '@quicktvui/quicktvui3'
import { useESRouter } from '@extscreen/es3-router'
import LeftTabItem from '../components/left-tab-item.vue'
import GameCardItem from '../components/game-card-item.vue'
import { buildGameCenterTabsData, gameCenterTabConfig } from '../data/game-center-tabs'

export default defineComponent({
  name: 'home',
  components: {
    LeftTabItem,
    GameCardItem,
  },
  setup() {
    const router = useESRouter()
    const tabDatas = qtTabsRef()
    const tabConfig = gameCenterTabConfig

    function onESCreate() {
      tabDatas.value = buildGameCenterTabsData()
    }

    function onBackPressed() {
      router.back()
    }

    return {
      tabDatas,
      tabConfig,
      onESCreate,
      onBackPressed,
    }
  },
})
</script>

<style>
.game-center-root {
  width: 1920px;
  height: 1080px;
  background-color: #0f1623;
}

.game-center-tabs {
  width: 1920px;
  height: 1080px;
  background-color: transparent;
}

.game-center-tab-nav {
  width: 340px;
  height: 1080px;
  background-color: #131c2d;
  padding-top: 80px;
  padding-bottom: 80px;
  clip-children: false;
}

.game-center-tab-page {
  width: 1580px;
  height: 1080px;
  background-color: transparent;
  padding-top: 68px;
  padding-left: 24px;
  padding-right: 24px;
  padding-bottom: 24px;
  clip-children: false;
}
</style>
