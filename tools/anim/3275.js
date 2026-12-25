const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3275, K-th Nearest Obstacle Queries. Obstacles are only ever added, so anything beaten by k others is beaten for good. Keep just the k nearest in a heap with the farthest of them on top, and the top is always the answer. Viewers play, pause, step or scrub, switch language, change speed and try random points and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1], [-2, -3], [1, 2], [4, -2], [-1, 0], [0, 3]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 4], [2, 3], [-3, 0]], 2] },
    ex1: { name: ["Chỉ hỏi vật gần nhất", "Just the nearest one"], input: [[[5, 5], [4, 4], [3, 3]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Map(); while (S.size < 6) { const p = [r(-4, 4), r(-4, 4)]; if (p[0] || p[1]) S.set(p.join(), p); } return [[...S.values()].slice(0, r(4, 6)), r(1, 3)];
  },
  code: [
    ["đống = rỗng          (số lớn nhất ở trên cùng)", "heap = empty          (the largest on top)"],
    ["với mỗi vật cản (x, y):", "for each obstacle (x, y):"],
    ["    d = |x| + |y|", "    d = |x| + |y|"],
    ["    đống chưa đủ k:   thêm d", "    heap has fewer than k:   add d"],
    ["    d nhỏ hơn số trên cùng:   bỏ số trên cùng,   thêm d", "    d is below the top:   drop the top,   add d"],
    ["    ghi số trên cùng          (chưa đủ k thì ghi −1)", "    write down the top          (−1 if fewer than k)"],
  ],

  record([Q, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = Q.length <= 8 && Q.every((p) => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5), H = [], answer = [], T = []; const ha = (v) => { H.push(v); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] >= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, sf = () => { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] > H[c][0]) c++; if (H[c][0] <= H[i][0]) break; [H[c], H[i]] = [H[i], H[c]]; i = c; } }; Q.forEach(([x, z], i) => { const d = Math.abs(x) + Math.abs(z); let w = 0, o = null; if (H.length < k) { ha([d, i]); w = 1; } else if (d < H[0][0]) { o = H[0][0]; H[0] = [d, i]; sf(); w = 2; } answer.push(H.length === k ? H[0][0] : -1); if (sm) T.push({ i, d, w, o, a: answer[i], H: [...H].sort((p, q) => q[0] - p[0] || q[1] - p[1]) }); }); const sh = (t) => (t.length > 8 ? num(t.length) + "…" : t.map((v) => num(v)).join(", ")), ds = (i) => Math.abs(Q[i][0]) + Math.abs(Q[i][1]);
    push(0, [`Vật cản gần thứ ${num(k)} cách bao xa?`, `How far is obstacle number ${numE(k)} by nearness?`], ["Vật cản được đặt lần lượt. Khoảng cách từ gốc là <b>|x| + |y|</b>. Trả lời <b>sau mỗi lần đặt</b>.", "Obstacles arrive one by one. Distance from the origin is <b>|x| + |y|</b>. Answer <b>after each one</b>."], {});
    push(0, ["Một câu trả lời cho mỗi lần đặt", "One answer per obstacle"], [`[${sh(answer)}]. Chưa đủ ${num(k)} vật cản thì ghi −1.`, `[${sh(answer)}]. With fewer than ${numE(k)}, write −1.`], { k: Q.length });
    push(1, ["Mỗi lần sắp xếp lại tất cả?", "Sort everything again each time?"], ["Có tới <b>2·10⁵</b> lần đặt, sắp lại mỗi lần thì quá chậm.", "Up to <b>2·10⁵</b> arrivals; sorting each time is too slow."], {});
    push(2, [`Chỉ giữ ${num(k)} khoảng cách nhỏ nhất`, `Keep only the ${numE(k)} smallest distance${es(k)}`], [`Vật cản không bao giờ mất đi. Đã thua ${num(k)} vật khác thì <b>thua mãi</b>, có thể quên.`, `Obstacles never vanish. Once ${numE(k)} other${es(k)} ${k === 1 ? "is" : "are"} nearer, it is <b>out for good</b>.`], { k: 0, H: [], lines: [0] });
    T.forEach((t) => push(2, [`Điểm (${num(Q[t.i][0])}, ${num(Q[t.i][1])}): cách ${num(t.d)}`, `Point (${numE(Q[t.i][0])}, ${numE(Q[t.i][1])}): distance ${numE(t.d)}`], [`${t.w === 1 ? "Chưa đủ, thêm vào đống." : t.w ? `Gần hơn ${num(t.o)}: thay cho nó.` : "Không gần hơn số trên cùng, bỏ qua."} ${t.a < 0 ? "Vẫn thiếu: ghi <b>−1</b>." : `Số trên cùng: ghi <b>${num(t.a)}</b>.`}`, `${t.w === 1 ? "Room left, so add it." : t.w ? `Nearer than ${numE(t.o)}: take its place.` : "No nearer than the top, so skip it."} ${t.a < 0 ? "Still too few: write <b>−1</b>." : `The top gives <b>${numE(t.a)}</b>.`}`], { ...t, k: t.i + 1, lines: t.w === 1 ? [1, 2, 3, 5] : t.w ? [1, 2, 4, 5] : [1, 2, 5] })); if (!sm) push(2, ["Mỗi lần nhiều nhất một thao tác trên đống", "At most one heap step each time"], ["Số trên cùng luôn là đáp án.", "The top is always the answer."], { lines: [1, 2, 3, 4, 5] });
    end([`Đáp án: <b>[${sh(answer)}]</b>.`, `The answers: <b>[${sh(answer)}]</b>.`], ["Mỗi lần một thao tác đống cỡ k: <b>O(q log k)</b>.", "One step on a heap of size k each time: <b>O(q log k)</b>."], ["Chỉ thêm, không xóa, hỏi số nhỏ thứ k? <b>Đống lớn nhất trên cùng, cỡ k</b>.", "Only additions, asking for the k-th smallest? <b>A max-heap of size k</b>."], { k: Q.length, lines: [5] });
    return { answer, steps, Q, k, sm, D: Q.map((_, i) => ds(i)) };
  },

  draw(st, g, { Q, k, sm, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các điểm quá xa để vẽ)", "(points too far away to draw)"]); else { const mx = Math.max(3, ...Q.flat().map(Math.abs)), u = Math.min(26, (W - 40) / (2 * mx)), cy = y + 14 + mx * u, X = (v) => W / 2 + v * u, Y = (v) => cy - v * u; for (let v = -mx; v <= mx; v++) { g.line("gx" + v, X(v), Y(-mx), X(v), Y(mx), { c: v ? "line" : "soft", w: v ? 1 : 1.8 }); g.line("gy" + v, X(-mx), Y(v), X(mx), Y(v), { c: v ? "line" : "soft", w: v ? 1 : 1.8 }); } g.box("o", X(0), Y(0), 10, 10, { t: "", r: 5, ...look("ink#") }); const inH = st.H ? new Set(st.H.map((e) => e[1])) : null; if (st.i != null) { const [a, b] = Q[st.i]; g.line("w1", X(0), Y(0), X(a), Y(0), { c: "g1", w: 4 }); g.line("w2", X(a), Y(0), X(a), Y(b), { c: "g1", w: 4 }); } Q.forEach(([a, b], i) => { if (st.k == null || i < st.k) g.box("p" + i, X(a), Y(b), 24, 24, { t: D[i], size: 13, bold: true, r: 12, layer: 2, ...look(i === st.i ? "g1#" : inH ? (inH.has(i) ? "g2#" : "soft") : "g0#") }); }); y = cy + mx * u + 14;
    if (st.H) { note("hn", ["đống, số lớn nhất đứng đầu:", "heap, the largest first:"], { size: 13 }); chips("h", Array.from({ length: k }, (_, i) => (st.H[i] ? st.H[i][0] : "·")), (_, i) => (st.H[i] ? (i === 0 ? "g2!" : "g2") : "-"), { size: 15, min: 36 }); } if (st.k != null) { note("an", ["câu trả lời:", "answers:"], { size: 13 }); cells("a", Q.map((_, i) => (i < st.k ? String(answer[i]).replace("-", "−") : "")), (v, i) => (v === "" ? "-" : i === st.i ? "g1!" : "g0"), { idx: false, max: 40, h: 28 }); } }
    if (st.done) ans(answer.length > 8 ? ["xong", "done"] : `[${answer.join(", ").replace(/-/g, "−")}]`);
    g.text("floor", 0, y, "");
  },
};
