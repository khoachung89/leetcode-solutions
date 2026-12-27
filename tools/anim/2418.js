const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2418, Sort the People. Sort the positions of the people by height, tallest first, then read the names in that order. The position is what belongs to exactly one person, since names can repeat. Viewers play, pause, step or scrub, switch language, change speed and try random groups of 3 to 6 people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Bob", "Alice", "Bob", "Emma"], [150, 155, 185, 170]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["Mary", "John", "Emma"], [180, 165, 170]] },
    ex1: { name: ["Một người", "One person"], input: [["Solo"], [100]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = ["An", "Bob", "Emma", "John", "Mary", "Alice"], n = r(3, 6), h = []; while (h.length < n) { const v = r(120, 199); if (!h.includes(v)) h.push(v); } return [arr(n, () => P[r(0, 5)]), h];
  },
  code: [
    "def sortPeople(names, heights):",
    "    order = sorted(range(len(names)),",
    "                   key=lambda i: -heights[i])",
    "    return [names[i] for i in order]",
  ],

  record([N, H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = N.length, small = n <= 8 && N.every((s) => s.length <= 8), ord = N.map((_, i) => i).sort((a, b) => H[b] - H[a]), answer = ord.map((i) => N[i]);
    const left = N.map((s, i) => [H[i], s]), pl = []; while (left.length) { let b = 0; left.forEach((q, i) => { if (q[0] > left[b][0]) b = i; }); pl.push(left.splice(b, 1)[0][1]); } if (String(pl) !== String(answer)) throw new Error("recorded run differs from picking the tallest again and again");
    const map = {}; N.forEach((s, i) => { map[s] = H[i]; }); const dup = N.find((s, i) => N.indexOf(s) !== i), di = dup ? N.lastIndexOf(dup) : -1, wr = N.map((_, i) => i).sort((a, b) => map[N[b]] - map[N[a]] || a - b).map((i) => N[i]), hurt = String(wr) !== String(answer), ls = (l) => l.slice(0, 8).join(", "), nd = N.filter((s) => s === dup).length;
    push(0, ["Xếp tên từ người cao nhất đến thấp nhất", "List the names from tallest to shortest"], ["Hai mảng song song: tên thứ i và chiều cao thứ i là của <b>cùng một người</b>. Chiều cao không trùng nhau.", "Two parallel arrays: name i and height i belong to <b>the same person</b>. No two heights are equal."], {});
    push(0, [`Đáp án: ${ls(answer)}`, `The answer: ${ls(answer)}`], n === 1 ? ["Chỉ có một người nên không phải xếp gì.", "With one person there is nothing to arrange."] : [`Cao nhất là <b>${answer[0]}</b> (${num(H[ord[0]])}), thấp nhất là <b>${answer[n - 1]}</b> (${num(H[ord[n - 1]])}).`, `The tallest is <b>${answer[0]}</b> (${numE(H[ord[0]])}), the shortest is <b>${answer[n - 1]}</b> (${numE(H[ord[n - 1]])}).`], { sorted: 1, all: 1 });
    push(1, ["Ghi chiều cao theo tên?", "Store the heights by name?"], dup ? [`Có ${nd} người tên ${dup}, số sau <b>ghi đè</b> số trước, chỉ còn ${dup} = ${map[dup]}.${hurt ? ` Xếp ra ${ls(wr)}: <b>sai</b>.` : " Lần này may mà vẫn đúng."}`, `${nd} people are called ${dup}, and the later height <b>overwrites</b> the earlier, leaving ${dup} = ${map[dup]}.${hurt ? ` The result is ${ls(wr)}: <b>wrong</b>.` : " It is only luck that the result is still right."}`] : ["Ở đây tên khác nhau nên không sao. Nhưng hai người <b>cùng tên</b> thì số sau ghi đè số trước và mất một người.", "The names differ here, so it works. But with two people <b>of the same name</b>, one height overwrites the other and a person is lost."], { bad: dup || "" , keep: di });
    push(1, ["Ý chính: xếp các vị trí, không xếp tên", "Key idea: sort positions, not names"], ["<b>Vị trí i</b> là thứ duy nhất chỉ thuộc về một người. Xếp các vị trí theo chiều cao, tên sẽ đi theo.", "<b>Position i</b> belongs to one person only. Sort the positions by height and the names follow."], {});
    push(2, ["Viết ra các vị trí", "Write down the positions"], [`Từ 0 đến ${n - 1}, chưa xếp gì.`, n === 1 ? "Just 0, nothing sorted yet." : `From 0 to ${n - 1}, nothing sorted yet.`], { ix: 1, lines: [1] });
    push(2, ["Xếp vị trí theo chiều cao giảm dần", "Sort the positions by height, tallest first"], [`Dấu trừ trong −heights[i] khiến người cao đứng trước. Thứ tự mới: <b>${ord.slice(0, 12).join(", ")}</b>.`, `The minus in −heights[i] puts tall people first. The new order: <b>${ord.slice(0, 12).join(", ")}</b>.`], { ix: 1, sorted: 1, lines: [1, 2] });
    if (small) ord.forEach((i, k) => push(2, [`Vị trí ${i}: ${N[i]}`, `Position ${i}: ${N[i]}`], [`Đọc names[${i}] và ghi vào chỗ thứ ${k + 1}.`, `Read names[${i}] and write it in place ${k + 1}.`], { ix: 1, sorted: 1, k, lines: [3] })); else push(2, ["Đọc tên theo thứ tự đó", "Read the names in that order"], [`${num(n)} người.`, `${numE(n)} people.`], { sorted: 1, k: n - 1, lines: [3] });
    end([`<b>${ls(answer)}</b>.`, `<b>${ls(answer)}</b>.`], ["Chỉ tốn công sắp xếp: <b>O(n log n)</b>.", "Only the sort costs anything: <b>O(n log n)</b>."], ["Xếp mảng này theo mảng kia? <b>Sắp xếp chỉ số</b>. Đừng dùng thứ có thể trùng, như tên, làm khóa.", "Sorting one array by another? <b>Sort the indexes</b>. Do not use something that can repeat, like a name, as the key."], { sorted: 1, all: 1, lines: [3] });
    return { answer, steps, N, H, ord, small };
  },

  draw(st, g, { N, H, ord, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: o.hide && o.hide(i) ? "" : list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = N.length; if (!small) { note("b", ["(danh sách dài, không vẽ)", "(list too long to draw)"]); return; }
    const c = Math.min(76, (W - 8) / n), mx = Math.max(...H), hh = 104, base = y + 24 + hh, X = (p) => W / 2 + (p - (n - 1) / 2) * c, fit = (s, w, m) => Math.min(m, w / s.length * 1.75);
    N.forEach((s, i) => { const p = st.sorted ? ord.indexOf(i) : i, h = Math.max(4, H[i] / mx * hh), now = st.k !== undefined && p === st.k, seen = st.all || (st.k !== undefined && p < st.k), bad = st.bad && s === st.bad, c1 = now ? "g1" : bad ? "red" : seen ? "g2" : "g0"; g.box("p" + i, X(p), base - h / 2, c - 16, h, { t: "", r: 6, c: c1, fill: "tint", dash: bad && i !== st.keep, on: now }); g.text("h" + i, X(p), base - h - 11, String(H[i]), { size: 15, bold: true, c: "ink" }); if (bad && i !== st.keep) g.text("lost", X(p), base - h / 2, ["mất", "lost"], { size: 14, bold: true, c: "red" }); g.text("n" + i, X(p), base + 14, s, { size: fit(s, c - 5, 15.5), bold: true, c: c1 === "g0" ? "ink" : c1 }); if (st.ix) g.box("i" + i, X(p), base + 40, 28, 25, { t: String(i), size: 15, bold: true, r: 6, c: "g3", fill: now ? "solid" : "tint", ink: now ? undefined : "ink" }); else if (!st.sorted) g.text("j" + i, X(p), base + 34, String(i), { size: 13 }); });
    g.line("fl", X(0) - c / 2 + 2, base, X(n - 1) + c / 2 - 2, base, { c: "soft" }); y = base + (st.ix ? 60 : 46);
    if (st.k !== undefined && !st.done) { note("rs", ["kết quả", "result"], { size: 13.5 }); chips("r", answer, (v, i) => (i > st.k ? "line~" : i === st.k ? "g1" : "g2"), { min: 52, size: 14, hide: (i) => i > st.k }); }
    if (st.done) ans(answer.join(", "));
    g.text("floor", 0, y, "");
  },
};
