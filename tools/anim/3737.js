const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3737, Count Subarrays With Majority Element I. With at most a thousand elements every subarray can be checked: fix the left end, extend the right end one step at a time, and keep a running count of the target. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 7, 7, 1, 2], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 3], 2] },
    ex1: { name: ["Không có target", "No target at all"], input: [[1, 2, 3], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3); return [arr(r(1, 7), () => r(1, m)), r(1, m)];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["với mỗi đầu trái i:", "for each left end i:"],
    ["    trúng = 0", "    hits = 0"],
    ["    với đầu phải j = i → n − 1:", "    for right end j = i → n − 1:"],
    ["        nếu nums[j] = target:   trúng += 1", "        if nums[j] = target:   hits += 1"],
    ["        nếu 2 · trúng > j − i + 1:   đếm += 1", "        if 2 · hits > j − i + 1:   count += 1"],
    ["return đếm", "return count"],
  ],

  record([A, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = [], G = [], R = []; let c = 0; for (let i = 0; i < n; i++) { let h = 0, a = 0; const u = Array(n).fill(null), g = []; for (let j = i; j < n; j++) { if (A[j] === t) h++; const ok = 2 * h > j - i + 1; u[j] = h; g[j] = ok; if (ok) { c++; a++; } } if (n <= 12) { H.push(u); G.push(g); } R.push([a, c]); } const answer = c, all = n * (n + 1) / 2; let ex = null; if (n <= 12) for (let i = 0; i < n; i++) for (let j = i; j < n; j++) if (H[i][j] && 2 * H[i][j] === j - i + 1 && !ex) ex = [i, j];
    push(0, [`Số ${num(t)} chiếm quá nửa`, `Value ${numE(t)} fills more than half`], ["Đếm các đoạn liên tiếp mà target chiếm <b>nhiều hơn một nửa</b> số phần tử.", "Count the contiguous parts where the target makes up <b>more than half</b> of the elements."], {});
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Trong tổng số ${num(all)} đoạn.`, `Out of ${numE(all)} parts in all.`], { t: n });
    push(1, ["Đúng một nửa có tính không?", "Does exactly half count?"], ex ? [`Không. Đoạn từ ${ex[0]} đến ${ex[1]} có ${H[ex[0]][ex[1]]} trên ${ex[1] - ex[0] + 1}: <b>chưa quá nửa</b>.`, `No. The part from ${ex[0]} to ${ex[1]} has ${H[ex[0]][ex[1]]} of ${ex[1] - ex[0] + 1}: <b>not more than half</b>.`] : ["Không. Phải <b>nhiều hơn hẳn</b> một nửa.", "No. It has to be <b>strictly more</b> than half."], { sg: ex });
    push(1, ["Đếm lại target trong từng đoạn?", "Recount the target in each part?"], ["Thừa. Kéo đầu phải thêm một ô thì chỉ cần xem <b>đúng ô mới</b>.", "Wasteful. When the right end moves one step, only <b>the new element</b> matters."], {});
    push(2, [`Chỉ có ${num(all)} đoạn`, `Only ${numE(all)} part${es(all)}`], ["Với 1.000 phần tử cũng chỉ khoảng <b>500 nghìn</b> đoạn: thử hết được.", "Even 1,000 elements give just about <b>500 thousand</b> parts: try them all."], { t: 0, c: 0, lines: [0] });
    if (n <= 12) { for (let i = 0; i < n && i < 10; i++) { if (!i) for (let j = 0; j < Math.min(n, 7); j++) push(2, [`Từ 0 đến ${j}: ${H[0][j]} trên ${j + 1}`, `From 0 to ${j}: ${H[0][j]} of ${j + 1}`], G[0][j] ? [`2 · ${H[0][j]} = ${2 * H[0][j]} > ${j + 1}: <b>đếm</b>.`, `2 · ${H[0][j]} = ${2 * H[0][j]} > ${j + 1}: <b>count it</b>.`] : [`2 · ${H[0][j]} = ${2 * H[0][j]} ≤ ${j + 1}: không.`, `2 · ${H[0][j]} = ${2 * H[0][j]} ≤ ${j + 1}: no.`], { t: 0, j, sg: [0, j], c: G[0].slice(0, j + 1).filter(Boolean).length, lines: G[0][j] ? [3, 4, 5] : [3, 4] }); else push(2, [`Bắt đầu ở ${i}`, `Starting at ${i}`], [R[i][0] ? `Thêm <b>${R[i][0]}</b> đoạn.` : "Không có đoạn nào.", R[i][0] ? `<b>${R[i][0]}</b> more.` : "None here."], { t: i + 1, row: i, c: R[i][1], lines: [1, 2, 3, 4, 5] }); } }
    else push(2, ["Thử hết mọi đầu trái", "Try every left end"], ["Cộng dồn số đoạn đạt.", "Add up the parts that pass."], { t: n, c: num(answer), lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> part${es(answer)}.`], ["Hai vòng lặp lồng nhau: <b>O(n²)</b>, bộ nhớ O(1).", "Two nested loops: <b>O(n²)</b>, O(1) memory."], ["Viết <b>2 · trúng > độ dài</b> để khỏi phải chia.", "Write <b>2 · hits > length</b> to avoid division."], { t: n, lines: [6] });
    return { answer, steps, A, t, H, G, n };
  },

  draw(st, g, { A, t, H, G, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`target = ${t}`], () => "g3", { size: 14 }); const sg = st.sg, sw = 58, c = Math.min(44, (W - sw - 8) / n), x0 = (W - sw - c * n) / 2 + sw, X = (j) => x0 + (j + 0.5) * c, inn = (i) => (sg ? i >= sg[0] && i <= sg[1] : st.row != null ? i >= st.row : true);
    g.text("nl", x0 - 30, y + 18, "nums", { size: 13 }); A.forEach((v, i) => g.box("a" + i, X(i), y + 18, c - 5, 34, { t: v, size: 17, bold: true, r: 6, ...look(inn(i) ? (v === t ? "g3" + (sg ? "!" : "") : sg ? "!" : "") : "-") })); y += 40;
    if (st.t != null) { note("tn", ["ô = số lần gặp target từ i đến j", "cell = target count from i to j"], { size: 13 }); H.forEach((R, i) => { const yy = y + 14 + i * 28; g.text("rl" + i, x0 - 30, yy, [`từ ${i}`, `from ${i}`], { size: 13 }); R.forEach((v, j) => { if (v == null) return; const seen = i < st.t || (i === 0 && st.j != null && j <= st.j), cur = (i === 0 && j === st.j) || i === st.row; g.box(`h${i}_${j}`, X(j), yy, c - 5, 24, { t: seen ? v : "", size: 14, bold: G[i][j], r: 5, ...look(!seen ? "~" : (G[i][j] ? "g2" : "") + (cur ? "!" : "")) }); }); }); y += n * 28 + 4; }
    if (st.c != null) chips("c", [[`đếm = ${st.c}`, `count = ${st.c}`]], () => "g2"); if (st.done) ans([`${answer} đoạn`, `${answer} part${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
