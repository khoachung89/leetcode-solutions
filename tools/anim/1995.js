const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1995, Count Special Quadruplets. Rewrite a + b + c = d as a + b = d minus c and split at b. Moving b from right to left adds the differences of one new c at a time, and a table answers how many match each sum. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 1, 1, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 3, 5]] },
    ex1: { name: ["Không có bộ nào", "No quadruplet"], input: [[3, 3, 6, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 6), () => r(1, 4)); A.push(r(3, 9)); return [A];
  },
  code: [
    ["hiệu = bảng đếm rỗng,     tổng = 0", "diff = empty table of counts,     total = 0"],
    ["với b = n − 3 lùi về 1:", "for b = n − 3 down to 1:"],
    ["    c = b + 1", "    c = b + 1"],
    ["    với d > c: hiệu[nums[d] − nums[c]] += 1", "    for d > c: diff[nums[d] − nums[c]] += 1"],
    ["    với a < b: tổng += hiệu[nums[a] + nums[b]]", "    for a < b: total += diff[nums[a] + nums[b]]"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = new Map(), S = [], s = (x) => String(x).replace("-", "−"), snap = () => [...D].map(([v, c]) => [v, c]); let answer = 0;
    for (let b = n - 3; b >= 1; b--) { const c = b + 1, nw = []; for (let d = c + 1; d < n; d++) { const v = A[d] - A[c]; D.set(v, (D.get(v) || 0) + 1); nw.push(v); } if (n <= 9) S.push({ t: 0, b, c, nw, D: snap(), total: answer }); const Q = []; for (let a = 0; a < b; a++) { const h = D.get(A[a] + A[b]) || 0; answer += h; Q.push([A[a], A[b], h]); } if (n <= 9) S.push({ t: 1, b, c, Q, D: snap(), total: answer, add: Q.reduce((x, q) => x + q[2], 0) }); }
    let plain = 0, ex = null; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) if (A[a] + A[b] + A[c] === A[d]) { plain++; ex ||= [a, b, c, d]; } if (plain !== answer) throw new Error("recorded run differs from four loops");
    const all = n * (n - 1) * (n - 2) * (n - 3) / 24, none = { b: -1, D: [], total: 0 };
    push(0, ["Ba số trước cộng lại bằng số thứ tư", "Three numbers add up to a fourth"], ["Đếm các bộ vị trí a < b < c < d mà nums[a] + nums[b] + nums[c] = <b>nums[d]</b>. Số thứ tư phải đứng <b>sau cùng</b>.", "Count positions a < b < c < d with nums[a] + nums[b] + nums[c] = <b>nums[d]</b>. The fourth must come <b>last</b>."], none);
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], ex ? [`Một bộ: ${A[ex[0]]} + ${A[ex[1]]} + ${A[ex[2]]} = <b>${A[ex[3]]}</b>.`, `One of them: ${A[ex[0]]} + ${A[ex[1]]} + ${A[ex[2]]} = <b>${A[ex[3]]}</b>.`] : ["Không bộ nào thỏa cả tổng lẫn thứ tự.", "No choice satisfies both the sum and the order."], { ...none, ex });
    push(1, ["Bốn vòng lặp lồng nhau?", "Four nested loops?"], [`Ở đây phải thử <b>${num(all)}</b> bộ. Với 50 số là <b>230.300</b> bộ; gấp đôi độ dài thì gấp khoảng 16 lần.`, `Here that means trying <b>${numE(all)}</b> choice${es(all)}. With 50 numbers it is <b>230,300</b>; twice the length costs about 16 times more.`], none);
    push(1, ["Chuyển vế: a + b = d − c", "Move one term: a + b = d − c"], ["Bên trái chỉ dính tới các vị trí <b>đến b</b>, bên phải chỉ dính tới các vị trí <b>sau b</b>. Đếm sẵn các hiệu d − c trong bảng rồi tra.", "The left side uses only positions <b>up to b</b>, the right side only positions <b>after b</b>. Count the differences d − c in a table, then look up."], { ...none, eq: 1 });
    for (const q of S) { const bv = A[q.b], cv = A[q.c]; push(2, q.t ? (q.add ? [`Tra bảng: thêm ${q.add} bộ`, `Look up: ${q.add} more`] : ["Tra bảng: không khớp", "Look up: no match"]) : [`b ở ô ${q.b}: thêm hiệu của c ở ô ${q.c}`, `b at index ${q.b}: add the differences of c at ${q.c}`], q.t ? [`Với mỗi a trước b, tính a + ${bv} rồi xem bảng có <b>bao nhiêu</b> hiệu bằng thế.`, `For each a before b, take a + ${bv} and see <b>how many</b> differences equal it.`] : [`Trừ ${cv} khỏi mỗi số đứng sau c: ${q.nw.map((v) => `<b>${s(v)}</b>`).join(", ")}. ${q.b === n - 3 ? "Bảng có những hiệu đầu tiên." : "Các hiệu cũ vẫn dùng được."}`, `Subtract ${cv} from each number after c: ${q.nw.map((v) => `<b>${s(v)}</b>`).join(", ")}. ${q.b === n - 3 ? "These are the first in the table." : "The earlier differences stay valid."}`], { ...q, g: 1, lines: q.t ? [4] : [1, 2, 3] }); }
    if (!S.length) push(2, ["Lùi b từ phải sang trái", "Move b from right to left"], [`Mỗi lần thêm hiệu của một c mới rồi tra bảng. Mảng có ${num(n)} số.`, `Each time, add the differences of one new c, then look up. The array has ${numE(n)} numbers.`], { ...none, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> bộ.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> such choice${es(answer)}.`], ["Mỗi b chỉ thêm một c mới và tra b lần: <b>O(n²)</b> thời gian, thay vì O(n⁴).", "Each b adds one new c and makes b lookups: <b>O(n²)</b> time instead of O(n⁴)."], ["Điều kiện có bốn phần? <b>Tách đôi</b> thành hai nửa, đếm sẵn một nửa bằng bảng băm. Họ hàng: 454, 4Sum II.", "A condition with four parts? <b>Split it</b> into two halves and count one half in a hash table. A relative: 454, 4Sum II."], { b: -1, D: snap(), total: answer, g: 1, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const now = st.b >= 0;
    cells("a", A.map(String), (v, i) => (st.ex ? (i === st.ex[3] ? "g2#" : st.ex.includes(i) ? "g2" : "soft-") : !now ? "g0" : i === st.b ? (st.t ? "g1#" : "g1") : st.t ? (i < st.b ? "g1" : "soft") : i === st.c ? "g3#" : i > st.c ? "g3" : "g0"), { max: 50 });
    if (st.eq) { y += 8; const q = (k, x, t, l) => g.box(k, x, y + 20, 116, 36, { t, size: 18, bold: true, r: 8, ...look(l) }); q("e1", W / 2 - 76, "a + b", "g1#"); g.text("e2", W / 2, y + 20, "=", { size: 22, bold: true, c: "ink" }); q("e3", W / 2 + 76, "d − c", "g3#"); g.text("e4", W / 2 - 76, y + 52, ["vị trí đến b", "up to b"], { size: 13 }); g.text("e5", W / 2 + 76, y + 52, ["vị trí sau b", "after b"], { size: 13 }); y += 66; }
    if (now) note("lg", st.t ? ["cam đậm: b, cam nhạt: các a", "solid orange: b, light orange: every a"] : ["cam: b, tím đậm: c, tím nhạt: các d", "orange: b, solid purple: c, light purple: every d"], { size: 13 });
    if (st.g && st.D.length) { y += 4; note("h", ["hiệu d − c và số lần có nó", "differences d − c and their counts"], { size: 13 }); const want = st.t ? st.Q.map((q) => q[0] + q[1]) : []; chips("d", st.D.map(([v, c]) => `${String(v).replace("-", "−")} × ${c}`), (t, i) => (st.t && want.includes(st.D[i][0]) ? "g2#" : now && !st.t && st.nw.includes(st.D[i][0]) ? "g3#" : "g3"), { min: 58 }); }
    if (st.t) { note("h2", ["a + b, và số hiệu bằng nó", "a + b, and how many differences equal it"], { size: 13 }); chips("q", st.Q.map(([a, b, h]) => `${a} + ${b} = ${a + b} → ${h}`), (t, i) => (st.Q[i][2] ? "g2" : "line"), { min: 106 }); }
    if (st.g && !st.done) note("t", [`tổng: ${st.total}`, `total: ${st.total}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
