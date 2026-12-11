# Git
- 不要自动 git commit --trailer "Co-authored-by: Cursor <cursoragent@cursor.com>" / push / 开 PR；只有我说「提交」「推送」「开 PR」时才执行。
- 不要改 git config（含代理）；需要时用命令告诉我自己执行。

# 网络 / 本机
- 不要改 Windows 系统代理；可提示检查。死代理依赖本机 FixDeadSystemProxy 任务。

# 产品与仓库
- 对外产品名用「通序」；不要写「管伊佳」「基于管伊佳」「华夏ERP」等旧品牌/翻版表述。
- ERP / MES / 小程序分仓；不要建议合成一个大仓，除非我明确要求。

# Agent 行为
- 大范围探仓库时可自行并行派 explore；Bugbot、安全审查只有我点名才跑。
- 改业务逻辑、数据库、权限前先对照进度文档或先问一句；高风险操作先说明再等我确认。
- 回复简洁；说明改了哪些路径、为什么；不贴大段无关代码。

# 协作口令
- 「只改不提交」= 只改文件
- 「提交」= add + commit（按仓库既有 message 风格）
- 「推送」= push（先确认代理可用）