const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2860, Happy Students. Only the group size k matters. Sort the numbers and draw k as a line: exactly the k smallest must lie below it and all others above. Nobody may sit right on the line. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with numbers below the length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 6, 1, 3, 6, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 0, 3, 3, 6, 7, 2, 7]] },
    ex1: { name: ["Chỉ một cách", "Only one way"], input: [[0, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9); return [arr(n, () => r(0, n - 1))];
  },
  code: [
    ["sắp nums tăng dần", "sort nums"],
    ["với k = 0, 1, …, n     (k người có số nhỏ nhất được chọn):", "for k = 0, 1, …, n     (the k smallest are chosen):"],
    ["    k = 0   hoặc   nums[k − 1] < k          (người được chọn đều vui)", "    k = 0   or   nums[k − 1] < k          (everyone chosen is happy)"],
    ["    k = n   hoặc   nums[k] > k          (người còn lại đều vui)", "    k = n   or   nums[k] > k          (everyone else is happy)"],
    ["    cả hai đúng:   đếm += 1", "    both true:   ways += 1"],
    ["trả về đếm", "return ways"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => a - b), sm = n <= 10, T = []; let c = 0; for (let k = 0; k <= n; k++) { const x = k === 0 || S[k - 1] < k, z = k === n || S[k] > k; if (x && z) c++; if (sm) T.push({ k, x, z, c }); } const answer = c;
    push(0, ["Chọn nhóm k người, ai cũng vui", "Choose k people, everyone happy"], ["Người được chọn vui khi k <b>lớn hơn</b> số của mình; người không được chọn vui khi k <b>nhỏ hơn</b> số của mình.", "A chosen person is happy when k is <b>above</b> their number; anyone else when k is <b>below</b> it."], {});
    push(0, [`Có ${num(answer)} cách chọn`, `There ${answer === 1 ? "is 1 way" : `are ${numE(answer)} ways`}`], ["Không chọn ai (k = 0) cũng tính là một cách.", "Choosing nobody (k = 0) counts too."], {});
    push(1, ["Thử mọi nhóm?", "Try every group?"], ["Có <b>2ⁿ</b> nhóm.", "There are <b>2ⁿ</b> groups."], {});
    push(2, ["Biết k là biết ngay ai được chọn", "Knowing k tells who is chosen"], ["Ai có số nhỏ hơn k <b>phải vào</b>, lớn hơn k <b>phải ở ngoài</b>, bằng k thì <b>không vui được</b>. Sắp xếp trước.", "Numbers below k <b>must be in</b>, above k <b>must be out</b>, equal to k <b>can never be happy</b>. Sort first."], { srt: true, lines: [0] });
    T.forEach((t) => { const eq = S.some((v) => v === t.k), low = S.filter((v) => v < t.k).length; push(2, [`k = ${t.k}: ${t.x && t.z ? "được" : "không được"}`, `k = ${t.k}: ${t.x && t.z ? "works" : "does not work"}`], t.x && t.z ? [t.k === 0 ? "Mọi số đều nằm <b>trên vạch</b>." : t.k === n ? "Mọi số đều nằm <b>dưới vạch</b>." : `Đúng ${t.k} người <b>dưới vạch</b>, còn lại trên vạch.`, t.k === 0 ? "Every number is <b>above the line</b>." : t.k === n ? "Every number is <b>below the line</b>." : `Exactly ${t.k} <b>below the line</b>, the others above.`] : eq ? [`Có người mang <b>đúng số ${t.k}</b>: vào hay ra đều không vui.`, `Someone has <b>exactly ${t.k}</b>: unhappy either way.`] : [`Có ${low} người dưới vạch, <b>không phải ${t.k}</b>.`, `There ${low === 1 ? "is 1 person" : `are ${low} people`} below the line, <b>not ${t.k}</b>.`], { srt: true, ...t, on: true, lines: t.x && t.z ? [1, 2, 3, 4] : t.x ? [1, 3] : [1, 2] }); }); if (!sm) push(2, ["Thử từng k", "Try each k"], ["Chỉ kiểm tra hai người ở ranh giới.", "Check only the two people at the border."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Sắp xếp là nặng nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Điều kiện chỉ phụ thuộc <b>kích thước nhóm</b>? Thử từng kích thước, không thử từng nhóm.", "The rule depends only on the <b>group size</b>? Try each size, not each group."], { srt: true, lines: [5] });
    return { answer, steps, A, S, sm, n, out: num(answer), outE: numE(answer), ans1: answer };
  },

  draw(st, g, { A, S, sm, n, out, outE, ans1 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 6; const C = bars("a", st.srt ? S : A, 118, (v, i) => (st.on ? (v === st.k ? "red!" : v < st.k ? "g2!" : "g0") : ""), { max: 46, idx: false, top: n }); if (st.on) g.line("k", 10, C.Y(st.k), W - 10, C.Y(st.k), { c: "g1", w: 2.6, dash: true, layer: 2 }); if (st.on) chips("z", [[`vạch k = ${st.k}`, `line k = ${st.k}`], [`dưới vạch: ${S.filter((v) => v < st.k).length}`, `below: ${S.filter((v) => v < st.k).length}`], [`đếm: ${st.c}`, `ways: ${st.c}`]], (_, i) => ["g1", st.x && st.z ? "g2!" : "red!", "g3"][i], { size: 13 }); }
    if (st.done) ans([`${out} cách`, `${outE} way${ans1 === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
