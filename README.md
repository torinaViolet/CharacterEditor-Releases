# 白日梦社 · Character Editor

在[白日梦社官网](https://bairimengshe.com/)查看真实界面、了解版本差异，或直接[进入社区](https://community.bairimengshe.com/)。

| 版本 | 支持平台 | 适合谁 |
| --- | --- | --- |
| [正式版 1.7.4](https://bairimengshe.com/#download) | Windows x64、Android ARM64 | 日常创作与对话，沿用正式版更新通道 |
| [预览版 2.0.0-alpha.4](https://bairimengshe.com/#alpha) | Windows x64、Android ARM64 | 内测用户和希望抢先体验新版的用户 |

在正式版 1.7.4 的「设置 → 软件更新」选择「查看预览版」，可主动下载安装。两个版本能同时安装，各自保存数据、各自检查更新。预览功能还在调整，建议备份重要数据，用作品副本测试。

Android 1.6.0 及更早版本涉及签名变更。卸载前请按[旧版升级指南](https://bairimengshe.com/#upgrade)把备份复制到应用目录外，并确认文件可用。

## 资源

- [更新日志](https://bairimengshe.com/#changelog)
- [角色卡脚本 API](https://bairimengshe.com/script-api.html)
- [隐私说明](https://bairimengshe.com/privacy.html)

## 发行与校验

安装包托管于 Cloudflare R2。官网在每个下载按钮下提供 SHA-256 校验值。Windows 更新还使用独立的更新签名校验，Android 使用 release 签名。

### 核对下载文件

在官网下载按钮下展开「SHA-256」并复制校验值。也可以通过[版本索引](https://bairimengshe.com/releases.json)查看每个平台的文件名、大小和校验值。请区分正式版和预览版。

在 Windows 的下载目录打开 PowerShell，按实际文件名执行对应的一行。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\CharacterEditor-2.0.0-alpha.4-Windows-x64-setup.exe'
Get-FileHash -Algorithm SHA256 -LiteralPath '.\CharacterEditor-2.0.0-alpha.4-Android-arm64.apk'
```

将输出的 `Hash` 与官网对应平台的完整校验值比对，忽略字母大小写。如果不一致，请先停止安装，从官网重新下载。

这里同步官网静态文件，保留早期 GitHub Pages 链接和历史 Releases。应用源码在私有仓库维护。官网构建时从 `releases.json` 生成版本、大小、哈希和文件链接。客户端从各自的 R2 更新清单检查更新。
