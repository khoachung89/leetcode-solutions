const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3799, Word Squares II. Only the four corners bind the words, and there are at most fifteen words, so try every ordered four, checking each corner as soon as both of its words are placed. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cart", "cool", "tree", "lane", "cent"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["able", "area", "echo", "also"]] },
    ex1: { name: ["Không ghép được", "No frame fits"], input: [["code", "cafe", "eden", "edge"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(), v = "aeiou"; while (s.size < 5) s.add("ab"[r(0, 1)] + v[r(0, 4)] + v[r(0, 4)] + "ab"[r(0, 1)]); return [[...s]];
  },
  code: [
    ["sắp các từ theo thứ tự từ điển", "sort the words"],
    ["với mỗi từ trên:", "for each word top:"],
    ["    với mỗi từ trái khác,  chữ đầu = chữ đầu của trên:", "    for each other word left,  first letter = first letter of top:"],
    ["        với mỗi từ phải khác,  chữ đầu = chữ cuối của trên:", "        for each other word right,  first letter = last letter of top:"],
    ["            với mỗi từ dưới khác,  chữ đầu = cuối của trái,  chữ cuối = cuối của phải:", "            for each other word bottom,  first = last of left,  last = last of right:"],
    ["                ghi lại [trên, trái, phải, dưới]", "                record [top, left, right, bottom]"],
    ["return các khung đã ghi", "return the recorded frames"],
  ],

  record([WL]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = [...WL].sort(), n = w.length, answer = [], log = [], per = []; for (let a = 0; a < n; a++) { const c0 = answer.length; for (let b = 0; b < n; b++) { if (b === a || w[b][0] !== w[a][0]) continue; for (let c = 0; c < n; c++) { if (c === a || c === b || w[c][0] !== w[a][3]) continue; let any = false; for (let d = 0; d < n; d++) { if (d === a || d === b || d === c) continue; const ok = w[d][0] === w[b][3] && w[d][3] === w[c][3]; if (ok) { answer.push([w[a], w[b], w[c], w[d]]); any = true; } log.length < 200 && log.push({ f: [a, b, c, d], ok, t: answer.length }); } } } per.push(answer.length - c0); }
    const hit = log.find((l) => l.ok), sh = (q) => q.join(", ");
    push(0, ["Bốn từ làm khung vuông", "Four words frame a square"], ["Một từ ở cạnh trên, một dọc bên trái, một dọc bên phải, một ở cạnh dưới. <b>Bốn góc phải khớp chữ</b>.", "One word along the top, one down the left, one down the right, one along the bottom. <b>The four corners must agree</b>."], hit ? { f: hit.f, ok: true } : { f: [] });
    push(0, [`Có ${answer.length} khung`, `There ${answer.length === 1 ? "is 1 frame" : `are ${answer.length} frames`}`], ["Trả về mọi khung, xếp theo <b>thứ tự từ điển</b> của [trên, trái, phải, dưới].", "Return all frames in <b>dictionary order</b> of [top, left, right, bottom]."], { f: [] });
    push(1, ["Phải khớp cả bên trong?", "Must the inside match too?"], ["Không. Bên trong để trống, chỉ có <b>bốn góc</b> là ràng buộc.", "No. The inside is empty; <b>only the corners</b> bind the words."], { f: [] });
    push(1, ["Cần cấu trúc dữ liệu cầu kỳ?", "Need a fancy data structure?"], ["Nhiều nhất 15 từ: 15 · 14 · 13 · 12 = <b>32.760</b> cách xếp. Thử hết là xong.", "At most 15 words: 15 · 14 · 13 · 12 = <b>32,760</b> arrangements. Just try them all."], { f: [] });
    push(2, ["Sắp các từ trước", "Sort the words first"], ["Duyệt theo thứ tự đó thì kết quả <b>tự ra đúng thứ tự từ điển</b>.", "Walking in that order makes the results <b>come out in dictionary order</b>."], { f: [], t: 0, lines: [0] });
    if (log.length) { const g = log[0].f; push(2, [`Trên: ${w[g[0]]}`, `Top: ${w[g[0]]}`], [`Từ trái phải bắt đầu bằng <b>${w[g[0]][0]}</b>, từ phải bắt đầu bằng <b>${w[g[0]][3]}</b>.`, `The left word must start with <b>${w[g[0]][0]}</b>, the right word with <b>${w[g[0]][3]}</b>.`], { f: [g[0]], t: 0, lines: [1] }); push(2, [`Trái: ${w[g[1]]}, phải: ${w[g[2]]}`, `Left: ${w[g[1]]}, right: ${w[g[2]]}`], [`Hai góc trên đã khớp. Từ dưới cần chữ đầu <b>${w[g[1]][3]}</b>, chữ cuối <b>${w[g[2]][3]}</b>.`, `Both upper corners agree. The bottom word needs first letter <b>${w[g[1]][3]}</b> and last letter <b>${w[g[2]][3]}</b>.`], { f: g.slice(0, 3), t: 0, lines: [2, 3] }); }
    else push(2, ["Không từ nào ghép tiếp được", "Nothing can be continued"], ["Với mọi từ trên, không có đủ từ trái và từ phải khớp góc: <b>cắt sớm</b>.", "For every top word, no left and right words fit the corners: <b>cut early</b>."], { f: [0], t: 0, lines: [1, 2, 3] });
    const seen = log.slice(0, 6); seen.forEach((l) => { const [a, b, c, d] = l.f; push(2, l.ok ? [`Dưới: ${w[d]}, khớp!`, `Bottom: ${w[d]} fits!`] : [`Dưới: ${w[d]}, không khớp`, `Bottom: ${w[d]} fails`], l.ok ? [`Ghi lại <b>${sh([w[a], w[b], w[c], w[d]])}</b>.`, `Record <b>${sh([w[a], w[b], w[c], w[d]])}</b>.`] : [`Với trái ${w[b]}, phải ${w[c]}: cần <b>${w[b][3]}…${w[c][3]}</b>, mà từ này là ${w[d][0]}…${w[d][3]}.`, `With left ${w[b]}, right ${w[c]} we need <b>${w[b][3]}…${w[c][3]}</b>, but this is ${w[d][0]}…${w[d][3]}.`], { f: l.f, ok: l.ok, t: l.t, lines: l.ok ? [4, 5] : [4] }); });
    const T0 = seen.length ? seen.at(-1).t : 0; if (log.length > 6 || answer.length > T0) push(2, ["Cứ thế với các cách xếp còn lại", "The same for all other arrangements"], [`Tìm thêm được <b>${answer.length - T0}</b> khung nữa.`, `<b>${answer.length - T0}</b> more frame${es(answer.length - T0)} found.`], { f: answer.length ? answer.at(-1).map((x) => w.indexOf(x)) : [], ok: true, t: answer.length, lines: [1, 2, 3, 4, 5] });
    end([answer.length ? `Tổng cộng <b>${answer.length}</b> khung.` : "Không có khung nào: <b>[ ]</b>.", answer.length ? `<b>${answer.length}</b> frame${es(answer.length)} in all.` : "No frame: <b>[ ]</b>."], ["Vài chục nghìn cách, <b>cắt sớm</b> ở từng góc.", "A few tens of thousands of tries, <b>cut early</b> at each corner."], ["Đọc giới hạn trước: dữ liệu nhỏ thì <b>vét cạn có cắt nhánh</b> là đủ.", "Read the limits first: on small data <b>brute force with pruning</b> is enough."], { f: answer.length ? answer[0].map((x) => w.indexOf(x)) : [], ok: true, t: answer.length, lines: [6] });
    return { answer, steps, w };
  },

  draw(st, g, { w, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = ["g0", "g1", "g3", "g4"], [a, b, c, d] = st.f, G = {}, put = (i, j, v, k) => { const o = G[i + "," + j]; if (o) { o.cl = o.v !== v; } else G[i + "," + j] = { v, k }; };
    note("wn", ["các từ (đã sắp)", "the words (sorted)"], { size: 13 }); chips("w", w, (v, i) => { const q = st.f.indexOf(i); return q < 0 ? "" : R[q] + "!"; }, { size: 14 });
    if (a != null) for (let i = 0; i < 4; i++) put(0, i, w[a][i], 0); if (b != null) for (let i = 0; i < 4; i++) put(i, 0, w[b][i], 1); if (c != null) for (let i = 0; i < 4; i++) put(i, 3, w[c][i], 2); if (d != null) for (let i = 0; i < 4; i++) put(3, i, w[d][i], 3);
    const s = 36, x0 = W / 2 - 1.5 * s, y0 = y + 26; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if (i % 3 && j % 3) continue; const o = G[i + "," + j], cn = !(i % 3) && !(j % 3); g.box(`f${i}${j}`, x0 + j * s, y0 + i * s, s - 4, s - 4, { t: o ? (o.cl ? "✗" : o.v) : "", size: 17, bold: true, r: 5, ...look(!o ? (cn ? "~" : "") : o.cl ? "red!" : cn ? "g2!" : R[o.k]) }); }
    y = y0 + 3 * s + 28; note("rn", ["xanh: trên; cam: trái; tím: phải; vàng: dưới", "blue: top; orange: left; purple: right; olive: bottom"], { size: 13 });
    if (st.t) { note("tn", ["các khung đã ghi", "frames recorded"], { size: 13 }); chips("t", answer.slice(0, Math.min(st.t, 4)).map((q) => q.join(" ")).concat(st.t > 4 ? [`+ ${st.t - 4}`] : []), () => "g2", { size: 13, h: 25 }); } if (st.done) ans([`${answer.length} khung`, `${answer.length} frame${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
