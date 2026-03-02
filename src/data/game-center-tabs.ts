export interface GameCenterCardData {
  _id: string
  type: number
  title: string
  meta: string
  desc: string
  badge: string
  style: {
    width: number
    height: number
  }
  decoration: {
    left: number
    right: number
    top: number
    bottom: number
  }
}

export interface GameCenterTabData {
  _id: string
  type: number
  text: string
  titleSize: number
  decoration: {
    left: number
    right: number
    top: number
    bottom: number
  }
  content: Array<{
    _id: string
    type: number
    title: string
    titleStyle: {
      width: number
      height: number
    }
    style: {
      width: number
      height: number
    }
    itemList: GameCenterCardData[]
  }>
}

const leftTabs = [
  { key: 'home', text: '首页', badge: '热门' },
  { key: 'games', text: '游戏', badge: '推荐' },
  { key: 'ranking', text: '排行', badge: '赛事' },
  { key: 'community', text: '社区', badge: '动态' },
  { key: 'search', text: '搜索', badge: '查找' },
  { key: 'profile', text: '我的', badge: '个人' },
]

function buildCards(tabKey: string, tabName: string, badge: string): GameCenterCardData[] {
  return Array.from({ length: 12 }).map((_, index) => {
    const rank = index + 1
    return {
      _id: `${tabKey}-card-${rank}`,
      type: 1,
      title: `${tabName}内容 ${rank}`,
      meta: `分区 ${Math.ceil(rank / 4)} · 焦点可达`,
      desc: `这里是 ${tabName} 模块占位数据，用于先搭建整体结构。`,
      badge,
      style: {
        width: 300,
        height: 248,
      },
      decoration: {
        left: 18,
        right: 18,
        top: 18,
        bottom: 18,
      },
    }
  })
}

export function buildGameCenterTabsData(): GameCenterTabData[] {
  return leftTabs.map((tab) => {
    return {
      _id: tab.key,
      type: 20000,
      text: tab.text,
      titleSize: 30,
      decoration: {
        left: 20,
        right: 20,
        top: 12,
        bottom: 12,
      },
      content: [
        {
          _id: `${tab.key}-section-0`,
          type: 1002,
          title: `${tab.text}模块`,
          titleStyle: {
            width: 1520,
            height: 70,
          },
          style: {
            width: 1520,
            height: -1,
          },
          itemList: buildCards(tab.key, tab.text, tab.badge),
        },
      ],
    }
  })
}

export const gameCenterTabConfig = {
  defaultFocusIndex: 0,
  defaultIndex: 0,
}
