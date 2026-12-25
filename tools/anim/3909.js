const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3909, Compare Sums of Bitonic Parts. Walk up until the next number is smaller: that is the peak. It belongs to both sides, so just compare the two sums. Viewers play, pause, step or scrub, switch language, change speed and try random mountains.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 9, 6, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 1]] },
    ex1: { name: ["Hai bên bằng nhau", "Both sides equal"], input: [[1, 2, 4, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const up = arr(r(1, 3), () => r(1, 9)), dn = arr(r(1, 3), () => r(1, 9)), f = (a) => [...new Set(a)].sort((x, y) => x - y); return [[...f(up), r(10, 13), ...f(dn).reverse()]];
  },
  code: [
    ["đỉnh = 0", "peak = 0"],
    ["khi nums[đỉnh + 1] > nums[đỉnh]:   đỉnh += 1", "while nums[peak + 1] > nums[peak]:   peak += 1"],
    ["lên = tổng nums[0..đỉnh]", "up = sum of nums[0..peak]"],
    ["xuống = tổng nums[đỉnh..cuối]", "down = sum of nums[peak..end]"],
    ["return 0 nếu lên > xuống,   1 nếu xuống > lên,   −1 nếu bằng", "return 0 if up > down,   1 if down > up,   −1 if equal"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let p = 0; const n = A.length, seen = []; while (p + 1 < n && A[p + 1] > A[p]) { seen.push(p); p++; }
    const U = A.slice(0, p + 1), D = A.slice(p), sm = (a) => a.reduce((x, y) => x + y, 0), u = sm(U), d = sm(D), answer = u > d ? 0 : d > u ? 1 : -1, eq = (a) => a.length > 7 ? "" : `${a.join(" + ")} = `;
    push(0, ["Lên tới đỉnh rồi xuống", "Up to a peak, then down"], ["Dãy tăng dần tới một <b>đỉnh</b> rồi giảm dần. Đỉnh thuộc về <b>cả hai sườn</b>.", "The row climbs to one <b>peak</b>, then falls. The peak belongs to <b>both sides</b>."], {});
    push(0, ["Sườn nào nặng hơn?", "Which side is heavier?"], [`Trả về <b>0</b> nếu sườn lên lớn hơn, <b>1</b> nếu sườn xuống lớn hơn, <b>−1</b> nếu bằng. Ở đây là <b>${String(answer).replace("-", "−")}</b>.`, `Return <b>0</b> if the climb is larger, <b>1</b> if the descent is, <b>−1</b> if equal. Here it is <b>${String(answer).replace("-", "−")}</b>.`], { p, sides: true });
    push(1, ["Chia mảng làm đôi ở giữa?", "Split the row in the middle?"], [`Đỉnh <b>không nhất thiết ở giữa</b>. Ở đây nó nằm tại vị trí ${p}, dãy có ${n} số.`, `The peak <b>need not be in the middle</b>. Here it is at place ${p} of ${n} numbers.`], { p });
    push(1, ["Số 0 không có nghĩa là bằng nhau", "0 does not mean equal"], ["Bằng nhau phải trả về <b>−1</b>. Số 0 nghĩa là sườn lên thắng.", "Equal sums return <b>−1</b>. A 0 means the climb wins."], {});
    push(2, ["Đi lên khi còn lên được", "Climb while you can"], ["Bắt đầu từ vị trí 0 và <b>nhìn số kế tiếp</b>.", "Start at place 0 and <b>look at the next number</b>."], { cur: 0, lines: [0] });
    seen.slice(0, 6).forEach((i) => push(2, [`${A[i + 1]} > ${A[i]}: đi tiếp`, `${A[i + 1]} > ${A[i]}: go on`], [`Vẫn đang lên, bước sang vị trí <b>${i + 1}</b>.`, `Still climbing: step to place <b>${i + 1}</b>.`], { cur: i + 1, lines: [1] }));
    push(2, [`Đỉnh ở vị trí ${p}`, `The peak is at place ${p}`], [p + 1 < n ? `Số kế tiếp là ${A[p + 1]}, <b>nhỏ hơn</b> ${A[p]}: dừng lại.` : "Đã hết dãy: dừng lại.", p + 1 < n ? `The next number is ${A[p + 1]}, <b>smaller</b> than ${A[p]}: stop.` : "The row is over: stop."], { p, lines: [1] });
    push(2, [`Sườn lên: ${u}`, `The climb: ${u}`], [`${eq(U)}<b>${u}</b>, tính cả đỉnh.`, `${eq(U)}<b>${u}</b>, peak included.`], { p, su: true, lines: [2] });
    push(2, [`Sườn xuống: ${d}`, `The descent: ${d}`], [`${eq(D)}<b>${d}</b>, cũng tính cả đỉnh.`, `${eq(D)}<b>${d}</b>, peak included again.`], { p, su: true, sd: true, lines: [3] });
    end(answer < 0 ? [`${u} = ${d}: trả về <b>−1</b>.`, `${u} = ${d}: return <b>−1</b>.`] : answer ? [`${d} > ${u}: sườn xuống lớn hơn, trả về <b>1</b>.`, `${d} > ${u}: the descent is larger, return <b>1</b>.`] : [`${u} > ${d}: sườn lên lớn hơn, trả về <b>0</b>.`, `${u} > ${d}: the climb is larger, return <b>0</b>.`], ["Một lượt tìm đỉnh và cộng. Tổng có thể tới <b>10¹⁴</b>, cần số 64 bit.", "One pass to find the peak and add. Sums reach <b>10¹⁴</b>, so use 64-bit numbers."], ["Dãy tăng rồi giảm: <b>tìm đỉnh trước</b>, mọi việc sau đó dễ hẳn.", "A row that rises then falls: <b>find the peak first</b> and the rest is easy."], { p, su: true, sd: true, lines: [4] });
    return { answer, steps, A, u, d };
  },

  draw(st, g, { A, u, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y = 6; bars("a", A, 140, (v, i) => (st.cur != null ? (i === st.cur ? "g3!" : i < st.cur ? "g0" : "") : st.p != null && (st.su || st.sides) ? (i === st.p ? "g3!" : i < st.p ? "g0" : !st.sd && !st.sides ? "" : "g1") : i === st.p ? "g3!" : "g0"), { idx: true, max: 50 });
    note("n", st.p != null || st.cur != null ? ["xanh: sườn lên; tím: đỉnh; cam: sườn xuống", "blue: climb; purple: peak; orange: descent"] : ["mỗi cột là một số", "each column is a number"], { size: 13 });
    const L = []; if (st.su) L.push([`lên: ${u}`, `up: ${u}`]); if (st.sd) L.push([`xuống: ${d}`, `down: ${d}`]); if (L.length) chips("s", L, (v, i) => (i ? "g1" : "g0") + (st.done && (i ? d > u : u > d) ? "!" : "")); if (st.done) { const a = String(answer).replace("-", "−"); ans([`đáp án ${a}`, `answer ${a}`]); }
    g.text("floor", 0, y, "");
  },
};
