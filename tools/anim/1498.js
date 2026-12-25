const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1498, Number of Subsequences That Satisfy the Given Sum Condition. Order does not matter, so sort first. Fix the smallest member, find how far right the largest may be, and every number in between is free to join or stay out. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 9, 3, 5], 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 6, 7], 9] },
    ex1: { name: ["Không chọn được gì", "Nothing fits"], input: [[10, 10], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12)), r(2, 20)];
  },
  code: [
    ["sắp xếp tăng dần,     trái = 0,     phải = n − 1,     đếm = 0", "sort,     left = 0,     right = n − 1,     count = 0"],
    ["lặp khi trái ≤ phải:", "while left ≤ right:"],
    ["    a[trái] + a[phải] ≤ target:", "    a[left] + a[right] ≤ target:"],
    ["        đếm + 2^(phải − trái),     trái + 1", "        count + 2^(right − left),     left + 1"],
    ["    ngược lại:     phải − 1", "    otherwise:     right − 1"],
    ["trả về đếm mod 1.000.000.007", "return count mod 1,000,000,007"],
  ],

  record([A, tg]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, o = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), V = o.map((i) => A[i]), MD = 1000000007, pw = [1], T = [], sm = n <= 9; for (let i = 1; i < n; i++) pw.push((pw[i - 1] * 2) % MD); let l = 0, h = n - 1, answer = 0; while (l <= h) { const ok = V[l] + V[h] <= tg, add = ok ? pw[h - l] : 0; answer = (answer + add) % MD; if (sm) T.push({ l, h, ok, add, c: answer }); if (ok) l++; else h--; } const all = n <= 30 ? 2 ** n - 1 : 0, id = A.map((_, i) => i), sup = (k) => `2<sup>${k}</sup>`;
    push(0, ["Nhỏ nhất + lớn nhất không quá target", "Smallest + largest within the target"], [`Chọn vài số trong mảng (ít nhất một). Có mấy cách chọn mà <b>số nhỏ nhất + số lớn nhất ≤ ${num(tg)}</b>?`, `Pick some of the numbers (at least one). How many picks have <b>smallest + largest ≤ ${numE(tg)}</b>?`], { o: id });
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} pick${es(answer)}`], all ? [`Trong tất cả ${num(all)} cách chọn.`, `Out of all ${numE(all)} possible pick${es(all)}.`] : ["Đã lấy dư theo 1.000.000.007.", "Taken mod 1,000,000,007."], { o: id });
    push(1, ["Thử mọi cách chọn?", "Try every pick?"], [`Mỗi số lấy hoặc bỏ nên có 2<sup>n</sup> cách. Chỉ 40 số đã hơn <b>1.000 tỉ</b>.`, `Each number is in or out, so 2<sup>n</sup> picks. Just 40 numbers give over <b>1 trillion</b>.`], { o: id });
    push(2, ["Sắp xếp, rồi chọn số nhỏ nhất trước", "Sort, then choose the smallest first"], ["Chỉ số nhỏ nhất và lớn nhất là quan trọng, nên <b>sắp xếp không đổi đáp án</b>. Mọi số nằm giữa muốn lấy hay bỏ đều được.", "Only the smallest and largest matter, so <b>sorting changes nothing</b>. Every number in between is free to be in or out."], { o, l: 0, h: n - 1, c: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`${V[t.l]} + ${V[t.h]} = ${V[t.l] + V[t.h]} ≤ ${num(tg)}: thêm ${t.add}`, `${V[t.l]} + ${V[t.h]} = ${V[t.l] + V[t.h]} ≤ ${numE(tg)}: add ${t.add}`] : [`${V[t.l]} + ${V[t.h]} = ${V[t.l] + V[t.h]} > ${num(tg)}`, `${V[t.l]} + ${V[t.h]} = ${V[t.l] + V[t.h]} > ${numE(tg)}`], t.ok ? (t.h > t.l ? [`Lấy ${V[t.l]} làm số nhỏ nhất. ${t.h - t.l} số sau nó mỗi số lấy hoặc bỏ: ${sup(t.h - t.l)} = <b>${t.add}</b> cách. Xong với ${V[t.l]}.`, `Take ${V[t.l]} as the smallest. The ${t.h - t.l} after it can each be in or out: ${sup(t.h - t.l)} = <b>${t.add}</b>. Done with ${V[t.l]}.`] : [`Chỉ còn một cách: lấy riêng ${V[t.l]}.`, `Only one way: ${V[t.l]} on its own.`]) : [t.h > t.l ? `Đi với số nhỏ nhất còn lại mà đã quá, nên ${V[t.h]} <b>không dùng được nữa</b>.` : "Đến chính nó cũng quá, dừng.", t.h > t.l ? `Too much even with the smallest left, so ${V[t.h]} is <b>out for good</b>.` : "Too much even with itself, stop."], { o, ...t, lines: t.ok ? [1, 2, 3] : [1, 4] })); else push(2, ["Hai đầu tiến lại gần nhau", "Two ends move toward each other"], ["Mỗi bước bỏ đi một số ở một đầu.", "Each step gives up one number at one end."], { o, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> pick${es(answer)}.`], ["Sắp xếp: <b>O(n log n)</b>. Hai con trỏ: O(n).", "Sorting: <b>O(n log n)</b>. Two pointers: O(n)."], ["Đếm tập con theo nhỏ nhất và lớn nhất? <b>Cố định số nhỏ nhất</b>, phần giữa tự do là luỹ thừa của 2.", "Counting subsets by smallest and largest? <b>Fix the smallest</b>; the free middle gives a power of 2."], { o, c: answer, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(48, (W - 24) / n), x0 = W / 2 - (n * u) / 2, X = (p) => x0 + (p + 0.5) * u, y0 = y + 24, on = st.l != null; st.o.forEach((i, p) => { const ed = on && (p === st.l || p === st.h), mid = on && p > st.l && p <= st.h, out1 = on && (p < st.l || p > st.h); g.box("a" + i, X(p), y0, u - 6, 38, { t: String(A[i]), size: 17, bold: true, r: 7, c: !on ? "g0" : out1 ? "line" : st.ok === false && p === st.h ? "red" : p === st.l ? "g2" : mid && st.ok ? "g1" : "g0", fill: out1 ? "pane" : "tint", dim: out1, on: ed && st.ok != null }); }); y = y0 + 26; if (on) { const yl = y + 8; if (st.l === st.h) g.text("pl", X(st.l), yl, ["trái, phải", "left, right"], { size: 13.5, bold: true, c: "soft" }); else { const near = st.h - st.l === 1 && u < 40; g.text("pl", X(st.l) - (near ? 8 : 0), yl, ["trái", "left"], { size: 13.5, bold: true, c: "g2" }); g.text("ph", X(st.h) + (near ? 8 : 0), yl, ["phải", "right"], { size: 13.5, bold: true, c: st.ok === false ? "red" : "g0" }); } if (st.ok) for (let p = st.l + 1; p <= st.h; p++) g.text("f" + p, X(p), yl + 18, "×2", { size: 14, bold: true, c: "g1" }); } y += 32; if (st.c != null) chips("sc", [g.t(["đếm: ", "count: "]) + st.c], () => "g2", { size: 15.5, h: 32 }); }
    if (st.done) ans([`${out} cách`, outE]);
    g.text("floor", 0, y, "");
  },
};
