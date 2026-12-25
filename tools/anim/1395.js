const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1395, Count Number of Teams. Fix the middle soldier. The left and right partners are then chosen independently, so multiply: smaller on the left times larger on the right, plus the other way round. Viewers play, pause, step or scrub, switch language, change speed and try random rows of different ratings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 6, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 3, 4, 1]] },
    ex1: { name: ["Đã xếp tăng dần", "Already increasing"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7), p = arr(n, () => 0).map((_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return [p];
  },
  code: [
    ["tổng = 0,     mỗi người j đứng GIỮA:", "total = 0,     for each soldier j as the MIDDLE one:"],
    ["    TN = số người bên trái nhỏ hơn,     TL = số người bên trái lớn hơn", "    LS = smaller ones on the left,     LG = greater ones on the left"],
    ["    PN = số người bên phải nhỏ hơn,     PL = số người bên phải lớn hơn", "    RS = smaller ones on the right,     RG = greater ones on the right"],
    ["    tổng + TN · PL  (đội tăng)  + TL · PN  (đội giảm)", "    total + LS · RG  (rising team)  + LG · RS  (falling team)"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = []; let answer = 0; for (let j = 1; j < n - 1; j++) { let a = 0, b = 0; for (let i = 0; i < j; i++) if (A[i] < A[j]) a++; for (let i = j + 1; i < n; i++) if (A[i] < A[j]) b++; const la = j - a, rb = n - 1 - j - b, ad = a * rb + la * b; answer += ad; T.push({ j, a, la, b, rb, ad, s: answer }); } const sm = n <= 9, ex = []; if (sm) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if ((A[i] < A[j] && A[j] < A[k]) || (A[i] > A[j] && A[j] > A[k])) ex.push([i, j, k]); const cb = (n * (n - 1) * (n - 2)) / 6;
    push(0, ["Đếm các đội ba người tăng dần hoặc giảm dần", "Count teams of three, rising or falling"], ["Chọn ba người theo <b>thứ tự đứng</b> từ trái sang phải. Điểm phải tăng hẳn hoặc giảm hẳn. Không ai trùng điểm.", "Pick three soldiers <b>in standing order</b>, left to right. Their ratings must strictly rise or strictly fall. No two are equal."], {});
    push(0, [`${num(answer)} đội`, `${numE(answer)} team${es(answer)}`], ex.length ? [`Ví dụ một đội: <b>${ex[0].map((i) => A[i]).join(", ")}</b>.`, `One such team: <b>${ex[0].map((i) => A[i]).join(", ")}</b>.`] : answer ? ["Có nhiều đội.", "There are many teams."] : ["Bộ ba nào cũng vừa lên vừa xuống.", "Every triple goes both up and down."], { tm: ex[0] || null });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], [`${num(n)} người thì có ${num(cb)} bộ ba. Nhưng 1.000 người thì hơn <b>166 triệu</b> bộ.`, `${numE(n)} soldiers give ${numE(cb)} triple${es(cb)}. But 1,000 soldiers give over <b>166 million</b>.`], {});
    push(2, ["Cố định người đứng giữa", "Fix the middle soldier"], ["Khi đã chọn người giữa, chọn người bên trái và bên phải là <b>hai việc độc lập</b>, nên chỉ cần <b>nhân</b>.", "Once the middle one is set, choosing left and right are <b>two independent choices</b>, so simply <b>multiply</b>."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Người giữa là ${A[t.j]}: thêm ${t.ad} đội`, `Middle ${A[t.j]}: ${t.ad} more team${es(t.ad)}`], [`Tăng: ${t.a} nhỏ hơn bên trái × ${t.rb} lớn hơn bên phải = <b>${t.a * t.rb}</b>. Giảm: ${t.la} lớn hơn bên trái × ${t.b} nhỏ hơn bên phải = <b>${t.la * t.b}</b>.`, `Rising: ${t.a} smaller on the left × ${t.rb} greater on the right = <b>${t.a * t.rb}</b>. Falling: ${t.la} greater on the left × ${t.b} smaller on the right = <b>${t.la * t.b}</b>.`], { j: t.j, t, s: t.s, lines: [1, 2, 3] })); else push(2, ["Lần lượt từng người giữa", "Each middle soldier in turn"], ["Đếm hai bên rồi nhân.", "Count both sides and multiply."], { lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> đội.`, `<b>${numE(answer)}</b> team${es(answer)}.`], ["Mỗi người giữa đếm một lượt hai bên: <b>O(n²)</b>.", "One pass over both sides per middle soldier: <b>O(n²)</b>."], ["Đếm bộ ba? Thử <b>cố định phần tử giữa</b>, hai bên sẽ tách rời nhau.", "Counting triples? Try <b>fixing the middle one</b>, and the two sides come apart."], { s: answer, lines: [4] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { bars("b", A, 110, (v, i) => (st.tm ? (st.tm.includes(i) ? "g2!" : "g0-") : st.j == null ? "g0" : i === st.j ? "g1!" : v < A[st.j] ? "g3" : "g4"), { idx: false }); if (st.t) { const t = st.t; y += 4; const w = Math.min(230, W / 2 - 8), row = (k, l, a, b, c1, c2) => { const x = k ? W / 2 + w / 2 + 3 : W / 2 - w / 2 - 3; g.box("f" + k, x, y + 32, w - 2, 62, { t: "", r: 9, c: "line", fill: "pane", layer: 0 }); g.text("fl" + k, x, y + 16, l, { size: 13.5, c: "soft" }); g.box("x" + k, x - 52, y + 42, 28, 26, { t: String(a), size: 15, bold: true, r: 7, c: c1, fill: "tint" }); g.text("m" + k, x - 26, y + 42, "×", { size: 15, c: "soft" }); g.box("z" + k, x, y + 42, 28, 26, { t: String(b), size: 15, bold: true, r: 7, c: c2, fill: "tint" }); g.text("e" + k, x + 40, y + 42, "= " + a * b, { size: 16, bold: true, c: "g2" }); }; row(0, ["đội tăng", "rising"], t.a, t.rb, "g3", "g4"); row(1, ["đội giảm", "falling"], t.la, t.b, "g4", "g3"); y += 72; } if (st.s != null && !st.done) chips("s", [g.t(["đã đếm: ", "so far: "]) + st.s], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([`${out} đội`, `${outE} team${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
