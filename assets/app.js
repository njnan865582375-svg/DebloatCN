/* 净机 DebloatCN · 交互
 * 纯原生 JS，零依赖，双击 index.html 也能跑
 */
(function () {
  "use strict";

  var D = window.DEBLOAT_DATA;
  var PREFS_KEY = "debloatcn.prefs.v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- 状态 ---------------- */
  var state = {
    brand: D.brands[0].id,
    cat: "all",
    query: "",
    safeOnly: false
  };
  var sel = new Set();          // 全局已选包名
  var scriptMode = "adb";       // adb | shizuku
  var scriptAct = "uninstall";  // uninstall | disable
  var scriptKind = "run";       // run | restore

  var prefs = {
    theme: "auto", h: 8, s: 88, l: 60, rk: 1, motion: true
  };

  /* ---------------- 品牌色板 ---------------- */
  var PRESETS = [
    { name: "珊瑚", h: 8, s: 88, l: 60 },
    { name: "芒果", h: 36, s: 92, l: 55 },
    { name: "薄荷", h: 162, s: 64, l: 45 },
    { name: "黛青", h: 214, s: 82, l: 56 },
    { name: "葡萄", h: 272, s: 70, l: 60 },
    { name: "樱花", h: 332, s: 76, l: 62 }
  ];

  /* ---------------- 工具 ---------------- */
  function brandOf(id) {
    return D.brands.filter(function (b) { return b.id === id; })[0];
  }
  function catName(id) {
    var c = D.cats.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : id;
  }
  function pkgOf(pkg) {
    var found = null;
    D.brands.forEach(function (b) {
      b.pkgs.forEach(function (p) { if (p.pkg === pkg) found = { brand: b, p: p }; });
    });
    return found;
  }
  function selectedEntries() {
    var out = [];
    D.brands.forEach(function (b) {
      b.pkgs.forEach(function (p) { if (sel.has(p.pkg)) out.push({ brand: b, p: p }); });
    });
    return out;
  }
  function today() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  function stamp() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    return today() + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("show"); }, 1900);
  }

  /* ---------------- 偏好 ---------------- */
  function loadPrefs() {
    try {
      var raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      Object.keys(prefs).forEach(function (k) {
        if (o[k] !== undefined) prefs[k] = o[k];
      });
    } catch (e) { /* 隐私模式忽略 */ }
  }
  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function resolvedTheme() {
    if (prefs.theme === "auto") return mq.matches ? "dark" : "light";
    return prefs.theme;
  }

  function applyStyle() {
    var root = document.documentElement;
    root.style.setProperty("--h", prefs.h);
    root.style.setProperty("--s", prefs.s + "%");
    root.style.setProperty("--l", prefs.l + "%");
    root.style.setProperty("--rk", prefs.rk);
    root.dataset.motion = prefs.motion ? "on" : "off";
    root.dataset.theme = resolvedTheme();

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolvedTheme() === "dark" ? "#0e1014" : "#f3f1ec");

    /* 面板回填 */
    $$("#segTheme button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.v === prefs.theme));
    });
    $$("#swatches .swatch").forEach(function (b) {
      var on = Number(b.dataset.h) === Number(prefs.h) &&
        Number(b.dataset.s) === Number(prefs.s) &&
        Number(b.dataset.l) === Number(prefs.l);
      b.setAttribute("aria-pressed", String(on));
    });
    var pick = $("#accentPick");
    if (pick) pick.value = hslToHex(prefs.h, prefs.s, prefs.l);
    var r = $("#radius");
    if (r) r.value = String(prefs.rk);
    var ro = $("#radiusOut");
    if (ro) ro.textContent = radiusLabel(prefs.rk);
    var sw = $("#motion");
    if (sw) sw.setAttribute("aria-checked", String(!!prefs.motion));
  }

  function radiusLabel(k) {
    if (k < 0.7) return "硬朗";
    if (k < 1.05) return "标准";
    if (k < 1.45) return "Q 弹";
    return "超弹";
  }

  function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    var k = function (n) { return (n + h / 30) % 12; };
    var a = s * Math.min(l, 1 - l);
    var f = function (n) { return l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); };
    var to = function (x) { return Math.round(255 * x).toString(16).padStart(2, "0"); };
    return "#" + to(f(0)) + to(f(8)) + to(f(4));
  }
  function hexToHsl(hex) {
    var m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!m) return null;
    var r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, h = 0;
    if (d) {
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    var l = (max + min) / 2;
    var s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  /* ---------------- 渲染 ---------------- */
  function renderStats() {
    var plain = 0, total = 0;
    D.brands.forEach(function (b) {
      b.pkgs.forEach(function (p) {
        total++;
        if (p.risk !== "danger") plain++;
      });
    });
    $("#stats").innerHTML =
      '<div class="stat"><b>' + plain + '</b><span>可删预装包</span></div>' +
      '<div class="stat"><b>' + D.brands.length + '</b><span>机型系列</span></div>' +
      '<div class="stat"><b>0</b><span>需要 Root</span></div>';
  }

  function renderBrands() {
    var nav = $("#brands");
    nav.innerHTML = "";
    D.brands.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "brand";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(b.id === state.brand));
      btn.textContent = b.name;
      btn.title = b.sub;
      btn.addEventListener("click", function () {
        if (state.brand === b.id) return;
        state.brand = b.id;
        state.cat = "all";
        renderBrands();
        renderChips();
        renderList();
      });
      nav.appendChild(btn);
    });
  }

  function renderChips() {
    var b = brandOf(state.brand);
    var used = {};
    b.pkgs.forEach(function (p) { used[p.cat] = true; });
    var box = $("#chips");
    box.innerHTML = "";
    var defs = [{ id: "all", name: "全部" }].concat(D.cats.filter(function (c) { return used[c.id]; }));
    defs.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.setAttribute("aria-pressed", String(state.cat === c.id));
      btn.textContent = c.name;
      btn.addEventListener("click", function () {
        state.cat = c.id;
        renderChips();
        renderList();
      });
      box.appendChild(btn);
    });
  }

  function visiblePkgs() {
    var b = brandOf(state.brand);
    var q = state.query.trim().toLowerCase();
    return b.pkgs
      .map(function (p, i) { return { p: p, i: i }; })
      .filter(function (o) {
        var p = o.p;
        if (state.cat !== "all" && p.cat !== state.cat) return false;
        if (state.safeOnly && p.risk !== "safe") return false;
        if (!q) return true;
        return (p.name + " " + p.pkg + " " + p.desc).toLowerCase().indexOf(q) >= 0;
      })
      .sort(function (a, b2) {
        var ca = a.p.cat === "core" ? 1 : 0, cb = b2.p.cat === "core" ? 1 : 0;
        if (ca !== cb) return ca - cb;
        return a.i - b.i;
      });
  }

  function renderList() {
    var b = brandOf(state.brand);
    var list = $("#list");
    var rows = visiblePkgs();
    list.innerHTML = "";

    var title = state.cat === "all" ? b.name : b.name + " · " + catName(state.cat);
    $("#listTitle").textContent = title + "（" + rows.length + "）";

    rows.forEach(function (o, idx) {
      var p = o.p;
      var li = document.createElement("li");
      li.className = "row" + (p.risk === "danger" ? " locked" : "");
      li.style.animationDelay = Math.min(idx, 12) * 22 + "ms";
      li.dataset.pkg = p.pkg;

      var body = document.createElement("div");
      body.className = "row-body";
      var top = document.createElement("div");
      top.className = "row-top";
      var name = document.createElement("span");
      name.className = "row-name";
      name.textContent = p.name;
      top.appendChild(name);
      var badge = document.createElement("span");
      badge.className = "badge " + p.risk;
      badge.textContent = p.risk === "safe" ? "安全" : p.risk === "caution" ? "谨慎" : "别动";
      top.appendChild(badge);
      if (p.verify) {
        var vb = document.createElement("span");
        vb.className = "badge verify";
        vb.textContent = "待验证";
        vb.title = "该包名尚未在大量机型上验证，脚本会自动跳过不存在的包";
        top.appendChild(vb);
      }
      body.appendChild(top);

      var code = document.createElement("code");
      code.className = "row-pkg";
      code.textContent = p.pkg;
      body.appendChild(code);

      var desc = document.createElement("p");
      desc.className = "row-desc";
      desc.textContent = p.desc;
      body.appendChild(desc);

      if (p.risk === "danger") {
        var lock = document.createElement("span");
        lock.className = "tick locked-tick";
        lock.textContent = "🔒";
        lock.setAttribute("aria-hidden", "true");
        li.appendChild(lock);
        li.appendChild(body);
        li.title = "系统核心组件，别动它";
      } else {
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.id = "cb-" + p.pkg.replace(/\./g, "-");
        cb.checked = sel.has(p.pkg);
        cb.setAttribute("aria-label", p.name + " " + p.pkg);
        cb.addEventListener("change", function () {
          if (cb.checked) sel.add(p.pkg); else sel.delete(p.pkg);
          updateDock();
          updateSelectAllLabel();
        });
        var tick = document.createElement("span");
        tick.className = "tick";
        tick.textContent = "✓";
        tick.setAttribute("aria-hidden", "true");
        li.appendChild(cb);
        li.appendChild(tick);
        li.appendChild(body);
        li.addEventListener("click", function (e) {
          if (e.target === cb) return;
          cb.checked = !cb.checked;
          cb.dispatchEvent(new Event("change"));
        });
      }
      list.appendChild(li);
    });

    $("#empty").hidden = rows.length > 0;
    updateDock();
    updateSelectAllLabel();
  }

  function updateDock() {
    var n = sel.size;
    var dock = $("#dock");
    var count = $("#dockCount");
    count.textContent = n;
    dock.classList.toggle("show", n > 0);
    dock.setAttribute("aria-hidden", String(n === 0));
    count.classList.remove("bump");
    void count.offsetWidth;
    if (n > 0) count.classList.add("bump");
  }

  function brandSafePkgs() {
    return brandOf(state.brand).pkgs.filter(function (p) { return p.risk === "safe"; });
  }
  function updateSelectAllLabel() {
    var all = brandSafePkgs();
    var chosen = all.filter(function (p) { return sel.has(p.pkg); }).length;
    var btn = $("#btnAll");
    btn.textContent = (all.length && chosen === all.length) ? "取消全选" : "全选安全项";
  }

  /* ---------------- 脚本 ---------------- */
  function buildScript(kind) {
    var entries = selectedEntries();
    var b = brandOf(state.brand);
    var modeName = scriptMode === "adb" ? "ADB（电脑）" : "Shizuku（手机）";
    var prefix = scriptMode === "adb" ? "adb shell " : "";
    var lines = [];

    if (!entries.length) return "# 还没有勾选任何包";

    var brands = [];
    entries.forEach(function (e) {
      if (brands.indexOf(e.brand.name) < 0) brands.push(e.brand.name);
    });

    if (kind === "restore") {
      var restoreCmd = scriptAct === "uninstall"
        ? "cmd package install-existing "
        : "pm enable ";
      lines.push("#!/usr/bin/env bash");
      lines.push("# 净机 DebloatCN · 恢复脚本");
      lines.push("# 机型系列：" + brands.join(" / ") + " · " + modeName);
      lines.push("# 生成时间：" + stamp());
      lines.push("# 作用：把下面 " + entries.length + " 个包原样装回来，跑完重启一次更稳。");
      lines.push("");
      lines.push("set -u");
      lines.push("");
      var cmds = entries.map(function (e) { return prefix + restoreCmd + e.p.pkg; });
      var w = Math.max.apply(null, cmds.map(function (c) { return c.length; }));
      entries.forEach(function (e, i) {
        lines.push(cmds[i].padEnd(w + 2, " ") + "# " + e.p.name);
      });
    } else {
      var cmdBase = scriptAct === "uninstall"
        ? "pm uninstall --user 0 "
        : "pm disable-user --user 0 ";
      lines.push("#!/usr/bin/env bash");
      lines.push("# 净机 DebloatCN · 去预装清单");
      lines.push("# 机型系列：" + brands.join(" / ") + " · " + modeName);
      lines.push("# 生成时间：" + stamp());
      lines.push("# 方式：" + (scriptAct === "uninstall" ? "卸载当前用户（可恢复）" : "仅禁用（可恢复）"));
      lines.push("#");
      lines.push("# 跑之前：确认手机已开 USB 调试并授权电脑（Shizuku 模式则跳过）。");
      lines.push("# 报错 not installed for 0 是正常的：说明这个包本来就没装。");
      lines.push("# 后悔了：重新生成本清单的「恢复脚本」跑一遍即可。");
      lines.push("");
      lines.push("set -u");
      lines.push("");
      var cmds2 = entries.map(function (e) { return prefix + cmdBase + e.p.pkg; });
      var w2 = Math.max.apply(null, cmds2.map(function (c) { return c.length; }));
      entries.forEach(function (e, i) {
        lines.push(cmds2[i].padEnd(w2 + 2, " ") + "# " + e.p.name);
      });
    }
    return lines.join("\n");
  }

  function renderScript() {
    var text = buildScript(scriptKind);
    $("#code").textContent = text;
    $("#btnRestore").textContent = scriptKind === "run" ? "看恢复脚本 ↩" : "回到卸载脚本 ↩";
    var hint = $("#scriptHint");
    if (scriptKind === "restore") {
      hint.textContent = "恢复后建议重启一次。若某项仍显示未安装，重跑一次即可。";
    } else if (scriptMode === "adb") {
      hint.textContent = "插好数据线，手机弹窗点「允许 USB 调试」，然后在电脑终端执行。";
    } else {
      hint.textContent = "在已授权 Shizuku 的终端里粘贴执行（rish / Termux + rish）。";
    }
  }

  /* ---------------- 外观面板 ---------------- */
  function mountAppearance() {
    var sw = $("#swatches");
    PRESETS.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "swatch";
      b.style.background = "hsl(" + p.h + " " + p.s + "% " + p.l + "%)";
      b.title = p.name;
      b.setAttribute("aria-label", p.name);
      b.dataset.h = p.h; b.dataset.s = p.s; b.dataset.l = p.l;
      b.addEventListener("click", function () {
        prefs.h = p.h; prefs.s = p.s; prefs.l = p.l;
        applyStyle(); savePrefs();
      });
      sw.appendChild(b);
    });

    $$("#segTheme button").forEach(function (b) {
      b.addEventListener("click", function () {
        prefs.theme = b.dataset.v;
        applyStyle(); savePrefs();
      });
    });

    $("#accentPick").addEventListener("input", function (e) {
      var hsl = hexToHsl(e.target.value);
      if (!hsl) return;
      prefs.h = hsl.h; prefs.s = hsl.s; prefs.l = hsl.l;
      applyStyle();
    });
    $("#accentPick").addEventListener("change", savePrefs);

    $("#radius").addEventListener("input", function (e) {
      prefs.rk = Number(e.target.value);
      applyStyle();
    });
    $("#radius").addEventListener("change", savePrefs);

    $("#motion").addEventListener("click", function () {
      prefs.motion = !prefs.motion;
      applyStyle(); savePrefs();
    });

    $("#btnResetStyle").addEventListener("click", function () {
      prefs = { theme: "auto", h: 8, s: 88, l: 60, rk: 1, motion: true };
      applyStyle(); savePrefs();
      toast("外观已恢复默认");
    });

    $("#btnAppearance").addEventListener("click", function () { openSheet($("#sheetAppearance")); });
    $("#btnMode").addEventListener("click", function () {
      prefs.theme = resolvedTheme() === "dark" ? "light" : "dark";
      applyStyle(); savePrefs();
    });
  }

  /* ---------------- 弹层 ---------------- */
  var openEl = null;
  var scrim = $("#scrim");

  function openSheet(el) {
    if (openEl === el) return;
    if (openEl) closeSheet(true);
    el.hidden = false;
    scrim.hidden = false;
    void el.offsetWidth;
    el.classList.add("open");
    scrim.classList.add("open");
    document.body.style.overflow = "hidden";
    openEl = el;
    var focusable = el.querySelector("button, input");
    if (focusable) setTimeout(function () { focusable.focus({ preventScroll: true }); }, 320);
  }

  function closeSheet(instant) {
    if (!openEl) return;
    var el = openEl;
    el.classList.remove("open");
    scrim.classList.remove("open");
    document.body.style.overflow = "";
    openEl = null;
    if (instant) {
      el.hidden = true;
      scrim.hidden = true;
    } else {
      setTimeout(function () {
        if (!el.classList.contains("open")) el.hidden = true;
        if (!openEl) scrim.hidden = true;
      }, 480);
    }
  }

  function mountSheets() {
    scrim.addEventListener("click", function () { closeSheet(); });
    $$("[data-close]").forEach(function (b) { b.addEventListener("click", function () { closeSheet(); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSheet();
    });

    $$("#segMode button").forEach(function (b) {
      b.addEventListener("click", function () {
        scriptMode = b.dataset.v;
        $$("#segMode button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        renderScript();
      });
    });
    $$("#segAct button").forEach(function (b) {
      b.addEventListener("click", function () {
        scriptAct = b.dataset.v;
        $$("#segAct button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        renderScript();
      });
    });
    $$("#segMode button")[0].setAttribute("aria-pressed", "true");
    $$("#segAct button")[0].setAttribute("aria-pressed", "true");

    $("#btnRestore").addEventListener("click", function () {
      scriptKind = scriptKind === "run" ? "restore" : "run";
      renderScript();
    });

    $("#btnCopy").addEventListener("click", function () {
      copyText($("#code").textContent).then(function () {
        toast("已复制，去终端粘贴吧");
      });
    });

    $("#btnDownload").addEventListener("click", function () {
      var b = brandOf(state.brand);
      var name = "debloatcn-" + b.id + "-" + today().replace(/-/g, "") +
        (scriptKind === "restore" ? "-restore" : "") + ".sh";
      download(name, $("#code").textContent);
      toast("已下载 " + name);
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  function download(filename, text) {
    var blob = new Blob([text], { type: "text/x-shellscript;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  /* ---------------- 顶栏工具与筛选 ---------------- */
  function mountToolbar() {
    var input = $("#search");
    var clear = $("#searchClear");
    input.addEventListener("input", function () {
      state.query = input.value;
      clear.hidden = !input.value;
      renderList();
    });
    clear.addEventListener("click", function () {
      input.value = "";
      state.query = "";
      clear.hidden = true;
      renderList();
      input.focus();
    });

    $("#btnSafeOnly").addEventListener("click", function () {
      state.safeOnly = !state.safeOnly;
      this.setAttribute("aria-pressed", String(state.safeOnly));
      renderList();
    });

    $("#btnAll").addEventListener("click", function () {
      var all = brandSafePkgs();
      var allChosen = all.length > 0 && all.every(function (p) { return sel.has(p.pkg); });
      all.forEach(function (p) {
        if (allChosen) sel.delete(p.pkg); else sel.add(p.pkg);
      });
      renderList();
      if (!allChosen) toast("已选中 " + all.length + " 个安全项");
    });

    $("#btnClear").addEventListener("click", function () {
      sel.clear();
      renderList();
    });

    $("#btnGen").addEventListener("click", function () {
      if (!sel.size) { toast("先勾几个包吧"); return; }
      scriptKind = "run";
      renderScript();
      openSheet($("#sheetScript"));
    });
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    loadPrefs();
    applyStyle();
    renderStats();
    renderBrands();
    renderChips();
    renderList();
    mountToolbar();
    mountSheets();
    mountAppearance();

    if (mq.addEventListener) {
      mq.addEventListener("change", function () { if (prefs.theme === "auto") applyStyle(); });
    } else if (mq.addListener) {
      mq.addListener(function () { if (prefs.theme === "auto") applyStyle(); });
    }

    /* 首次访问给个轻提示 */
    try {
      if (!localStorage.getItem(PREFS_KEY + ".seen")) {
        localStorage.setItem(PREFS_KEY + ".seen", "1");
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
