# 贡献指南

## 最想要的三类贡献

1. **新包**：你机型上有、清单里没有的预装包
2. **验证**：带着「待验证」标记的包，在真机上试过能不能删
3. **纠错**：说明写错了 / 风险等级标错了

## 加一个包的步骤

1. 确认包名存在：

   ```bash
   adb shell pm list packages | grep 关键词
   ```

2. 在 `assets/data.js` 里，找到对应品牌的 `pkgs` 数组，按分类插进去：

   ```js
   { pkg: "com.example.bloat", name: "某某商城", desc: "官方电商，纯广告", risk: "safe", cat: "store" }
   ```

3. 开个 PR，标题写成 `feat(xiaomi): 新增 com.example.bloat`。

## 字段规则

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `pkg` | ✅ | 完整包名，小写，别加空格 |
| `name` | ✅ | 人话名称，别直接抄包名 |
| `desc` | ✅ | **删了会发生什么**，一句话，不要写「无用」这种废话 |
| `risk` | ✅ | `safe` / `caution` / `danger` |
| `cat` | ✅ | `ads` `store` `app` `cloud` `game` `core` |
| `verify` | ⬜ | 没在真机上验证过就写 `true`，会显示「待验证」 |

## 风险等级怎么定

- `safe`：删掉后，手机所有日常功能都在（广告、统计、官方商城、自家视频音乐）
- `caution`：会掉某个具体功能，且这个功能有人真的在用（负一屏、云备份、天气组件）
- `danger`：系统核心（安全中心、电源管理、桌面、账号、查找手机）——只做展示，不可勾选

拿不准就写 `caution`，并在 `desc` 里写清可能掉的到底是什么。

## 不要提交

- 涉及破解、绕过 BL 锁、改 IMEI、去水印之类的包
- 只在某个内测版本出现、无法复现的包名
- 猜测的包名（除非标 `verify: true` 并在 PR 里说明来源）

## 本地预览

```bash
cd DebloatCN
python3 -m http.server 8000
# 打开 http://localhost:8000
```

纯静态、零依赖，改完刷新就能看到。
