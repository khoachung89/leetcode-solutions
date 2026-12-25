const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3371, Identify the Largest Outlier in an Array. Guess the outlier and the rest must add up to exactly twice the sum element, because it holds the special numbers plus their sum. So each guess forces one value, and a count table says whether it is there. Viewers play, pause, step or scrub, switch language, change speed and try random valid arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 7, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-2, -1, -3, -6, 4]] },
    ex1: { name: ["Hai số bằng nhau", "Two equal numbers"], input: [[1, 1, 1, 1, 1, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(2, 4), () => r(-4, 6)), a = [...s, s.reduce((p, q) => p + q, 0), r(-6, 12)]; for (let i = a.length - 1; i; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    ["tổng = tổng cả mảng,     đếm số lần của mỗi giá trị", "total = sum of the array,     count each value"],
    ["với mỗi giá trị x,   đoán x là ngoại lai:", "for each value x,   guess that x is the outlier:"],
    ["    còn lại = tổng − x          (= số đặc biệt + tổng của chúng = 2 × s)", "    rest = total − x          (= specials + their sum = 2 × s)"],
    ["    còn lại là số lẻ:   sai", "    rest is odd:   wrong"],
    ["    s = còn lại ÷ 2   phải có trong mảng          (nếu s = x thì cần 2 lần)", "    s = rest ÷ 2   must be in the array          (twice if s = x)"],
    ["    đúng:   tốt nhất = max(tốt nhất, x)", "    yes:   best = max(best, x)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.reduce((a, b) => a + b, 0), C = new Map(); A.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); let answer = null, bs = null; const sm = n <= 9 && A.every((v) => Math.abs(v) < 1000), T = []; for (const x of C.keys()) { const t = S - x, odd = Math.abs(t) % 2 === 1, s = odd ? null : t / 2, ok = !odd && (C.get(s) || 0) >= (s === x ? 2 : 1), w = ok && (answer === null || x > answer); if (w) { answer = x; bs = s; } if (sm) T.push({ x, t, odd, s, ok, w, b: answer }); } const xi = A.indexOf(answer), si = A.findIndex((v, i) => v === bs && i !== xi), par = (v, f) => (v < 0 ? `(${f(v)})` : f(v));
    push(0, ["Tìm ngoại lai lớn nhất", "Find the largest outlier"], ["Mảng gồm các <b>số đặc biệt</b>, một số bằng <b>tổng</b> của chúng, và một số <b>ngoại lai</b>.", "The array holds <b>special numbers</b>, one number equal to <b>their sum</b>, and one <b>outlier</b>."], {});
    push(0, [`Ngoại lai lớn nhất: ${num(answer)}`, `The largest outlier: ${numE(answer)}`], [`Các số đặc biệt cộng lại đúng bằng <b>${num(bs)}</b>, cũng có trong mảng.`, `The special numbers add up to exactly <b>${numE(bs)}</b>, which is there too.`], { xi, si, role: true });
    push(1, ["Thử mọi cặp ngoại lai và tổng?", "Try every pair of outlier and sum?"], ["<b>n²</b> cặp, quá nhiều khi mảng dài.", "<b>n²</b> pairs, too many for a long array."], {});
    push(1, ["Số lớn nhất là ngoại lai?", "Is the largest number the outlier?"], ["Không hẳn, số lớn nhất có thể chính là <b>tổng</b>.", "Not always; the largest may be <b>the sum</b> itself."], {});
    push(2, ["Đoán x thì tổng bị ép theo", "Guessing x forces the sum"], [`Cả mảng cộng lại được ${num(S)}. Bỏ x ra, phần còn lại là số đặc biệt + tổng của chúng = <b>2 × s</b>.`, `The whole array adds to ${numE(S)}. Without x, what is left is specials + their sum = <b>2 × s</b>.`], { S, lines: [0, 1, 2] });
    T.forEach((t) => { const i = A.indexOf(t.x); push(2, [`Đoán ngoại lai là ${num(t.x)}: ${t.ok ? "được" : "sai"}`, `Guess ${numE(t.x)} as the outlier: ${t.ok ? "yes" : "no"}`], t.odd ? [`${num(S)} − ${par(t.x, num)} = ${num(t.t)} là <b>số lẻ</b>, không chia đôi được.`, `${numE(S)} − ${par(t.x, numE)} = ${numE(t.t)} is <b>odd</b>, so it cannot be halved.`] : [`(${num(S)} − ${par(t.x, num)}) ÷ 2 = <b>${num(t.s)}</b>${t.ok ? `, có trong mảng.${t.w ? " Lớn nhất tới giờ." : ""}` : t.s === t.x ? ", chính là nó mà chỉ có một lần." : ", không có trong mảng."}`, `(${numE(S)} − ${par(t.x, numE)}) ÷ 2 = <b>${numE(t.s)}</b>${t.ok ? `, which is there.${t.w ? " The largest so far." : ""}` : t.s === t.x ? ", itself, and it appears just once." : ", which is not there."}`], { S, xi: i, si: t.ok ? A.findIndex((v, j) => v === t.s && j !== i) : -1, x: t.x, t: t.t, s: t.s, ok: t.ok, b: t.b, lines: t.odd ? [1, 2, 3] : t.ok ? [1, 2, 4, 5] : [1, 2, 4] }); }); if (!sm) push(2, ["Đoán từng giá trị", "Guess each value"], ["Mỗi lần tra bảng đếm một lần.", "One lookup in the count table each time."], { lines: [1, 2, 3, 4, 5] });
    end([`Ngoại lai lớn nhất: <b>${num(answer)}</b>.`, `The largest outlier: <b>${numE(answer)}</b>.`], ["Đếm một lượt, đoán một lượt: <b>O(n)</b>.", "One pass to count, one to guess: <b>O(n)</b>."], ["Phải chọn hai thứ? Đoán một thứ, xem <b>thứ kia có bị ép</b> không.", "Two things to choose? Guess one and see whether <b>the other is forced</b>."], { xi, si, role: true, lines: [6] });
    return { answer, steps, A, sm };
  },

  draw(st, g, { A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const M = (v) => String(v).replace("-", "−"); cells("a", A.map(M), (_, i) => (i === st.xi ? (st.ok === false ? "red!" : "g1!") : i === st.si ? "g2!" : st.role || st.ok ? "g0" : ""), { idx: false, max: 46, h: 38 });
    if (st.role || st.x != null) note("n", ["cam/đỏ: ngoại lai; xanh lá: tổng", "orange/red: outlier; green: sum"], { size: 13 }); if (st.role) note("n0", ["xanh dương: số đặc biệt", "blue: special numbers"], { size: 13 }); if (st.S != null) chips("t", [[`cả mảng: ${M(st.S)}`, `total: ${M(st.S)}`], ...(st.t != null ? [[`bỏ x: ${M(st.t)}`, `without x: ${M(st.t)}`]] : []), ...(st.s != null ? [[`s: ${M(st.s)}`, `s: ${M(st.s)}`]] : [])], (_, i) => (i === 2 ? (st.ok ? "g2!" : "red!") : i === 1 && st.s == null ? "red!" : ""), { size: 14 }); if (st.x != null) note("bb", st.b == null ? ["tốt nhất tới giờ: chưa có", "best so far: none"] : [`tốt nhất tới giờ: ${M(st.b)}`, `best so far: ${M(st.b)}`], { bold: true }); }
    if (st.done) ans([String(answer).replace("-", "−"), String(answer).replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
