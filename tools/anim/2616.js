const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2616, Minimize the Maximum Difference of Pairs. Guess a limit and ask whether p pairs fit under it. After sorting, walk from the left and join two neighbours as soon as their gap is within the limit. If a limit works, larger ones do too, so halve the range. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 10, 1, 4, 17], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 1, 2, 7, 1, 3], 2] },
    ex1: { name: ["Phải ghép hết", "Everyone must pair up"], input: [[1, 3, 4, 6, 7, 10], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(3, 9), () => r(1, 25)); return [A, r(1, Math.floor(A.length / 2))];
  },
  code: [
    ["sắp A tăng dần,     thấp = 0,     cao = A lớn nhất − A nhỏ nhất", "sort A,     low = 0,     high = largest A − smallest A"],
    ["chừng nào thấp < cao:", "while low < high:"],
    ["    d = giữa thấp và cao", "    d = halfway between low and high"],
    ["    đi từ trái:   A[i] − A[i − 1] ≤ d thì ghép và nhảy qua cả hai", "    from the left:   if A[i] − A[i − 1] ≤ d, pair them and jump past both"],
    ["    đủ p cặp:   cao = d;     không đủ:   thấp = d + 1", "    p pairs or more:   high = d;     fewer:   low = d + 1"],
    ["trả về thấp", "return low"],
  ],

  record([A, p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, sm = n <= 10, mk = (d) => { const P = []; let i = 1; while (i < n) { if (S[i] - S[i - 1] <= d) { P.push(i - 1); i += 2; } else i++; } return P; }; let lo = 0, hi = S[n - 1] - S[0]; const T = []; while (lo < hi) { const d = Math.floor((lo + hi) / 2), P = mk(d), ok = P.length >= p, o = [lo, hi]; if (ok) hi = d; else lo = d + 1; T.push({ d, P: sm ? P : [], c: P.length, ok, o, z: [lo, hi] }); } const answer = lo, best = mk(answer).slice(0, p); let gm = 0; { const L = [...S]; for (let q = 0; q < p && n <= 2000; q++) { let b = 1; for (let i = 1; i < L.length; i++) if (L[i] - L[i - 1] < L[b] - L[b - 1]) b = i; gm = Math.max(gm, L[b] - L[b - 1]); L.splice(b - 1, 2); } }
    push(0, [`Chọn ${num(p)} cặp chênh nhau ít nhất`, `Pick ${numE(p)} pair${es(p)} with small gaps`], ["Mỗi số dùng nhiều nhất một lần. Làm cho <b>độ chênh lớn nhất</b> trong các cặp là nhỏ nhất.", "Each number is used at most once. Make <b>the largest gap</b> among the pairs as small as possible."], { raw: true });
    push(0, [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], ["Trong dãy đã sắp, cặp tốt luôn là <b>hai số kề nhau</b>.", "In sorted order, good pairs are always <b>two neighbours</b>."], { P: sm ? best : [], fin: true });
    push(1, ["Cứ ghép cặp sát nhất trước?", "Take the closest pair first?"], gm > answer ? [`Ghép như vậy, độ chênh lớn nhất là <b>${num(gm)}</b>, tệ hơn ${num(answer)}.`, `That way the largest gap is <b>${numE(gm)}</b>, worse than ${numE(answer)}.`] : ["Ở đây không sao, nhưng có lúc nó <b>tách rời</b> hai số bên ngoài.", "Fine here, but it can <b>separate</b> the two numbers around it."], {});
    push(2, ["Đoán một ngưỡng d", "Guess a limit d"], ["Ngưỡng d được thì <b>mọi ngưỡng lớn hơn cũng được</b>. Vậy tìm nhị phân trên đáp án.", "If d works, <b>every larger limit works too</b>. So binary search on the answer."], { z: [0, S[n - 1] - S[0]], lines: [0] });
    if (T.length <= 7 && sm) T.forEach((t) => push(2, [`Ngưỡng ${t.d}: ghép được ${t.c} cặp`, `Limit ${t.d}: ${t.c} pair${es(t.c)}`], t.ok ? [`Đủ ${p}. Thử nhỏ hơn: khoảng [${t.z[0]}, ${t.z[1]}].`, `Enough for ${p}. Try smaller: range [${t.z[0]}, ${t.z[1]}].`] : [`Thiếu, cần ${p}. Phải lớn hơn: khoảng [${t.z[0]}, ${t.z[1]}].`, `Too few, ${p} needed. Go larger: range [${t.z[0]}, ${t.z[1]}].`], { ...t, lines: [2, 3, 4] })); else push(2, [`Thử ${T.length} ngưỡng`, `Try ${T.length} limit${es(T.length)}`], [`Còn lại <b>${num(answer)}</b>.`, `<b>${numE(answer)}</b> remains.`], { lines: [1, 2, 3, 4] });
    push(2, ["Vì sao ghép sớm là đúng?", "Why is pairing early right?"], ["Số bên trái chỉ còn ghép được với số kề nó. Bỏ qua để dành thì cũng <b>chỉ được một cặp</b>.", "The left number can only pair with its neighbour now. Skipping it still gives <b>just one pair</b>."], { P: sm ? best : [], fin: true, lines: [3] });
    end([`Độ chênh lớn nhất nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest possible largest gap: <b>${numE(answer)}</b>.`], ["Sắp xếp, rồi log V lần đi qua mảng: <b>O(n log n + n log V)</b>.", "Sort, then log V passes: <b>O(n log n + n log V)</b>."], ["\"Làm cho cái lớn nhất nhỏ nhất\"? <b>Đoán ngưỡng, kiểm tra, chia đôi</b>.", "\"Make the largest smallest\"? <b>Guess a limit, check, halve</b>."], { P: sm ? best : [], fin: true, lines: [5] });
    return { answer, steps, A, S, p, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, S, p, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm || S[n - 1] > 999) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 26; const top = y, P = st.P || [], inn = {}; P.forEach((i, q) => { inn[i] = q; inn[i + 1] = q; }); const c = st.fin || st.ok ? "g2" : "g1", V = st.raw ? A : S, C = cells("a", V, (_, i) => (i in inn ? c + "!" : st.d != null ? "-" : ""), { max: 44, idx: false }); P.forEach((i) => { g.line("p" + i, C.X(i), top - 2, C.X(i + 1), top - 2, { c, w: 3, bend: 11 }); g.text("t" + i, (C.X(i) + C.X(i + 1)) / 2, top - 20, String(S[i + 1] - S[i]), { size: 13, c, bold: true }); }); note("n", st.raw ? ["mảng ban đầu", "the given array"] : ["đã sắp xếp, số trên cầu: độ chênh", "sorted; number on a bridge: the gap"], { size: 12.5 }); if (st.d != null) chips("z", [[`ngưỡng: ${st.d}`, `limit: ${st.d}`], [`${st.c} cặp, cần ${p}`, `${st.c} of ${p} pairs`], st.o ? [`khoảng: ${st.o[0]} … ${st.o[1]}`, `range: ${st.o[0]} … ${st.o[1]}`] : ""], (_, i) => ["g3", st.ok ? "g2!" : "red!", ""][i], { size: 13 }); else if (st.z) chips("z", [[`khoảng: ${st.z[0]} … ${st.z[1]}`, `range: ${st.z[0]} … ${st.z[1]}`]], () => "", { size: 13 }); }
    if (st.done) ans([`chênh ${out}`, `gap ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
