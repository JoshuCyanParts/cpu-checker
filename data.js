// CPU / ソケット / チップセット 対応データ
// status: ok=そのまま対応, bios=BIOS更新で対応, part=板・メーカー次第, no=非対応
window.DATA_VERSION = "Ver.1.0（2026-11-30）";
window.PLATFORMS = [
  // ===================== Intel メインストリーム =====================
  {
    id: "lga1851", v: "intel", cat: "main", socket: "LGA1851", type: "LGA", years: "2024〜",
    mem: "DDR5のみ (CUDIMM対応)", cooler: "78×78mm（LGA1700用クーラー流用可）",
    cpus: [
      { id: "arl", name: "Core Ultra 200S", code: "Arrow Lake", ex: "Core Ultra 9 285K / 7 265K / 5 245K / 5 225" },
      { id: "arlr", name: "Core Ultra 200S Plus", code: "Arrow Lake Refresh", ex: "Core Ultra 7 270K Plus / 5 250K Plus" }
    ],
    cs: [
      { series: "800シリーズ", names: ["Z890", "B860", "H810", "Q870", "W880"], sup: { arl: "ok", arlr: "bios" } }
    ],
    notes: [
      "DDR4は使用不可（DDR5専用）",
      "H810はメモリOC不可・PCIe 5.0非対応",
      "Core Ultra 200S Plus は発売前製造のマザーではBIOS更新が必要"
    ]
  },
  {
    id: "lga1700", v: "intel", cat: "main", socket: "LGA1700", type: "LGA", years: "2021〜2025",
    mem: "DDR4 または DDR5（マザーにより固定・混在不可）", cooler: "78×78mm（LGA115x/1200用は要アダプタ）",
    cpus: [
      { id: "adl", name: "第12世代 Core", code: "Alder Lake", ex: "i9-12900K / i7-12700 / i5-12400F / i3-12100 / Pentium G7400 / Celeron G6900" },
      { id: "rpl", name: "第13世代 Core", code: "Raptor Lake", ex: "i9-13900K / i7-13700 / i5-13400F / i3-13100" },
      { id: "rplr", name: "第14世代 Core / Core 5 120等", code: "Raptor Lake Refresh", ex: "i9-14900K / i7-14700 / i5-14400F / i3-14100 / Core 5 120F / Intel Processor 300" }
    ],
    cs: [
      { series: "600シリーズ", names: ["H610", "B660", "H670", "Q670", "Z690", "W680"], sup: { adl: "ok", rpl: "bios", rplr: "bios" } },
      { series: "700シリーズ", names: ["B760", "H770", "Z790"], sup: { adl: "ok", rpl: "ok", rplr: "bios" } }
    ],
    notes: [
      "同じチップセットでもDDR4版とDDR5版がある → 型番の「D4」「DDR4」表記を確認",
      "第13/14世代 i7・i9 は劣化問題あり → 最新BIOS（マイクロコード0x12B以降）推奨",
      "H610はメモリOC(XMP高クロック)不可。CPU OCはZ690/Z790のみ",
      "末尾F（例: 12400F）は内蔵GPU無し → グラボ必須"
    ]
  },
  {
    id: "lga1200", v: "intel", cat: "main", socket: "LGA1200", type: "LGA", years: "2020〜2021",
    mem: "DDR4", cooler: "75×75mm（LGA115x用と共通）",
    cpus: [
      { id: "cml", name: "第10世代 Core", code: "Comet Lake", ex: "i9-10900K / i7-10700 / i5-10400 / i3-10100・10105 / Pentium G6400 / Celeron G5900" },
      { id: "rkl", name: "第11世代 Core", code: "Rocket Lake", ex: "i9-11900K / i7-11700 / i5-11400F" }
    ],
    cs: [
      { series: "400シリーズ（下位）", names: ["H410", "B460"], sup: { cml: "ok", rkl: "no" } },
      { series: "400シリーズ（上位）", names: ["H470", "Q470", "Z490", "W480"], sup: { cml: "ok", rkl: "bios" } },
      { series: "500シリーズ", names: ["H510", "B560", "H570", "Q570", "Z590", "W580"], sup: { cml: "ok", rkl: "ok" } }
    ],
    notes: [
      "H410/B460 は第11世代に非対応",
      "第11世代には i3/Pentium が無い（i3-10105等の第10世代Refreshを使用）",
      "LGA1151とは物理的に非互換（切り欠き位置が違う）"
    ]
  },
  {
    id: "lga1151v2", v: "intel", cat: "main", socket: "LGA1151 (v2 / 300系)", type: "LGA", years: "2017〜2019",
    mem: "DDR4", cooler: "75×75mm（LGA115x/1200共通）",
    cpus: [
      { id: "cfl", name: "第8世代 Core", code: "Coffee Lake", ex: "i7-8700K / i5-8400 / i3-8100 / Pentium Gold G5400 / Celeron G4900" },
      { id: "cflr", name: "第9世代 Core", code: "Coffee Lake Refresh", ex: "i9-9900K / i7-9700 / i5-9400F / i3-9100F" }
    ],
    cs: [
      { series: "300シリーズ（初期）", names: ["H310", "B360", "H370", "Q370", "Z370"], sup: { cfl: "ok", cflr: "bios" } },
      { series: "300シリーズ（後期）", names: ["B365", "Z390"], sup: { cfl: "ok", cflr: "ok" } }
    ],
    notes: [
      "⚠ 第6/7世代用のLGA1151(100/200系)とソケット形状は同じだが電気的に非互換",
      "H310C は初期H310の改良版（同様に扱ってOK）"
    ]
  },
  {
    id: "lga1151", v: "intel", cat: "main", socket: "LGA1151 (v1 / 100・200系)", type: "LGA", years: "2015〜2017",
    mem: "DDR4（一部DDR3L対応板あり）", cooler: "75×75mm（LGA115x/1200共通）",
    cpus: [
      { id: "sky", name: "第6世代 Core", code: "Skylake", ex: "i7-6700K / i5-6500 / i3-6100 / Pentium G4400 / Celeron G3900" },
      { id: "kby", name: "第7世代 Core", code: "Kaby Lake", ex: "i7-7700K / i5-7500 / i3-7100 / Pentium G4560 / Celeron G3930" }
    ],
    cs: [
      { series: "100シリーズ", names: ["H110", "B150", "H170", "Q150", "Q170", "Z170"], sup: { sky: "ok", kby: "bios" } },
      { series: "200シリーズ", names: ["B250", "H270", "Q250", "Q270", "Z270"], sup: { sky: "ok", kby: "ok" } }
    ],
    notes: [
      "⚠ 第8/9世代（300系マザー）とは形状が同じでも非互換",
      "Windows 11 正式対応は第8世代以降（第6/7世代は非対応）"
    ]
  },
  {
    id: "lga1150", v: "intel", cat: "main", socket: "LGA1150", type: "LGA", years: "2013〜2015",
    mem: "DDR3", cooler: "75×75mm（LGA115x/1200共通）",
    cpus: [
      { id: "has", name: "第4世代 Core", code: "Haswell", ex: "i7-4770K / i5-4570 / i3-4130 / Pentium G3220 / Celeron G1820" },
      { id: "hasr", name: "第4世代 Core (Refresh)", code: "Haswell Refresh / Devil's Canyon", ex: "i7-4790K / i5-4690 / i5-4460 / i3-4160" },
      { id: "bdw", name: "第5世代 Core", code: "Broadwell", ex: "i7-5775C / i5-5675C" }
    ],
    cs: [
      { series: "8シリーズ", names: ["H81", "B85", "H87", "Q85", "Q87", "Z87"], sup: { has: "ok", hasr: "bios", bdw: "no" } },
      { series: "9シリーズ", names: ["H97", "Z97"], sup: { has: "ok", hasr: "ok", bdw: "bios" } }
    ],
    notes: [
      "i7-4790K / i5-4690K（Devil's Canyon）は8シリーズでは非対応の板あり",
      "第5世代(Broadwell)デスクトップ版は9シリーズのみ"
    ]
  },
  {
    id: "lga1155", v: "intel", cat: "main", socket: "LGA1155", type: "LGA", years: "2011〜2013",
    mem: "DDR3", cooler: "75×75mm（LGA115x/1200共通）",
    cpus: [
      { id: "snb", name: "第2世代 Core", code: "Sandy Bridge", ex: "i7-2600K / i5-2400 / i3-2100 / Pentium G630 / Celeron G530" },
      { id: "ivb", name: "第3世代 Core", code: "Ivy Bridge", ex: "i7-3770K / i5-3470 / i3-3220 / Pentium G2020 / Celeron G1610" }
    ],
    cs: [
      { series: "6シリーズ", names: ["H61", "B65", "H67", "P67", "Q65", "Q67", "Z68"], sup: { snb: "ok", ivb: "bios" } },
      { series: "7シリーズ", names: ["B75", "H77", "Z75", "Z77", "Q75", "Q77"], sup: { snb: "ok", ivb: "ok" } }
    ],
    notes: [
      "P67は内蔵GPUの映像出力不可",
      "6シリーズ+第3世代は板によってBIOSが出ていない（特に古いH61/P67）"
    ]
  },
  {
    id: "lga1156", v: "intel", cat: "legacy", socket: "LGA1156", type: "LGA", years: "2009〜2011",
    mem: "DDR3", cooler: "75×75mm（LGA115x共通）",
    cpus: [
      { id: "nhm", name: "第1世代 Core / Pentium G6950等", code: "Lynnfield / Clarkdale", ex: "i7-860 / i7-870 / i5-750 / i5-650 / i3-540 / Pentium G6950 / Celeron G1101" }
    ],
    cs: [
      { series: "5シリーズ", names: ["H55", "H57", "P55", "Q57"], sup: { nhm: "ok" } }
    ],
    notes: [
      "i3/i5-6xx（Clarkdale）の内蔵GPUはP55では映像出力不可",
      "LGA1155とは非互換"
    ]
  },
  {
    id: "lga775", v: "intel", cat: "legacy", socket: "LGA775", type: "LGA", years: "2004〜2011",
    mem: "DDR2 / DDR3（板による）", cooler: "72×72mm",
    cpus: [
      { id: "c2", name: "Core 2 Duo / Quad、Pentium E、Celeron E", code: "Conroe / Wolfdale / Yorkfield 等", ex: "E8400 / Q9650 / Q6600 / E5200" }
    ],
    cs: [
      { series: "Intel 945/965系", names: ["945G", "945P", "G965", "P965"], sup: { c2: "part" } },
      { series: "Intel 3/4シリーズ", names: ["G31", "G33", "P35", "X38", "G41", "G43", "G45", "P43", "P45", "Q45", "X48"], sup: { c2: "ok" } }
    ],
    notes: [
      "FSB（800/1066/1333MHz）対応がマザーごとに違う → マザーのCPUサポートリスト要確認"
    ]
  },
  // ===================== Intel HEDT =====================
  {
    id: "lga2066", v: "intel", cat: "hedt", socket: "LGA2066", type: "LGA", years: "2017〜2020",
    mem: "DDR4（クアッドチャネル）", cooler: "80×80mm角（LGA2011系と共通）",
    cpus: [
      { id: "skx", name: "Core X 第7世代", code: "Skylake-X", ex: "i9-7900X / i9-7980XE / i7-7800X / i7-7820X" },
      { id: "kbx", name: "Core X 第7世代(4コア)", code: "Kaby Lake-X", ex: "i7-7740X / i5-7640X" },
      { id: "cslx", name: "Core X 第9/10世代", code: "Skylake-X Refresh / Cascade Lake-X", ex: "i9-9900X / i9-9980XE / i9-10900X / i9-10980XE" }
    ],
    cs: [
      { series: "X299", names: ["X299"], sup: { skx: "ok", kbx: "ok", cslx: "bios" } }
    ],
    notes: [
      "Kaby Lake-Xはデュアルチャネル動作・一部メモリスロット/PCIeレーンが使えない",
      "Xeon W-2100/2200 は C422 チップセット用（X299とは別扱い）"
    ]
  },
  {
    id: "lga2011v3", v: "intel", cat: "hedt", socket: "LGA2011-v3", type: "LGA", years: "2014〜2016",
    mem: "DDR4（クアッドチャネル）", cooler: "80×80mm角",
    cpus: [
      { id: "hswe", name: "Core i7 第5世代 Extreme", code: "Haswell-E", ex: "i7-5820K / i7-5930K / i7-5960X" },
      { id: "bdwe", name: "Core i7 第6世代 Extreme", code: "Broadwell-E", ex: "i7-6800K / i7-6850K / i7-6900K / i7-6950X" }
    ],
    cs: [
      { series: "X99", names: ["X99"], sup: { hswe: "ok", bdwe: "bios" } }
    ],
    notes: ["LGA2011（X79）とは非互換"]
  },
  {
    id: "lga2011", v: "intel", cat: "hedt", socket: "LGA2011", type: "LGA", years: "2011〜2014",
    mem: "DDR3（クアッドチャネル）", cooler: "80×80mm角",
    cpus: [
      { id: "snbe", name: "Core i7 第2世代 Extreme", code: "Sandy Bridge-E", ex: "i7-3820 / i7-3930K / i7-3960X / i7-3970X" },
      { id: "ivbe", name: "Core i7 第3世代 Extreme", code: "Ivy Bridge-E", ex: "i7-4820K / i7-4930K / i7-4960X" }
    ],
    cs: [
      { series: "X79", names: ["X79"], sup: { snbe: "ok", ivbe: "bios" } }
    ],
    notes: []
  },
  {
    id: "lga1366", v: "intel", cat: "hedt", socket: "LGA1366", type: "LGA", years: "2008〜2012",
    mem: "DDR3（トリプルチャネル）", cooler: "80×80mm",
    cpus: [
      { id: "bln", name: "Core i7 9xx", code: "Bloomfield / Gulftown", ex: "i7-920 / i7-950 / i7-970 / i7-980X / i7-990X" }
    ],
    cs: [
      { series: "X58", names: ["X58"], sup: { bln: "ok" } }
    ],
    notes: ["6コアのi7-970/980X/990X は古いX58板ではBIOS更新が必要な場合あり"]
  },

  // ===================== AMD メインストリーム =====================
  {
    id: "am5", v: "amd", cat: "main", socket: "AM5", type: "LGA", years: "2022〜",
    mem: "DDR5のみ", cooler: "AM4用クーラーの多くが流用可（純正バックプレート使用）",
    cpus: [
      { id: "z4", name: "Ryzen 7000", code: "Zen 4 / Raphael", ex: "Ryzen 9 7950X / 7 7800X3D / 7 7700 / 5 7600X / 5 7500F" },
      { id: "phx", name: "Ryzen 8000G / 8000F", code: "Zen 4 APU / Phoenix", ex: "Ryzen 7 8700G / 5 8600G / 5 8500G / 5 8400F" },
      { id: "z5", name: "Ryzen 9000", code: "Zen 5 / Granite Ridge", ex: "Ryzen 9 9950X / 9 9950X3D / 7 9800X3D / 7 9700X / 5 9600X" }
    ],
    cs: [
      { series: "600シリーズ", names: ["A620", "B650", "B650E", "X670", "X670E"], sup: { z4: "ok", phx: "bios", z5: "bios" } },
      { series: "800シリーズ", names: ["B840", "B850", "X870", "X870E"], sup: { z4: "ok", phx: "ok", z5: "ok" } }
    ],
    notes: [
      "⚠ 初回起動時はメモリトレーニングで数分〜10分ほど画面が映らないことがある（故障と誤認しやすい）",
      "A620/B840はCPU OC不可。A620は高TDP(170W)CPUで性能制限される板あり",
      "AM5はピンがマザー側（LGA）。ソケットピン曲がりに注意",
      "Ryzen 7000以降はF付き以外ほぼ内蔵GPUあり"
    ]
  },
  {
    id: "am4", v: "amd", cat: "main", socket: "AM4", type: "PGA", years: "2016〜2024",
    mem: "DDR4", cooler: "穴ピッチ 54×90mm（AM5と互換、AM3とは非互換）",
    cpus: [
      { id: "br", name: "Aシリーズ 9000 / Athlon X4 9xx", code: "Bristol Ridge", ex: "A12-9800 / A10-9700 / Athlon X4 950" },
      { id: "z1", name: "Ryzen 1000", code: "Zen / Summit Ridge", ex: "Ryzen 7 1700 / 7 1800X / 5 1600 / 3 1200" },
      { id: "z1p", name: "Ryzen 2000", code: "Zen+ / Pinnacle Ridge", ex: "Ryzen 7 2700X / 5 2600 / 5 1600AF" },
      { id: "apu1", name: "Ryzen 2000G・3000G / Athlon 200GE・3000G", code: "Raven Ridge / Picasso", ex: "Ryzen 5 2400G / 3 2200G / 5 3400G / 3 3200G / Athlon 200GE / 3000G" },
      { id: "z2", name: "Ryzen 3000", code: "Zen 2 / Matisse", ex: "Ryzen 9 3900X / 7 3700X / 5 3600 / 3 3100" },
      { id: "rn", name: "Ryzen 4000G・5000G / 4500・4100", code: "Renoir / Cezanne (APU系)", ex: "Ryzen 7 5700G / 5 5600G / 5 5600GT / 5 4600G / 5 4500 / 3 4100" },
      { id: "z3", name: "Ryzen 5000", code: "Zen 3 / Vermeer", ex: "Ryzen 9 5950X / 7 5800X3D / 7 5700X / 5 5600X / 5 5600 / 5 5500" }
    ],
    cs: [
      { series: "A320", names: ["A320"], sup: { br: "ok", z1: "ok", z1p: "bios", apu1: "bios", z2: "part", rn: "part", z3: "part" } },
      { series: "300シリーズ（B350/X370）", names: ["B350", "X370"], sup: { br: "ok", z1: "ok", z1p: "bios", apu1: "bios", z2: "bios", rn: "part", z3: "bios" } },
      { series: "400シリーズ", names: ["B450", "X470"], sup: { br: "ok", z1: "ok", z1p: "ok", apu1: "bios", z2: "bios", rn: "bios", z3: "bios" } },
      { series: "X570", names: ["X570"], sup: { br: "no", z1: "no", z1p: "ok", apu1: "part", z2: "ok", rn: "bios", z3: "bios" } },
      { series: "500シリーズ（B550/A520）", names: ["B550", "A520"], sup: { br: "no", z1: "no", z1p: "no", apu1: "no", z2: "ok", rn: "bios", z3: "bios" } }
    ],
    notes: [
      "BIOS更新前に「対応する旧CPU」が必要な場合あり → BIOS Flashback対応板ならCPU無しで更新可",
      "300系でのRyzen 5000対応は2022年以降のBIOS（AGESA 1.2.0.6b〜）。メーカーCPUサポートリスト要確認",
      "古いBIOSに更新すると旧世代CPUのサポートが外れる板あり（例: A320/B350でRyzen 1000系が切られる）",
      "Ryzen 5000以前はG付き以外は内蔵GPU無し → グラボ必須",
      "PCIe 4.0はX570/B550+Ryzen 3000/5000(非APU)のみ",
      "CPU裏にピンがある（PGA）。クーラーを外す時CPUごと抜ける「スッポン」に注意"
    ]
  },
  {
    id: "fm2", v: "amd", cat: "legacy", socket: "FM2 / FM2+", type: "PGA", years: "2012〜2016",
    mem: "DDR3", cooler: "AM3と共通（48×96mm）",
    cpus: [
      { id: "trin", name: "Aシリーズ 5000", code: "Trinity", ex: "A10-5800K / A8-5600K / Athlon X4 750K" },
      { id: "rich", name: "Aシリーズ 6000", code: "Richland", ex: "A10-6800K / A8-6600K / Athlon X4 760K" },
      { id: "kav", name: "Aシリーズ 7000 (FM2+専用)", code: "Kaveri / Godavari", ex: "A10-7850K / A10-7870K / A8-7650K / Athlon X4 860K・880K" },
      { id: "carr", name: "Athlon X4 845 (FM2+専用)", code: "Carrizo", ex: "Athlon X4 845" }
    ],
    cs: [
      { series: "FM2", names: ["A55", "A75", "A85X"], sup: { trin: "ok", rich: "bios", kav: "no", carr: "no" } },
      { series: "FM2+", names: ["A58", "A68H", "A78", "A88X"], sup: { trin: "ok", rich: "ok", kav: "ok", carr: "bios" } }
    ],
    notes: ["FM2+用CPUはFM2マザーに物理的に挿さらない（FM2用CPUはFM2+マザーで使える）", "A55/A75はFM1用マザーも存在するので注意"]
  },
  {
    id: "fm1", v: "amd", cat: "legacy", socket: "FM1", type: "PGA", years: "2011〜2012",
    mem: "DDR3", cooler: "AM3と共通",
    cpus: [
      { id: "llano", name: "Aシリーズ 3000 / Athlon II X4 6x1", code: "Llano", ex: "A8-3870K / A6-3650 / Athlon II X4 641" }
    ],
    cs: [
      { series: "FM1", names: ["A55", "A75"], sup: { llano: "ok" } }
    ],
    notes: ["FM2とは非互換"]
  },
  {
    id: "am3", v: "amd", cat: "legacy", socket: "AM3 / AM3+", type: "PGA", years: "2009〜2016",
    mem: "DDR3", cooler: "48×96mm（FM1/FM2と共通）",
    cpus: [
      { id: "ph", name: "Phenom II / Athlon II", code: "Deneb / Thuban 等", ex: "Phenom II X6 1090T / X4 965 / Athlon II X4 640" },
      { id: "fx", name: "FXシリーズ (AM3+)", code: "Bulldozer / Piledriver", ex: "FX-8350 / FX-6300 / FX-4300 / FX-9590" }
    ],
    cs: [
      { series: "AM3 (700/800系)", names: ["760G", "770", "785G", "790GX", "790FX", "870", "880G", "890GX", "890FX"], sup: { ph: "ok", fx: "part" } },
      { series: "AM3+ (900系)", names: ["970", "990X", "990FX"], sup: { ph: "ok", fx: "ok" } }
    ],
    notes: ["FX-9590/9370（220W）は対応板が限られる", "黒いソケット=AM3+、白いソケット=AM3 のことが多い"]
  },
  // ===================== AMD HEDT =====================
  {
    id: "str5", v: "amd", cat: "hedt", socket: "sTR5", type: "LGA", years: "2023〜",
    mem: "DDR5 RDIMM（TRX50: 4ch / WRX90: 8ch）", cooler: "sTR5専用（TR4系と取付互換）",
    cpus: [
      { id: "t7x", name: "Threadripper 7000X", code: "Zen 4", ex: "7960X / 7970X / 7980X" },
      { id: "t7wx", name: "Threadripper PRO 7000WX", code: "Zen 4", ex: "7955WX / 7975WX / 7995WX" },
      { id: "t9x", name: "Threadripper 9000X", code: "Zen 5", ex: "9960X / 9970X / 9980X" },
      { id: "t9wx", name: "Threadripper PRO 9000WX", code: "Zen 5", ex: "9955WX / 9975WX / 9995WX" }
    ],
    cs: [
      { series: "TRX50", names: ["TRX50"], sup: { t7x: "ok", t7wx: "ok", t9x: "bios", t9wx: "bios" } },
      { series: "WRX90", names: ["WRX90"], sup: { t7x: "no", t7wx: "ok", t9x: "no", t9wx: "bios" } }
    ],
    notes: ["PRO WX をTRX50で使うと4ch動作"]
  },
  {
    id: "swrx8", v: "amd", cat: "hedt", socket: "sWRX8", type: "LGA", years: "2020〜2022",
    mem: "DDR4 RDIMM（8ch）", cooler: "TR4系と共通",
    cpus: [
      { id: "trp3", name: "Threadripper PRO 3000WX", code: "Zen 2", ex: "3955WX / 3975WX / 3995WX" },
      { id: "trp5", name: "Threadripper PRO 5000WX", code: "Zen 3", ex: "5955WX / 5975WX / 5995WX" }
    ],
    cs: [
      { series: "WRX80", names: ["WRX80"], sup: { trp3: "ok", trp5: "bios" } }
    ],
    notes: []
  },
  {
    id: "strx4", v: "amd", cat: "hedt", socket: "sTRX4", type: "LGA", years: "2019〜2020",
    mem: "DDR4（4ch）", cooler: "TR4系と共通",
    cpus: [
      { id: "tr3", name: "Threadripper 3000", code: "Zen 2", ex: "3960X / 3970X / 3990X" }
    ],
    cs: [
      { series: "TRX40", names: ["TRX40"], sup: { tr3: "ok" } }
    ],
    notes: ["TR4（X399）と形状は同じだが非互換"]
  },
  {
    id: "tr4", v: "amd", cat: "hedt", socket: "TR4", type: "LGA", years: "2017〜2019",
    mem: "DDR4（4ch）", cooler: "TR4専用",
    cpus: [
      { id: "tr1", name: "Threadripper 1000", code: "Zen", ex: "1900X / 1920X / 1950X" },
      { id: "tr2", name: "Threadripper 2000", code: "Zen+", ex: "2920X / 2950X / 2970WX / 2990WX" }
    ],
    cs: [
      { series: "X399", names: ["X399"], sup: { tr1: "ok", tr2: "bios" } }
    ],
    notes: ["2970WX/2990WX は電源回路の強い板推奨"]
  }
];

// 世代ごとの型番一覧（* = 現場でよく見る型番）
window.MODELS = {
  arl: { "Core Ultra 9": ["*285K", "285", "285T"], "Core Ultra 7": ["*265K", "265KF", "265", "265F", "265T"], "Core Ultra 5": ["*245K", "245KF", "245", "235", "*225", "225F"] },
  arlr: { "Core Ultra 7": ["270K Plus"], "Core Ultra 5": ["250K Plus"] },
  rplr: { "Core i9": ["14900K", "14900KF", "14900KS", "14900", "14900F"], "Core i7": ["14700K", "14700KF", "*14700", "14700F"], "Core i5": ["14600K", "14600KF", "14500", "*14400", "*14400F"], "Core i3": ["*14100", "14100F"], "Core 5": ["120", "120F"], "Intel Processor": ["*300", "300T"] },
  rpl: { "Core i9": ["13900K", "13900KF", "13900KS", "13900", "13900F"], "Core i7": ["13700K", "13700KF", "*13700", "13700F"], "Core i5": ["13600K", "13600KF", "13500", "*13400", "*13400F"], "Core i3": ["*13100", "13100F"] },
  adl: { "Core i9": ["12900K", "12900KF", "12900", "12900F"], "Core i7": ["12700K", "12700KF", "*12700", "12700F"], "Core i5": ["12600K", "12600KF", "12500", "*12400", "*12400F"], "Core i3": ["*12100", "12100F"], "Pentium Gold": ["*G7400", "G7400T"], "Celeron": ["*G6900", "G6900T"] },
  rkl: { "Core i9": ["11900K", "11900KF", "11900", "11900F"], "Core i7": ["11700K", "11700KF", "11700", "11700F"], "Core i5": ["11600K", "11600KF", "11500", "*11400", "*11400F"] },
  cml: { "Core i9": ["10900K", "10900KF", "10850K", "10900", "10900F"], "Core i7": ["10700K", "10700KF", "*10700", "10700F"], "Core i5": ["10600K", "10600KF", "10500", "*10400", "*10400F"], "Core i3": ["*10100", "10100F", "*10105", "10105F", "10300", "10320"], "Pentium Gold": ["*G6400", "G6400T", "G6405", "G6405T", "G6500", "G6500T", "G6505", "G6505T", "G6600", "G6605"], "Celeron": ["G5900", "G5900T", "*G5905", "G5905T", "G5920", "G5925"] },
  cflr: { "Core i9": ["9900K", "9900KF", "9900KS", "9900"], "Core i7": ["9700K", "9700KF", "*9700", "9700F"], "Core i5": ["9600K", "9600KF", "9500", "*9400", "*9400F"], "Core i3": ["9350K", "9300", "*9100", "9100F"], "Pentium Gold": ["G5420", "G5420T", "G5600T", "G5620"], "Celeron": ["G4930", "G4930T", "G4950"] },
  cfl: { "Core i7": ["8700K", "*8700", "8086K"], "Core i5": ["8600K", "8600", "8500", "*8400"], "Core i3": ["8350K", "8300", "*8100"], "Pentium Gold": ["*G5400", "G5400T", "G5500", "G5500T", "G5600"], "Celeron": ["*G4900", "G4900T", "G4920"] },
  kby: { "Core i7": ["7700K", "*7700"], "Core i5": ["7600K", "7600", "*7500", "7400"], "Core i3": ["*7100", "7300", "7350K"], "Pentium": ["*G4560", "G4560T", "G4600", "G4600T", "G4620"], "Celeron": ["G3930", "G3930T", "G3950"] },
  sky: { "Core i7": ["6700K", "*6700"], "Core i5": ["6600K", "6600", "*6500", "6400"], "Core i3": ["*6100", "6300"], "Pentium": ["*G4400", "G4400T", "G4500", "G4500T"], "Celeron": ["*G3900", "G3900T", "G3920"] },
  bdw: { "Core i7": ["5775C"], "Core i5": ["5675C"] },
  hasr: { "Core i7": ["4790K", "*4790"], "Core i5": ["4690K", "4690", "*4590", "4460"], "Core i3": ["4150", "*4160", "4170", "4370"], "Pentium": ["G3240", "G3250", "G3258", "G3260", "G3440", "G3450"], "Celeron": ["G1840", "G1850"] },
  has: { "Core i7": ["4770K", "*4770"], "Core i5": ["4670K", "4670", "*4570", "4440", "4430"], "Core i3": ["*4130", "4330", "4340"], "Pentium": ["*G3220", "G3420", "G3430"], "Celeron": ["*G1820", "G1830"] },
  ivb: { "Core i7": ["3770K", "*3770"], "Core i5": ["3570K", "3570", "*3470", "3450", "3350P"], "Core i3": ["*3220", "3240"], "Pentium": ["*G2020", "G2030", "G2120", "G2130"], "Celeron": ["G1610", "G1620", "G1630"] },
  snb: { "Core i7": ["2600K", "*2600"], "Core i5": ["2500K", "2500", "*2400", "2320", "2300"], "Core i3": ["*2100", "2120"], "Pentium": ["G620", "G630", "G640", "G840", "G850", "G860"], "Celeron": ["G530", "G540", "G550"] },
  z5: { "Ryzen 9": ["9950X3D", "9950X", "9900X3D", "9900X"], "Ryzen 7": ["*9800X3D", "9700X"], "Ryzen 5": ["*9600X", "9600"] },
  z4: { "Ryzen 9": ["7950X3D", "7950X", "7900X3D", "7900X", "7900"], "Ryzen 7": ["*7800X3D", "7700X", "*7700"], "Ryzen 5": ["7600X3D", "7600X", "*7600", "*7500F", "7400F"] },
  phx: { "Ryzen 7": ["*8700G", "8700F"], "Ryzen 5": ["*8600G", "8500G", "8400F"], "Ryzen 3": ["8300G"] },
  z3: { "Ryzen 9": ["5950X", "5900X", "5900XT"], "Ryzen 7": ["*5800X3D", "5800X", "5800XT", "5700X3D", "*5700X", "5700"], "Ryzen 5": ["*5600X", "*5600", "5600XT", "5600T", "5500X3D", "*5500"] },
  rn: { "Ryzen 7": ["*5700G", "4700G"], "Ryzen 5": ["*5600G", "5600GT", "5500GT", "4600G", "*4500"], "Ryzen 3": ["5300G", "4300G", "*4100"] },
  z2: { "Ryzen 9": ["3950X", "3900X", "3900XT"], "Ryzen 7": ["3800X", "3800XT", "*3700X"], "Ryzen 5": ["*3600", "3600X", "3600XT", "3500"], "Ryzen 3": ["3300X", "*3100"] },
  apu1: { "Ryzen 5": ["*3400G", "*2400G"], "Ryzen 3": ["3200G", "*2200G"], "Athlon": ["*200GE", "220GE", "240GE", "3000G"] },
  z1p: { "Ryzen 7": ["*2700X", "2700"], "Ryzen 5": ["*2600", "2600X", "1600AF"], "Ryzen 3": ["2300X"] },
  z1: { "Ryzen 7": ["1800X", "1700X", "*1700"], "Ryzen 5": ["1600X", "*1600", "1500X", "1400"], "Ryzen 3": ["1300X", "*1200"] },
  nhm: { "Core i7": ["*860", "870", "875K", "880"], "Core i5": ["*750", "760", "650", "655K", "660", "661", "670", "680"], "Core i3": ["530", "*540", "550", "560"], "Pentium": ["*G6950", "G6951", "G6960"], "Celeron": ["G1101"] },
  bln: { "Core i7": ["*920", "930", "940", "950", "960", "965", "970", "975", "980", "980X", "990X"] },
  c2: { "Core 2 Quad": ["*Q6600", "Q8200", "Q8300", "Q8400", "Q9400", "Q9450", "Q9550", "*Q9650"], "Core 2 Duo": ["E6300", "E6600", "E6700", "E7400", "E7500", "E7600", "*E8400", "E8500", "E8600"], "Pentium": ["E2180", "E5200", "E5300", "E5400", "E5700", "E6300", "E6500", "E6700"], "Celeron": ["E1200", "E3300", "E3400"] },
  br: { "A12": ["A12-9800"], "A10": ["A10-9700"], "A8": ["A8-9600"], "Athlon X4": ["950"] }
};

// 型番ごとの注意
window.MODEL_NOTES = {
  G4930: "2019年（第9世代期）の追加モデル → 初期300系（Z370/H310/B360/H370）ではBIOS更新が必要",
  G4950: "2019年（第9世代期）の追加モデル → 初期300系（Z370/H310/B360/H370）ではBIOS更新が必要",
  G5420: "2019年（第9世代期）の追加モデル → 初期300系（Z370/H310/B360/H370）ではBIOS更新が必要",
  G5620: "2019年（第9世代期）の追加モデル → 初期300系（Z370/H310/B360/H370）ではBIOS更新が必要",
  G5905: "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  G5925: "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  G6405: "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  G6505: "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  G6605: "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  "10105": "2021年のRefresh版 → 初期400系ボードではBIOS更新が必要なことあり",
  "10105F": "2021年のRefresh版 → 初期400系ボードではBIOS更新が必要なことあり",
  "300": "Celeron/Pentiumの後継「Intel Processor」（2024年1月発売）→ 600系はBIOS更新前提",
  "300T": "Celeron/Pentiumの後継「Intel Processor」（2024年1月発売）→ 600系はBIOS更新前提",
  "G4930T": "2019年（第9世代期）のモデル → 初期300系（Z370/H310/B360/H370）ではBIOS更新が必要",
  "G5420T": "2019年（第9世代期）のモデル → 初期300系（Z370/H310/B360/H370）ではBIOS更新が必要",
  "G5600T": "Intel公式の発売日 Q2'19（第9世代期）→ 初期300系（Z370/H310/B360/H370）ではBIOS更新が必要",
  "G5905T": "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  "G6405T": "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  "G6505T": "2021年の追加モデル → 初期400系ボードではBIOS更新が必要なことあり",
  "7950X3D": "2023年発売 → 2022年製造の600系（B650/X670等）はBIOS更新が必要なことあり",
  "7900X3D": "2023年発売 → 2022年製造の600系（B650/X670等）はBIOS更新が必要なことあり",
  "7800X3D": "2023年発売 → 2022年製造の600系（B650/X670等）はBIOS更新が必要なことあり",
  "7600X3D": "2024年以降の追加モデル → 600系は新しいBIOSが必要",
  "7400F": "2024年以降の追加モデル → 600系は新しいBIOSが必要",
  "9800X3D": "800系の発売後に出たモデル → 800系でもBIOS更新が必要なことあり",
  "9950X3D": "800系の発売後に出たモデル → 800系でもBIOS更新が必要なことあり",
  "9900X3D": "800系の発売後に出たモデル → 800系でもBIOS更新が必要なことあり",
  "9600": "800系の発売後に出たモデル → 800系でもBIOS更新が必要なことあり",
  "1600AF": "中身はZen+（Ryzen 2000相当）",
  "5600GT": "2024年発売。300/400系は新しいBIOSが必要",
  "5500GT": "2024年発売。300/400系は新しいBIOSが必要"
};

// 型番単位の判定上書き（同じ世代でも後から出た型番は古い板でBIOS更新が必要）
// 迷う場合は「○」にしない＝保守的に判定する
window.MODEL_OVERRIDE = {};
(function () {
  const set = (models, sup) => models.forEach(m => window.MODEL_OVERRIDE[m] = sup);
  set(["G5905", "G5905T", "G5925", "G6405", "G6405T", "G6505", "G6505T", "G6605", "10105", "10105F"], { "400シリーズ（下位）": "bios", "400シリーズ（上位）": "bios" });
  set(["7950X3D", "7900X3D", "7800X3D", "7600X3D", "7400F"], { "600シリーズ": "bios" });
  set(["9800X3D", "9950X3D", "9900X3D", "9600"], { "600シリーズ": "bios", "800シリーズ": "bios" });
})();

// Celeron/Pentium Gの型番 → 世代（検索用）
window.MODEL_GID = {};
Object.entries(window.MODELS).forEach(([gid, b]) => Object.values(b).flat().forEach(m => {
  const k = m.replace("*", "");
  if (/^G\d/.test(k)) window.MODEL_GID[k] = gid;
}));

// オンボードCPU（交換不可）性能目安  ※Core換算はマルチスレッド総合スコアの目安
// オンボードCPU 性能目安
// 出典: PassMark CPU Mark（https://www.cpubenchmark.net/ 各CPUページの平均値）取得日 2026-11-30
// mark=マルチスレッド, st=シングルスレッド。Core換算は下の ONBOARD_REF でマルチスレッド値が近いもの
window.ONBOARD_SOURCE = "PassMark CPU Mark（cpubenchmark.net）2026-11-30取得";
window.ONBOARD = [
  { n: "N355", tier: "Core 3", label: "Core 3 N355", mark: 10436, st: 2183, core: "i5-9400より上", spec: "8コア / 最大3.9GHz / 15W", use: "i3-N305の後継（Twin Lake）。この枠の最上位。" },
  { n: "N305", tier: "Core i3", label: "Core i3-N305", mark: 9335, st: 2031, core: "i5-9400級", spec: "8コア / 最大3.8GHz / 15W", use: "軽いマルチタスク・事務・動画視聴。メモリ増設可能な機種なら再販価値は高め。" },
  { n: "N300", tier: "Core i3", label: "Core i3-N300", mark: 7887, st: 1886, core: "i3-9100〜i3-10100の間", spec: "8コア / 最大3.8GHz / 7W", use: "N305の低消費電力版。ノート採用が中心。" },
  { n: "N350", tier: "Core 3", label: "Core 3 N350", mark: 7472, st: 1933, core: "i3-9100〜i3-10100の間", spec: "8コア / 最大3.9GHz / 7W", use: "N355の低消費電力版。ノート・ファンレス機向け。" },
  { n: "N97", tier: "Processor", label: "N97", mark: 5797, st: 2021, core: "i5-6500級", spec: "4コア / 最大3.6GHz / 12W", use: "N100より高クロック・高消費電力。4コア系では最も速い。" },
  { n: "N150", tier: "Processor", label: "N150", mark: 5316, st: 1887, core: "i5-7400 / i5-6500級", spec: "4コア / 最大3.6GHz / 6W", use: "N100の微改良版。実用上はN100と同じ枠。" },
  { n: "N100", tier: "Processor", label: "N100", mark: 5305, st: 1879, core: "i5-7400 / i5-6500級", spec: "4コア / 最大3.4GHz / 6W", use: "省電力ミニPC・NAS・サイネージの定番。流通量が多く相場を判断しやすい。" },
  { n: "N250", tier: "Processor", label: "N250", mark: 4576, st: 1776, core: "i3-7100級", spec: "4コア / 最大3.8GHz / 6W", use: "一般事務・ネット閲覧向け。名前は新しいがスコアはN100より低い（ノートの省電力設定の影響が大きい）。" },
  { n: "N200", tier: "Processor", label: "N200", mark: 4524, st: 1717, core: "i3-7100級", spec: "4コア / 最大3.7GHz / 6W", use: "一般事務・ネット閲覧向け。スコアはN100より低め。" },
  { n: "N50", tier: "Processor", label: "N50", mark: 2609, st: 1713, core: "Celeron G4900級", spec: "2コア / 最大3.4GHz / 6W", use: "2コアの最低限モデル。安価な端末や限定用途向け。" }
];
// 比較用デスクトップCPU（同じ出典・同日取得）
window.ONBOARD_REF = [
  ["i5-9400", 9351, 2412], ["i5-8400", 9236, 2363], ["i3-10100", 8474, 2586], ["i3-9100", 6630, 2468], ["i3-8100", 6053, 2185],
  ["i5-6500", 5597, 2087], ["i5-7400", 5483, 2067], ["i3-7100", 4312, 2268], ["i3-6100", 4085, 2146],
  ["Pentium Gold G5400", 3732, 2181], ["Pentium G4560", 3518, 2071], ["Celeron G4900", 2366, 1828]
];
