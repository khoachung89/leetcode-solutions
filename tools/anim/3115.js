const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3115, Maximum Prime Difference. The widest gap between two primes always runs from the first prime to the last one. Walk in from both ends, test each number by trial division and stop at the first prime on each side. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[15, 8, 7, 4, 3, 10, 5, 21, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 9, 5, 3]] },
    ex1: { name: ["Chỉ có một số nguyên tố", "Only one prime"], input: [[4, 8, 2, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9), a = arr(n, () => [1, 4, 6, 8, 9, 15, 21, 25, 2, 3, 7, 11][r(0, 11)]); a[r(0, n - 1)] = 5; return [a];
  },
  code: [
    ["i = 0,     tiến tới khi số[i] là số nguyên tố", "i = 0,     move right until nums[i] is prime"],
    ["j = n − 1,     lùi tới khi số[j] là số nguyên tố", "j = n − 1,     move left until nums[j] is prime"],
    ["kiểm tra x:   x ≥ 2   và   không chia hết cho d nào có d² ≤ x", "testing x:   x ≥ 2   and   no d with d² ≤ x divides it"],
    ["trả về j − i", "return j − i"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, T = [], dv = (x) => { if (x < 2) return 1; for (let d = 2; d * d <= x; d++) if (x % d === 0) return d; return 0; }; let i = 0, j = n - 1; while (dv(A[i])) { if (sm) T.push({ s: 0, p: i, d: dv(A[i]), i: null, j: null }); i++; } if (sm) T.push({ s: 0, p: i, d: 0, i, j: null }); while (dv(A[j])) { if (sm) T.push({ s: 1, p: j, d: dv(A[j]), i, j: null }); j--; } if (sm) T.push({ s: 1, p: j, d: 0, i, j }); const answer = j - i, why = (x, d) => (x < 2 ? ["1 <b>không phải</b> số nguyên tố.", "1 is <b>not</b> a prime."] : d ? [`${x} chia hết cho <b>${d}</b>.`, `${x} is divisible by <b>${d}</b>.`] : [`Không số nào từ 2 tới √${x} chia hết nó. <b>Dừng ở đây</b>.`, `Nothing from 2 to √${x} divides it. <b>Stop here</b>.`]);
    push(0, ["Hai số nguyên tố xa nhau nhất", "The two primes furthest apart"], ["Tìm khoảng cách <b>vị trí</b> lớn nhất giữa hai số nguyên tố. Chỉ có một số thì đáp án là 0.", "Find the largest distance <b>in position</b> between two primes. With just one the answer is 0."], {});
    push(0, [`Xa nhất là ${num(answer)}`, `The furthest is ${numE(answer)}`], [`Từ vị trí ${num(i)} tới vị trí ${num(j)}.`, `From position ${numE(i)} to position ${numE(j)}.`], { i, j, all: true });
    push(1, ["Xét mọi cặp số nguyên tố?", "Look at every pair of primes?"], ["Có thể tới <b>O(n²)</b> cặp.", "There can be <b>O(n²)</b> pairs."], {});
    push(2, ["Chỉ cần số đầu và số cuối", "Just the first and the last"], ["j − i lớn nhất khi i <b>nhỏ nhất</b> và j <b>lớn nhất</b>. Đi vào từ hai đầu.", "j − i is largest when i is <b>smallest</b> and j is <b>largest</b>. Walk in from both ends."], { lines: [0, 1] });
    T.forEach((t) => push(2, [`${t.s ? "Từ phải" : "Từ trái"}: ${A[t.p]} ${t.d ? "không nguyên tố" : "là số nguyên tố"}`, `From the ${t.s ? "right" : "left"}: ${A[t.p]} is ${t.d ? "not prime" : "prime"}`], why(A[t.p], t.d), { ...t, lines: [t.s, 2] })); if (!sm) push(2, ["Đi vào từ hai đầu", "Walk in from both ends"], ["Dừng ở số nguyên tố đầu tiên mỗi bên.", "Stop at the first prime on each side."], { lines: [0, 1, 2] });
    end([`${num(j)} − ${num(i)} = <b>${num(answer)}</b>.`, `${numE(j)} − ${numE(i)} = <b>${numE(answer)}</b>.`], ["Mỗi số tối đa √V phép chia: <b>O(n × √V)</b>.", "At most √V divisions per number: <b>O(n × √V)</b>."], ["Cần hiệu lớn nhất? Lấy <b>đầu nhỏ nhất và cuối lớn nhất</b>, khỏi xét cặp.", "Want the largest difference? Take <b>the smallest start and the largest end</b>, no pairs."], { i, j, all: true, lines: [3] });
    return { answer, steps, A, n, sm };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { y += 26; const X = cells("a", A, (v, q) => (st.all ? (q === st.i || q === st.j ? "g2!" : q > st.i && q < st.j ? "g2" : "-") : st.p === q ? (st.d ? "red!" : "g2!") : q === st.i ? "g2!" : st.p != null && ((st.s === 0 && q < st.p) || (st.i != null && q < st.i) || (st.s === 1 && q > st.p)) ? "-" : ""), { max: 44, h: 36 }); if (st.all && st.i !== st.j) g.line("sp", X.X(st.i), X.y - 26, X.X(st.j), X.y - 26, { c: "g2", w: 3, arrow: true }); if (st.p != null) g.line("pt", X.X(st.p) + (st.s ? 24 : -24), X.y - 28, X.X(st.p), X.y - 21, { c: st.d ? "red" : "g2", w: 3, arrow: true }); if (st.p != null) { const x = A[st.p], L = []; for (let d = 2; d * d <= x; d++) { L.push(d); if (x % d === 0) break; } y += 2; note("n", [`thử chia ${x} cho:`, `try dividing ${x} by:`], { size: 13 }); if (L.length) chips("d", L.map((d) => `${d}`), (_, q) => (x % L[q] === 0 ? "red!" : "g2"), { size: 14, min: 32 }); else note("n0", x < 2 ? ["(1 bị loại ngay)", "(1 is out at once)"] : ["(không cần thử số nào)", "(nothing to try)"], { size: 13 }); } }
    if (st.done) ans([`cách ${answer}`, `distance ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
