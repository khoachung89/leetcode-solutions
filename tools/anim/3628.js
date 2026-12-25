const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3628, Maximum Number of Subsequences After One Inserting. Only an extra L, C or T can help, and each new subsequence must use it. L belongs at the front, T at the end, and C goes to the gap with the largest product of L before and T after. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["LLCATLT"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["LMCT"] },
    ex1: { name: ["Chèn L tốt nhất", "Adding L is best"], input: ["CCTT"] },
    ex2: { name: ["Không tạo được gì", "Nothing to make"], input: ["TCL"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => "LCTLCTA"[r(0, 6)]).join("")];
  },
  code: [
    ["đếm một lượt:   L,   LC,   LCT", "count in one pass:   L,   LC,   LCT"],
    ["thêm L ở đầu:   + số dãy CT", "add L at the front:   + number of CT"],
    ["thêm T ở cuối:   + số dãy LC", "add T at the end:   + number of LC"],
    ["thêm C ở khe i:   + (số L trước i) · (số T sau i),   lấy khe lớn nhất", "add C at gap i:   + (L before i) · (T after i),   take the best gap"],
    ["return LCT + max(ba lựa chọn)", "return LCT + max(the three choices)"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, tT = [...s].filter((c) => c === "T").length; let l = 0, lc = 0, lct = 0, t = 0, ct = 0, tt = 0, bc = 0, bi = 0; const T = [], gp = []; const gap = (i) => { const v = l * (tT - t); if (v > bc) { bc = v; bi = i; } if (n <= 20) gp.push([l, tT - t]); }; for (let i = 0; i < n; i++) { gap(i); const c = s[i]; if (c === "L") l++; else if (c === "C") lc += l; else if (c === "T") { lct += lc; t++; } if (n <= 20) T.push({ i, c, l, lc, lct }); } gap(n); for (let i = n - 1; i >= 0; i--) { if (s[i] === "T") tt++; else if (s[i] === "C") ct += tt; } const mx = Math.max(ct, lc, bc), answer = lct + mx, w = mx === 0 ? "" : bc === mx ? "C" : ct === mx ? "L" : "T", at = w === "C" ? bi : w === "L" ? 0 : n, fin = w && n <= 20 ? { s2: s.slice(0, at) + w + s.slice(at), ins: at } : {}, X = [ct, bc, lc];
    push(0, ["Đếm các dãy con LCT", "Count the LCT subsequences"], [`Lấy L, rồi C, rồi T theo thứ tự, không cần liền nhau. Ở đây có <b>${num(lct)}</b>.`, `Pick L, then C, then T in order, not necessarily adjacent. Here there ${lct === 1 ? "is" : "are"} <b>${numE(lct)}</b>.`], {});
    push(0, ["Được chèn thêm một chữ", "You may insert one letter"], w ? [`Chèn <b>${w}</b> đúng chỗ thì được <b>${num(answer)}</b>.`, `With <b>${w}</b> in the right place there are <b>${numE(answer)}</b>.`] : ["Ở đây chèn gì cũng <b>không giúp được</b>.", "Here <b>nothing helps</b>."], fin);
    push(1, ["Thử mọi chữ ở mọi chỗ?", "Try every letter everywhere?"], ["26 chữ, n + 1 chỗ, mỗi lần đếm lại từ đầu: quá chậm.", "26 letters, n + 1 places, a recount each time: too slow."], {});
    push(1, ["Chỉ ba chữ có ích", "Only three letters help"], ["Dãy con mới <b>phải dùng chữ vừa chèn</b>, nên chỉ L, C hoặc T là đáng thử.", "A new subsequence <b>must use the new letter</b>, so only L, C or T are worth trying."], {});
    push(2, ["Đếm trong một lượt", "Count in one pass"], ["Gặp C: mỗi L trước đó cho một <b>LC</b>. Gặp T: mỗi LC trước đó cho một <b>LCT</b>.", "At a C, each earlier L gives an <b>LC</b>. At a T, each earlier LC gives an <b>LCT</b>."], { i: -1, k: [0, 0, 0], lines: [0] });
    T.slice(0, 12).forEach((q) => { if (!"LCT".includes(q.c)) return; push(2, [`Gặp ${q.c}`, `Reading ${q.c}`], q.c === "L" ? [`Có <b>${q.l}</b> chữ L.`, `That makes <b>${q.l}</b> L${es(q.l)}.`] : q.c === "C" ? [`Thêm ${q.l} dãy LC, thành <b>${q.lc}</b>.`, `${q.l} more LC, now <b>${q.lc}</b>.`] : [`Thêm ${q.lc} dãy LCT, thành <b>${q.lct}</b>.`, `${q.lc} more LCT, now <b>${q.lct}</b>.`], { i: q.i, k: [q.l, q.lc, q.lct], lines: [0] }); });
    push(2, ["Thêm L: đặt ở đầu", "An extra L: at the front"], [`Nó ghép với mọi cặp CT phía sau, càng sớm càng tốt: thêm <b>${num(ct)}</b>.`, `It joins every CT after it, so the earlier the better: <b>+${numE(ct)}</b>.`], { s2: "L" + s, ins: 0, x: [ct, null, null], lines: [1] });
    push(2, ["Thêm T: đặt ở cuối", "An extra T: at the end"], [`Nó ghép với mọi cặp LC phía trước: thêm <b>${num(lc)}</b>.`, `It joins every LC before it: <b>+${numE(lc)}</b>.`], { s2: s + "T", ins: n, x: [ct, null, lc], lines: [2] });
    push(2, ["Thêm C: thử mọi khe", "An extra C: try every gap"], [`Khe tốt nhất cho L trước × T sau = <b>${num(bc)}</b>.`, `The best gap gives L before × T after = <b>${numE(bc)}</b>.`], { gp, g: bi, x: X, lines: [3] });
    end([`${num(lct)} + ${num(mx)} = <b>${num(answer)}</b>.`, `${numE(lct)} + ${numE(mx)} = <b>${numE(answer)}</b>.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Thêm một phần tử? Chỉ đếm <b>phần mới sinh ra</b> nhờ nó.", "Adding one element? Count only <b>what it newly creates</b>."], { ...fin, x: X, lines: [4] });
    return { answer, steps, s, n, w };
  },

  draw(st, g, { s, n, w, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 20) note("b", ["(chuỗi quá dài để vẽ)", "(too long to draw)"]);
    else { const Z = st.s2 || s, m = n + 1, mc = Math.min(44, (W - 8) / m), co = { L: "g0", C: "g1", T: "g2" }; const q = cells(st.s2 ? "z" : "s", [...Z], (v, i) => (i === st.ins ? co[v] + "#" : st.i != null && i > st.i ? "" : (co[v] || "") + (i === st.i ? "!" : "")), { max: mc, h: 42, size: 19, idx: false });
    if (st.ins != null) { g.text("up", q.X(st.ins), y + 8, "▲", { size: 14, c: co[Z[st.ins]] }); y += 20; }
    if (st.k) { y += 4; chips("k", [`L: ${st.k[0]}`, `LC: ${st.k[1]}`, `LCT: ${st.k[2]}`], (_, i) => (s[st.i] === "LCT"[i] ? "g" + i + "!" : "")); }
    if (st.gp) { y += 4; const xs = (i) => W / 2 + (i - n / 2) * mc, c2 = Math.min(mc, (W - 8) / (n + 1)); st.gp.forEach(([a, b], i) => { const x = W / 2 + (i - n / 2) * c2; g.box("g" + i, x, y + 14, c2 - 4, 28, { t: a * b, size: 15, bold: true, r: 5, ...look(i === st.g ? "g1!" : "") }); if (n < 11) g.text("gl" + i, x, y + 38, `${a}·${b}`, { size: 12 }); }); y += n < 11 ? 50 : 34; note("gn", ["mỗi khe: số L trước · số T sau", "each gap: L before · T after"], { size: 13 }); }
    if (st.x) { y += 6; const mx = Math.max(1, ...st.x.map((v) => v || 0)), bw = W - 130, nm = ["L", "C", "T"], x0 = 76; const best = st.done ? Math.max(...st.x) : -1; st.x.forEach((v, i) => { const c = y + 13; g.text("xn" + i, 38, c, [`thêm ${nm[i]}`, `add ${nm[i]}`], { size: 14, bold: true, c: "g" + i }); const ln = v == null ? 0 : Math.max(3, bw * v / mx); if (ln) g.box("xb" + i, x0 + ln / 2, c, ln, 18, { r: 4, ...look("g" + i + (v === best && v ? "!" : "")) }); g.text("xv" + i, x0 + ln + 22, c, v == null ? "?" : "+" + v, { size: 14, bold: true, c: "ink" }); y += 27; }); y += 6; } }
    if (st.done) ans(`${answer} LCT`);
    g.text("floor", 0, y, "");
  },
};
