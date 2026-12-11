# Rules 备份（随 skills 仓版本管理）

本目录是 Cursor Rules 的**备份与同步源**，不是安装后自动生效的目录。

| 子目录 | 来源 | 如何生效 |
| --- | --- | --- |
| `user/` | Cursor Settings → User Rules | 在 Cursor 设置里维护；此处为导出备份 |
| `cursor-global/` | `~/.cursor/rules/*.mdc` | 拷回 `%USERPROFILE%\.cursor\rules\` |
| `projects/mes-workbench/` | MES 仓 `.cursor/rules` | 拷回对应项目 |
| `projects/erp-workbench/` | ERP 仓 `.cursor/rules` | 拷回对应项目 |

更新约定：改本机规则后，同步拷进本目录再 commit / push。