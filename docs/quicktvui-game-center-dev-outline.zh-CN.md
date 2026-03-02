# QuickTVUI 游戏中心开发大纲（中文）

## 1. 项目目标
基于 QuickTVUI + Vue 3 实现电视端游戏中心（类似游戏应用市场），以 `design/` 中的 Figma 导出代码为视觉参考，优先保障遥控器焦点交互体验。

## 2. 范围定义（MVP -> 增强）

### MVP 范围
1. 首页
2. 游戏列表页
3. 游戏详情页
4. 搜索页（虚拟键盘 + 结果区）
5. 排行榜页
6. 个人中心页
7. 路由、焦点、Mock 数据渲染

### 增强范围（MVP 之后）
1. 社区页互动
2. 预告片/预览播放（`es-player-manager + es-video-player`）
3. 后端 API 接入（替换 Mock）
4. 本地历史/收藏持久化

## 3. QuickTVUI 强约束（必须遵守）
基于本地 `.docs/` 与项目规范整理。

1. 不能按浏览器 DOM 思维开发。
2. 仅使用允许标签（`div`、`span`、`qt-*`、`es-*`）。
3. 页面生命周期与按键函数命名必须严格正确：
- `onESCreate`、`onESResume`、`onESPause`、`onESDestroy`
- `onBackPressed`
4. 生命周期/返回函数必须在 `setup()` 中定义并 `return`。
5. 每个页面必须有焦点入口（`:autofocus="true"` 或列表 `:autofocusPosition`）。
6. 页面根容器尺寸固定为 `1920x1080`。
7. 列表分页必须满足：
- `:listenBoundEvent="true"`
- 绑定 `@item-bind`
- loading 模板 `type=1002`
- 到底模板 `type=1003`
8. 使用 `focusScale` 的容器/列表需关闭裁剪：
- `:clipChildren="false"`
- 列表还需 `:clipPadding="false"`
9. 涉及视频预览/播放时：
- 不用 web-view 承担播放能力
- 使用 `ESPlayerManager + ESVideoPlayer`

## 4. 页面信息架构（映射 `design/`）

1. `/home`：首页（推荐位 + 分区）
2. `/games`：游戏列表（分类筛选）
3. `/game-detail`：详情页（通过 params 传 `id`）
4. `/search`：搜索页（虚拟键盘 + 结果网格）
5. `/ranking`：排行榜
6. `/profile`：个人中心
7. `/community`：社区（第二阶段）
8. `/error`：错误兜底页

## 5. 目录与模块建议

1. 页面目录 `src/views/`：
- `home.vue`
- `games.vue`
- `game-detail.vue`
- `search.vue`
- `ranking.vue`
- `profile.vue`
- `community.vue`
2. 组件目录 `src/components/`：
- 顶部运营位
- 分类/筛选条
- 游戏图标卡片
- 海报/横幅卡片
- 虚拟键盘
3. 数据目录 `src/data/`：
- `models.ts`（Game/User/Ranking/Post）
- `mock.ts`（初始化数据）
4. 组合式逻辑 `src/composables/`：
- `useGameCenterData.ts`
- `useFocusMap.ts`
- `useSearchInput.ts`

## 6. 分阶段实施计划

### Phase 0：基线清理
1. 修正框架导入规范（`defineComponent` 从 `vue` 导入）。
2. 统一页面契约（`onESCreate`、`onBackPressed`、autofocus）。
3. 统一根容器显式尺寸 `1920x1080`。

### Phase 1：应用骨架与路由
1. 扩展 `src/routes.ts` 为完整游戏中心路由。
2. 建立所有页面骨架（包含生命周期和返回处理）。
3. 抽取顶部公共运营区组件。

### Phase 2：首页 + 列表页
1. 首页：
- 焦点大图推荐区
- 推荐分区/热门新品标识
2. 列表页：
- 分类切换
- `qt-grid-view` 数据绑定
- 分页模板约束（`1002/1003`）

### Phase 3：详情页 + 搜索页
1. 详情页：
- 核心信息、截图、操作按钮
- 推荐内容区
2. 搜索页：
- 遥控器友好虚拟键盘
- 关键字过滤与结果网格
- 键盘区与结果区焦点跳转

### Phase 4：排行榜 + 个人中心
1. 排行榜：
- 顶部名次卡 + 列表化排行项
- 不采用 web 表格写法，改为 QuickTVUI 列表结构
2. 个人中心：
- 用户信息、最近游玩、排名记录

### Phase 5：社区（增强）
1. 动态列表与卡片模板
2. 点赞/评论等 Mock 交互
3. 分页与绑定事件完善

### Phase 6：播放能力（可选增强）
1. 按需添加播放器依赖：
- `@extscreen/es3-player`
- `@extscreen/es3-video-player`
- `@extscreen/es3-player-manager`
2. 在 `main.ts` 注册播放器能力
3. 用 `es-player-manager` 实现窗口模式切换（小窗/全屏/浮窗）

### Phase 7：验收与发布准备
1. 焦点路径巡检（无死角、无焦点丢失）
2. 返回键行为巡检（逐路由核对 `onBackPressed`）
3. 分页、加载、到底状态验收
4. 电视分辨率与安全边距验证
5. Android 构建验证：`npm run build:android`

## 7. 数据与状态策略
1. 先基于 `design/src/app/data/mockData.ts` 映射本地 Mock。
2. 页面状态以 `ref/reactive` 为主。
3. 偏好类信息可用 `useESLocalStorage()` 持久化。
4. 列表数据结构优先支持增量追加和分页。

## 8. 焦点与交互策略
1. 所有可交互卡片/按钮显式声明 `:focusable="true"`。
2. 每页设置明确焦点入口（`autofocus` 或 `autofocusPosition`）。
3. 复杂跳转使用 `nextFocusName` 定义方向关系。
4. 子元素使用 `duplicateParentState` 同步焦点态。
5. 焦点放大场景关闭父容器裁剪，避免 UI 被截断。

## 9. 验收标准
1. 主要页面均可通过路由进入并通过返回键退出。
2. 遥控器可完整操作主要流程。
3. 无禁用 HTML 标签与浏览器专属 API。
4. 列表分页模板遵守 `1002/1003` 约定。
5. `design/` 的功能意图已完成 QuickTVUI 化映射。
6. Android 构建通过。

## 10. 风险与应对
1. 风险：Figma 导出为 Web React 代码，不能直接复用。
应对：只复用视觉结构，全部按 QuickTVUI 组件重写。
2. 风险：焦点路径复杂导致焦点困住。
应对：每页维护焦点地图并做方向键巡检。
3. 风险：大列表影响性能。
应对：分页加载 + 模板复用 + 降低首屏压力。
4. 风险：需求扩张影响交付节奏。
应对：先锁定 MVP，再逐阶段增强。

## 11. 本轮交付
1. 中文开发大纲已落地。
2. 提示词日志已追加“改动后立即提交”规则。

## 12. 本地文档依据
1. `.docs/zh-CN/component/list-view.md`
2. `.docs/zh-CN/component/grid-view.md`
3. `.docs/zh-CN/component/waterfall.md`
4. `.docs/zh-CN/component/video-player/introduction.md`
5. `.docs/zh-CN/component/player-manager/introduction.md`
6. `.docs/zh-CN/component/player-manager/window.md`
7. `.docs/zh-CN/component/player-manager/installation.md`
8. `.docs/zh-CN/guide/page/lifecycle.md`
9. `.docs/zh-CN/guide/focus/basic.md`
10. `.docs/zh-CN/guide/focus/auto-focus.md`
11. `.docs/zh-CN/guide/router/introduction.md`
12. `.docs/zh-CN/guide/router/limit.md`
