# AI Prompt Log

## Purpose
Record user prompts and collaboration rules for this repository so later AI participants can continue work with full context.

## Logging Rules
1. Record each user prompt in this file before or during implementation.
2. Keep exact wording for the core requirement when possible.
3. Link each prompt to produced deliverables.
4. Keep chronological order (oldest -> newest).
5. After completing any code/document change, commit immediately.

## Prompt Entries

| Date | Prompt | Intent | Deliverable |
| --- | --- | --- | --- |
| 2026-03-02 | 检查工作区，提交代码，你提交的代码都以AI的名字开头，比如你的用codex | Check workspace changes and commit with AI name prefix in commit message | Commit `2bdfe2e` with message `codex: add design workspace` |
| 2026-03-02 | 现在需要做一个游戏中心，类似游戏应用市场。design文件夹是figma设计的图导出的代码供你参考。我给你定个规矩，我给你的提示词需要你记录到文档上，写完代码的时候和这个提示词文档一块提交，最好放到docs目录，能让后续的参与AI能快速的理解。你先做一份软件开发大纲，用quicktvui开发。 | Start Game Center project planning using QuickTVUI, and establish prompt logging in `docs/` | `docs/quicktvui-game-center-dev-outline.md` + this prompt log |
| 2026-03-02 | 以后你做完之后就提交，大纲在做一份中文的，以后你任何改动后执行完毕就提交 | Add Chinese outline and enforce commit-after-change workflow | `docs/quicktvui-game-center-dev-outline.zh-CN.md` + commit with `codex:` prefix |
| 2026-03-02 | 你参考/Users/liulipeng/workspace/esapp/esapp-xiaoyou-science这个项目中的tab在左侧的实现，先把项目主体结构搭建起来 | Build initial Game Center app shell with left-side tab navigation based on referenced project style | `src/views/home.vue`, `src/components/left-tab-item.vue`, `src/components/game-card-item.vue`, `src/data/game-center-tabs.ts` |

## Entry Template

| Date | Prompt | Intent | Deliverable |
| --- | --- | --- | --- |
| YYYY-MM-DD | user prompt text | one-line intent | files/commit IDs |
