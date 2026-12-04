<div align="center">
  <img src="assets/banner.svg" alt="净机 DebloatCN" width="820" />
</div>

<p align="center">
  <b>国产手机去预装 / 关广告清单 · 勾一勾生成脚本 · 免 Root · 一条命令还原</b>
</p>

<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-ff6b5a?style=flat-square" />
  <img alt="no root" src="https://img.shields.io/badge/root-不需要-17b97e?style=flat-square" />
  <img alt="prs" src="https://img.shields.io/badge/PRs-welcome-3b82f6?style=flat-square" />
  <img alt="static" src="https://img.shields.io/badge/零依赖-纯静态-f59e0b?style=flat-square" />
</p>

---

## 在线版

直接打开就能用，不用装任何东西：**<https://njnan865582375-svg.github.io/DebloatCN/>**

## 这是什么

国外有 [Universal Android Debloater](https://github.com/0x192/universal-android-debloater)，国产 ROM 却一直没人做一份**说人话、标好风险、能一键还原**的清单。

**净机 DebloatCN** 就是一个纯网页的小工具：

- 🧾 打开网页，选机型系列，勾掉你不想留的预装包；
- 📜 自动生成 `ADB` 或 `Shizuku` 脚本，插线（或在手机上）跑一遍；
- ↩️ 每一项都能一键装回来，删错了不慌。

不 Root、不刷机、不碰系统分区，也不会往你手机里装任何东西——它只是一张网页。

## 快速开始

**有电脑（推荐）**

1. 打开网页：勾选 → 点「生成脚本」→「下载 .sh」
2. 手机开「开发者选项 → USB 调试」，插线，弹窗点允许
3. 终端里 `bash debloatcn-xiaomi.sh`，跑完重启一次

**没电脑**

1. 装 [Shizuku](https://shizuku.rikka.app/)，按引导用无线调试启动服务
2. 装任意终端（Termux / 黑洞 / rish）
3. 生成脚本时切到「Shizuku」模式，粘贴执行

## 支持机型

| 系列 | 系统 | 状态 |
| --- | --- | --- |
| 小米 / 红米 | HyperOS 1–3 · MIUI 12–14 | ✅ 清单较完整 |
| OPPO / 一加 / realme | ColorOS 14–16 · OxygenOS | 🧪 部分待验证 |
| 荣耀 | MagicOS 8–10 | 🧪 部分待验证 |
| vivo / iQOO、华为、摩托罗拉… | — | 🙋 等社区补 |

带 **待验证** 标记的包名可能因机型/版本不同而不存在——脚本会跳过不存在的包，不会报错中断。

## 风险分级

| 标记 | 含义 | 建议 |
| --- | --- | --- |
| 🟢 安全 | 删了完全无感（广告、统计、官方电商） | 随便删 |
| 🟡 谨慎 | 会掉某些功能（负一屏、天气组件、云备份） | 先读说明再删 |
| 🔴 别动 | 安全中心、电源管理、桌面等系统核心 | 看着就好，别碰 |

「别动」清单也会列出来——**让你看得见自己没删什么**，比假装它们不存在靠谱。

## 为什么不会变砖

清单用的是：

```bash
pm uninstall --user 0 <包名>   # 只卸载当前用户，系统分区不动
```

恢复只需一条：

```bash
cmd package install-existing <包名>
```

⚠️ 千万别把 `--user 0` 去掉，那才是真删。

## 常见问题

**Q：和 Universal Android Debloater 有啥区别？**
它面向 Pixel / 国际版 ROM，国产 ROM 的包名体系（`com.miui.*`、`com.heytap.*`、`com.oplus.*`、`com.hihonor.*`）它基本没有。我们只干这一件事。

**Q：升级系统后预装会回来吗？**
大部分不会，个别会。回来了就重跑一次脚本，十秒钟。

**Q：Windows 上怎么跑？**
装 [platform-tools](https://developer.android.com/tools/releases/platform-tools)，把 `.sh` 当命令清单用，一行行粘进 CMD 也行（把 `adb shell` 保留即可）。

**Q：为什么不做成一键 App？**
网页零安装、跨平台、代码公开——你可以在跑之前逐行看清每个包是什么，这比一个黑盒 App 更让人放心。

## 贡献清单

最喜欢这种 PR：**加一个包 + 写清删了会怎样**。格式见 [CONTRIBUTING.md](CONTRIBUTING.md)，用「新增预装包」模板提 issue 也行，我来补。

## 免责声明

本项目只提供包名信息与命令模板，不提供 ROM、不破解、不绕过锁。删包属于用户自己的操作，请先确认包名存在、先读完说明；因误删导致的功能异常，请用恢复脚本处理。

## License

[MIT](LICENSE) © DebloatCN contributors
