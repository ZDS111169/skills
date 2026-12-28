# Skills

<p align="center">
  <strong>可移植的 Agent Skill 合集</strong><br/>
  一份 <code>SKILL.md</code>，多端可用：Cursor · Claude Code · Codex · Copilot · Gemini …
</p>

<p align="center">
  <a href="#toc-skills">已收录</a> ·
  <a href="#toc-install">安装</a> ·
  <a href="#toc-agents">多 Agent</a> ·
  <a href="#toc-usage">怎么用</a> ·
  <a href="#toc-contribute">贡献</a>
</p>

---

## 这是什么

[Agent Skills](https://agentskills.io/home) 的定义是：一种轻量、开放的格式，用来给 AI 代理扩展专门知识和工作流程。

原文：Agent Skills are a lightweight, open format for extending AI agent capabilities with specialized knowledge and workflows.

官方对它怎么起作用的说明是：把流程性知识，以及公司、团队、个人的上下文，打包成可移植、可版本管理的文件夹，代理按需加载。一个技能就是这样一个文件夹。其中必须有 `SKILL.md`（名称、何时使用、具体步骤），需要时再带上 `scripts/`（可执行脚本）、`references/`（说明）和 `assets/`（模板或图片）。Cursor 的挂载方式见 [Cursor Skills](https://cursor.com/docs/skills)。

挂上之后：

| 好处  | 说明  |
| --- | --- |
| 专门知识可复用 | 多步流程写成固定步骤，换一次对话仍然一样 |
| 按需加载 | 平时只看到技能的名字和一句话；对上任务才读正文 |
| 整夹可带走 | 脚本和说明在同一个文件夹里，复制或安装后就能用 |
| 跨产品 | 同一份技能可用于 Cursor、Claude Code、Codex、Copilot、Gemini 等支持该格式的代理 |

规范没有写死个数。每个技能的名字和 description 每轮都会被看到，所以宜少而准。建议大约 20 个，不要超过 50。再多就合并，或把不常用的改成只能用 `/名字` 调用。

仓库：`ZDS111169/skills`  
姊妹仓（Rules）：[`ZDS111169/rules`](https://github.com/ZDS111169/rules)

> **重要声明（请先读）**  
> 1. **Skills 与 Rules 分仓**：本仓只放 Skill；常驻规则在 [`ZDS111169/rules`](https://github.com/ZDS111169/rules)（公开库）。  
> 2. **配套关系见下表**；改配套时两边 README 都要改。

---

<h2 id="toc-skills">已收录</h2>

| Skill | 一句话 | 推荐口令 | 斜杠  |
| --- | --- | --- | --- |
| **stormx** | 改造版 STORM：五视角调研 → 矛盾图谱 → 简报 → 评审 → 学习链（非斯坦福原版） | `用STORMX方式研究【主题】` | `/stormx` |
| **5w2h** | 5W2H 把问题 / 立项说清楚，输出可执行陈述 | `用5W2H分析【主题】` | `/5w2h` |
| **night-self-check** | 下班后的分档检查。脚本在该夹的 `scripts/`。默认 18:40 至次日 08:20（08:30 前结束） | `夜间自检`、`晚上自检`、`下班自检` | `/night-self-check` |
| **author-skill** | 按规范新做一个技能夹，并更新本 README | `按规范做技能` / `写一个 skill` | `/author-skill` |
| **batch-family** | 同构界面/模块整族改；ERP·MES·小程序·网页·上位机通用 | `批量改` / `批量改此处`；单点用 `单独改` | `/batch-family` |
| **change-test-md** | 改完先自检，再生成待测项 MD；「于右侧打开」只开待测项；解释在回复或 `_Notes.md` | `生成测试md` / `于右侧打开` / `测试项清单` | `/change-test-md` |
| **session-handoff** | 50%–70%（约 60%）写交接给收工块；超过 70% 必须特别提醒新开；低于 50% 不出。百分比靠用户级 hook 估算 | 自动；也可说 `会话交接` / `准备新开` | `/session-handoff` |
| **progress-align** | 改前按口令只对一份：对照进度=交接/阶段进度；对照大纲=cursor.md；对照 A.md=AGENTS.md | `对照进度` / `对照大纲` | `/progress-align` |
| **problem-retro** | 同题第二次写入业务仓 `docs/问题解决/`（现象、根因、改法、避免再犯）；第三次先写更深复盘再改 | `同题第二次` / `记到问题解决` / `先写复盘再改` | `/problem-retro` |
| **local-smoke** | 白天本机冒烟：端口、进程、关键页；MES 本机 5173/8002；不改代理、不换端口 | `本机冒烟` / `起停核对` | `/local-smoke` |
| **cross-repo-align** | ERP/MES/小程序分仓对照差异；只出表，不合仓 | `跨仓对照` / `跨仓对照【主题】` | `/cross-repo-align` |
| **change-rollback** | 未提交改动的回滚/收口清单；不擅自 hard reset | `本轮回滚清单` / `未提交收口` | `/change-rollback` |

### 与 Rules 配套（重要）

| Skill | 配套 Rule（在 rules 仓） | 说明 |
| --- | --- | --- |
| **session-handoff** | `cursor-global/context-half-new-chat.mdc`（不要再贴 user/04） | 半满规则只留这一份；步骤在本技能 |
| **batch-family** | `user/02-batch-family.md` | 整族改 |
| **change-test-md** | `user/01-shougong-zijian.md`（可选衔接） | 收工自检后出测试单 |
| **progress-align** | `user/03` 高风险先问等 | 对照进度与对照大纲分开；口令触发本技能 |
| **problem-retro** | `cursor-global/common-rules.mdc` 同题第二次那一行 | 步骤在本技能；第二次落盘，第三次先复盘再改 |
| **local-smoke** | ERP 固定端口等项目规则 | 白天冒烟；夜间仍用 night-self-check |

```text
.
├── README.md
├── references/
│   └── placement.md          # 用户级 vs 项目级；安装先丢给 Agent
├── stormx/
├── 5w2h/
├── night-self-check/
├── author-skill/
├── batch-family/
├── change-test-md/
├── session-handoff/
│   ├── scripts/context-guard.js
│   ├── scripts/install-hook.ps1
│   └── references/install.md + calibration.md
├── progress-align/
│   ├── SKILL.md
│   └── references/sources.md
├── problem-retro/
│   └── SKILL.md
├── local-smoke/
│   ├── SKILL.md
│   └── references/ports.md
├── cross-repo-align/
│   ├── SKILL.md
│   └── references/repo-map.md
└── change-rollback/
    └── SKILL.md
```

每增加一个技能，都要改本文件的「已收录」、上面的目录树和文末更新日志。技能夹内不另放 README。

---

<h2 id="toc-install">安装</h2>

**放哪：两者分开，按需装。不要两处各放一整套。**

| 这类技能 | 装到哪 |
| --- | --- |
| 本仓**现有**技能（交接、整族、测试单、对照进度、对照大纲、复盘、冒烟、回滚、夜间自检等，跟你走、多仓通用） | **Agent 用户级** `~/.cursor/skills/`。本机装一次，打开哪个项目都能用 |
| 只服务**某一个**业务仓、要跟那个仓的 Git 给同事 | **项目级** 该仓的 `.cursor/skills/`（或 `.agents/skills/`）。本仓目前没有这种技能 |

细表与原因：[references/placement.md](references/placement.md)。

**谁来分：** 分类已经写在上面这张表和 `placement.md` 里。方式 1 是让 Agent **照表执行**，不是让它现场自己决定「这个进用户级、那个进项目」。本仓这一批全部用户级；只有你点名「这个技能只给某一个仓」时才装项目级。

**三种方式都写在下面**（优先级：① 丢给 Agent → ② `gh` → ③ 手工复制）。

### 方式 1 · 丢给 Agent（推荐）

Agent 负责拷贝和装 hook，**不改落点**。把下面整段丢给它：

```text
按 ZDS111169/skills 的 references/placement.md：
本仓现有技能全部装到本机用户级 ~/.cursor/skills/，不要拷进 ERP / MES / 小程序项目。
session-handoff 再按它的 install.md 装 hook（install-hook.ps1），半满规则用 rules 仓的 context-half-new-chat.mdc。
只有我点名「这个技能只给某一个仓」时，才装到那个仓的项目级 .cursor/skills/。
```

`session-handoff` 的逐步验收见该技能 `references/install.md`。

### 方式 2 · CLI（备选）

Agent 不方便执行时用。需 [GitHub CLI](https://cli.github.com/) 支持 `gh skill`，并已 `gh auth login`。

默认用户级（本仓现有技能用这条）：

```bash
gh skill install ZDS111169/skills --all --agent cursor --scope user

# 只装一个，仍然是用户级
gh skill install ZDS111169/skills session-handoff --agent cursor --scope user
```

只有点名的单仓技能，才到**那个业务仓的根目录**执行，并且改 scope：

```bash
gh skill install ZDS111169/skills <单仓专用名> --agent cursor --scope project
```

其它主机把 `--agent` 换成 `claude-code` / `codex` / `github-copilot` / `gemini-cli`。不要把本仓现有跨仓技能装成 `--scope project`。

> 不要写成 `<ZDS111169>/<skills>`——尖括号只是文档占位符，命令里要写成 `ZDS111169/skills`。

### 方式 3 · 手动复制（最后）

没有 Agent、也没有 `gh` 时：

1. Download ZIP，或 `git clone https://github.com/ZDS111169/skills.git`
2. 本仓现有技能夹拷到用户级：`~/.cursor/skills/<技能名>/`（Windows：`%USERPROFILE%\.cursor\skills\<技能名>\`）
3. 不要再往每个 ERP / MES / 小程序仓拷一份
4. 将来某个技能被标成「只给某一个仓」时，只把那一个夹拷进该仓 `.cursor/skills/<技能名>/`
5. **新开**对话（必要时重启客户端）后再用

hook 的手工步骤在 `session-handoff/references/install.md` 方式 3。

---

<h2 id="toc-agents">多 Agent 适配</h2>

同一套 `SKILL.md`；差别只在**落盘目录**。本库默认：**用户级**；项目级仅给「只服务该仓」的技能。

### 用户级（全局，本库默认）

| Agent | `--agent` | 用户目录 |
| --- | --- | --- |
| Cursor | `cursor` | `~/.cursor/skills/` |
| Claude Code | `claude-code` | `~/.claude/skills/` |
| Codex | `codex` | `~/.codex/skills/` |
| GitHub Copilot | `github-copilot` | `~/.copilot/skills/` |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` |

Windows 示例（Cursor）：

`C:\Users\<你的用户名>\.cursor\skills\session-handoff\SKILL.md`

### 项目级（仅单仓专用 skill）

多数主机共用：

```text
你的项目/
└── .agents/skills/
    └── （仅该仓需要的技能夹）
```

Claude Code：`.claude/skills/` · Cursor 也认：`.cursor/skills/`

```bash
# 仅当 skill 只服务本仓、且要进 Git 给同事时，在业务仓根目录：
gh skill install ZDS111169/skills <单仓专用名> --agent cursor --scope project
```

**不要**把 session-handoff / change-test-md / batch-family 等跨仓技能只装成 project scope。

### 国内 / 其它常见主机

凡声明兼容 **Agent Skills**（`SKILL.md` + 文件夹规范）的客户端，一般可：

1. 用 `gh skill install ... --agent <主机名>`（若在 [支持列表](https://cli.github.com/manual/gh_skill_install) 中），或
2. 手动拷到该产品文档写明的 skills 目录（不少也读 `.agents/skills/`）

本仓库不绑定单一厂商；内容以流程方法论为主，与具体模型无关。

---

<h2 id="toc-usage">怎么用</h2>

| 场景  | 做法  |
| --- | --- |
| 手动挂上 | 聊天里输入 `/stormx`、`/5w2h`、`/night-self-check`、`/author-skill`、`/batch-family`、`/change-test-md`、`/session-handoff`、`/progress-align`、`/problem-retro` |
| 口令  | 用上表里的整句。夜间检查请说「夜间自检」。白天起停说「本机冒烟」「起停核对」。看本窗做到哪说「对照进度」；看产品纲领说「对照大纲」。同题第二次说「记到问题解决」。分仓差异说「跨仓对照【主题】」。未提交收口说「本轮回滚清单」。整族改说「批量改」；出测试单说「生成测试md」；「于右侧打开」只开待测项。半满交接说「会话交接」 |
| 改完 skill | 新开对话；仍不生效再重启客户端 |
| Rules | 见姊妹仓 [`ZDS111169/rules`](https://github.com/ZDS111169/rules)；拷回本机后生效 |

`stormx`、`5w2h` 设了 `disable-model-invocation: true`，闲聊不会自动挂上，用斜杠或口令。`night-self-check`、`author-skill`、`batch-family`、`change-test-md`、`progress-align`、`problem-retro`、`local-smoke`、`cross-repo-align`、`change-rollback` 靠窄口令命中。`problem-retro` 在同题第二次、第三次时也要读。`session-handoff` 在 50%–70%（约 60%）时执行；超过 70% 必须特别提醒新开。也可用 `/session-handoff`。

---

<h2 id="toc-contribute">自己加一个</h2>

按 `/author-skill` 做。要点：

1. 在本目录新建 `新名字/SKILL.md`，`name` 与文件夹一致
2. 口令写窄，并写明什么情况下不要用
3. 有 `references/`、`scripts/`、`assets/` 时，在 `SKILL.md` 步骤里点名
4. 更新本 README 的「已收录」、目录树、更新日志
5. 带脚本的先跑通，再挂定时任务
6. 自行 commit / push

---

## 更新日志

### 2026-12-28

- `change-test-md`：生成新待测项时，把旧单未打勾（`- [ ]`）的条目整段结转到新项前面；已打勾的不结转。用户说「不要结转」「只出本轮」时跳过

### 2026-12-25

- `local-smoke`：澄序 MES 本机后端改为 **8002**（`start.bat` / Vite 代理）；Docker/发布仍为 8000。勿把本机冒烟写成 8000

### 2026-12-19

- 安装说明写明：本仓现有技能全部用户级，项目级按需另装；方式 1 照 `placement.md` 执行，不由 Agent 现场重分；方式 2（`gh --scope user` / 点名才 `--scope project`）和方式 3（手工拷到用户目录）都写在 README
- 新增 `problem-retro`：同题第二次写入业务仓 `docs/问题解决/`；第三次先写更深复盘再改。Git 仓与用户级各一份
- `progress-align`：`对照进度` 只读交接/阶段进度；`对照大纲` 只读根目录 `cursor.md`；`对照 A.md` 只读 `AGENTS.md`。三句不混读
- 落点约定：跨仓 skill **用户级** Agent 目录；项目级仅单仓专用。安装优先级：**先丢给 Agent**，再 gh，最后手工（`references/placement.md`；install.md / README 已改）
- `session-handoff`：补安装向导 `references/install.md`、多机校准 `references/calibration.md`、一键 `scripts/install-hook.ps1`
- `local-smoke`：明确 MES 要白天冒烟；当时文档写 5173 / 8000（2026-12-25 已改为本机 8002、Docker 8000）
- 新增 `progress-align`、`local-smoke`、`cross-repo-align`、`change-rollback`（对照进度 / 白天冒烟 / 跨仓对照 / 未提交收口）
- `change-test-md`：「于右侧打开」只针对待测项 `*_TestCases.md`；解释项写在 Agent 回复正文，多了再单开 `*_Notes.md`，禁止塞进待测项文件，也不默认右侧打开解释文件

### 2026-12-12

- 技能 description 只留触发词；百分比、测试项全称、整族步骤留在正文，减少每轮注入
- `session-handoff`：提醒前的进度与结论必须写入交接 md 并尽量右侧打开；新窗口读 md 续做，不重新推演整段旧对话
- `change-test-md`：测试项**名称**必须与程序条目全称一致，禁止简写；「如何测试验收」「预计效果」必须具体可执行、可观察

### 2026-12-11

- 收录 `session-handoff`（会话交接 + 提醒新开 + 可复制绝对路径）
- **Rules 拆出独立仓** [`ZDS111169/rules`](https://github.com/ZDS111169/rules)；本仓删除 `rules/` 目录
- 两边 README 增加「与 Skills/Rules 配套」重要声明
- `session-handoff`：50%–70%（约 60%）写交接并给收工块；超过 70% 必须特别提醒新开窗口（已完成 / 未完成 / 验收 + 绝对路径）；低于 50% 不出收工块
- `session-handoff`：新增用户级 hook `scripts/context-guard.js` + `assets/hooks.json`。Agent 看不到上下文百分比，由 hook 估算并注入或自动补发「[上下文提醒]」；压缩前显示真实百分比
- Rules 仓改为公开：https://github.com/ZDS111169/rules

### 2026-12-10

- 更新 `change-test-md`：测试项改为 `- [ ]`/`- [x]` 可点击勾选；「前置条件」仅出现在「未完成 / 阻塞」；可测依赖写入备注；强化 `YYYYMMDD_系统_模块_TestCases.md` 命名
- 收录 `change-test-md`（改完自检 → 分优先级测试 MD → 于右侧打开）
- 口令：`生成测试md`、`生成测试项`、`测试项清单`、`右侧打开`、`于右侧打开`、`本轮测试`、`改完出测试单`
- 修复 README 顶栏 TOC：恢复稳定锚点 `toc-skills` / `toc-install` / `toc-agents` / `toc-usage` / `toc-contribute`
- 更新 `night-self-check` 默认时段：18:40 起（下班后）→ 次日 08:20 汇总，08:30 前结束（上班前）

### 2026-11-26

- 收录 `batch-family`（跨 ERP/MES/小程序/网页/上位机的整族批量改）
- 口令：`批量改`、`批量改此处`；单点：`单独改`、`单量修改`

### 2026-11-23

- 收录 `night-self-check`、`author-skill`
- 按 Agent Skills 的定义补充「这是什么」
- 夜间检查的口令为「夜间自检」「晚上自检」「下班自检」

### 2025-11-23

- README 多 Agent 适配（Cursor / Claude Code / Codex / Copilot / Gemini …）
- 安装说明与目录对照表美化
- STORMX 关联 references子目录，确保挂载上

### 2025-11-22

- 初始化说明
- 收录 `stormx`、`5w2h`

---

<p align="center">
  <sub>MIT-friendly 流程说明书 · 欢迎 Star / Issue / PR</sub>
</p>
