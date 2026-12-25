const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2962, Count Subarrays Where Max Element Appears at Least K Times. The maximum of the whole array is fixed, everything else is filler. For each right end, push the left edge until the window has fewer than k copies; every start before that edge gives a valid block. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 1, 5, 3, 5], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 3, 3], 2] },
    ex1: { name: ["Không đủ bản nào", "Not enough copies"], input: [[1, 4, 2, 1], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(2, 5)), r(1, 3)];
  },
  code: [
    ["M = số lớn nhất của cả mảng,     trái = 0,     bản = 0", "M = largest of the whole array,     left = 0,     copies = 0"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    nums[r] = M:   bản += 1", "    nums[r] = M:   copies += 1"],
    ["    chừng nào bản ≥ k:   bỏ nums[trái] ra (là M thì bản −= 1),   trái += 1", "    while copies ≥ k:   drop nums[left] (if it is M, copies −= 1),   left += 1"],
    ["    kết quả += trái          (mọi đầu trái 0..trái − 1 đều được)", "    result += left          (every start 0..left − 1 works)"],
    ["trả về kết quả", "return result"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, MX = A.reduce((a, b) => Math.max(a, b), 0), sm = n <= 12 && MX < 10000, T = []; let l = 0, c = 0, answer = 0; for (let q = 0; q < n; q++) { if (A[q] === MX) c++; const f = l, c0 = c; while (c >= k) { if (A[l] === MX) c--; l++; } answer += l; if (sm) T.push({ r: q, l, f, c0, c, t: answer }); } const all = A.filter((v) => v === MX).length;
    push(0, [`Đoạn chứa ${num(MX)} ít nhất ${num(k)} lần`, `Blocks with ${numE(MX)} at least ${numE(k)} time${es(k)}`], [`<b>${num(MX)}</b> là số lớn nhất của cả mảng. Đếm các đoạn liền như vậy.`, `<b>${numE(MX)}</b> is the largest of the whole array. Count such blocks.`], { mk: true });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Cả mảng có <b>${num(all)}</b> bản của ${num(MX)}.`, `The whole array has <b>${numE(all)}</b> cop${all === 1 ? "y" : "ies"} of ${numE(MX)}.`], { mk: true });
    push(1, ["Xét mọi cặp đầu trái, đầu phải?", "Check every pair of ends?"], ["Mảng 100.000 số có 5 tỉ đoạn: <b>O(n²)</b>.", "100,000 numbers have 5 billion blocks: <b>O(n²)</b>."], { mk: true });
    push(2, ["Kéo dài sang trái thì vẫn được", "Stretching left keeps it valid"], ["Với mỗi đầu phải, các đầu trái dùng được là <b>0, 1, ..., trái − 1</b>. Chỉ cần biết mép \"trái\".", "For each right end the valid starts are <b>0, 1, ..., left − 1</b>. Only that edge matters."], { mk: true, lines: [0] });
    T.forEach((t) => push(2, [`Đầu phải ${t.r}: thêm ${t.l} đoạn`, `Right end ${t.r}: ${t.l} more`], t.l > t.f ? [`Đủ ${k} bản, đẩy trái từ ${t.f} tới <b>${t.l}</b>.`, `There are ${k} copies: push left from ${t.f} to <b>${t.l}</b>.`] : t.l ? [`Cửa sổ còn ${t.c} bản, trái <b>giữ ở ${t.l}</b>.`, `The window has ${t.c}, so left <b>stays at ${t.l}</b>.`] : [`Mới có ${t.c} bản, <b>chưa đủ</b> ${k}.`, `Only ${t.c} so far, <b>short of</b> ${k}.`], { mk: true, ...t, on: true, lines: t.l > t.f ? [1, 2, 3, 4] : [1, 2, 4] })); if (!sm) push(2, ["Hai mép cửa sổ chỉ tiến", "Both edges only advance"], ["Mỗi đầu phải cộng thêm \"trái\" vào kết quả.", "Each right end adds \"left\" to the result."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> block${es(answer)}.`], ["Mỗi mép đi nhiều nhất n bước: <b>O(n)</b>.", "Each edge moves at most n steps: <b>O(n)</b>."], ["Đếm đoạn: cố định <b>đầu phải</b>, hỏi có bao nhiêu đầu trái dùng được.", "Counting blocks: fix the <b>right end</b> and ask how many starts work."], { mk: true, lines: [5] });
    return { answer, steps, A, k, MX, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, k, MX, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const C = cells("a", A, (v, i) => (st.on ? (i > st.r ? "-" : i < st.l ? "g2" : "") + (v === MX && i <= st.r ? (i < st.l ? "!" : "g1!") : "") : v === MX ? "g1!" : ""), { max: 46 }); if (st.on) { const ed = C.X(st.l) - C.c / 2; if (st.l <= st.r) { g.line("w", ed + 3, y + 4, C.X(st.r) + C.c / 2 - 3, y + 4, { c: "g1", w: 3.4 }); g.text("wt", Math.max(50, Math.min(W - 50, (ed + C.X(st.r) + C.c / 2) / 2)), y + 19, ["cửa sổ", "window"], { size: 13, bold: true, c: "g1" }); } if (st.l) { g.line("s", C.X(0) - C.c / 2 + 3, y + 28, C.X(st.l - 1) + C.c / 2 - 3, y + 28, { c: "g2", w: 3.4 }); g.text("sl", Math.max(62, (C.X(0) + C.X(st.l - 1)) / 2), y + 43, [`${st.l} đầu trái được`, `${st.l} valid start${st.l === 1 ? "" : "s"}`], { size: 13, bold: true, c: "g2" }); } y += 56; } }
    chips("z", [[`k = ${k}`, `k = ${k}`], ...(st.on ? [[`bản trong cửa sổ: ${st.c}`, `copies inside: ${st.c}`], [`kết quả: ${st.t}`, `result: ${st.t}`]] : [])], (_, i) => ["soft", "g1", "g4"][i], { size: 13 });
    if (st.done) ans([`${out} đoạn`, `${outE} ${one ? "block" : "blocks"}`]);
    g.text("floor", 0, y, "");
  },
};
