# session-handoff · 安装向导（每台机一次）

装的是**用户级**技能 + **用户级 hook**，对 Cursor 打开的所有项目生效。  
落点原则见仓库根 [references/placement.md](../../references/placement.md)：跨仓流程放 Agent 用户目录，不要拷进每个 ERP/MES 项目。

## 安装优先级

| 顺序 | 方式 | 何时用 |
| --- | --- | --- |
| **1（推荐）** | **丢给 Agent** | 新机、同事机、重装；在对话里用下方口令 |
| 2 | 自己跑 `install-hook.ps1` / `gh skill install` | Agent 不便执行时 |
| 3 | 完全手工复制 | 无 Agent、无 gh 时 |

### 方式 1 · 丢给 Agent（推荐口令）

把下面整段发给 Agent 即可：

```text
按 ZDS111169/skills 的 session-handoff 安装向导：
1) 确保 session-handoff 在本机用户级 %USERPROFILE%\.cursor\skills\session-handoff\；
2) 执行该夹 scripts\install-hook.ps1（合并 hooks.json，不要覆盖其它 hook）；
3) 从 ZDS111169/rules 同步 context-half-new-chat.mdc 到 %USERPROFILE%\.cursor\rules\；
4) 不要往 User Rules 再贴一份半满长文；
5) 回报已装路径与验收清单勾选结果。
```

Agent 应读本文件与 `scripts/install-hook.ps1`，代为拷贝/执行，最后按下方「验收清单」汇报。

### 方式 2 · 本机一键脚本（备选）

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.cursor\skills\session-handoff\scripts\install-hook.ps1"
```

技能夹还不在时，先让 Agent 从本仓同步，或：

```bash
gh skill install ZDS111169/skills session-handoff --agent cursor --scope user
```

脚本会：创建 `hooks\`、复制 `context-guard.js`、合并 `hooks.json`。

### 方式 3 · 完全手工（最后）

1. 复制 `scripts/context-guard.js` → `%USERPROFILE%\.cursor\hooks\context-guard.js`  
2. 无 `hooks.json`：复制 `assets/hooks.json` → `%USERPROFILE%\.cursor\hooks.json`  
3. 已有 `hooks.json`：合并四个事件（`postToolUse` / `afterAgentResponse` / `stop` / `preCompact`），**不要**整文件覆盖  
4. 命令相对 `%USERPROFILE%\.cursor\`：`node hooks/context-guard.js`  
5. 拷 `rules` 仓 `cursor-global/context-half-new-chat.mdc` → `%USERPROFILE%\.cursor\rules\`  
6. **不要**再贴 User Rules 半满长文  

## 前置

| 项 | 要求 |
| --- | --- |
| 系统 | Windows 10/11 |
| Node | `node -v`（建议 18+） |
| Cursor | Settings → Hooks 可用 |
| 技能落点 | **用户级** `~\.cursor\skills\session-handoff\`（不要只放在某个业务仓项目级当唯一副本） |

## 重载并冒烟

1. 重开 Cursor，或确认 Hooks 里能看到上述事件。  
2. 新开对话，让 Agent 跑一次工具调用。  
3. 应出现：`%USERPROFILE%\.cursor\hooks\state\context-guard\`  
4. 长对话过 50% →「[上下文提醒]」；过 70% → 要求「请新开窗口」。

## 验收清单

- [ ] 技能在用户级：`%USERPROFILE%\.cursor\skills\session-handoff\SKILL.md`  
- [ ] `hooks\context-guard.js` 存在；`hooks.json` 含四条且其它 hook 仍在  
- [ ] `context-half-new-chat.mdc` 存在且 `alwaysApply: true`  
- [ ] User Rules 里**没有**第二份半满长文  
- [ ] 新对话技能列表能看到 `session-handoff`

## 卸载

1. 从 `hooks.json` 去掉指向 `context-guard.js` 的四条。  
2. 可删 `hooks\context-guard.js` 与 `hooks\state\context-guard\`。  
3. 技能夹可留可删。

## 故障

| 现象 | 处理 |
| --- | --- |
| 从不提醒 | Hooks 是否启用；`node` PATH；state 目录有无新文件 |
| 百分比很飘 | 见 [calibration.md](calibration.md) |
| 与别的 hook 冲突 | 合并 hooks.json，勿整文件覆盖 |
| 只有某个项目有 skill、别的仓没有 | 你装成项目级了；改回用户级（见 placement.md） |
