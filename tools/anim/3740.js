const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3740, Minimum Distance Between Three Equal Elements I. For three positions i, j, k in order, the three gaps add up to twice the outer gap, so the middle position does not matter. Only three neighbouring occurrences of the same value need checking. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 1, 2, 3, 2, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 3, 2, 1, 2]] },
    ex1: { name: ["Không số nào đủ ba lần", "No value appears three times"], input: [[4, 1, 4, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 3))];
  },
  code: [
    "at = defaultdict(list)",
    "for i, x in enumerate(nums):",
    "    at[x].append(i)",
    "best = -1",
    "for idx in at.values():",
    "    for t in range(2, len(idx)):",
    "        d = 2 * (idx[t] - idx[t - 2])",
    "        if best < 0 or d < best:",
    "            best = d",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, at = new Map(); A.forEach((x, i) => at.has(x) ? at.get(x).push(i) : at.set(x, [i]));
    let brute = -1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i] === A[j]) for (let k = j + 1; k < n; k++) if (A[k] === A[j]) { const d = (j - i) + (k - j) + (k - i); if (brute < 0 || d < brute) brute = d; }
    const groups = [...at], S = []; let best = -1, bw = null;
    groups.forEach(([v, p], gi) => { if (p.length < 3) S.push({ gi, v, p, few: true, b: best }); for (let t = 2; t < p.length; t++) { const w = p.slice(t - 2, t + 1), d = 2 * (w[2] - w[0]), up = best < 0 || d < best; if (up) { best = d; bw = w; } S.push({ gi, v, w, t, d, up, b: best }); } });
    const answer = best; if (answer !== brute) throw new Error("recorded run differs from trying every triple");
    const triples = n * (n - 1) * (n - 2) / 6, first = groups.find(([, p]) => p.length >= 3), fw = first && first[1].slice(0, 3), fd = fw ? 2 * (fw[2] - fw[0]) : 0, eg = bw || [0, 1, 3];
    push(0, ["Ba số bằng nhau, gần nhau nhất", "Three equal numbers, as close as possible"], ["Chọn ba vị trí có <b>cùng một số</b>. Cộng ba khoảng cách giữa từng cặp vị trí, sao cho tổng nhỏ nhất.", "Pick three positions holding <b>the same number</b>. Add the three distances between them and make the total as small as possible."]);
    push(0, bw ? [`Đáp án của ví dụ này là ${best}`, `The answer here is ${best}`] : ["Đáp án của ví dụ này là −1", "The answer here is −1"], bw ? [`Vị trí ${bw.join(", ")} cùng là số ${A[bw[0]]}: ${bw[1] - bw[0]} + ${bw[2] - bw[1]} + ${bw[2] - bw[0]} = <b>${best}</b>.`, `Positions ${bw.join(", ")} all hold ${A[bw[0]]}: ${bw[1] - bw[0]} + ${bw[2] - bw[1]} + ${bw[2] - bw[0]} = <b>${best}</b>.`] : ["Không số nào xuất hiện đủ ba lần.", "No number appears three times."], bw ? { w: bw, ok: true } : {});
    push(1, bw && fd > best ? [`Lấy ba lần đầu tiên: ${fd}, quá xa`, `Take the first three: ${fd}, too far`] : [`Thử mọi bộ ba: ${num(triples)} bộ`, `Try every triple: ${numE(triples)} of them`], bw && fd > best ? [`Ba số ${first[0]} đầu tiên cho tổng ${fd}, chưa phải nhỏ nhất. Còn thử <b>mọi bộ ba</b> thì có tới ${num(triples)} bộ, tốn O(n³).`, `The first three ${first[0]}s give ${fd}, which is not the smallest. Trying <b>every triple</b> means ${numE(triples)} of them, O(n³).`] : ["Đúng, nhưng tốn <b>O(n³)</b>: phần lớn các bộ ba không cùng một số.", "It works but costs <b>O(n³)</b>: most triples do not even hold the same number."], bw && fd > best ? { w: fw, bad: true } : {});
    push(1, ["Vị trí ở giữa không ảnh hưởng gì", "The middle position does not matter"], [`Hai khoảng ngắn ghép lại đúng bằng khoảng dài: (${eg[1]} − ${eg[0]}) + (${eg[2]} − ${eg[1]}) = ${eg[2] - eg[0]}. Vậy tổng luôn là <b>2 × (cuối − đầu)</b>.`, `The two short gaps together equal the long one: (${eg[1]} − ${eg[0]}) + (${eg[2]} − ${eg[1]}) = ${eg[2] - eg[0]}. So the total is always <b>2 × (last − first)</b>.`], { w: eg, halves: true });
    push(2, ["Gom vị trí theo từng số", "Group the positions by number"], ["Đi từ trái sang phải nên mỗi nhóm <b>tự tăng dần</b>. Trong nhóm chỉ cần xét <b>ba vị trí liền nhau</b>, vì lấy xa hơn chỉ làm khoảng rộng ra.", "Going left to right, each group is <b>already in order</b>. Inside a group only <b>three neighbours</b> matter; skipping any only widens the gap."], { g: 1, lines: [0, 1, 2, 3] });
    S.forEach((q) => push(2, q.few ? [`Số ${q.v}: chỉ có ${q.p.length} lần, bỏ qua`, `Number ${q.v}: only ${q.p.length} time${es(q.p.length)}, skip`] : [`Số ${q.v}: 2 × (${q.w[2]} − ${q.w[0]}) = ${q.d}`, `Number ${q.v}: 2 × (${q.w[2]} − ${q.w[0]}) = ${q.d}`], q.few ? ["Cần đủ ba vị trí mới tính được.", "Three positions are needed."] : q.up ? [`Nhỏ nhất tới giờ: <b>${q.d}</b>.`, `The smallest so far: <b>${q.d}</b>.`] : [`Không nhỏ hơn ${q.b}, giữ nguyên.`, `Not smaller than ${q.b}, keep it.`], { g: 1, gi: q.gi, few: q.few, w: q.w, t: q.t, b: q.b, lines: q.few ? [4, 5] : q.up ? [5, 6, 7, 8] : [5, 6, 7] }));
    end(bw ? [`Tổng nhỏ nhất: <b>${best}</b>, ở vị trí ${bw.join(", ")}.`, `The smallest total: <b>${best}</b>, at positions ${bw.join(", ")}.`] : ["Không số nào đủ ba lần: <b>−1</b>.", "No number appears three times: <b>−1</b>."], ["Mỗi vị trí vào nhóm một lần, xét một lần: <b>O(n)</b> thời gian và bộ nhớ.", "Each position is grouped once and checked once: <b>O(n)</b> time and memory."], ["Tổng khoảng cách của ba điểm trên một đường thẳng? Chỉ <b>hai đầu</b> là đáng kể. Viết công thức ra trước khi viết vòng lặp.", "Distances between three points on a line? Only <b>the two ends</b> count. Work out the formula before writing loops."], { g: 1, w: bw, ok: true, b: best, lines: [9] });
    return { answer, steps, A, groups };
  },

  draw(st, g, { A, groups, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const w = st.w, col = st.bad ? "red" : st.ok ? "g2" : "g1";
    const R = cells("a", A, (v, i) => (w && w.includes(i) ? (i === w[1] && st.halves ? col : col + "#") : st.gi >= 0 && groups[st.gi][1].includes(i) ? "g1" : st.g || w ? "line" : "g0"), { max: 50 });
    if (w) { const a = R.X(w[0]), b = R.X(w[2]), m = R.X(w[1]), q = y + 8; g.line("ba", a, y - 2, a, q, { c: col, w: 2.5 }); g.line("bb", b, y - 2, b, q, { c: col, w: 2.5 }); g.line("bh", a, q, b, q, { c: col, w: 2.5 }); if (st.halves) { g.line("bm", m, y - 2, m, q, { c: col, w: 2.5 }); g.text("h1", (a + m) / 2, q + 13, w[1] - w[0], { size: 14, bold: true, c: col }); g.text("h2", (m + b) / 2, q + 13, w[2] - w[1], { size: 14, bold: true, c: col }); } else g.text("bt", Math.max(70, Math.min(W - 70, (a + b) / 2)), q + 14, `2 × (${w[2]} − ${w[0]}) = ${2 * (w[2] - w[0])}`, { size: 14.5, bold: true, c: col }); }
    y += 38;
    if (st.g) { note("h", ["vị trí của từng số", "positions of each number"], { size: 13.5, c: "soft" }); table("t", groups.map((q) => q[1]), (v, i, j) => (w && i === (st.gi ?? groups.findIndex((q) => q[1].includes(w[0]))) && w.includes(v) ? col + "#" : i === st.gi ? (st.few ? "line~" : "g1") : "line"), { side: groups.map((q) => [`số ${q[0]}`, `${q[0]} at`]), sw: 48, h: 32 }); if (!st.done) note("b", st.b > 0 ? [`nhỏ nhất tới giờ: ${st.b}`, `smallest so far: ${st.b}`] : [" ", " "], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans(answer < 0 ? "−1" : String(answer));
    g.text("floor", 0, y, "");
  },
};
