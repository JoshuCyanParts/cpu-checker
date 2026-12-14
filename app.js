(function () {
  const P = window.PLATFORMS, MODELS = window.MODELS || {}, MNOTES = window.MODEL_NOTES || {};
  const byId = Object.fromEntries(P.map(p => [p.id, p]));
  const gidPlat = {};
  P.forEach(p => p.cpus.forEach(g => gidPlat[g.id] = p));
  const ST = {
    ok: { mark: "○", text: "対応", cls: "ok" },
    bios: { mark: "△", text: "BIOS更新で対応", cls: "bios" },
    part: { mark: "？", text: "板・メーカー次第", cls: "part" },
    no: { mark: "×", text: "非対応", cls: "no" }
  };
  const ORDER = ["ok", "bios", "part", "no"];
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const vendorTag = v => `<span class="vend ${v}">${v === "intel" ? "Intel" : "AMD"}</span>`;
  const badge = st => `<span class="badge ${ST[st].cls}">${ST[st].mark} ${ST[st].text}</span>`;
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem("cpumb-" + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem("cpumb-" + k, JSON.stringify(v)); } catch (e) { } } };

  // 登録済み型番（未登録の型番は「推定・要確認」と表示する）
  function keyOf(label) {
    const s = String(label).toUpperCase().trim();
    const plus = s.match(/(\d{3}K?)\s*PLUS$/);
    if (plus) return plus[1] + " PLUS";
    const last = s.split(/\s+/).pop();
    return /^I[3579?]-/.test(last) ? last.split("-")[1] : last;
  }
  const KNOWN = new Set();
  Object.values(MODELS).forEach(b => Object.values(b).flat().forEach(m => KNOWN.add(keyOf(m.replace("*", "")))));
  P.forEach(p => p.cpus.forEach(g => g.ex.split("/").forEach(e => KNOWN.add(keyOf(e)))));

  // チップセット索引
  const CS_INDEX = [];
  P.forEach(p => p.cs.forEach(c => c.names.forEach(n => CS_INDEX.push({ name: n, p, c }))));

  function findChipsets(q, hasCpu) {
    const s = window.CPUDetect.normalize(q);
    const hits = CS_INDEX.filter(e => {
      if (hasCpu && /^\d/.test(e.name)) return false;
      if (/^\d+$/.test(e.name) && !/^\s*\d+\s*$/.test(s)) return false; // 970等は数字だけ入力時のみ
      return new RegExp("(^|[^A-Z0-9])" + e.name + "(?![0-9])").test(s);
    });
    return hits.filter(h => !hits.some(o => o !== h && o.name.length > h.name.length && o.name.startsWith(h.name) && new RegExp(o.name + "(?![0-9])").test(s)));
  }

  // ---------- 共通パーツ ----------
  function platformHead(p) {
    return `<div class="phead">${vendorTag(p.v)}<b class="sock">${esc(p.socket)}</b><span class="muted">${esc(p.years)}</span></div>
      <dl class="spec"><dt>メモリ</dt><dd>${esc(p.mem)}</dd><dt>ピン</dt><dd>${p.type === "PGA" ? "CPU側にピン (PGA)" : "マザー側にピン (LGA)"}</dd><dt>クーラー</dt><dd>${esc(p.cooler)}</dd></dl>`;
  }
  const notesHtml = p => p.notes.length ? `<ul class="notes">${p.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
  function otherSockets(p) {
    if (p.id === "lga1151") return `<p class="alert">⚠ LGA1151でも 300シリーズ（H310/B360/Z370/Z390等）には挿さるが動きません</p>`;
    if (p.id === "lga1151v2") return `<p class="alert">⚠ LGA1151でも 100/200シリーズ（H110/B250/Z270等）には挿さるが動きません</p>`;
    return "";
  }
  // 型番チップ（interactive=タップで選択）
  function modelChips(gid, sel, interactive) {
    const m = MODELS[gid];
    if (!m) return "";
    return `<div class="models">${Object.entries(m).map(([brand, list]) => `<div class="mrow"><span class="mbrand">${esc(brand)}</span><span class="mlist">${list.map(x => {
      const hot = x.startsWith("*"), n = x.replace("*", ""), note = MNOTES[n] ? " noted" : "";
      const cls = `mchip${hot ? " hot" : ""}${note}${sel === n ? " on" : ""}`;
      return interactive ? `<button class="${cls}" data-model="${esc(n)}" data-brand="${esc(brand)}">${esc(n)}</button>` : `<span class="${cls}">${esc(n)}</span>`;
    }).join("")}</span></div>`).join("")}</div>`;
  }

  function onboardCard(r) {
    const key = r.nkey;
    const o = (window.ONBOARD || []).find(x => x.n === key);
    return `<div class="card warn"><div class="kicker">オンボードCPU（交換不可）</div><h3>${esc(o ? "Intel " + o.label : r.label)}</h3>
      <p>基板に直付け（BGA）のCPUです。CPU単体の仕入れ・換装はできません。本体・マザーごと評価してください。</p>
      ${o ? `<dl class="spec"><dt>ブランド</dt><dd><b>${esc(o.label)}</b>（${esc(o.tier)}）</dd><dt>性能目安</dt><dd><b>${esc(o.core)}</b><br><span class="small muted">PassMark マルチ ${o.mark.toLocaleString()} / シングル ${o.st.toLocaleString()}</span></dd><dt>仕様</dt><dd>${esc(o.spec)}</dd><dt>用途</dt><dd>${esc(o.use)}</dd></dl>` : ""}
      <button class="link" data-pick="onboard">オンボードCPUの性能表を見る →</button></div>`;
  }

  function cpuCard(r, opt = {}) {
    if (r.onboard) return onboardCard(r);
    if (r.laptop) return `<div class="card warn"><h3>${esc(r.label)}</h3><p>ノートPC・ミニPC・組込み向け（基板に直付け/BGA）の可能性が高い型番です。CPUだけの交換・流用はできません。</p></div>`;
    if (r.unknown) return `<div class="card warn"><h3>${esc(r.label)}</h3><p>${esc(r.msg)}</p></div>`;
    const p = byId[r.pid], g = p.cpus.find(c => c.id === r.gid);
    const est = opt.checkKnown && !KNOWN.has(keyOf(r.label));
    const ov = (opt.model && (window.MODEL_OVERRIDE || {})[opt.model]) || {};
    const rows = p.cs.map(c => ({ c, st: ov[c.series] && ORDER.indexOf(ov[c.series]) > ORDER.indexOf(c.sup[g.id]) ? ov[c.series] : c.sup[g.id] })).sort((a, b) => ORDER.indexOf(a.st) - ORDER.indexOf(b.st));
    const mnote = opt.model && MNOTES[opt.model];
    return `<div class="card" id="cpucard">
      <div class="kicker">CPU${est ? "（推定）" : ""}</div>
      <h3>${esc(r.label)}</h3>
      ${est ? `<p class="alert estc">⚠ 推定・要確認：この型番はデータに未登録です。型番の数字から世代を推定した結果なので、実在するか・世代が正しいかをメーカー情報で確認してください。</p>` : ""}
      <p class="gen">${esc(g.name)} <span class="muted">（${esc(g.code)}）</span></p>
      ${mnote ? `<p class="alert warnc">⚠ ${esc(mnote)}</p>` : ""}
      ${platformHead(p)}
      <h4>対応マザーボード（チップセット）</h4>
      <div class="cslist">${rows.map(({ c, st }) => `<div class="csrow ${ST[st].cls}">${badge(st)}<div><b>${esc(c.series)}</b><div class="mbs">${c.names.map(n => `<span class="mb">${esc(n)}</span>`).join("")}</div></div></div>`).join("")}</div>
      ${otherSockets(p)}
      ${opt.interactive && MODELS[g.id] ? `<h4>この世代の型番 <span class="muted small">（黄色=よく見る ／ 赤枠=注意あり・タップで表示）</span></h4>${modelChips(g.id, opt.model, true)}` : ""}
      ${notesHtml(p)}
      <button class="link" data-goto="${p.id}">このソケットの全対応表を見る →</button>
    </div>`;
  }

  function chipsetCard(h) {
    const p = h.p, c = h.c;
    const rows = p.cpus.map(g => ({ g, st: c.sup[g.id] })).sort((a, b) => ORDER.indexOf(a.st) - ORDER.indexOf(b.st));
    return `<div class="card" id="cscard">
      <div class="kicker">マザーボード（チップセット）</div>
      <h3>${esc(h.name)} <span class="muted small">${esc(c.series)}</span></h3>
      ${platformHead(p)}
      <h4>使えるCPU</h4>
      <div class="cslist">${rows.map(({ g, st }) => `<div class="csrow ${ST[st].cls}">${badge(st)}<div style="min-width:0;flex:1"><b>${esc(g.name)}</b> <span class="muted">${esc(g.code)}</span>
        ${MODELS[g.id] && st !== "no" ? modelChips(g.id, null, false) : `<div class="names">例: ${esc(g.ex)}</div>`}</div></div>`).join("")}</div>
      ${otherSockets(p)}
      ${notesHtml(p)}
      <button class="link" data-goto="${p.id}">このソケットの全対応表を見る →</button>
    </div>`;
  }

  // ---------- 選択モード ----------
  const sel = Object.assign({ mode: "cpu", vendor: "intel", gid: null, model: null, chip: null, more: false }, store.get("sel", {}));
  const CAT_ORDER = ["main", "hedt", "legacy"];
  const plats = (v, cats) => P.filter(p => p.v === v && cats.includes(p.cat)).sort((a, b) => CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat));

  function genShort(g) { return g.name.replace(/（.*?）/g, ""); }

  function renderPick() {
    store.set("sel", sel);
    document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === sel.mode));
    document.querySelectorAll("[data-vendor]").forEach(b => b.setAttribute("aria-pressed", b.dataset.vendor === sel.vendor));
    $("#vendorbar").hidden = sel.mode === "onboard";
    const box = $("#pickarea"), out = $("#pickresult");
    const cats = sel.more ? CAT_ORDER : ["main"];
    const moreBtn = `<button class="more" data-more="1">${sel.more ? "▲ HEDT・旧世代を隠す" : "▼ HEDT・旧世代も表示"}</button>`;

    const BUDGET = /^(Celeron|Pentium|Pentium Gold|Intel Processor|Athlon|Athlon X4|A12|A10|A8)$/;
    const budgetName = sel.vendor === "intel" ? "Celeron・Pentium" : "Athlon・Aシリーズ";
    const brandBar = `<div class="seg brandbar" role="group"><button data-budget="0" aria-pressed="${!sel.budget}">世代から選ぶ</button><button data-budget="1" aria-pressed="${!!sel.budget}">${budgetName}</button></div>`;
    if (sel.mode === "cpu" && sel.budget) {
      const rows = [];
      plats(sel.vendor, CAT_ORDER).forEach(p => p.cpus.slice().reverse().forEach(g => {
        const m = MODELS[g.id]; if (!m) return;
        const list = Object.entries(m).filter(([b]) => BUDGET.test(b));
        if (!list.length) return;
        rows.push(`<div class="brow"><div class="blabel"><b>${esc(genShort(g))}</b><span class="muted small">${esc(p.socket)}</span></div>
          ${list.map(([brand, ms]) => `<div class="mrow"><span class="mbrand">${esc(brand)}</span><span class="mlist">${ms.map(x => {
            const hot = x.startsWith("*"), n = x.replace("*", ""), on = sel.gid === g.id && sel.model === n;
            return `<button class="mchip${hot ? " hot" : ""}${MNOTES[n] ? " noted" : ""}${on ? " on" : ""}" data-model="${esc(n)}" data-brand="${esc(brand)}" data-mgid="${g.id}">${esc(n)}</button>`;
          }).join("")}</span></div>`).join("")}</div>`);
      }));
      box.innerHTML = brandBar + `<p class="step">① 型番を選ぶ <span class="muted small">（黄色=よく見る ／ 赤枠=注意あり）</span></p>` + rows.join("");
      const p = sel.gid && gidPlat[sel.gid];
      if (p && p.v === sel.vendor && sel.model) {
        const label = (sel.brand && !sel.model.startsWith(sel.brand) ? sel.brand + " " : "") + sel.model;
        out.innerHTML = `<p class="step">② 対応マザーボード</p>` + cpuCard({ pid: p.id, gid: sel.gid, label }, { model: sel.model }) + `<button class="more" data-totop="1">↑ 型番一覧に戻る</button>`;
      } else out.innerHTML = "";
    } else if (sel.mode === "cpu") {
      box.innerHTML = brandBar + `<p class="step">① 世代を選ぶ</p>` + plats(sel.vendor, cats).map(p => `
        <div class="pgroup"><div class="plabel">${esc(p.socket)}</div><div class="gbtns">
        ${p.cpus.slice().reverse().map(g => `<button class="gbtn${sel.gid === g.id ? " on" : ""}" data-gid="${g.id}"><b>${esc(genShort(g))}</b><small>${esc(g.code)}</small></button>`).join("")}
        </div></div>`).join("") + moreBtn;
      const p = sel.gid && gidPlat[sel.gid];
      if (p && p.v === sel.vendor) {
        const g = p.cpus.find(c => c.id === sel.gid);
        const label = sel.model ? (sel.brand && !sel.model.startsWith(sel.brand) ? sel.brand + " " : "") + sel.model : genShort(g);
        out.innerHTML = `<p class="step">② 対応マザーボード${MODELS[g.id] ? "（下の型番をタップすると型番ごとの注意も出ます）" : ""}</p>` + cpuCard({ pid: p.id, gid: g.id, label }, { interactive: true, model: sel.model });
      } else out.innerHTML = "";
    } else if (sel.mode === "mb") {
      box.innerHTML = `<p class="step">① チップセットを選ぶ <span class="muted small">（マザー型番の中の B450・H310 などの部分）</span></p>` + plats(sel.vendor, cats).map(p => `
        <div class="pgroup"><div class="plabel">${esc(p.socket)} <span class="muted small">${esc(p.cpus.map(genShort).join(" / "))}</span></div>
        ${p.cs.map(c => `<div class="gbtns cs">${c.names.map(n => `<button class="cbtn${sel.chip === p.id + ":" + n ? " on" : ""}" data-chip="${p.id}:${esc(n)}">${esc(n)}</button>`).join("")}</div>`).join("")}
        </div>`).join("") + moreBtn;
      const h = sel.chip && CS_INDEX.find(e => e.p.id + ":" + e.name === sel.chip);
      out.innerHTML = h && h.p.v === sel.vendor ? `<p class="step">② 使えるCPU</p>` + chipsetCard(h) : "";
    } else {
      box.innerHTML = "";
      out.innerHTML = onboardTable();
    }
  }

  function onboardTable() {
    return `<div class="card"><div class="kicker">オンボードCPU（BGA直付け・交換不可）</div><h3>Nシリーズ 性能順</h3>
      <p class="muted small">本体・マザーごと評価。PassMark CPU Mark（多=マルチスレッド / 単=シングルスレッド）のマルチスレッド値順。Core換算はマルチスレッド値が近いデスクトップCPU</p>
      <div class="tblwrap"><table class="nperf"><tr><th>型番</th><th>Core換算</th><th>用途・補足</th></tr>
      ${(window.ONBOARD || []).map(o => `<tr><td class="nm"><span class="tier${o.tier === "Core i3" ? " i3" : ""}">${esc(o.tier)}</span><b>${esc(o.label || o.n)}</b></td><td class="core">${esc(o.core)}<div class="pm">多 ${o.mark.toLocaleString()} / 単 ${o.st.toLocaleString()}</div></td><td>${esc(o.use)}<div class="pm">${esc(o.spec)}</div></td></tr>`).join("")}
      </table></div>
      <ul class="notes"><li>シングル性能（単）はCore換算先のデスクトップCPUより低い（約3〜27%、N97・N50は差が小さく、N300/N350/N200/N250は2割以上低い）→ 体感の瞬発力は数値ほど出ないことがある</li>
      <li>同じ型番でも搭載機の電力設定で実性能は変わる（特にノート）</li>
      </ul>
      <details class="ref"><summary>比較用：デスクトップCPUのスコア</summary>
      <table class="nperf"><tr><th>CPU</th><th>多</th><th>単</th></tr>${(window.ONBOARD_REF || []).map(r => `<tr><td>${esc(r[0])}</td><td>${r[1].toLocaleString()}</td><td>${r[2].toLocaleString()}</td></tr>`).join("")}</table></details>
      <p class="muted small">出典: ${esc(window.ONBOARD_SOURCE || "")}</p>
      <ul class="notes" style="display:none">
      <li>ノート・ミニPC向けには U300 / U300E もあり（いずれも直付け）。ストレージ・メモリ増設可否で価値判断</li></ul></div>`;
  }

  // ---------- 検索モード ----------
  function search(q) {
    const box = $("#results");
    q = q.trim();
    if (!q) { box.innerHTML = ""; $("#hint").hidden = false; return; }
    $("#hint").hidden = true;
    const cpus = window.CPUDetect.detect(q);
    const cs = findChipsets(q, cpus.some(r => !r.laptop));
    let html = "";
    if (cpus.length > 1) html += `<p class="muted small">型番だけでは判別できないため候補を表示しています</p>`;
    const key = q.normalize("NFKC").toUpperCase().replace(/^.*?(G\d{3,4}T?|\d{3,5}[A-Z0-9]*)\s*$/, "$1");
    cpus.forEach(r => {
      // 「Pentium/Celeron G4900」→ 型番一覧から正しいブランド名に
      const m = String(r.label).match(/^Pentium\/Celeron (G\d{3,4}[A-Z]?)$/);
      if (m && r.gid && MODELS[r.gid]) {
        const hit = Object.entries(MODELS[r.gid]).find(([, l]) => l.some(x => x.replace("*", "") === m[1]));
        r.label = (hit ? hit[0] : "Pentium/Celeron") + " " + m[1];
      }
    });
    html += cpus.map(r => cpuCard(r, { model: MNOTES[key] ? key : null, checkKnown: true })).join("") + cs.map(chipsetCard).join("");
    if (!html) html = `<div class="card warn"><h3>見つかりません</h3><p>例: <code>i5-8400</code> <code>Ryzen 5 5600X</code> <code>B450</code> <code>Z790</code> のように入力してください。マザーボードは型番（例: PRIME B550M-A）をそのまま入れてもOKです。</p></div>`;
    box.innerHTML = html;
  }

  // ---------- 一覧 ----------
  function matrix(p) {
    const head = `<tr><th>チップセット</th>${p.cpus.map(g => `<th><span>${esc(g.name)}</span></th>`).join("")}</tr>`;
    const body = p.cs.map(c => `<tr><th><b>${esc(c.series)}</b><div class="names">${c.names.map(esc).join(" / ")}</div></th>${p.cpus.map(g => { const st = c.sup[g.id]; return `<td class="${ST[st].cls}" title="${ST[st].text}">${ST[st].mark}</td>`; }).join("")}</tr>`).join("");
    return `<div class="tblwrap"><table class="mx">${head}${body}</table></div>`;
  }
  function renderList() {
    const groups = [
      ["intel", "main", "Intel メインストリーム"], ["intel", "hedt", "Intel HEDT"], ["intel", "legacy", "Intel 旧世代"],
      ["amd", "main", "AMD メインストリーム"], ["amd", "hedt", "AMD Threadripper"], ["amd", "legacy", "AMD 旧世代"]
    ];
    $("#list").innerHTML = groups.map(([v, cat, title]) => `<h2 class="grp">${title}</h2>` + P.filter(p => p.v === v && p.cat === cat).map(p => `<details class="card plat" id="p-${p.id}">
        <summary>${vendorTag(p.v)}<b class="sock">${esc(p.socket)}</b><span class="muted small">${p.cpus.map(g => esc(g.name)).join(" / ")}</span></summary>
        ${platformHead(p)}${matrix(p)}
        <div class="cpuex">${p.cpus.map(g => `<p><b>${esc(g.name)}</b> <span class="muted">${esc(g.code)}</span><br><span class="small">例: ${esc(g.ex)}</span></p>`).join("")}</div>
        ${notesHtml(p)}</details>`).join("")).join("");
  }

  function setTab(t) {
    document.querySelectorAll(".tab").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t));
    document.querySelectorAll("main > section").forEach(s => s.hidden = s.id !== "tab-" + t);
    store.set("tab", t);
    window.scrollTo(0, 0);
  }
  const scrollTo = id => setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 0);

  document.addEventListener("click", e => {
    const d = k => e.target.closest("[data-" + k + "]");
    let t;
    if ((t = d("tab"))) return setTab(t.dataset.tab);
    if ((t = d("goto"))) {
      setTab("list");
      const el = document.getElementById("p-" + t.dataset.goto);
      if (el) { el.open = true; el.scrollIntoView({ block: "start" }); }
      return;
    }
    if ((t = d("pick"))) { setTab("pick"); sel.mode = t.dataset.pick; renderPick(); return; }
    if ((t = d("ex"))) { $("#q").value = t.dataset.ex; search(t.dataset.ex); return; }
    if ((t = d("mode"))) { sel.mode = t.dataset.mode; renderPick(); return; }
    if ((t = d("vendor"))) { sel.vendor = t.dataset.vendor; renderPick(); return; }
    if ((t = d("more"))) { sel.more = !sel.more; renderPick(); return; }
    if ((t = d("gid"))) { sel.gid = t.dataset.gid; sel.model = null; sel.brand = null; renderPick(); scrollTo("pickresult"); return; }
    if ((t = d("chip"))) { sel.chip = t.dataset.chip; renderPick(); scrollTo("pickresult"); return; }
    if ((t = d("totop"))) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if ((t = d("budget"))) { sel.budget = t.dataset.budget === "1"; sel.model = null; renderPick(); return; }
    if ((t = d("model"))) {
      const same = sel.model === t.dataset.model && (!t.dataset.mgid || sel.gid === t.dataset.mgid);
      if (t.dataset.mgid) sel.gid = t.dataset.mgid;
      sel.model = same ? null : t.dataset.model; sel.brand = same ? null : t.dataset.brand;
      renderPick(); scrollTo("pickresult"); return;
    }
  });

  const q = $("#q");
  q.addEventListener("input", () => search(q.value));
  $("#clear").addEventListener("click", () => { q.value = ""; search(""); q.focus(); });
  renderList();
  renderPick();
  $("#ver").textContent = window.DATA_VERSION;
  setTab(store.get("tab", "pick"));

  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => { });
})();
