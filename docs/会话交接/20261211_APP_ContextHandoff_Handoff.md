# 会话交接 · 上下文与双仓

| 项 | 内容 |
| --- | --- |
| 文档编号 | `20261211_APP_ContextHandoff_Handoff` |
| 日期 | `2026-12-11` |
| 仓库 | `C:\Users\AI_AGENT\Desktop\skills-repo` |

## 目标

半满自动交接、Rules 公开库、测试单与交接的路径写法。

## 关键决策

- Rules 仓公开：https://github.com/ZDS111169/rules
- Skills 仓：https://github.com/ZDS111169/skills （`78ff0fa`）
- 50%–70%（建议约 60%）：写交接并给收工块提醒。这是本轮任务刚好做完或检查点最合适的节点
- 超过 70%：必须写交接，并特别提醒「请新开窗口」。任务没做完也写
- 收工块三行是「已完成」「未完成」「验收」，空一行后交接与相关 md 各一行绝对路径
- 低于约 50%：不写交接、不给收工块和路径行、不催新开
- Agent 看不到上下文百分比：用户级 hook `~/.cursor/hooks/context-guard.js` 估算并注入或自动补发「[上下文提醒]」；压缩前显示真实百分比（已装，已在本对话触发）

## 已改路径

| 路径 | 说明 |
| --- | --- |
| `session-handoff/SKILL.md` | 区间内提醒；超 70% 特别提醒新开 |
| `C:\Users\AI_AGENT\.cursor\skills\session-handoff\SKILL.md` | 与仓库技能同步 |
| `rules-repo/user/04-context-half-new-chat.md` | 用户规则源文 |
| `rules-repo/cursor-global/context-half-new-chat.mdc` | 常驻规则源文 |
| `C:\Users\AI_AGENT\.cursor\rules\context-half-new-chat.mdc` | 本机常驻规则已覆盖 |
| 两边 `README.md` | 配套说明改为同一标准 |

## 未完成 / 阻塞

| 项 | 原因 | 下一步 |
| --- | --- | --- |
| Cursor 设置里的用户规则 | 设置里的段落不会随文件自动更新 | 用 `rules-repo/user/04-context-half-new-chat.md` 覆盖那段 |
| 已开到 73% 却未提醒的旧对话 | 旧窗口未必已吃到新规则；且上一版规则把 50–70% 写得太软 | 该对话请手工新开；新对话按本文件继续 |

## 下一步（给新对话）

1. 若 Cursor 设置 → Rules 里的「上下文半满」仍是旧文，用 `user/04-context-half-new-chat.md` 覆盖。
2. 本机常驻规则和技能已按「区间内提醒、超区间特别提醒」写好。

## 待打开

C:\Users\AI_AGENT\Desktop\skills-repo\docs\会话交接\20261211_APP_ContextHandoff_Handoff.md

## 新对话开场（可复制）

```text
按交接继续。
```
