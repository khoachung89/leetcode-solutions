const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3728, Stable Subarrays With Equal Boundary and Interior Sum. Written with prefix sums, the condition splits into a part known at the left end and a part known at the right end. File each left end under its key, two steps late, and every right end just looks its own key up. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 4, 2, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 3, 3, 3, 9]] },
    ex1: { name: ["Không có đoạn nào", "No such part"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(-2, 3))];
  },
  code: [
    ["pre[0] = 0,   pre[i + 1] = pre[i] + nums[i]", "pre[0] = 0,   pre[i + 1] = pre[i] + nums[i]"],
    ["gặp = bảng đếm rỗng,   kết quả = 0", "seen = empty counter,   result = 0"],
    ["với mỗi đầu phải r = 2 → n − 1:", "for each right end r = 2 → n − 1:"],
    ["    l = r − 2:   gặp[(nums[l], pre[l + 1] + nums[l])] += 1", "    l = r − 2:   seen[(nums[l], pre[l + 1] + nums[l])] += 1"],
    ["    kết quả += gặp[(nums[r], pre[r])]", "    result += seen[(nums[r], pre[r])]"],
    ["return kết quả", "return result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0]; A.forEach((v, i) => P.push(P[i] + v)); const S = new Map(), W0 = new Map(), L = []; let c = 0, ex = null; const m = (v) => String(v).replace("-", "−"); for (let q = 2; q < n; q++) { const l = q - 2, k = A[l] + "," + (P[l + 1] + A[l]), z = A[q] + "," + P[q]; S.set(k, (S.get(k) || 0) + 1); if (n <= 40) W0.set(k, [...(W0.get(k) || []), l]); const f = S.get(z) || 0; c += f; const ls = W0.get(z) || []; if (f && !ex && ls.length) ex = [ls[0], q]; if (L.length < 14) L.push({ r: q, l, k, z, f, c, ls: [...ls], S: [...S] }); } const answer = c, tp = (k) => "(" + k.split(",").map(m).join(", ") + ")", mid = (a, b) => A.slice(a + 1, b).map((v, i) => (i && v < 0 ? `(${m(v)})` : m(v))).join(" + ");
    push(0, ["Hai đầu bằng nhau và bằng tổng ở giữa", "Both ends equal the sum between them"], ex ? [`Đoạn từ ${ex[0]} đến ${ex[1]}: hai đầu là ${m(A[ex[0]])}, giữa là ${mid(...ex)}${ex[1] - ex[0] > 2 ? ` = <b>${m(A[ex[0]])}</b>` : ""}.`, `From ${ex[0]} to ${ex[1]}: both ends are ${m(A[ex[0]])}, the middle is ${mid(...ex)}${ex[1] - ex[0] > 2 ? ` = <b>${m(A[ex[0]])}</b>` : ""}.`] : ["Đoạn phải dài <b>ít nhất 3</b>.", "The part must have <b>at least 3</b> elements."], { sg: ex });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Đếm mọi đoạn như vậy.", "Count all such parts."], { sg: ex });
    push(1, ["Thử mọi cặp hai đầu?", "Try every pair of ends?"], ["100.000 phần tử có <b>5 tỉ</b> cặp, dù tính tổng giữa rất nhanh.", "100,000 elements have <b>5 billion</b> pairs, even with quick sums."], {});
    push(1, ["Hai số bằng nhau đứng cạnh nhau?", "Two equal neighbours?"], ["Không tính: ở giữa phải có <b>ít nhất một phần tử</b>.", "They do not count: there must be <b>at least one element</b> between."], {});
    push(2, ["Tổng tiền tố ở mỗi ranh giới", "Prefix sums at every border"], ["Tổng ở giữa l và r là <b>pre[r] − pre[l + 1]</b>.", "The sum between l and r is <b>pre[r] − pre[l + 1]</b>."], { p: true, lines: [0] });
    push(2, ["Tách hai đầu ra", "Separate the two ends"], ["Cần nums[r] = nums[l] và <b>pre[r] = pre[l + 1] + nums[l]</b>. Vế phải chỉ dính tới l: đó là <b>khóa</b> của l.", "We need nums[r] = nums[l] and <b>pre[r] = pre[l + 1] + nums[l]</b>. The right side knows only l: it is l's <b>key</b>."], { p: true, m: [], lines: [1] });
    L.slice(0, 11).forEach((q) => { push(2, [`r = ${q.r}: cất đầu trái l = ${q.l}`, `r = ${q.r}: file left end l = ${q.l}`], [`Khóa: nums[${q.l}] = ${m(A[q.l])}, và ${m(P[q.l + 1])} + ${A[q.l] < 0 ? `(${m(A[q.l])})` : A[q.l]} = ${m(P[q.l + 1] + A[q.l])}. Trễ hai bước nên <b>luôn có phần giữa</b>.`, `Key: nums[${q.l}] = ${m(A[q.l])}, and ${m(P[q.l + 1])} + ${A[q.l] < 0 ? `(${m(A[q.l])})` : A[q.l]} = ${m(P[q.l + 1] + A[q.l])}. Two steps late, so <b>a middle exists</b>.`], { p: true, m: q.S, k: q.k, l: q.l, at: q.r, c: num(q.c - q.f), lines: [2, 3] }); push(2, [`Tra khóa ${tp(q.z)}: ${q.f}`, `Look up ${tp(q.z)}: ${q.f}`], q.f ? [`nums[${q.r}] và pre[${q.r}] khớp với <b>${q.f}</b> đầu trái.`, `nums[${q.r}] and pre[${q.r}] match <b>${q.f}</b> left end${es(q.f)}.`] : ["Chưa có đầu trái nào khớp.", "No left end matches."], { p: true, m: q.S, z: q.z, sg: q.f && q.ls.length ? [q.ls.at(-1), q.r] : null, at: q.r, c: num(q.c), lines: [4] }); });
    if (n < 3) push(2, ["Mảng ngắn hơn 3", "Fewer than 3 elements"], ["Không có đoạn nào.", "No part exists."], { lines: [2] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> part${es(answer)}.`], ["Một lượt duyệt với <b>bảng băm</b>.", "One pass with a <b>hash map</b>."], ["Đếm cặp (l, r)? Viết điều kiện để <b>mỗi vế chỉ dính một đầu</b>.", "Counting pairs (l, r)? Rewrite until <b>each side knows one end</b>."], { sg: ex, lines: [5] });
    return { answer, steps, A, P, n };
  },

  draw(st, g, { A, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), sw = 36, c = Math.min(48, (W - sw - 4) / (n + 1)), x0 = (W - sw - c * (n + 1)) / 2 + sw, B = (i) => x0 + (i + 0.5) * c, X = (i) => (B(i) + B(i + 1)) / 2, sg = st.sg, y0 = y + 20;
    A.forEach((v, i) => { const e = sg && (i === sg[0] || i === sg[1]), mi = sg && i > sg[0] && i < sg[1]; g.box("a" + i, X(i), y0, c - 5, 34, { t: M(v), size: 17, bold: true, r: 6, ...look(e ? "g2!" : mi ? "g3" : i === st.l ? "g0!" : i === st.at ? "g1!" : "") }); g.text("i" + i, X(i), y0 + 27, i, { size: 12.5 }); }); y = y0 + 38;
    note("n", sg ? ["xanh lá: hai đầu; tím: phần giữa", "green: both ends; purple: the middle"] : st.l != null ? ["xanh: đầu trái được cất; cam: r", "blue: left end filed; orange: r"] : ["mảng nums", "nums"], { size: 13 });
    if (st.p) { const yy = y + 15; g.text("pl", x0 - 18, yy, "pre", { size: 13 }); P.forEach((v, i) => g.box("p" + i, B(i), yy, c - 5, 27, { t: M(v), size: Math.min(15, (c - 9) / String(v).length * 1.75), bold: true, r: 5, ...look(i === st.at ? "g1!" : st.l != null && i === st.l + 1 ? "g0!" : "g4") })); y += 34; }
    if (st.m) { note("mn", st.m.length ? ["khóa của các đầu trái: số lần", "keys of left ends: how many"] : ["bảng khóa đang rỗng", "no keys yet"], { size: 13 }); if (st.m.length) chips("m", st.m.map(([k, v]) => `(${k.split(",").map(M).join(", ")}): ${v}`), (v, i) => (st.m[i][0] === st.k ? "g0!" : st.m[i][0] === st.z ? "g2!" : "g0"), { size: 14, h: 27 }); }
    if (st.c != null) chips("c", [[`kết quả = ${st.c}`, `result = ${st.c}`]], () => "g2"); if (st.done) ans([`${answer} đoạn`, `${answer} part${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
