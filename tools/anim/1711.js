const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1711, Count Good Meals. There are only 22 powers of two within reach. For each dish and each power, ask a table how many earlier dishes have exactly the missing value. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 5, 7, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 5, 7, 9]] },
    ex1: { name: ["Chỉ có một món", "A single dish"], input: [[5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 9))];
  },
  code: [
    ["đếm = bảng rỗng,     cặp = 0", "count = empty map,     pairs = 0"],
    ["với mỗi món x:", "for each dish x:"],
    ["    với mỗi lũy thừa p = 1, 2, 4, …, 2^21:", "    for each power p = 1, 2, 4, …, 2^21:"],
    ["        cặp + đếm[p − x]          (số món trước bù vừa đủ)", "        pairs + count[p − x]          (earlier dishes that fill the gap)"],
    ["    đếm[x] + 1          (ghi sau khi hỏi)", "    count[x] + 1          (store after asking)"],
    ["trả về cặp mod 1.000.000.007", "return pairs mod 1,000,000,007"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mx = Math.max(...A), sm = n <= 9 && mx <= 60, PW = []; for (let p = 1; p <= 2 * mx || p === 1; p *= 2) PW.push(p); const M = new Map(), T = []; let tot = 0; A.forEach((x, i) => { let add = 0; const q = []; for (let p = 1, e = 0; e < 22; e++, p *= 2) { const c = M.get(p - x) || 0; add += c; if (c && sm) q.push([p, p - x, c]); } tot += add; M.set(x, (M.get(x) || 0) + 1); if (sm) T.push({ i, x, add, q, tot, tb: [...M].map((z) => z.slice()), pr: A.slice(0, i).map((v, j) => (PW.includes(v + x) ? j : -1)).filter((j) => j >= 0) }); }); const answer = tot % 1000000007, ps = []; if (sm) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (PW.includes(A[i] + A[j])) ps.push([i, j]);
    push(0, ["Đếm cặp có tổng là lũy thừa của 2", "Count pairs summing to a power of 2"], ["Chọn hai món ở hai chỗ khác nhau. Có mấy cặp mà tổng là <b>1, 2, 4, 8, 16, …</b>?", "Pick two dishes at different places. How many pairs sum to <b>1, 2, 4, 8, 16, …</b>?"], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ps.length ? [`Ví dụ ${A[ps[0][0]]} + ${A[ps[0][1]]} = ${A[ps[0][0]] + A[ps[0][1]]}.`, `For example ${A[ps[0][0]]} + ${A[ps[0][1]]} = ${A[ps[0][0]] + A[ps[0][1]]}.`] : ["Đếm theo vị trí, số trùng tính riêng.", "Counted by position, equal values separately."], { ps });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Ở đây ${num((n * (n - 1)) / 2)} cặp, nhưng với 100.000 món là gần <b>5 tỉ</b>.`, `Here it is ${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)}, but with 100,000 dishes nearly <b>5 billion</b>.`], {});
    push(2, ["Hỏi số còn thiếu", "Ask for the missing value"], ["Đứng ở món x, bạn ghép phải bằng <b>p − x</b>. Tổng không quá 2^21 nên chỉ có <b>22 giá trị p</b> để thử, mỗi lần tra bảng một cái.", "At dish x the partner must be <b>p − x</b>. Sums stay within 2^21, so only <b>22 values of p</b> need trying, one lookup each."], { lines: [0, 2] });
    if (sm) T.forEach((t) => push(2, [`Món ${t.x}: thêm ${t.add} cặp`, `Dish ${t.x}: ${t.add} new pair${es(t.add)}`], t.q.length ? [`${t.q.map(([p, d, c]) => `${p} − ${t.x} = <b>${d}</b> có ${c}`).join(", ")}. Tổng ${t.tot}.`, `${t.q.map(([p, d, c]) => `${p} − ${t.x} = <b>${d}</b> seen ${c}×`).join(", ")}. Total ${t.tot}.`] : [t.i ? "Không món nào trước đó bù vừa đủ." : "Chưa có món nào ở trước.", t.i ? "No earlier dish fills the gap." : "No earlier dish yet."], { i: t.i, pr: t.pr, tb: t.tb, hit: t.q.map((z) => z[1]), tot: t.tot, lines: [1, 2, 3, 4] })); else push(2, ["Mỗi món 22 lần tra bảng", "22 lookups per dish"], ["Tra trước, ghi sau, nên không ghép món với chính nó.", "Look up before storing, so no dish pairs with itself."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], ["Mỗi món 22 lần tra: <b>O(22 · n)</b>.", "22 lookups per dish: <b>O(22 · n)</b>."], ["Ít tổng cần thử, nhiều cặp? <b>Duyệt theo tổng</b>, rồi hỏi bảng số còn thiếu.", "Few target sums, many pairs? <b>Loop over the sums</b> and ask a table for the missing value."], { ps, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều món để vẽ)", "(too many dishes to draw)"]); else { const u = Math.min(52, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, ya = y + 72, C = ["g0", "g1", "g3", "g4", "g2", "red"], arc = (a, b, k) => { const s = A[a] + A[b]; g.line("e" + k, X(a), ya - 20, X(b), ya - 20, { c: C[Math.round(Math.log2(s)) % 6], w: 2.4, bend: 12 + 32 * ((b - a) / Math.max(1, n - 1)) }); }; if (st.ps) st.ps.forEach(([a, b]) => arc(a, b, a + "_" + b)); if (st.pr) st.pr.forEach((a) => arc(a, st.i, a + "_" + st.i)); A.forEach((v, i) => { const now = st.i === i, pr = st.pr && st.pr.includes(i), late = st.i != null && i > st.i; g.box("a" + i, X(i), ya, Math.min(40, u - 5), 36, { t: String(v), size: 18, bold: true, r: 7, c: now ? "g1" : pr ? "g2" : "g0", fill: "tint", on: now || pr, dim: late }); }); y = ya + 30; if (st.tb) { chips("t", st.tb.map(([v, c]) => `${v}: ${c}`), (s, i) => (st.hit.includes(st.tb[i][0]) ? "g2!" : ""), { size: 14, h: 26 }); chips("s", [[`số cặp: ${st.tot}`, `pairs: ${st.tot}`]], () => "g3", { size: 14, h: 26 }); } }
    if (st.done) ans([`${out} cặp`, outE]);
    g.text("floor", 0, y, "");
  },
};
