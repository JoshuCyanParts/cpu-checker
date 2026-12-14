// CPU型番 → {pid, gid} の判定
(function () {
  const LAPTOP = (label) => ({ laptop: true, label });
  const R = (pid, gid, label) => ({ pid, gid, label });
  const inSet = (n, arr) => arr.includes(String(n));

  function normalize(q) {
    return q.normalize("NFKC").toUpperCase()
      .replace(/[‐-―−ー－]/g, "-")
      .replace(/(INTEL|AMD|\(R\)|\(TM\)|®|™|PROCESSOR|CPU|@.*$)/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  // ---------- Intel Core i ----------
  const INTEL_MOBILE = ["U", "Y", "M", "QM", "XM", "MQ", "HQ", "HK", "H", "HX", "HS", "UE", "LM", "UM", "MX", "R", "EQ"];
  function intelCore(tier, n, suf, label) {
    const len = n.length;
    if (/^G\d$/.test(suf) || INTEL_MOBILE.includes(suf)) return LAPTOP(label);
    if (len === 5 && suf === "P") return LAPTOP(label);
    if (len === 3) {
      if (tier === "7" && n[0] === "9") return R("lga1366", "bln", label);
      return R("lga1156", "nhm", label);
    }
    if (len === 4) {
      const g = n[0];
      if (g === "1") return LAPTOP(label); // i7-1165G7 等
      if (g === "2") return R("lga1155", "snb", label);
      if (g === "3") return inSet(n, ["3820", "3930", "3960", "3970"]) ? R("lga2011", "snbe", label) : R("lga1155", "ivb", label);
      if (g === "4") {
        if (inSet(n, ["4820", "4930", "4960"])) return R("lga2011", "ivbe", label);
        const refresh = /90$/.test(n) || inSet(n, ["4460", "4150", "4160", "4170", "4350", "4360", "4370"]);
        return R("lga1150", refresh ? "hasr" : "has", label);
      }
      if (g === "5") {
        if (inSet(n, ["5820", "5930", "5960"])) return R("lga2011v3", "hswe", label);
        if (inSet(n, ["5775", "5675"])) return R("lga1150", "bdw", label);
        return LAPTOP(label);
      }
      if (g === "6") return inSet(n, ["6800", "6850", "6900", "6950"]) ? R("lga2011v3", "bdwe", label) : R("lga1151", "sky", label);
      if (g === "7") {
        if (inSet(n, ["7640", "7740"])) return R("lga2066", "kbx", label);
        if (inSet(n, ["7800", "7820", "7900", "7920", "7940", "7960", "7980"])) return R("lga2066", "skx", label);
        return R("lga1151", "kby", label);
      }
      if (g === "8") return R("lga1151v2", "cfl", label);
      if (g === "9") {
        if ((suf === "X" || suf === "XE") && inSet(n, ["9800", "9820", "9900", "9920", "9940", "9960", "9980"])) return R("lga2066", "cslx", label);
        return R("lga1151v2", "cflr", label);
      }
    }
    if (len === 5) {
      const g = n.slice(0, 2);
      if (g === "10") {
        if ((suf === "X" || suf === "XE") && inSet(n, ["10900", "10920", "10940", "10980"])) return R("lga2066", "cslx", label);
        return R("lga1200", "cml", label);
      }
      if (g === "11") return R("lga1200", "rkl", label);
      if (g === "12") return R("lga1700", "adl", label);
      if (g === "13") return R("lga1700", "rpl", label);
      if (g === "14") return R("lga1700", "rplr", label);
    }
    return null;
  }

  // ---------- Pentium / Celeron Gxxxx ----------
  function intelG(n, label, suf) {
    const known = (window.MODEL_GID || {})["G" + n + (suf || "")] || (window.MODEL_GID || {})["G" + n];
    if (known) { const pid = (window.PLATFORMS || []).find(p => p.cpus.some(c => c.id === known)); if (pid) return R(pid.id, known, label); }
    const v = parseInt(n, 10);
    if (["6950", "6951", "6960", "1101"].includes(n)) return R("lga1156", "nhm", label); // Clarkdale (LGA1156)
    if (n.length === 3) return R("lga1155", "snb", label); // G440〜G870
    if (v >= 2000 && v < 2200) return R("lga1155", "ivb", label);
    if (v >= 1600 && v < 1700) return R("lga1155", "ivb", label);
    if (v >= 1800 && v < 1900) return R("lga1150", "has", label);
    if (v >= 3200 && v < 3500) return R("lga1150", "has", label);
    if (v >= 3900 && v < 3930) return R("lga1151", "sky", label);
    if (v >= 3930 && v < 4000) return R("lga1151", "kby", label);
    if (v >= 4400 && v < 4560) return R("lga1151", "sky", label);
    if (v >= 4560 && v < 4700) return R("lga1151", "kby", label);
    if (v >= 4900 && v < 5000) return R("lga1151v2", "cfl", label);
    if (v >= 5900 && v < 6000) return R("lga1200", "cml", label);
    if (v >= 5000 && v < 5900) return R("lga1151v2", "cfl", label);
    if (v >= 6400 && v < 6700) return R("lga1200", "cml", label);
    if (v >= 6900 && v < 7000) return R("lga1700", "adl", label);
    if (v >= 7400 && v < 7500) return R("lga1700", "adl", label);
    return null;
  }

  // ---------- AMD Ryzen / Threadripper ----------
  const AMD_MOBILE = ["U", "H", "HS", "HX", "HN", "HX3D", "M"];
  function threadripper(n, suf, label) {
    if (suf === "WX") {
      const m = { "2": ["tr4", "tr2"], "3": ["swrx8", "trp3"], "5": ["swrx8", "trp5"], "7": ["str5", "t7wx"], "9": ["str5", "t9wx"] }[n[0]];
      return m ? R(m[0], m[1], label) : null;
    }
    if (suf === "X") {
      if (inSet(n, ["1900", "1920", "1950"])) return R("tr4", "tr1", label);
      if (inSet(n, ["2920", "2950"])) return R("tr4", "tr2", label);
      if (inSet(n, ["3960", "3970", "3980", "3990"])) return R("strx4", "tr3", label);
      if (inSet(n, ["7960", "7970", "7980"])) return R("str5", "t7x", label);
      if (inSet(n, ["9960", "9970", "9980"])) return R("str5", "t9x", label);
    }
    return null;
  }
  function ryzen(n, suf, label) {
    if (AMD_MOBILE.includes(suf)) return LAPTOP(label);
    const tr = threadripper(n, suf, label);
    if (tr) return tr;
    if (n.length !== 4) return null;
    const g = n[0], apu = /^G/.test(suf);
    if (g === "1") return R("am4", suf === "AF" ? "z1p" : "z1", label);
    if (g === "2") return R("am4", apu ? "apu1" : "z1p", label);
    if (g === "3") return R("am4", apu ? "apu1" : "z2", label);
    if (g === "4") return R("am4", "rn", label);
    if (g === "5") return R("am4", apu ? "rn" : "z3", label);
    if (g === "6") return LAPTOP(label);
    if (g === "7") return R("am5", "z4", label);
    if (g === "8") return R("am5", "phx", label);
    if (g === "9") return R("am5", "z5", label);
    return null;
  }

  function detect(raw) {
    const s = normalize(raw);
    if (!s) return [];
    const up = raw.normalize("NFKC").toUpperCase();
    let pm;
    if ((pm = up.match(/PROCESSOR\s*(300T?)\b/))) return [R("lga1700", "rplr", "Intel Processor " + pm[1])];
    if ((pm = s.match(/(?:^|[^A-Z0-9])(N\d{2,3}|U300E?)(?![0-9])/))) {
      const coreI3 = /\bI3\b|I3-|CORE\s*I3/.test(s);
      return [{ laptop: true, onboard: true, nkey: pm[1], coreI3, label: (coreI3 ? "Core i3 " : "Intel ") + pm[1] }];
    }
    const out = [];
    let m;
    const isAMD = /RYZEN|ATHLON|PHENOM|THREADRIPPER|\bFX\b|FX-|\bA(4|6|8|10|12)-/.test(s);
    const isIntel = /\bI[3579]\b|\bI[3579]-|\bI[3579]\d|CORE|PENTIUM|CELERON|XEON/.test(s);

    if (!isAMD) {
      // Core Ultra
      if ((m = s.match(/ULTRA\s*([3579])?\s*-?\s*(\d{3})\s*([A-Z]{0,2})(\s*PLUS)?/))) {
        const n = m[2], suf = m[3], plus = !!m[4] || /PLUS/.test(s), t = m[1] ? m[1] + " " : "";
        if (n[0] === "2" && ["", "K", "KF", "F", "T"].includes(suf)) out.push(R("lga1851", plus ? "arlr" : "arl", "Core Ultra " + t + n + suf + (plus ? " Plus" : "")));
        else out.push(LAPTOP("Core Ultra " + t + n + suf));
        return out;
      }
      // Core 3/5/7 (非Ultra, 3桁)
      if ((m = s.match(/CORE\s*([357])\s*-?\s*(\d{3})\s*([A-Z]{0,2})\b/))) {
        if (["", "F"].includes(m[3]) && m[2][0] === "1") out.push(R("lga1700", "rplr", "Core " + m[1] + " " + m[2] + m[3]));
        else out.push(LAPTOP("Core " + m[1] + " " + m[2] + m[3]));
        return out;
      }
      if (/XEON/.test(s)) return [{ unknown: true, label: "Xeon", msg: "Xeonはサーバー/WS向けでチップセットが別系統のため対象外です（E3系はLGA115xだが板の対応が限定的）。" }];
      // Core i3/5/7/9
      if ((m = s.match(/\bI([3579])\s*-?\s*(\d{3,5})\s*([A-Z]{0,3}\d?)/))) {
        const r = intelCore(m[1], m[2], m[3], "Core i" + m[1] + "-" + m[2] + m[3]);
        if (r) out.push(r);
        return out;
      }
      // ノート用 Celeron / Pentium（1037U, 4415Y 等）
      if ((m = s.match(/(CELERON|PENTIUM)(?:\s*GOLD|\s*SILVER)?\s*(\d{3,4}[UYM]|[NJ]\d{4})\b/))) {
        return [LAPTOP((m[1] === "CELERON" ? "Celeron " : "Pentium ") + m[2] + "（ノート・小型PC用）")];
      }
      // Pentium / Celeron G
      if ((m = s.match(/\bG\s*-?\s*(\d{3,4})([A-Z]{0,2})\b/))) {
        const r = intelG(m[1], "Pentium/Celeron G" + m[1] + m[2], m[2]);
        if (r) { out.push(r); return out; }
      }
      if ((m = s.match(/\b([JN]\d{4}|N\d{2,3})\b/)) && !/^\d/.test(s)) {
        out.push(LAPTOP(m[1] + "（Atom系・オンボード）"));
        return out;
      }
      // Core 2 / LGA775
      if ((m = s.match(/\b(QX\d{4}|Q[689]\d{3}|E[1-8]\d{3}|X[67]\d{3})\b/))) {
        out.push(R("lga775", "c2", m[1]));
        return out;
      }
    }

    if (!isIntel) {
      // Threadripper
      if (/THREADRIPPER/.test(s) && (m = s.match(/(\d{4})\s*(WX|X)?/))) {
        const r = threadripper(m[1], m[2] || "", "Threadripper " + m[1] + (m[2] || ""));
        if (r) { out.push(r); return out; }
      }
      // Ryzen
      if (/RYZEN/.test(s)) {
        if (/\bAI\b/.test(s)) return [LAPTOP("Ryzen AI（ノート向け）")];
        if ((m = s.match(/RYZEN\s*(?:([3579])\s*)?(?:PRO\s*)?(\d{4})\s*(X3D|XT|X|GT|GE|G|F|AF|E|T|WX|HX3D|HX|HS|HN|H|U)?/))) {
          const r = ryzen(m[2], m[3] || "", "Ryzen " + (m[1] ? m[1] + " " : "") + m[2] + (m[3] || ""));
          if (r) out.push(r);
          return out;
        }
      }
      // Athlon
      if (/ATHLON/.test(s) && (m = s.match(/(\d{3,4})\s*([A-Z]{0,2})\b/))) {
        const n = m[1], suf = m[2], lab = "Athlon " + (/II/.test(s) ? "II " : "") + (/X4/.test(s) ? "X4 " : /X2/.test(s) ? "X2 " : "") + n + suf;
        if (["U", "M", "C"].includes(suf)) return [LAPTOP(lab)];
        if (/G/.test(suf) || n.length === 4) return [R("am4", "apu1", lab)];
        if (/\bII\b/.test(s)) return [inSet(n, ["631", "641", "651", "638"]) ? R("fm1", "llano", lab) : R("am3", "ph", lab)];
        if (n[0] === "9") return [R("am4", "br", lab)];
        if (n === "845") return [R("fm2", "carr", lab)];
        if (n[0] === "8" || n === "450") return [R("fm2", "kav", lab)];
        if (n === "760") return [R("fm2", "rich", lab)];
        if (n[0] === "7" || n[0] === "3") return [R("fm2", "trin", lab)];
        if (n[0] === "6") return [R("am3", "ph", lab)];
      }
      if (/PHENOM/.test(s)) return [R("am3", "ph", "Phenom II")];
      if ((m = s.match(/FX\s*-?\s*(\d{4})/))) return [R("am3", "fx", "FX-" + m[1])];
      if ((m = s.match(/\bA(4|6|8|10|12)\s*-?\s*(\d{4})\s*([A-Z]{0,2})/))) {
        const lab = "A" + m[1] + "-" + m[2] + m[3];
        if (["M", "U", "P", "MX"].includes(m[3])) return [LAPTOP(lab)];
        const g = m[2][0];
        const map = { "3": ["fm1", "llano"], "5": ["fm2", "trin"], "6": ["fm2", "rich"], "7": ["fm2", "kav"], "9": ["am4", "br"] }[g];
        if (map) return [R(map[0], map[1], lab)];
      }
    }

    // 型番だけ（例: 8700K / 5600X / 7600）
    if (!isAMD && !isIntel && (m = s.match(/^(\d{3,5})\s*([A-Z0-9]{0,4})$/))) {
      const n = m[1], suf = m[2];
      const intelSuf = ["", "K", "KF", "F", "KS", "T", "S", "X", "XE", "C", "P"];
      const amdSuf = ["", "X", "X3D", "XT", "G", "GE", "GT", "F", "AF", "WX", "E"];
      if (intelSuf.includes(suf) && n.length >= 4 && n[0] !== "1" || (n.length === 5 && intelSuf.includes(suf))) {
        const r = intelCore(null, n, suf, "Core i?-" + n + suf);
        if (r && !r.laptop) out.push(r);
      }
      if (amdSuf.includes(suf) && n.length === 4) {
        const r = ryzen(n, suf, (threadripper(n, suf, "") ? "Threadripper " : "Ryzen ") + n + suf);
        if (r && !r.laptop) out.push(r);
      }
    }
    return out;
  }

  window.CPUDetect = { detect, normalize };
})();
