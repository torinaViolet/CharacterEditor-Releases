# 白日梦社 · Character Editor

在[白日梦社官网](https://bairimengshe.com/)查看界面、下载安装包，或直接[进入社区](https://community.bairimengshe.com/)。

| 下载 | 版本 | 适用场景 |
| --- | --- | --- |
| [Windows x64 正式版](https://bairimengshe.com/#download) | 2.0.1 | 角色创作、对话、社区、游戏与媒体工作台 |
| [Android ARM64 正式版](https://bairimengshe.com/#download) | 2.0.2 | 竖屏首页、独立页面、右滑返回与本机创作 |
| [独立预览版](https://bairimengshe.com/#alpha) | 2.0.0-alpha.4 | 继续使用独立的预览版资料与更新通道 |

Android 2.0.2 修复了部分手机上状态栏下方多出一条空白的问题。更新前请保存草稿，导出重要作品和会话。Windows 2.0.0 和 Android 2.0.1 等旧版用户可在「设置 → 软件更新」中检查更新，也可以退出应用后手动覆盖安装。Windows 的系统安装项仍叫 Character Editor。正式版和预览版各自保存资料、检查更新，切换前请保留原版本的导出备份。

Android 1.6.0 及更早版本涉及签名变更。卸载前请按[旧版升级指南](https://bairimengshe.com/#upgrade)把备份复制到应用目录外，并确认文件可用。

## 资源

- [更新日志](https://bairimengshe.com/#changelog)
- [角色卡脚本 API](https://bairimengshe.com/script-api.html)
- [隐私说明](https://bairimengshe.com/privacy.html)

## 发行与校验

安装包托管于 Cloudflare R2。官网在每个下载按钮下提供 SHA-256 校验值。Windows 更新还使用独立的更新签名校验，Android 使用 release 签名。

### 核对下载文件

在官网下载按钮下展开「SHA-256」并复制校验值。也可以通过[版本索引](https://bairimengshe.com/releases.json)查看每个平台的文件名、大小和校验值。请按平台和通道核对。版本索引优先使用平台的 `version`，缺省时才使用通道版本。

在 Windows 的下载目录打开 PowerShell，按实际文件名执行对应的一行。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\CharacterEditor-2.0.1-Windows-x64-setup.exe'
Get-FileHash -Algorithm SHA256 -LiteralPath '.\CharacterEditor-2.0.2-Android-arm64.apk'
```

将输出的 `Hash` 与官网对应平台的完整校验值比对，忽略字母大小写。如果不一致，请先停止安装，从官网重新下载。

这里同步官网静态文件，保留早期 GitHub Pages 链接和历史 Releases。应用源码在私有仓库维护。官网构建时从 `releases.json` 生成版本、大小、哈希和文件链接。客户端从各自的 R2 更新清单检查更新。
