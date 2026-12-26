const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1464, Maximum Product of Two Elements in an Array. Every value is at least 1, so both factors are never negative and the product grows with each of them. The two largest values win. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 7 numbers from 1 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 4, 5]] },
    ex1: { name: ["Chỉ toàn số 1", "Only ones"], input: [[1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 12))];
  },
  code: [
    "first = second = 0",
    "for x in nums:",
    "    if x > first:",
    "        first, second = x, first",
    "    elif x > second:",
    "        second = x",
    "return (first - 1) * (second - 1)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 9 && Math.max(...A) <= 40; let a = 0, b = 0, ia = -1, ib = -1, wa = 0, wb = 0; const S = [];
    A.forEach((x, i) => { const o = [a, b]; let k = 0; if (x > a) { b = a; ib = ia; a = x; ia = i; k = 1; } else if (x > b) { b = x; ib = i; k = 2; } if (x > wa) wa = x; else if (x > wb) wb = x; S.push({ i, x, a, b, ia, ib, k, o }); });
    const answer = (a - 1) * (b - 1); { let m = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) m = Math.max(m, (A[i] - 1) * (A[j] - 1)); if (m !== answer) throw new Error("differs from trying every pair"); }
    const bad = wb !== b, wv = (wa - 1) * (wb - 1), N = (v, f) => f(v).replace("-", "−");
    push(0, ["Tích lớn nhất của hai số, sau khi trừ 1", "The largest product, after taking 1 off each"], ["Chọn hai vị trí khác nhau để <b>(số thứ nhất − 1) × (số thứ hai − 1)</b> lớn nhất.", "Pick two different places so that <b>(first − 1) × (second − 1)</b> is as large as possible."]);
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], [`(${num(a)} − 1) × (${num(b)} − 1) = <b>${num(answer)}</b>.`, `(${numE(a)} − 1) × (${numE(b)} − 1) = <b>${numE(answer)}</b>.`], { a, b, ia, ib });
    push(1, ["Có số lớn nhất mới thì thay luôn?", "A new largest just replaces the old one?"], bad ? [`Số lớn nhất cũ bị <b>vứt đi</b>. Cuối cùng còn ${num(wa)} và ${num(wb)}, ra <b>${N(wv, num)}</b> thay vì ${num(answer)}.`, `The old largest is <b>thrown away</b>. What is left is ${numE(wa)} and ${numE(wb)}, giving <b>${N(wv, numE)}</b>, not ${numE(answer)}.`] : ["Ở đây tình cờ đúng. Với 3, 4, 5, 2 thì hỏng: số 4 bị vứt đi khi gặp 5.", "It happens to work here. With 3, 4, 5, 2 it fails: 4 is thrown away when 5 comes."], bad ? { a: wa, b: wb, ia: A.indexOf(wa), ib: wb ? A.lastIndexOf(wb) : -1, bad: true } : {});
    push(1, ["Số lớn nhất cũ tụt xuống hạng nhì", "The old largest drops to second"], ["Mọi số đều từ 1 trở lên nên hai thừa số không âm: <b>càng lớn càng tốt</b>. Chỉ cần giữ hai số lớn nhất.", "All numbers are at least 1, so neither factor is negative: <b>bigger is better</b>. Just keep the two largest."]);
    if (toy) { push(2, ["Bắt đầu với hai chỗ trống", "Start with two empty places"], ["Cả hai đều là 0.", "Both are 0."], { a: 0, b: 0, ia: -1, ib: -1, lines: [0] });
      S.forEach((e) => push(2, e.k === 1 ? [`${num(e.x)} > ${num(e.o[0])}: lên hạng nhất`, `${numE(e.x)} > ${numE(e.o[0])}: takes first place`] : e.k === 2 ? [`${num(e.x)} > ${num(e.o[1])}: vào hạng nhì`, `${numE(e.x)} > ${numE(e.o[1])}: takes second place`] : [`${num(e.x)} không lớn hơn ai`, `${numE(e.x)} beats neither`], e.k === 1 ? (e.o[0] ? [`Số ${num(e.o[0])} cũ tụt xuống hạng nhì.`, `The old ${numE(e.o[0])} drops to second.`] : ["Chỗ trống đầu tiên được lấp.", "The first place is filled."]) : e.k === 2 ? [`Hạng nhất vẫn là ${num(e.a)}.`, `First is still ${numE(e.a)}.`] : ["Bỏ qua.", "Skip it."], { ...e, now: e.i, lines: e.k === 1 ? [1, 2, 3] : e.k === 2 ? [1, 2, 4, 5] : [1, 2, 4] })); push(2, [`Nhân: ${num(a - 1)} × ${num(b - 1)}`, `Multiply: ${numE(a - 1)} × ${numE(b - 1)}`], ["Trừ 1 mỗi số rồi nhân.", "Take 1 off each, then multiply."], { a, b, ia, ib, lines: [6] }); }
    else push(2, ["Đi qua từng số, giữ hai số lớn nhất", "Go through, keeping the two largest"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [1, 2, 3, 4, 5] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Một lượt, nhớ hai số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ. Sắp xếp thì O(n log n).", "One pass, two numbers kept: <b>O(n)</b> time, <b>O(1)</b> memory. Sorting takes O(n log n)."], ["Cần vài số lớn nhất? <b>Giữ hạng</b> trong một lượt, không cần sắp xếp. Có số âm thì phải xét cả hai số nhỏ nhất, như bài 628.", "Need the few largest? <b>Keep a podium</b> in one pass, no sorting. With negatives, the two smallest matter too, as in problem 628."], { a, b, ia, ib });
    return { answer, steps, A, n, toy };
  },

  draw(st, g, { A, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(không tiện vẽ)", "(not practical to draw)"]); else {
      const R = cells("a", A, (v, i) => (st.bad && (i === st.ia || i === st.ib) ? "red" : i === st.ia ? "g2#" : i === st.ib ? "g3#" : i === st.now ? "g1#" : "g0"), { idx: false, h: 40, max: 52 });
      y += 14;
      if (st.a !== undefined) [["hạng nhất", "first", st.a, "g2"], ["hạng nhì", "second", st.b, "g3"]].forEach(([p, q, v, c], i) => { const X = W / 2 + (i ? 62 : -62); g.text("h" + i, X, y + 9, [p, q], { size: 13.5 }); g.box("p" + i, X, y + 40, 74, 38, { t: v, size: 19, bold: true, r: 7, ...look(st.bad ? "red" : v ? c : "line~") }); });
      y += 68;
    }
    if (st.done) ans(answer.toLocaleString("en-US").replace(/,/g, " "));
    g.text("floor", 0, y, "");
  },
};
