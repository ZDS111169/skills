# 会话交接 · 上下文与双仓

| 项 | 内容 |
| --- | --- |
| 文档编号 | `20261211_APP_ContextHandoff_Handoff` |
| 日期 | `2026-12-11` |
| 仓库 | `C:\Users\AI_AGENT\Desktop\skills-repo`（配套 `C:\Users\AI_AGENT\Desktop\rules-repo`） |

## 目标

上下文 50%–70% 自动交接提醒、超过 70% 特别提醒新开；因 Agent 看不到上下文用量，用全局 hook 估算并触发。

## 关键决策

- Rules 仓公开：https://github.com/ZDS111169/rules （已推 `f2a34a3`）
- Skills 仓：https://github.com/ZDS111169/skills （已推 `72fd096`，之后还有未提交改动，见下）
- 50%–70%（约 60% 也可）：写交接并给收工块提醒
- 超过 70%：必须写交接，回复第一行写「上下文已超过 70%，请新开窗口。」，再给收工块；任务没做完也写
- 收工块三行「已完成」「未完成」「验收」，空一行后交接与相关 md 各一行绝对路径
- 低于约 50%：不写交接、不给收工块和路径行、不催新开
- Agent 看不到上下文百分比，以 hook 发出的「[上下文提醒]」为准
- hook 是用户级（`~/.cursor/hooks.json`），对 Cursor 打开的所有项目生效；其它 IDE 不生效
- 估算：34K 固定前缀 + 对话记录每字节约 0.9 token（用真实 94%、77% 两条对话校准）
- 窗口：`context` 参数 → 压缩时记下的实测值 → Auto（模型名 `default`）300K → 其它 256K
- 每条对话第一次压缩时用真实 token 数自动校准比例；数据在 `%USERPROFILE%\.cursor\hooks\state\context-guard\models.json`
- 实测：Auto 模式下 Cursor 不给 hook 传任何模型参数，窗口变动要等第一次压缩才学到

## 已改路径

| 路径 | 说明 |
| --- | --- |
| `session-handoff/scripts/context-guard.js` | 估算、注入提醒、结束时补发、压缩时校准 |
| `session-handoff/assets/hooks.json` | 用户级 hook 配置 |
| `session-handoff/SKILL.md` | 何时写、安装 hook、估算与校准说明 |
| `%USERPROFILE%\.cursor\hooks.json`、`hooks\context-guard.js` | 本机已安装 |
| `%USERPROFILE%\.cursor\skills\session-handoff\` | 与仓库技能同步 |
| `rules-repo/user/04-context-half-new-chat.md`、`cursor-global/context-half-new-chat.mdc` | 规则源文 |
| `%USERPROFILE%\.cursor\rules\context-half-new-chat.mdc` | 本机常驻规则已覆盖 |
| 两边 `README.md` | 配套说明 |

## 未完成 / 阻塞

| 项 | 原因 | 下一步 |
| --- | --- | --- |
| skills 仓 `context-guard.js`、`SKILL.md` 未提交 | 估算修正与自动校准是推送后改的 | 用户说「推送」后 commit + push |
| Cursor 设置里的用户规则 | 设置里的段落不随文件更新 | 用 `rules-repo/user/04-context-half-new-chat.md` 覆盖 |

## 下一步（给新对话）

1. 用户说「推送」时，提交并推送 skills 仓的两处改动。
2. 若提醒仍不准，先看 `models.json` 的 `ratios`、`windows`、`history`。

## 建议验收

- 本对话已在 53% 收到 hook 自动补发的「[上下文提醒]」，区间提醒已生效。
- 再开一条长对话，确认超过 70% 时出现「请新开窗口」。

## 待打开

C:\Users\AI_AGENT\Desktop\skills-repo\docs\会话交接\20261211_APP_ContextHandoff_Handoff.md

## 新对话开场（可复制）

```text
按交接继续。
```

然后在输入框 `@` 本文件，或粘贴本文件绝对路径。
