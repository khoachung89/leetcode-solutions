const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2948, Make Lexicographically Smallest Array by Swapping Elements. Swaps can be chained, so numbers form groups that rearrange freely. In sorted order a gap larger than the limit separates two groups. Give each group's places, left to right, its values from small to large. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a small limit.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 18, 6, 2, 16, 8], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 7, 6, 18, 2, 1], 3] },
    ex1: { name: ["Không đổi được gì", "Nothing can move"], input: [[9, 5, 1], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 20)), r(1, 4)];
  },
  code: [
    ["xếp các vị trí theo giá trị tăng dần", "order the places by value"],
    ["chênh giữa hai giá trị kề nhau ≤ limit:   cùng nhóm,     lớn hơn:   nhóm mới", "neighbors in value differ by ≤ limit:   same group,     more:   new group"],
    ["với mỗi nhóm:", "for each group:"],
    ["    các chỗ của nhóm, từ trái sang,   nhận các giá trị của nhóm, từ nhỏ đến lớn", "    its places, left to right,   get its values, small to large"],
    ["trả về mảng mới", "return the new array"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && A.every((v) => v < 10000), od = A.map((_, i) => i).sort((a, b) => A[a] - A[b]), S = od.map((i) => A[i]), gs = [], answer = Array(n).fill(0), GR = [], T = []; for (let i = 0; i < n; ) { let j = i + 1; while (j < n && S[j] - S[j - 1] <= K) j++; const ps = od.slice(i, j).sort((a, b) => a - b), vs = S.slice(i, j); ps.forEach((p, q) => { answer[p] = vs[q]; gs[p] = GR.length; }); GR.push({ i, j, ps, vs }); i = j; } const sg = []; GR.forEach((q, z) => { for (let i = q.i; i < q.j; i++) sg.push(z); });
    const o = (x) => (sm ? x : {}), fx = Array(n).fill("");
    push(0, [`Đổi chỗ hai số chênh không quá ${num(K)}`, `Swap two numbers at most ${numE(K)} apart`], ["Đổi bao nhiêu lần cũng được. Muốn mảng <b>nhỏ nhất theo thứ tự từ điển</b>: số đầu nhỏ nhất, rồi số thứ hai, ...", "As often as we like. Get the <b>lexicographically smallest</b> array: first number smallest, then the second, ..."], {});
    push(0, ["Đây là mảng nhỏ nhất", "This is the smallest array"], [`Bắt đầu bằng <b>${num(answer[0])}</b>.`, `It starts with <b>${numE(answer[0])}</b>.`], o({ R: answer }));
    push(1, ["Cứ đổi khi thấy số nhỏ hơn?", "Swap whenever a smaller one shows up?"], ["Có khi phải đi <b>vòng qua số trung gian</b>, và O(n²) lần đổi là quá chậm.", "Sometimes a swap must go <b>through a middle number</b>, and O(n²) swaps are too slow."], {});
    push(2, ["Đổi được nối tiếp thành nhóm", "Chained swaps form groups"], ["a đổi được với b, b với c, thì cả ba <b>xếp tùy ý</b>. Tìm các nhóm bằng cách xếp giá trị.", "If a swaps with b and b with c, all three can be <b>arranged freely</b>. Sort the values to find the groups."], o({ s: true, lines: [0] }));
    push(2, [`Khoảng cách lớn hơn ${num(K)} thì cắt nhóm`, `A gap above ${numE(K)} cuts the groups`], [`Có <b>${num(GR.length)}</b> nhóm.`, `There ${GR.length === 1 ? "is" : "are"} <b>${numE(GR.length)}</b> group${es(GR.length)}.`], o({ s: true, gr: true, lines: [1] }));
    if (sm) GR.forEach((q, z) => { q.ps.forEach((p, i) => { fx[p] = q.vs[i]; }); push(2, [`Nhóm ${q.vs.join(", ")}`, `Group ${q.vs.join(", ")}`], q.ps.length > 1 ? [`Chỗ ${q.ps.join(", ")} nhận lần lượt ${q.vs.join(", ")}.`, `Places ${q.ps.join(", ")} get ${q.vs.join(", ")} in turn.`] : [`Đứng một mình ở chỗ ${q.ps[0]}, không đổi với ai được.`, `Alone at place ${q.ps[0]}; it can swap with nobody.`], { s: true, gr: true, z, R: [...fx], lines: [2, 3] }); }); else push(2, ["Xếp lại từng nhóm", "Rearrange each group"], ["Chỗ đứng trước nhận số nhỏ hơn.", "Earlier places get smaller numbers."], { lines: [2, 3] });
    end(sm ? [`Kết quả: <b>${answer.join(", ")}</b>.`, `The result: <b>${answer.join(", ")}</b>.`] : ["Đã xếp xong mọi nhóm.", "All groups are arranged."], ["Chỉ là sắp xếp: <b>O(n log n)</b>.", "Just sorting: <b>O(n log n)</b>."], ["Đổi chỗ có điều kiện? Tìm <b>nhóm đổi được với nhau</b>, trong nhóm thì tự do.", "Conditional swaps? Find the <b>groups that mix</b>; inside a group anything goes."], o({ gr: true, R: answer, lines: [4] }));
    return { answer, steps, A, K, S, gs, sg, sm };
  },

  draw(st, g, { A, K, S, gs, sg, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], cl = (q) => (st.gr ? co[q % 4] : ""); cells("a", A, (_, i) => cl(gs[i]) + (st.z != null && gs[i] === st.z ? "!" : ""), { max: 46 }); if (st.s) { note("sn", ["các giá trị, xếp tăng dần:", "the values in order:"], { size: 13 }); const C = cells("s", S, (_, i) => cl(sg[i]) + (st.z != null && sg[i] === st.z ? "!" : ""), { max: 46, idx: false }); y += 4; for (let i = 1; i < S.length; i++) { const d = S[i] - S[i - 1]; g.text("d" + i, (C.X(i - 1) + C.X(i)) / 2, y + 2, `+${d}`, { size: 13, bold: true, c: d > K ? "red" : "g2" }); } y += 18; } if (st.R) { note("rn", ["mảng mới:", "new array:"], { size: 13 }); cells("r", st.R, (v, i) => (v === "" ? "~" : st.gr ? cl(gs[i]) + (st.z != null && gs[i] === st.z ? "!" : "") : "g2"), { max: 46 }); } }
    chips("z", [[`limit = ${K}`, `limit = ${K}`]], () => "soft", { size: 13 });
    if (st.done && !sm) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
