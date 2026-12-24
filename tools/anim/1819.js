const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1819, Number of Different Subsequences GCDs. Instead of listing subsequences, every candidate divisor collects its multiples that are present and checks their greatest common divisor. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a sieve over multiples visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 10, 3]] },
    two: { name: ["Hai số", "Two numbers"], input: [[4, 6]] },
    four: { name: ["Bốn số", "Four numbers"], input: [[4, 9, 12, 6]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 3 + R(2) }, () => 2 + R(11))]; },
  code: [
    ["có[x] = đúng với mọi x trong nums", "present[x] = true for x in nums"],
    ["for g = 1 … max:", "for g = 1 … max:"],
    ["    ước = 0", "    d = 0"],
    ["    for bội m = g, 2g, 3g, …:", "    for multiple m = g, 2g, 3g, …:"],
    ["        nếu có[m]: ước = gcd(ước, m)", "        if present[m]: d = gcd(d, m)"],
    ["    ước == g: đếm thêm 1", "    d == g: count 1 more"],
    ["return số đã đếm", "return the count"],
  ],

  record([A]) {
    const mx = Math.max(...A), P = new Uint8Array(mx + 1), gcd = (a, b) => (b ? gcd(b, a % b) : a); A.forEach((x) => (P[x] = 1)); const small = mx <= 12, log = [], ok = []; let c = 0; for (let g = 1; g <= mx; g++) { let d = 0; const has = []; for (let m = g; m <= mx; m += g) if (P[m]) { d = gcd(d, m); if (small) has.push(m); else if (d === g) break; } if (d === g) { c++; if (small) ok.push(g); } if (small) log.push({ g, d, has, ok: ok.slice(), c }); }
    if (A.length <= 12) { const s = new Set(); for (let m = 1; m < 1 << A.length; m++) s.add(A.reduce((a, v, i) => ((m >> i) & 1 ? gcd(a, v) : a), 0)); if (s.size !== c) throw new Error("listing every subsequence disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { on: true, ok: [] } : {};
    push(0, ["Có bao nhiêu ước chung khác nhau?", "How many different common divisors?"], ["Lấy một nhóm số bất kỳ trong dãy rồi tính <b>ước chung lớn nhất</b>. Qua mọi cách lấy, có bao nhiêu kết quả <b>khác nhau</b>?", "Pick any numbers from the array and take their <b>greatest common divisor</b>. Over all picks, how many <b>different</b> results are there?"], S);
    push(1, ["Thử mọi cách lấy?", "Try every pick?"], ["100\u00a0000 số có <b>2 mũ 100\u00a0000</b> cách lấy.", "100,000 numbers have <b>2 to the power 100,000</b> picks."], S);
    push(2, ["Hỏi ngược lại", "Turn it around"], [`Kết quả chỉ có thể từ 1 tới ${small ? mx : "số lớn nhất"}. Với mỗi số g, gom <b>mọi bội của g</b> đang có. Gom càng nhiều thì ước chung càng nhỏ, nên ước chung của cả đám <b>bằng đúng g</b> là được.`, `Results lie between 1 and ${small ? mx : "the largest number"}. For each g, gather <b>all its multiples</b> that are present. More numbers only shrink the divisor, so g works exactly when <b>the whole crowd gives g</b>.`], { ...S, lines: [0] });
    if (small) { const L = log, one = []; const flush = () => { if (!one.length) return; const gs = one.map((e) => e.g), e = one.at(-1); push(2, gs.length > 1 ? [`g = ${gs.join(", ")}`, `g = ${gs.join(", ")}`] : [`g = ${gs[0]}`, `g = ${gs[0]}`], gs.length > 1 ? ["Các số này <b>không có bội nào</b> trong dãy.", "These have <b>no multiple</b> in the array."] : ["Không có bội nào trong dãy.", "No multiple in the array."], { on: true, ok: e.ok, gs, has: [], c: e.c, lines: [1, 3] }); one.length = 0; }; L.forEach((e) => { if (!e.has.length) { one.push(e); return; } flush(); const h = e.has, y = e.d === e.g; push(2, [`g = ${e.g}`, `g = ${e.g}`], h.length === 1 ? (y ? [`Chính <b>${e.g}</b> có trong dãy: lấy một mình nó.`, `<b>${e.g}</b> itself is in the array: pick it alone.`] : [`Chỉ có một bội là ${h[0]}, nên ước chung là ${h[0]}, <b>không phải ${e.g}</b>.`, `The only multiple is ${h[0]}, so the divisor is ${h[0]}, <b>not ${e.g}</b>.`]) : [`Các bội đang có: ${h.join(", ")}. Ước chung của chúng là <b>${e.d}</b>${y ? "" : `, không phải ${e.g}`}.`, `Multiples present: ${h.join(", ")}. Their divisor is <b>${e.d}</b>${y ? "" : `, not ${e.g}`}.`], { on: true, ok: e.ok, gs: [e.g], has: h, y, c: e.c, calc: h.length > 1 ? [{ t: `gcd(${h.join(", ")}) = ${e.d}`, c: y ? "g2" : "red" }] : [], lines: [1, 2, 3, 4, ...(y ? [5] : [])] }); }); flush(); }
    else push(2, ["Đi qua các bội", "Walk the multiples"], ["Mỗi g đi qua g, 2g, 3g… và gộp ước chung. Khi ước chung <b>đã xuống tới g</b> thì dừng sớm.", "Each g walks g, 2g, 3g… folding the divisor. Once it <b>has come down to g</b>, stop early."], { lines: [1, 2, 3, 4, 5] });
    const F = small ? { on: true, ok, c, end: true } : {}, sv = String(c).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), se = String(c).replace(/\B(?=(\d{3})+$)/g, ","); push(3, [`Kết quả: ${sv}`, `Result: ${se}`], small ? [`Các ước chung có thể: <b>${ok.join(", ")}</b>.`, `Possible divisors: <b>${ok.join(", ")}</b>.`] : [`Có <b>${sv}</b> ước chung khác nhau.`, `There ${c === 1 ? "is" : "are"} <b>${se}</b> different ${c === 1 ? "divisor" : "divisors"}.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Số bội phải xem là max/1 + max/2 + max/3 + …, cỡ <b>max × ln(max)</b>: chưa tới ba triệu.", "The multiples to visit are max/1 + max/2 + max/3 + …, about <b>max × ln(max)</b>: under three million."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quá nhiều cách chọn mà <b>ít kết quả có thể</b>? Duyệt theo <b>kết quả</b>. Liên quan tới ước thì đi theo các bội.", "Too many picks but <b>few possible results</b>? Loop over <b>results</b>. For divisors, walk the multiples."], F);
    return { answer: c, steps, A, mx, P, small };
  },

  draw(st, g, { A, mx, P, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${A.length} số`, `${A.length} ${A.length === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const per = side ? 12 : 6, u = side ? Math.min(62, (W - 6) / 12) : Math.min(56, (W - 6) / 6), gs = st.gs || [], grid = (id, y0, f) => { for (let v = 1; v <= mx; v++) { const r = Math.floor((v - 1) / per), k = Math.min(per, mx), x = W / 2 + (((v - 1) % per) - (k - 1) / 2) * u; f(v, x, y0 + r * 50); } };
    g.text("t1", W / 2, 12, ["các số trong dãy", "numbers in the array"], { size: 14 }); grid("a", 46, (v, x, y) => { const h = st.has?.includes(v), m = gs.length === 1 && v % gs[0] === 0, c = h ? "g1" : P[v] ? "g0" : "line"; g.box("a" + v, x, y, u - 8, 38, { t: String(v), size: P[v] ? 18 : 15, bold: !!P[v], c: P[v] ? c : m ? "g3" : "line", fill: P[v] ? "tint" : "pane", on: h, dash: m && !P[v], dim: !P[v] && !m, r: 6 }); });
    const h = Math.ceil(mx / per) * 50, y1 = 46 + h + 14; g.text("t2", W / 2, y1, ["ước chung có thể có", "possible divisors"], { size: 14 }); grid("g", y1 + 34, (v, x, y) => { const ok = st.ok.includes(v), now = gs.includes(v), past = gs.length ? v <= Math.max(...gs) : st.end; g.box("g" + v, x, y, u - 8, 38, { t: ok ? `${v} ✓` : past ? `${v} ✗` : String(v), size: 16, bold: ok, c: now ? (ok ? "g2" : "red") : ok ? "g2" : "soft", fill: ok || now ? "tint" : "pane", on: now, dim: past && !ok && !now, r: 6 }); }); g.text("cnt", W / 2, y1 + 34 + h - 4, st.c === undefined ? "" : [`đã đếm: ${st.c}`, `count: ${st.c}`], { size: 16, bold: true, c: "g2" }); g.text("floor", 0, (side ? 1 : 2) * 100 + 94 + 20, "");
  },
};
