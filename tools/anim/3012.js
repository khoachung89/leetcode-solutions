const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3012, Minimize Length of Array Using Operations. The smallest number m beats everything, since m % big = m. If some number is not a multiple of m, a remainder even smaller than m appears and eats all the rest. Otherwise the copies of m can only cancel in pairs. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 8, 6, 4, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 5, 5, 10, 5]] },
    ex1: { name: ["Mọi số bằng nhau", "All numbers equal"], input: [[3, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5); return [arr(r(2, 7), () => (r(1, 6) === 1 ? r(m, 12) : m * r(1, 3)))];
  },
  code: [
    ["m = số nhỏ nhất", "m = smallest number"],
    ["có số v không chia hết cho m:", "some v is not a multiple of m:"],
    ["    v mod m là số dương nhỏ hơn m,     nó nuốt hết các số khác:   trả về 1", "    v mod m is positive and below m,     it eats all the others:   return 1"],
    ["không có:   các bản m nuốt mọi số lớn hơn,     rồi m mod m = 0 theo từng cặp", "otherwise:   copies of m eat the larger ones,     then m mod m = 0 pair by pair"],
    ["    trả về ⌈số bản m / 2⌉", "    return ⌈copies of m / 2⌉"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 10000), m = A.reduce((a, b) => Math.min(a, b), Infinity), c = A.filter((v) => v === m).length, bad = A.findIndex((v) => v % m), answer = bad >= 0 ? 1 : Math.ceil(c / 2), T = []; if (sm) { let L = [...A]; const op = (p, q, k) => { const v = L[p] % L[q], N = L.filter((_, i) => i !== p && i !== q); T.push({ L: [...L], p, q, a: L[p], b: L[q], v, k, N: [...N, v] }); L = [...N, v]; }; if (bad >= 0) { op(bad, L.indexOf(m), "new"); while (L.length > 1) op(L.length - 1, L.findIndex((v, i) => i < L.length - 1), "eat"); } else { for (;;) { const q = L.findIndex((v) => v > m); if (q < 0) break; op(L.indexOf(m), q, "eat"); } for (;;) { const p = L.indexOf(m), q = L.indexOf(m, p + 1); if (q < 0) break; op(p, q, "zero"); } } }
    const F = T.length ? T.at(-1).N : A;
    push(0, ["Thay hai số bằng số dư của chúng", "Replace two numbers by a remainder"], ["Chọn hai số dương p, q: xóa cả hai, thêm <b>p mod q</b>. Số 0 không dùng được nữa. Làm mảng <b>ngắn nhất</b>.", "Pick positive p and q: remove both, add <b>p mod q</b>. A 0 can no longer be used. Make the array <b>shortest</b>."], {});
    push(0, [`Ngắn nhất còn ${num(answer)} số`, `The shortest has ${numE(answer)} number${es(answer)}`], [`Từ ${num(n)} số ban đầu.`, `Starting from ${numE(n)}.`], { FF: sm ? F : null });
    push(1, ["Thử mọi thứ tự ghép?", "Try every order of pairing?"], ["Số khả năng <b>bùng nổ</b>. Hãy nhìn vào số nhỏ nhất.", "The choices <b>explode</b>. Look at the smallest number instead."], {});
    push(2, [`Số nhỏ nhất m = ${num(m)} rất mạnh`, `The smallest, m = ${numE(m)}, is strong`], ["Với số lớn hơn: <b>m mod lớn = m</b>. Số lớn biến mất, m vẫn còn.", "Against a larger one: <b>m mod large = m</b>. The large one is gone, m stays."], { mn: true, lines: [0] });
    push(2, bad >= 0 ? [`${num(A[bad])} không chia hết cho ${num(m)}`, `${numE(A[bad])} is not a multiple of ${numE(m)}`] : [`Mọi số đều là bội của ${num(m)}`, `All are multiples of ${numE(m)}`], bad >= 0 ? [`Tạo được <b>${num(A[bad] % m)}</b>, nhỏ hơn mọi số. Nó sẽ nuốt hết.`, `That makes <b>${numE(A[bad] % m)}</b>, smaller than all. It will eat the rest.`] : ["Số dư nào cũng là bội của m: <b>không thể</b> có số dương nhỏ hơn m.", "Every remainder is a multiple of m too: nothing positive <b>below m</b> can appear."], { mn: true, bd: bad, lines: bad >= 0 ? [1, 2] : [1, 3] });
    T.forEach((t) => push(2, [`${t.a} mod ${t.b} = ${t.v}`, `${t.a} mod ${t.b} = ${t.v}`], t.k === "new" ? [`Có số mới <b>${t.v}</b>, nhỏ nhất.`, `A new smallest number, <b>${t.v}</b>.`] : t.k === "eat" ? [`${t.b} biến mất, <b>${t.a}</b> vẫn còn.`, `${t.b} is gone, <b>${t.a}</b> stays.`] : ["Hai bản m thành <b>0</b>, và 0 nằm lại mãi.", "Two copies of m become <b>0</b>, which stays forever."], { ...t, lines: t.k === "zero" ? [3, 4] : bad >= 0 ? [2] : [3] })); if (!sm) push(2, ["Không cần mô phỏng", "No simulation needed"], bad >= 0 ? ["Số dư nhỏ hơn m nuốt hết.", "The remainder below m eats everything."] : [`Có ${num(c)} bản m, ghép đôi.`, `There ${c === 1 ? "is" : "are"} ${numE(c)} cop${c === 1 ? "y" : "ies"} of m, paired up.`], { lines: bad >= 0 ? [2] : [3, 4] });
    end(bad >= 0 ? ["Chỉ còn <b>1</b> số.", "Only <b>1</b> number is left."] : [`⌈${num(c)} / 2⌉ = <b>${num(answer)}</b> số.`, `⌈${numE(c)} / 2⌉ = <b>${numE(answer)}</b> number${es(answer)}.`], ["Tìm m và kiểm tra chia hết: <b>O(n)</b>.", "Find m and test divisibility: <b>O(n)</b>."], ["Nhiều thao tác rắc rối? Tìm phần tử <b>mạnh nhất</b> và thứ nó <b>không thể</b> tạo ra.", "A messy process? Find the <b>strongest</b> element and what can <b>never</b> appear."], { FF: sm ? F : null, lines: bad >= 0 ? [2] : [4] });
    return { answer, steps, A, sm, m, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, sm, m, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { if (st.L) { note("ln", ["trước:", "before:"], { size: 13 }); cells("a", st.L, (_, i) => (i === st.p ? "g0!" : i === st.q ? "red!" : ""), { idx: false, max: 48 }); chips("e", [`${st.a} mod ${st.b} = ${st.v}`], () => "g3", { size: 16 }); note("nn", ["sau:", "after:"], { size: 13 }); cells("n", st.N, (_, i) => (i === st.N.length - 1 ? "g3!" : ""), { idx: false, max: 48 }); } else { cells("a", A, (v, i) => (st.mn ? (i === st.bd ? "red!" : v === m ? "g0!" : "") : ""), { idx: false, max: 48 }); if (st.FF) { note("fn", ["sau mọi thao tác:", "after all operations:"], { size: 13 }); cells("f", st.FF, () => "g2!", { idx: false, max: 48 }); } } }
    if (st.done) ans([`còn ${out} số`, `${outE} ${one ? "number" : "numbers"} left`]);
    g.text("floor", 0, y, "");
  },
};
