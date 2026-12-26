const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3074, Apple Redistribution into Boxes. Apples from one pack may be split, so only the total matters. Take the largest boxes first until their room covers all the apples. Viewers play, pause, step or scrub, switch language, change speed and try random packs and boxes of up to 9 apples.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 3], [1, 3, 4, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2], [4, 3, 1, 5, 2]] },
    ex1: { name: ["Phải dùng hết các hộp", "Every box is needed"], input: [[5, 5, 5], [2, 4, 2, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const cap = arr(r(4, 7), () => r(1, 9)), room = cap.reduce((a, b) => a + b, 0), apple = []; let left = Math.min(room, r(4, 24)); while (left > 0 && apple.length < 6) { const v = Math.min(left, r(1, 6)); apple.push(v); left -= v; } return [apple, cap];
  },
  code: [
    "need = sum(apple)",
    "boxes = 0",
    "for c in sorted(capacity, reverse=True):",
    "    need -= c",
    "    boxes += 1",
    "    if need <= 0:",
    "        break",
    "return boxes",
  ],

  record([P, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const need = P.reduce((a, b) => a + b, 0), m = C.length, raw = C.map((_, i) => i), srt = [...raw].sort((a, b) => C[b] - C[a] || a - b);
    const take = (o) => { let s = 0, k = 0; while (s < need) s += C[o[k++]]; return k; };
    const answer = take(srt), naive = take(raw), use = srt.slice(0, answer);
    let reach = new Map([[0, 0]]); for (const c of C) { const nx = new Map(reach); for (const [s, k] of reach) { const t = Math.min(need, s + c); if (!(nx.get(t) <= k + 1)) nx.set(t, k + 1); } reach = nx; }
    if (reach.get(need) !== answer) throw new Error("recorded run differs from trying every choice of boxes");
    const list = (o) => (o.length > 7 ? o.slice(0, 7).map((i) => C[i]).join(" + ") + " + …" : o.map((i) => C[i]).join(" + ")), tot = (o) => o.reduce((a, i) => a + C[i], 0);
    push(0, ["Cần ít nhất mấy hộp để đựng hết táo?", "What is the fewest boxes for all the apples?"], [`Có ${P.length} gói táo và ${m} hộp. Táo trong một gói được <b>chia ra nhiều hộp</b>.`, `There ${P.length === 1 ? "is" : "are"} ${P.length} pack${es(P.length)} of apples and ${m} box${m === 1 ? "" : "es"}. Apples of one pack may be <b>split among boxes</b>.`], { ord: raw, use: [] });
    push(0, [`Đáp án của ví dụ này: ${answer} hộp`, `This example's answer: ${answer} box${answer === 1 ? "" : "es"}`], [`Sức chứa ${list(use)}${answer > 1 ? ` = <b>${tot(use)}</b>` : ""}, đủ cho <b>${need}</b> quả.`, `Room for ${list(use)}${answer > 1 ? ` = <b>${tot(use)}</b>` : ""}, enough for <b>${need}</b> apple${es(need)}.`], { ord: raw, use, good: 1 });
    push(1, naive > answer ? ["Lấy hộp theo thứ tự có sẵn?", "Take the boxes in the order given?"] : ["Thử mọi cách chọn hộp?", "Try every choice of boxes?"], naive > answer ? [`${list(raw.slice(0, naive))} = ${tot(raw.slice(0, naive))}: tốn tới <b>${naive}</b> hộp, trong khi chỉ cần <b>${answer}</b>. Hộp nhỏ tốn một lượt mà chứa được ít.`, `${list(raw.slice(0, naive))} = ${tot(raw.slice(0, naive))}: that takes <b>${naive}</b> boxes, when <b>${answer}</b> would do. A small box uses up a turn and holds little.`] : [`${m} hộp có ${m > 40 ? `2 mũ ${m}` : `<b>${num(2 ** m)}</b>`} cách chọn. Thêm một hộp là số cách tăng gấp đôi.`, `${m} box${m === 1 ? "" : "es"} can be chosen in ${m > 40 ? `2 to the power ${m}` : `<b>${numE(2 ** m)}</b>`} ways, and each extra box doubles that.`], naive > answer ? { ord: raw, use: raw.slice(0, naive), bad: 1 } : { ord: raw, use: [] });
    push(1, ["Chỉ cần tổng sức chứa đủ lớn", "Only the total room matters"], [`Táo chia được nên gói nào vào hộp nào không quan trọng. Muốn chạm <b>${need}</b> với ít hộp nhất thì lấy <b>hộp lớn nhất trước</b>.`, `Apples can be split, so it does not matter which pack goes where. To reach <b>${need}</b> with the fewest boxes, take the <b>largest first</b>.`], { ord: raw, use: [] });
    push(2, [`Đếm táo: ${need} quả`, `Count the apples: ${need}`], [`${P.length > 10 ? P.slice(0, 10).join(" + ") + " + …" : P.join(" + ")} = <b>${need}</b>. Từ đây không cần nhớ tới từng gói nữa.`, `${P.length > 10 ? P.slice(0, 10).join(" + ") + " + …" : P.join(" + ")} = <b>${need}</b>. From here on, the separate packs no longer matter.`], { ord: raw, use: [], run: 1, lines: [0, 1] });
    push(2, ["Xếp hộp từ lớn tới nhỏ", "Sort the boxes, largest first"], ["Với cùng số hộp, không cách chọn nào chứa được nhiều hơn <b>các hộp lớn nhất</b>.", "For the same number of boxes, no choice holds more than the <b>largest ones</b>."], { ord: srt, use: [], run: 1, lines: [2] });
    let left = need;
    use.forEach((i, k) => { const now = Math.min(left, C[i]), old = left; left -= now; push(2, [`Hộp ${k + 1}, chứa ${C[i]}: còn ${left} quả`, `Box ${k + 1} holds ${C[i]}: ${left} left`], left ? [`${old} − ${now} = <b>${left}</b>. Chưa hết, lấy hộp tiếp theo.`, `${old} − ${now} = <b>${left}</b>. Not done yet, take the next box.`] : [`Bỏ ${now} quả cuối cùng vào. Hết táo, <b>dừng lại</b>.`, `The last ${now} go${now === 1 ? "es" : ""} in. No apples left, so <b>stop</b>.`], { ord: srt, use: use.slice(0, k + 1), run: 1, now: i, lines: left ? [3, 4, 5] : [3, 4, 5, 6] }); });
    end([`Ít nhất <b>${answer}</b> hộp.`, `At least <b>${answer}</b> box${answer === 1 ? "" : "es"}.`], ["Sắp xếp m hộp rồi đi một lượt: <b>O(n + m log m)</b>.", "Sort the m boxes, then one pass: <b>O(n + m log m)</b>."], ["Cần đạt một tổng với <b>ít phần tử nhất</b>? Lấy phần tử lớn nhất trước.", "Need to reach a total with the <b>fewest items</b>? Take the largest first."], { ord: srt, use, good: 1, lines: [7] });
    return { answer, steps, P, C, m, need };
  },

  draw(st, g, { P, C, m, need, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const left = Math.max(0, need - st.use.reduce((a, i) => a + C[i], 0));
    note("pl", ["các gói táo", "packs of apples"], { size: 14 });
    chips("p", P, () => (st.run ? "line" : "g3"), { min: 34 });
    note("lf", [`táo chưa vào hộp: ${left}`, `apples not in a box: ${left}`], { size: 15.5, bold: true, c: left ? "g1" : "g2" });
    y += 6;
    const top = Math.max(...C), u = Math.min(20, 150 / top), H = top * u, base = y + H, c = Math.min(62, (W - 12) / m), bw = Math.min(46, c - 8);
    let rem = need; const fill = {}; st.use.forEach((i) => { fill[i] = Math.min(rem, C[i]); rem -= fill[i]; });
    st.ord.forEach((i, k) => {
      const x = W / 2 + (k - (m - 1) / 2) * c, on = fill[i] !== undefined, col = st.good ? "g2" : st.bad ? "red" : st.now === i ? "g1" : "g0";
      for (let q = 0; q < C[i]; q++) g.box(`u${i}_${q}`, x, base - (q + .5) * u, bw - 6, u - 3, { t: "", r: 4, c: on && q < fill[i] ? col : "line", fill: on && q < fill[i] ? "tint" : "pane" });
      g.box("b" + i, x, base - C[i] * u / 2, bw, C[i] * u + 4, { t: "", r: 5, c: on ? col : "soft", fill: "none", on, layer: 0 });
      g.text("t" + i, x, base + 16, C[i], { size: 17, bold: true, c: on ? col : "ink" });
    });
    y = base + 30;
    note("cap", ["số dưới hộp là sức chứa", "the number under a box is its room"], { size: 13.5 });
    if (st.done) ans([`${answer} hộp`, `${answer} box${answer === 1 ? "" : "es"}`]);
    g.text("floor", 0, y, "");
  },
};
