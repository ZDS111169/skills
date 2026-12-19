# session-handoff · 安装向导（每台机一次）

给同事或新电脑用。装的是**用户级 hook**，对 Cursor 打开的所有项目生效。

## 前置

| 项 | 要求 |
| --- | --- |
| 系统 | Windows 10/11（路径以 `%USERPROFILE%` 为例） |
| Node | 命令行能跑 `node -v`（建议 18+） |
| Cursor | 能打开 Settings → Hooks |
| 技能夹 | 本机已有 `session-handoff`（`gh skill install` 或从本仓拷到 `%USERPROFILE%\.cursor\skills\session-handoff\`） |

## 五步安装

### 1. 确认技能正文在

```text
%USERPROFILE%\.cursor\skills\session-handoff\SKILL.md
%USERPROFILE%\.cursor\skills\session-handoff\scripts\context-guard.js
%USERPROFILE%\.cursor\skills\session-handoff\assets\hooks.json
```

没有就从 GitHub `ZDS111169/skills` 的 `session-handoff/` 拷整夹。

### 2. 安装 hook 脚本（推荐一键）

在 PowerShell（可对 skills 仓根目录）执行：

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.cursor\skills\session-handoff\scripts\install-hook.ps1"
```

或从本仓：

```powershell
powershell -ExecutionPolicy Bypass -File .\session-handoff\scripts\install-hook.ps1
```

脚本会：

- 创建 `%USERPROFILE%\.cursor\hooks\`
- 复制 `context-guard.js` → `hooks\context-guard.js`
- 合并或写入 `%USERPROFILE%\.cursor\hooks.json`（**保留**已有其它 hook）

### 3. 手工安装（不用脚本时）

1. 复制 `scripts/context-guard.js` → `%USERPROFILE%\.cursor\hooks\context-guard.js`  
2. 若还没有 `hooks.json`：复制 `assets/hooks.json` → `%USERPROFILE%\.cursor\hooks.json`  
3. 若已有 `hooks.json`：把 `assets/hooks.json` 里四个事件（`postToolUse` / `afterAgentResponse` / `stop` / `preCompact`）**合并**进去，不要整文件覆盖掉别人的 hook  
4. `hooks.json` 里命令是 `node hooks/context-guard.js`，相对路径相对于 `%USERPROFILE%\.cursor\`（Cursor 用户目录）

### 4. 挂常驻规则（半满行为）

从姊妹仓 `ZDS111169/rules` 拷：

```text
cursor-global/context-half-new-chat.mdc
→ %USERPROFILE%\.cursor\rules\context-half-new-chat.mdc
```

**不要**再把 `user/04-context-half-new-chat.md` 贴进 Cursor Settings → User Rules（会与 `.mdc` 重复注入）。

### 5. 重载并冒烟

1. 重开 Cursor，或确认 Settings → Hooks 里能看到上述事件。  
2. 新开一个对话，随便让 Agent 跑一次工具调用。  
3. 看是否生成了状态目录：  
   `%USERPROFILE%\.cursor\hooks\state\context-guard\`  
4. 长对话过 50% 应出现「[上下文提醒]」；过 70% 应要求写「请新开窗口」。

## 验收清单

- [ ] `node %USERPROFILE%\.cursor\hooks\context-guard.js` 能启动（无输入会很快结束或等 stdin，不报「找不到模块」即可）  
- [ ] `hooks.json` 含四个 context-guard 事件，且其它 hook 仍在  
- [ ] `context-half-new-chat.mdc` 存在且 `alwaysApply: true`  
- [ ] User Rules 里**没有**第二份半满长文  
- [ ] 新对话里技能列表能看到 `session-handoff`

## 卸载

1. 从 `hooks.json` 去掉指向 `context-guard.js` 的四条。  
2. 可删 `hooks\context-guard.js` 与 `hooks\state\context-guard\`。  
3. 技能夹可留可删，不影响其它技能。

## 故障

| 现象 | 处理 |
| --- | --- |
| 从不提醒 | 查 Hooks 是否启用；查 `node` 是否在 Cursor 能调用的 PATH；看 state 目录有无新文件 |
| 百分比很飘 | 见 [calibration.md](calibration.md) |
| 与别的 hook 冲突 | 合并 hooks.json，勿互相覆盖整文件 |
