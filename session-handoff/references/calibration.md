# session-handoff · 多机校准说明

每台电脑、每个 Windows 用户的 hook 状态是**分开**的。换机或换账号要重新安装（见 [install.md](install.md)），校准数据**不要**指望自动同步。

## 状态存在哪

| 路径 | 内容 |
| --- | --- |
| `%USERPROFILE%\.cursor\hooks\state\context-guard\models.json` | 各模型窗口、每字节 token 比例、最近 `model_params`、最近 20 次压缩校准 |
| `%USERPROFILE%\.cursor\hooks\state\context-guard\<conversation_id>.json` | 单对话：是否已提醒 50%/70%、transcript 偏移、压缩后 carry |

测试时设环境变量 `CONTEXT_GUARD_STATE_DIR` 指向临时目录，避免污染真实校准。

## 窗口大小怎么取（顺序）

1. 本轮 hook 输入里的 `context` 参数（如 `256k`、`500k`、`1m`）  
2. 该模型在 `models.json` 里压缩时记下的 `windows`  
3. 模型名为 `default`（Auto）→ **300000**  
4. 其它 → **256000**（宁早勿晚）

换 Context 为 500K 后：新对话做一次工具调用，`models.json` 的 `params` 里应出现 `"context":"500k"`。百分比按 500000 算，**不会**死盯旧 256K（参数优先于旧实测窗口）。

## 估算公式（默认）

```text
估计 token ≈ 34000（固定前缀）+ 对话 transcript 字节 × 每字节比例
百分比 = 估计 token / 窗口 × 100
```

默认每字节比例 **0.9**。压缩（`preCompact`）时若拿到真实用量，会按模型更新比例（与旧值平均），并写入 `history`。

规则/技能瘦身或大改后，若提醒明显偏早/偏晚：删掉该模型在 `ratios` 里的旧值，或整文件备份后清空 `ratios`，等下一次真实压缩再学。

## 新电脑 / 第二台机

1. 按 [install.md](install.md) 装 hook + 规则 + 技能。  
2. **不要**从旧机复制 `models.json`，除非两台 Cursor 版本、模型、Context 档位都一致；乱拷会导致窗口和比例错位。  
3. 推荐：新机空状态起步，用 1～2 次长对话自然压缩完成校准。  
4. 若必须拷贝：只拷 `models.json`，并人工核对 `params.<model>.context` 与本机 Cursor 设置一致。

## 多用户同一台 Windows

每个 Windows 用户有自己的 `%USERPROFILE%\.cursor\`。甲装过不等于乙能用；乙要单独跑安装向导。

## 提醒不准时怎么查

1. 打开 `models.json`，看当前模型的 `params`（尤其 `context`）和 `ratios`、`windows`。  
2. 打开 Context Usage 面板，对比 hook 估计的百分比与面板。  
3. 差一大截：把面板总 token、窗口、transcript 大约体积记下来，再决定是否清空该模型 `ratios` 或调整安装。  
4. 改完规则大幅减负后：预期固定前缀小于 34K，短期会略偏早；等一次压缩校准，或接受「早提醒」更安全。

## 团队约定（建议）

| 约定 | 理由 |
| --- | --- |
| 技能与 rules 用 Git 同步；`models.json` 不进业务仓 | 校准含本机路径与个人用量习惯 |
| 安装用 `install-hook.ps1`，禁止手改生产机乱删 state | 减少「只有我机器不准」 |
| Context 档位变更后新开对话验一次 `params` | 避免仍按旧窗口估 |

## 与「产品级」还差什么（已知）

- 无自动「跨机同步校准」服务（有意不做，避免串数据）。  
- 固定前缀 34K 是经验值，规则大改后靠压缩校准收敛。  
- Cursor 若变更 hook 载荷字段，需改 `context-guard.js` 后再发 skills 仓版本。
