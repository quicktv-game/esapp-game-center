# QuickTVUI Game Center Development Outline

## 1. Project Goal
Build a TV Game Center app (similar to a game marketplace) using QuickTVUI + Vue 3, based on `design/` as visual reference, with remote-control-first interaction.

## 2. Scope (MVP -> Enhanced)

### MVP Scope
1. Home page
2. Game list page
3. Game detail page
4. Search page (virtual keyboard + results)
5. Ranking page
6. Profile page
7. Basic router, focus navigation, mock data rendering

### Enhanced Scope (After MVP)
1. Community page interaction
2. Trailer/preview playback using `es-player-manager + es-video-player`
3. Backend API integration (replace mock data)
4. Local history/favorites persistence

## 3. QuickTVUI Hard Constraints (Must Follow)
Derived from local `.docs/` + project rules.

1. No web DOM assumptions.
2. Use QuickTVUI/allowed tags only (`div`, `span`, `qt-*`, `es-*`).
3. Page lifecycle naming must be exact:
- `onESCreate`, `onESResume`, `onESPause`, `onESDestroy`
- `onBackPressed`
4. Lifecycle/back handlers must be defined in `setup()` and returned in `return`.
5. Each page must include a focus entry (`:autofocus="true"` or list `:autofocusPosition`).
6. Root page size must be `1920x1080`.
7. For list pagination:
- `:listenBoundEvent="true"`
- bind `@item-bind`
- loading template `type=1002`
- end template `type=1003`
8. For focus scale in containers/lists:
- set `:clipChildren="false"`
- lists also set `:clipPadding="false"`
9. If adding media preview/playback:
- do not use web-view for this requirement
- use `ESPlayerManager` + `ESVideoPlayer` (official recommendation in docs)

## 4. Information Architecture (from `design/`)
Target routes for QuickTVUI migration:

1. `/home` - homepage with featured hero + sections
2. `/games` - full game list + category filter
3. `/game-detail` - game details (pass `id` in params)
4. `/search` - virtual keyboard and result grid
5. `/ranking` - leaderboard
6. `/profile` - user center
7. `/community` - feed/list of posts (phase 2)
8. `/error` - fallback error page

## 5. Recommended Project Structure

1. `src/views/` pages:
- `home.vue`
- `games.vue`
- `game-detail.vue`
- `search.vue`
- `ranking.vue`
- `profile.vue`
- `community.vue`
2. `src/components/` reusable UI:
- top action bar
- tab/filter row
- game icon card
- poster/banner card
- virtual keyboard
3. `src/data/`:
- `models.ts` (Game/User/Ranking/Post)
- `mock.ts` (initial data)
4. `src/composables/`:
- `useGameCenterData.ts`
- `useFocusMap.ts`
- `useSearchInput.ts`

## 6. Technical Plan by Phase

### Phase 0 - Baseline Cleanup
1. Align imports to framework requirements (`defineComponent` from `vue`).
2. Normalize existing pages to QuickTVUI page contract (`onESCreate`, `onBackPressed`, autofocus).
3. Ensure root containers use explicit `1920x1080`.

### Phase 1 - App Shell and Routing
1. Extend `src/routes.ts` to full Game Center routes.
2. Create page skeletons with required lifecycle/back handlers.
3. Build shared top operation area component.

### Phase 2 - Home + Game List
1. Home:
- featured hero area
- recommended rows
- hot/new badges
2. Game list:
- category tabs
- `qt-grid-view` data binding
- pagination contract (`1002/1003`)

### Phase 3 - Game Detail + Search
1. Game detail:
- key info, screenshots, actions
- recommendation section
2. Search:
- remote-friendly virtual keyboard
- query + filtered game grid
- focus movement mapping

### Phase 4 - Ranking + Profile
1. Ranking:
- top cards + list rows (use list components, avoid HTML table pattern)
2. Profile:
- user summary, recent games, ranking records

### Phase 5 - Community (Enhanced)
1. Feed list with post card item templates
2. Like/comment mock interactions
3. Pagination and item binding contract

### Phase 6 - Playback Capability (Optional Enhanced)
1. Add dependencies for player stack if needed:
- `@extscreen/es3-player`
- `@extscreen/es3-video-player`
- `@extscreen/es3-player-manager`
2. Register in `main.ts`
3. Use `es-player-manager` for trailer preview window mode switching

### Phase 7 - QA and Release Readiness
1. Focus path audit (no dead-ends, deterministic direction moves)
2. Back key behavior audit (`onBackPressed` route by route)
3. Pagination/end-state/loading-state checks
4. TV resolution and overscan validation
5. Build verification with `npm run build:android`

## 7. Data and State Strategy
1. Start with local mock data mirrored from `design/src/app/data/mockData.ts`.
2. Keep page state local via `ref/reactive`.
3. Persist lightweight user preferences with `useESLocalStorage()` when needed.
4. Keep list data in list-friendly structure to support incremental append and pagination.

## 8. Focus and Interaction Strategy
1. Every interactive card/button uses `:focusable="true"`.
2. Key entry controls use `:autofocus="true"` on each page.
3. Use `nextFocusName` for complex focus jumps (keyboard -> result grid).
4. Use `duplicateParentState` on child text/icon for visual sync on focus.
5. Keep container clipping disabled where focusScale is enabled.

## 9. Acceptance Criteria
1. All major pages open via router and can return via back key.
2. Remote navigation works for all actionable elements.
3. No banned HTML tags or browser-only APIs in page implementation.
4. Lists support loading/end templates correctly (`1002`, `1003`).
5. Design intent from `design/` is functionally mapped to QuickTVUI components.
6. Build passes for Android target.

## 10. Risks and Mitigation
1. Risk: Figma export is web React code and cannot be copied directly.
Mitigation: Convert visual structure only, re-implement with QuickTVUI components.
2. Risk: Focus path complexity causes trapped focus.
Mitigation: Build focus map per page and verify with directional navigation checklist.
3. Risk: Large lists affect TV performance.
Mitigation: Use list/grid pagination and item template reuse.
4. Risk: Feature creep before core flow is stable.
Mitigation: Deliver by phases and lock MVP first.

## 11. Current Deliverable (This Turn)
1. Development outline document created.
2. Prompt log document created in `docs/` for future AI continuity.

## 12. Local Docs Reference Used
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
