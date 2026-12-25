const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2845, Count of Interesting Subarrays. Replace every number by marked or not, and keep a running count modulo m at each border. Two borders make a good subarray when their counts differ by k, so each border asks how many earlier borders hold the needed value. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small modulus.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 5, 7, 4, 1], 2, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 9, 6], 3, 0] },
    ex1: { name: ["Modulo lớn hơn số phần tử", "Modulus larger than the array"], input: [[7, 8, 9], 10, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4); return [arr(r(3, 8), () => r(1, 9)), m, r(0, m - 1)];
  },
  code: [
    ["đếm = {0: 1},     p = 0,     tổng = 0", "seen = {0: 1},     p = 0,     total = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    x mod m = k:   p = (p + 1) mod m          (được đánh dấu)", "    x mod m = k:   p = (p + 1) mod m          (marked)"],
    ["    tổng += đếm[(p − k) mod m]", "    total += seen[(p − k) mod m]"],
    ["    đếm[p] += 1", "    seen[p] += 1"],
    ["trả về tổng", "return total"],
  ],

  record([A, m, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 1000), M = A.map((v) => v % m === k), H = new Map([[0, 1]]), P = [0], T = []; let p = 0, c = 0; A.forEach((v, i) => { if (M[i]) p = (p + 1) % m; const nd = (((p - k) % m) + m) % m, h = H.get(nd) || 0; c += h; if (sm) T.push({ i, p, nd, h, c }); H.set(p, (H.get(p) || 0) + 1); P.push(p); }); const answer = c, cnt = M.filter(Boolean).length;
    push(0, ["Đếm các đoạn thú vị", "Count the interesting subarrays"], [`Số được <b>đánh dấu</b> khi chia ${num(m)} dư ${num(k)}. Đoạn thú vị khi <b>số lượng</b> số đánh dấu cũng chia ${num(m)} dư ${num(k)}.`, `A number is <b>marked</b> when it leaves ${numE(k)} modulo ${numE(m)}. A subarray is good when its <b>count</b> of marked numbers also leaves ${numE(k)}.`], {});
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is 1" : `are ${numE(answer)}`}`], [`Có <b>${num(cnt)}</b> số được đánh dấu.`, `<b>${numE(cnt)}</b> number${es(cnt)} ${cnt === 1 ? "is" : "are"} marked.`], { mk: true });
    push(1, ["Thử mọi đoạn?", "Try every subarray?"], ["100.000 số có 5 tỉ đoạn: <b>O(n²)</b>.", "100,000 numbers give 5 billion subarrays: <b>O(n²)</b>."], { mk: true });
    push(2, ["Đếm cộng dồn ở mỗi ranh giới", "Running count at every border"], [`Số đánh dấu trong đoạn = <b>đếm ở cuối − đếm ở đầu</b>. Chỉ cần nhớ phần dư khi chia ${num(m)}.`, `Marked numbers inside = <b>count at the end − count at the start</b>. Only the value modulo ${numE(m)} matters.`], { mk: true, P: sm ? P : null, lines: [0, 2] });
    T.forEach((t) => push(2, [`Kết thúc ở ${A[t.i]}: thêm ${t.h} đoạn`, `Ending at ${A[t.i]}: ${t.h} more`], [`Đếm ở đây là ${t.p}, cần ranh giới trước có (${t.p} − ${k}) mod ${m} = <b>${t.nd}</b>: có <b>${t.h}</b>.`, `The count here is ${t.p}; an earlier border must hold (${t.p} − ${k}) mod ${m} = <b>${t.nd}</b>: <b>${t.h}</b> do${t.h === 1 ? "es" : ""}.`], { mk: true, P: P.slice(0, t.i + 2), ...t, on: true, lines: M[t.i] ? [1, 2, 3, 4] : [1, 3, 4] })); if (!sm) push(2, ["Hỏi bảng đếm ở mỗi số", "Ask the table at each number"], ["Bao nhiêu ranh giới trước có giá trị cần?", "How many earlier borders hold the needed value?"], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn thú vị.`, `<b>${numE(answer)}</b> interesting subarray${es(answer)}.`], ["Mỗi số một lần tra: <b>O(n)</b>.", "One lookup per number: <b>O(n)</b>."], ["Đếm đoạn theo điều kiện trên tổng? <b>Tổng cộng dồn + bảng đếm phần cần tìm</b>.", "Counting subarrays by a sum rule? <b>Prefix sums plus a table of the needed value</b>."], { mk: true, P: sm ? P : null, lines: [5] });
    return { answer, steps, A, m, k, M, sm, out: num(answer), outE: numE(answer), mv: num(m), mE: numE(m) };
  },

  draw(st, g, { A, m, k, M, sm, out, outE, mv, mE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const C = cells("a", A, (_, i) => (st.on && i > st.i ? (M[i] ? "g1-" : "-") : st.mk && M[i] ? "g1!" : ""), { max: 44, idx: false }); if (st.P) { y += 6; const yy = y + 22, w = Math.min(30, C.c - 6), bx = (i) => (i ? C.X(i - 1) + C.c / 2 : C.X(0) - C.c / 2); const cl = (x) => Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, x)); st.P.forEach((v, i) => { const last = st.on && i === st.i + 1, hit = st.on && !last && v === st.nd; g.line("t" + i, cl(bx(i)), yy - 14, cl(bx(i)), yy - 24, { c: "soft", w: 1.4 }); g.box("p" + i, cl(bx(i)), yy, w, 28, { t: String(v), size: 14, ...look(last ? "g3!" : hit ? "g2!" : "") }); }); y = yy + 20; note("nn", ["hàng dưới: số đánh dấu tính đến mỗi ranh giới", "lower row: marked numbers up to each border"], { size: 12.5 }); } }
    chips("z", [[`m = ${mv}`, `m = ${mE}`], `k = ${k}`, ...(st.on ? [[`cần: ${st.nd}`, `need: ${st.nd}`], [`tổng: ${st.c}`, `total: ${st.c}`]] : [])], (_, i) => ["soft", "soft", "g2", "g3"][i], { size: 13 });
    if (st.done) ans([`${out} đoạn`, `${outE} subarray${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
