const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1358, Number of Substrings Containing All Three Characters. Fix the last letter of the substring. Starting anywhere up to the earliest of the three latest positions of a, b and c works, so that many substrings are added at once. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbcacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcabc"] },
    ex1: { name: ["Thiếu một chữ", "One letter missing"], input: ["ababa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["gần[a] = gần[b] = gần[c] = −1,     tổng = 0", "last[a] = last[b] = last[c] = −1,     total = 0"],
    ["đọc chữ ở vị trí i:     gần[chữ đó] = i", "read the letter at i:     last[that letter] = i"],
    ["    j = số nhỏ nhất trong ba số", "    j = smallest of the three"],
    ["    bắt đầu ở 0, 1, …, j đều được:     tổng + (j + 1)", "    starting at 0, 1, …, j all work:     total + (j + 1)"],
    ["trả về tổng", "return total"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, L = [-1, -1, -1], T = []; let answer = 0; for (let i = 0; i < n; i++) { L["abc".indexOf(s[i])] = i; const j = Math.min(...L); answer += j + 1; if (n <= 14) T.push({ i, L: [...L], j, w: "abc"[L.indexOf(j)], t: answer }); } const sm = n <= 14, S = (v) => String(v).replace("-", "−"), f = sm ? T.find((t) => t.j >= 0) : null;
    push(0, ["Đếm các đoạn có đủ cả a, b, c", "Count the runs containing a, b and c"], ["Đoạn phải liền nhau, và mỗi chữ trong ba chữ xuất hiện <b>ít nhất một lần</b>.", "The run must be unbroken, and each of the three letters appears <b>at least once</b>."], { k: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `${numE(answer)} run${es(answer)}`], answer ? [f ? `Ví dụ: <b>${s.slice(f.j, f.i + 1)}</b>.` : "Các đoạn chồng lên nhau vẫn đếm riêng.", f ? `For example: <b>${s.slice(f.j, f.i + 1)}</b>.` : "Overlapping runs are counted separately."] : ["Chuỗi không có đủ ba chữ.", "The string lacks one of the letters."], { k: 0, rg: f ? [f.j, f.i] : null });
    push(1, ["Xét mọi cặp đầu, cuối?", "Check every start and end?"], [`Ở đây có ${num((n * (n + 1)) / 2)} đoạn. Với 50.000 chữ thì hơn <b>1 tỉ đoạn</b>.`, `Here there are ${numE((n * (n + 1)) / 2)} runs. With 50,000 letters, over <b>1 billion</b>.`], { k: 0 });
    push(2, ["Cố định chữ cuối của đoạn", "Fix the last letter of the run"], ["Đoạn đã đủ ba chữ thì <b>kéo dài về bên trái vẫn đủ</b>. Vậy chỉ cần biết được bắt đầu <b>muộn nhất</b> ở đâu.", "Once a run has all three, <b>extending it to the left keeps them</b>. So we only need the <b>latest</b> possible start."], { k: 0, L: [-1, -1, -1], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Cuối ở ${t.i}: thêm ${t.j + 1}`, `Ending at ${t.i}: ${t.j + 1} more`], t.j < 0 ? ["Chưa có đủ ba chữ.", "Not all three letters yet."] : [`Phải có cả ${t.w} gần nhất ở vị trí ${t.j}, nên bắt đầu ở ${t.j ? `0 tới ${t.j}` : "0"} đều được: <b>${t.j + 1}</b> đoạn.`, `The latest ${t.w}, at ${t.j}, must be inside, so ${t.j ? `starts 0 to ${t.j}` : "start 0"} work${t.j ? "" : "s"}: <b>${t.j + 1}</b> run${es(t.j + 1)}.`], { k: t.i + 1, i: t.i, j: t.j, L: t.L, t: t.t, lines: [1, 2, 3] })); else push(2, ["Mỗi chữ một bước", "One step per letter"], ["Chỉ giữ ba vị trí gần nhất.", "Only three latest positions are kept."], { k: 0, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> run${es(answer)}.`], ["Một lượt, ba con số: <b>O(n)</b>.", "One pass, three numbers: <b>O(n)</b>."], ["Dài thêm mà vẫn đúng? Tìm <b>điểm đầu muộn nhất</b> rồi cộng cả loạt.", "Longer stays valid? Find the <b>latest start</b> and add them all at once."], { k: n, lines: [4] });
    return { answer, steps, s: sm ? s : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const CL = { a: "g1", b: "g3", c: "g0" }, u = Math.min(42, (W - 14) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, yy = y + 20; [...s].forEach((c, i) => { const la = st.L && st.L["abc".indexOf(c)] === i, dim = st.i != null && i > st.i; g.box("s" + i, X(i), yy, u - 4, 34, { t: c, size: 17, bold: true, r: 7, c: CL[c], fill: dim ? "pane" : "tint", on: !!la || !!(st.rg && i >= st.rg[0] && i <= st.rg[1]) }); g.text("i" + i, X(i), yy + 27, String(i), { size: 12, c: "soft" }); }); y = yy + 42; if (st.i != null && st.j >= 0) { g.line("ov", X(st.j), y + 6, X(st.i) + u / 2 - 4, y + 6, { c: "g2", w: 5 }); g.line("st", x0 + 4, y + 18, X(st.j) + u / 2 - 4, y + 18, { c: "g1", w: 5 }); g.text("sl", W / 2, y + 36, [`cam: ${st.j + 1} chỗ bắt đầu được`, `orange: ${st.j + 1} possible start${st.j ? "s" : ""}`], { size: 13, c: "soft" }); } y += st.L ? 50 : 6; if (st.L && !st.done) chips("l", [..."abc"].map((c, i) => c + ": " + (st.L[i] < 0 ? g.t(["chưa có", "none"]) : st.L[i])), (v, i) => (st.L[i] < 0 ? "line" : CL["abc"[i]] + (st.j >= 0 && st.L[i] === st.j ? "!" : "")), { size: 14.5, h: 27 }); if (st.t != null) chips("t", [g.t(["tổng: ", "total: "]) + st.t], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([`${out} đoạn`, outE]);
    g.text("floor", 0, y, "");
  },
};
