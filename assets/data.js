/* 净机 DebloatCN · 预装包清单
 * 字段说明：
 *   pkg    包名（用 `adb shell pm list packages` 确认存在）
 *   name   人话名称
 *   desc   删了会发生什么
 *   risk   safe | caution | danger
 *   cat    ads | store | app | cloud | game | core
 *   verify 该包名尚未被大量机型验证，脚本会自动跳过不存在的包
 */
window.DEBLOAT_DATA = {
  updated: "2026-12-05",
  cats: [
    { id: "ads", name: "广告与统计" },
    { id: "store", name: "内容商店" },
    { id: "app", name: "自家工具" },
    { id: "cloud", name: "云与账号" },
    { id: "game", name: "游戏" },
    { id: "core", name: "系统核心" }
  ],
  brands: [
    {
      id: "xiaomi",
      name: "小米 / 红米",
      sub: "HyperOS 1-3 · MIUI 12-14",
      pkgs: [
        { pkg: "com.miui.analytics", name: "系统统计", desc: "埋点上报，删掉不影响任何功能", risk: "safe", cat: "ads" },
        { pkg: "com.miui.msa.global", name: "MSA 广告服务", desc: "小米广告投放大头，清完广告位明显变干净", risk: "safe", cat: "ads" },
        { pkg: "com.miui.systemAdSolution", name: "系统广告方案", desc: "关掉后部分广告位留白，个别机型负一屏异常", risk: "caution", cat: "ads" },
        { pkg: "com.xiaomi.metoknlp", name: "网络定位", desc: "Wi-Fi/基站辅助定位，删了省电但定位可能变慢", risk: "caution", cat: "ads" },
        { pkg: "com.miui.bugreport", name: "用户反馈", desc: "提交 bug 用，平时用不到", risk: "safe", cat: "ads" },
        { pkg: "com.miui.miservice", name: "服务与反馈", desc: "设置里的反馈入口", risk: "safe", cat: "ads" },
        { pkg: "com.miui.cleanmaster", name: "垃圾清理", desc: "安全中心里的清理模块，删了少个入口", risk: "safe", cat: "ads" },

        { pkg: "com.xiaomi.mipicks", name: "商店「发现」", desc: "应用商店里的推荐信息流，纯广告", risk: "safe", cat: "store" },
        { pkg: "com.miui.video", name: "小米视频", desc: "自带视频，有开屏广告", risk: "safe", cat: "store" },
        { pkg: "com.miui.player", name: "小米音乐", desc: "自带音乐播放器", risk: "safe", cat: "store" },
        { pkg: "com.miui.browser", name: "小米浏览器", desc: "自带浏览器 + 资讯流", risk: "safe", cat: "store" },
        { pkg: "com.xiaomi.market", name: "应用商店", desc: "删了没法用它更新 App，建议先装 Aurora/APKPure", risk: "caution", cat: "store" },
        { pkg: "com.miui.hybrid", name: "快应用框架", desc: "快应用广告的根，删了快应用全挂", risk: "caution", cat: "store" },
        { pkg: "com.miui.hybrid.accessory", name: "快应用组件", desc: "依附上面的框架，一起删", risk: "caution", cat: "store" },
        { pkg: "com.miui.notes", name: "小米笔记", desc: "便签数据在里面，先导出再删", risk: "caution", cat: "store" },
        { pkg: "com.miui.weather2", name: "天气", desc: "删了桌面天气小组件会报错", risk: "caution", cat: "store" },
        { pkg: "com.miui.fm", name: "收音机", desc: "要插耳机当天线", risk: "safe", cat: "store" },
        { pkg: "com.miui.compass", name: "指南针", desc: "常用工具，看你用不用", risk: "safe", cat: "store" },
        { pkg: "com.miui.calculator", name: "计算器", desc: "常用工具，看你用不用", risk: "safe", cat: "store" },
        { pkg: "com.miui.screenrecorder", name: "录屏", desc: "系统录屏功能", risk: "safe", cat: "store" },

        { pkg: "com.miui.yellowpage", name: "生活黄页", desc: "电话里的黄页", risk: "safe", cat: "app" },
        { pkg: "com.miui.virtualsim", name: "小米移动", desc: "虚拟运营商业务", risk: "safe", cat: "app" },
        { pkg: "com.miui.huanji", name: "小米换机", desc: "迁移数据用，换完可删", risk: "safe", cat: "app" },
        { pkg: "com.xiaomi.scanner", name: "扫一扫", desc: "相机里的扫码入口", risk: "safe", cat: "app" },
        { pkg: "com.miui.touchassistant", name: "悬浮球", desc: "快捷球，用就留", risk: "safe", cat: "app" },
        { pkg: "com.miui.voiceassist", name: "小爱同学", desc: "语音助手，删了语音唤醒也没", risk: "caution", cat: "app" },
        { pkg: "com.miui.newhome", name: "信息助手", desc: "负一屏 / 桌面资讯流", risk: "caution", cat: "app" },
        { pkg: "com.miui.personalassistant", name: "智能助理", desc: "负一屏核心，删了负一屏空白", risk: "caution", cat: "app" },
        { pkg: "com.sohu.inputmethod.sogou.xiaomi", name: "定制搜狗输入法", desc: "预装输入法，删前先装好别的", risk: "caution", cat: "app" },
        { pkg: "com.baidu.input_mi", name: "定制百度输入法", desc: "预装输入法，删前先装好别的", risk: "caution", cat: "app" },

        { pkg: "com.miui.cloudservice", name: "小米云服务", desc: "云备份 / 查找手机的门面，删前想清楚", risk: "caution", cat: "cloud" },
        { pkg: "com.miui.cloudbackup", name: "云备份", desc: "自动备份到小米云", risk: "caution", cat: "cloud" },
        { pkg: "com.xiaomi.micloud.sdk", name: "云服务 SDK", desc: "被其他自家 App 调用的云组件", risk: "caution", cat: "cloud" },

        { pkg: "com.xiaomi.gamecenter", name: "游戏中心", desc: "应用商店里的游戏分发", risk: "caution", cat: "game" },
        { pkg: "com.xiaomi.gamecenter.sdk", name: "游戏 SDK", desc: "小米渠道游戏登录依赖它", risk: "caution", cat: "game" },

        { pkg: "com.miui.securitycenter", name: "安全中心 ⚠", desc: "权限、病毒扫描、应用管理全靠它，删了手机就半残", risk: "danger", cat: "core" },
        { pkg: "com.miui.powerkeeper", name: "电源管理 ⚠", desc: "后台与省电策略核心", risk: "danger", cat: "core" },
        { pkg: "com.android.thememanager", name: "主题壁纸 ⚠", desc: "换主题/壁纸的框架", risk: "danger", cat: "core" },
        { pkg: "com.miui.miwallpaper", name: "壁纸服务 ⚠", desc: "锁屏与桌面壁纸依赖", risk: "danger", cat: "core" },
        { pkg: "com.miui.home", name: "系统桌面 ⚠", desc: "删了就进不去桌面", risk: "danger", cat: "core" },
        { pkg: "com.xiaomi.finddevice", name: "查找手机 ⚠", desc: "丢机找回的最后一道保险", risk: "danger", cat: "core" }
      ]
    },
    {
      id: "coloros",
      name: "OPPO / 一加 / realme",
      sub: "ColorOS 14-16 · OxygenOS",
      pkgs: [
        { pkg: "com.heytap.browser", name: "浏览器", desc: "自带浏览器 + 资讯流", risk: "safe", cat: "store" },
        { pkg: "com.heytap.themestore", name: "主题商店", desc: "主题与壁纸商店", risk: "safe", cat: "store" },
        { pkg: "com.heytap.market", name: "软件商店", desc: "删了没法用它更新 App，先装替代品", risk: "caution", cat: "store" },
        { pkg: "com.heytap.news", name: "资讯", desc: "浏览器信息流", risk: "safe", cat: "store", verify: true },
        { pkg: "com.heytap.video", name: "视频", desc: "自带视频 App", risk: "safe", cat: "store", verify: true },
        { pkg: "com.heytap.music", name: "音乐", desc: "自带音乐 App", risk: "safe", cat: "store", verify: true },

        { pkg: "com.oplus.games", name: "游戏助手", desc: "侧边栏游戏空间", risk: "caution", cat: "game" },
        { pkg: "com.coloros.gamespace", name: "游戏空间（旧）", desc: "老版本 ColorOS 的游戏中心", risk: "caution", cat: "game", verify: true },
        { pkg: "com.heytap.health", name: "健康", desc: "计步与健康数据，删前先导出", risk: "caution", cat: "app", verify: true },
        { pkg: "com.coloros.calendar", name: "日历", desc: "系统日历", risk: "caution", cat: "app" },
        { pkg: "com.coloros.weather2", name: "天气", desc: "删了桌面天气组件报错", risk: "caution", cat: "app", verify: true },
        { pkg: "com.oplus.oshare", name: "互传", desc: "手机间互传文件", risk: "safe", cat: "app", verify: true },
        { pkg: "com.heytap.usercenter", name: "用户中心", desc: "账号、云同步入口", risk: "caution", cat: "cloud" },
        { pkg: "com.heytap.cloud", name: "云服务", desc: "云备份与同步", risk: "caution", cat: "cloud", verify: true },

        { pkg: "com.coloros.safecenter", name: "安全中心 ⚠", desc: "权限与应用管理核心", risk: "danger", cat: "core" },
        { pkg: "com.coloros.phonemanager", name: "手机管家 ⚠", desc: "清理、权限、拦截全靠它", risk: "danger", cat: "core" },
        { pkg: "com.oplus.wallpapers", name: "壁纸 ⚠", desc: "桌面与锁屏壁纸", risk: "danger", cat: "core" },
        { pkg: "com.android.launcher", name: "系统桌面 ⚠", desc: "删了就进不去桌面", risk: "danger", cat: "core" },
        { pkg: "com.coloros.findmyphone", name: "查找手机 ⚠", desc: "丢机找回的保险", risk: "danger", cat: "core" }
      ]
    },
    {
      id: "honor",
      name: "荣耀",
      sub: "MagicOS 8-10",
      pkgs: [
        { pkg: "com.hihonor.browser", name: "浏览器", desc: "自带浏览器", risk: "safe", cat: "store", verify: true },
        { pkg: "com.hihonor.vmall", name: "荣耀商城", desc: "官方商城，纯电商", risk: "safe", cat: "store", verify: true },
        { pkg: "com.hihonor.appmarket", name: "应用市场", desc: "删了没法用它更新 App", risk: "caution", cat: "store", verify: true },
        { pkg: "com.hihonor.phoneservice", name: "服务", desc: "预约维修 / 客服入口", risk: "safe", cat: "app", verify: true },
        { pkg: "com.hihonor.cloudservice", name: "云空间", desc: "云备份与同步", risk: "caution", cat: "cloud", verify: true },
        { pkg: "com.hihonor.systemmanager", name: "系统管家 ⚠", desc: "权限、清理、拦截核心", risk: "danger", cat: "core", verify: true },
        { pkg: "com.hihonor.id", name: "荣耀账号 ⚠", desc: "账号体系，删了云服务和查找手机一起废", risk: "danger", cat: "core", verify: true }
      ]
    }
  ]
};
