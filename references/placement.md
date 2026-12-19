# 技能放哪：用户级 Agent vs 项目级

本库默认策略。装机与写 README 时以此为准。

## 结论（先记这三句）

1. **跨产品、跟你工作流走的 skill → 用户级 Agent 目录**（Cursor：`%USERPROFILE%\.cursor\skills\`）。  
2. **只对某一个业务仓有意义、要跟 Git 给同事的 → 项目级**（优先 `.agents/skills/`；Cursor 也认 `.cursor/skills/`）。  
3. **安装方式：先丢给 Agent 执行；`gh` / 手工复制是备选。**

## 为什么不要「全部塞进每个项目」

| 放法 | 适合 | 代价 |
| --- | --- | --- |
| 用户级 `~/.cursor/skills/` | session-handoff、change-test-md、batch-family、progress-align、problem-retro、local-smoke、change-rollback、night-self-check、author-skill | 本机一次；所有打开的仓都能用 |
| 项目级 `.agents/skills/` | 只服务该仓的流程（例：某 MES 专属验收戏本） | 进 Git、团队一致；**每个仓一份**，易漂移、占每仓上下文索引 |
| 两个都拷同一套 | 几乎不适合 | 双份维护、口令撞车、改一处漏一处 |

你现在是 **ERP / MES / 小程序分仓**。交接、整族改、测试单、对照进度、冒烟、回滚清单都是跨仓流程 → **应在 Agent 用户级**，不要往 erp-workbench / mes-workbench 各塞一份全集。

## 本库各 skill 建议落点

| Skill | 建议 | 理由 |
| --- | --- | --- |
| session-handoff + hook | **用户级** | hook 本身就是用户级；半满对所有项目生效 |
| change-test-md / batch-family / progress-align / problem-retro / local-smoke / cross-repo-align / change-rollback | **用户级** | 多仓通用。problem-retro 的记录写在**当前业务仓** `docs/问题解决/`，技能本身仍放用户级 |
| night-self-check | **用户级** | 计划任务挂本机用户 |
| stormx / 5w2h / author-skill | **用户级**（默认） | 个人/团队方法论；若某产品仓强制全员同版调研流程，可再项目级拷一份 |
| 将来「仅 MES 对标戏本」类 | **项目级** mes-workbench | 跟仓走、给 MES 同事 |

## 安装优先级（所有 skill + hook）

### 方式 1 · 丢给 Agent（推荐）

在对话里直接说，例如：

```text
按 ZDS111169/skills 的 session-handoff，把技能装到本机用户级，并执行 install-hook.ps1；半满规则用 rules 仓的 context-half-new-chat.mdc。不要贴 User Rules 第二份半满。
```

或：

```text
把 skills 仓里 progress-align、local-smoke、cross-repo-align、change-rollback 同步到 ~/.cursor/skills，用户级。
```

Agent **照上面的落点表执行，不自己重分**。本仓现有技能拷到用户级 `~/.cursor/skills/`；只有表上写「项目级」、或用户点名「只给某一个仓」的那一个，才拷进该仓 `.cursor/skills/`。然后回报路径与验收项。

### 方式 2 · CLI（备选）

```bash
gh skill install ZDS111169/skills --all --agent cursor --scope user
```

只要项目级时才用 `--scope project`（在**该业务仓根目录**执行）。

### 方式 3 · 手动复制（最后）

Clone 本仓后，把技能夹拷到 `~/.cursor/skills\<name>\`。hook 再按 `session-handoff/references/install.md` 手工步。仅当 Agent / gh 不可用时用。
