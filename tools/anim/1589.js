const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1589, Maximum Sum Obtained of Any Permutation. Count how many requests cover each position. A number counts that many times, so the largest number belongs where the count is highest, the next largest at the next count, and so on. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 4, 7, 5, 1], [[1, 3], [2, 5], [2, 4], [0, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], [[1, 3], [0, 1]]] },
    ex1: { name: ["Hỏi đúng một vị trí", "Asking about one position"], input: [[7], [[0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(0, 9)), arr(r(1, 4), () => { const a = r(0, n - 1); return [a, r(a, n - 1)]; })];
  },
  code: [
    ["hiệu = 0…0;     mỗi đoạn [đầu, cuối]:     hiệu[đầu] + 1,     hiệu[cuối + 1] − 1", "diff = 0…0;     each range [start, end]:     diff[start] + 1,     diff[end + 1] − 1"],
    ["lần[i] = cộng dồn hiệu     (vị trí i được hỏi mấy lần)", "times[i] = running sum of diff     (how often position i is asked)"],
    ["xếp các số,     xếp các lần", "sort the numbers,     sort the times"],
    ["tổng = Σ số[i] × lần[i]     (lớn ghép với lớn)", "total = Σ nums[i] × times[i]     (large with large)"],
    ["trả về tổng mod 1.000.000.007", "return total mod 1,000,000,007"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = Array(n + 1).fill(0); Q.forEach(([a, b]) => { D[a]++; D[b + 1]--; }); const F = []; let c = 0; for (let i = 0; i < n; i++) { c += D[i]; F.push(c); } const od = F.map((_, i) => i).sort((x, z) => F[z] - F[x] || x - z), sa = A.slice().sort((x, z) => z - x), P = Array(n), V = []; let tot = 0n; od.forEach((i, q) => { P[i] = sa[q]; tot += BigInt(sa[q]) * BigInt(F[i]); if (n <= 8) V.push({ i, v: sa[q], f: F[i], t: Number(tot) }); }); const answer = Number(tot % 1000000007n), as = A.reduce((a, v, i) => a + v * F[i], 0), sm = n <= 8 && Q.length <= 5 && Math.max(...A) <= 999, big = tot >= 1000000007n, pf = Q.map((_, q) => F.map((_, i) => Q.slice(0, q + 1).filter(([a, b]) => a <= i && i <= b).length));
    push(0, ["Xếp số để các đoạn cộng lại lớn nhất", "Arrange numbers for the largest total"], ["Mỗi đoạn được hỏi góp vào tổng của mọi số nằm trong nó. Được <b>xếp lại mảng tùy ý</b>. Tổng lớn nhất là bao nhiêu?", "Each range adds the numbers inside it. You may <b>rearrange the array freely</b>. What is the largest total?"], { A: sm ? A : [], q: Q.length });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], [n <= 8 ? `Xếp thành ${P.join(", ")}.` : big ? "Đã lấy dư." : "Với cách xếp tốt nhất.", n <= 8 ? `Arranged as ${P.join(", ")}.` : big ? "Taken modulo." : "With the best arrangement."], { A: sm ? P : [], q: Q.length, ok: true });
    push(1, ["Thử mọi cách xếp?", "Try every arrangement?"], [`Giữ nguyên thì được ${num(as)}. Thử hết có tới <b>${n <= 9 ? num([...Array(n)].reduce((a, _, i) => a * (i + 1), 1)) : `${num(n)}!`}</b> cách.`, `Left as is, it gives ${numE(as)}. Trying all means <b>${n <= 9 ? numE([...Array(n)].reduce((a, _, i) => a * (i + 1), 1)) : `${numE(n)}!`}</b> arrangement${n === 1 ? "" : "s"}.`], { A: sm ? A : [], q: Q.length });
    push(2, ["Mỗi vị trí được hỏi mấy lần?", "How often is each position asked?"], ["Số đặt ở vị trí i được cộng <b>đúng bằng số đoạn phủ i</b>. Chỉ cần ghi +1 ở đầu, −1 ngay sau cuối, rồi cộng dồn.", "The number at position i is added <b>once per range covering i</b>. Just note +1 at the start, −1 right after the end, then take a running sum."], { A: [], q: 0, F: sm ? F.map(() => 0) : [], lines: [0] });
    if (sm) Q.forEach(([a, b], q) => push(2, [`Đoạn ${a} … ${b}`, `Range ${a} … ${b}`], [a === b ? `Vị trí ${a} thêm một lần.` : `Các vị trí từ ${a} đến ${b} thêm một lần.`, a === b ? `Position ${a} once more.` : `Positions ${a} to ${b} once more each.`], { A: [], q: q + 1, now: q, F: pf[q], lines: [0, 1] }));
    if (sm) V.forEach((t, q) => push(2, [`Số ${t.v} vào vị trí ${t.i}`, `Put ${t.v} at position ${t.i}`], [`${q ? "Số lớn tiếp theo" : "Số lớn nhất"} vào chỗ được hỏi nhiều ${q ? "tiếp theo" : "nhất"} (${t.f} lần). Tổng <b>${num(t.t)}</b>.`, `${q ? "The next largest" : "The largest"} goes to the ${q ? "next " : ""}most asked place (${t.f} time${es(t.f)}). Total <b>${numE(t.t)}</b>.`], { A: P.map((v, i) => (od.indexOf(i) <= q ? v : null)), q: Q.length, F, i: t.i, lines: [2, 3] })); else push(2, ["Ghép lớn với lớn", "Match large with large"], ["Đổi chỗ một số lớn sang nơi được hỏi nhiều hơn thì tổng chỉ tăng.", "Moving a larger number to a more asked place only helps."], { A: [], q: 0, lines: [2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Mảng hiệu rồi hai lần sắp xếp: <b>O(n log n + q)</b>.", "A difference array and two sorts: <b>O(n log n + q)</b>."], ["Ghép hai dãy để tổng tích lớn nhất? <b>Xếp cả hai cùng chiều</b>.", "Pairing two lists for the largest sum of products? <b>Sort both the same way</b>."], { A: sm ? P : [], q: Q.length, F: sm ? F : [], lines: [4] });
    return { answer, steps, n, Q: sm ? Q : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, Q, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const sw = 44, u = Math.min(46, (W - sw - 8) / n), x0 = (W - sw - n * u) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, C = ["g0", "g1", "g3", "g4", "g2"], mq = Q.length, y0 = y + 6; Q.forEach(([a, b], q) => { const yy = y0 + q * 17 + 8, sh = q < st.q; g.box("q" + q, (X(a) + X(b)) / 2, yy, (b - a + 1) * u - 6, 11, { t: "", r: 5, c: sh ? C[q % 5] : "line", fill: sh ? "tint" : "pane", on: st.now === q }); }); const y1 = y0 + mq * 17 + 26; for (let i = 0; i < n; i++) { const v = st.A[i], has = v != null; g.box("s" + i, X(i), y1, u - 5, 36, { t: has ? String(v) : "", size: 18, bold: true, r: 7, c: st.i === i ? "g2" : has ? (st.ok || st.F ? "g2" : "g0") : "line", fill: st.i === i ? "solid" : has ? "tint" : "pane", dash: !has }); g.text("i" + i, X(i), y1 + 28, String(i), { size: 12 }); } g.text("ln", 22, y1, ["số", "value"], { size: 13 }); y = y1 + 38; if (st.F) { const y2 = y + 16; st.F.forEach((f, i) => { const inn = st.now != null && Q[st.now][0] <= i && i <= Q[st.now][1]; g.box("f" + i, X(i), y2, u - 5, 28, { t: String(f), size: 15, bold: true, r: 7, c: inn || st.i === i ? "g1" : "g3", fill: "tint", on: inn || st.i === i }); }); g.text("lf", 22, y2, ["số lần", "times"], { size: 13 }); y = y2 + 18; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
