const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2161, Partition Array According to Given Pivot. Swapping in place would mix up the order. Write into a new array instead, the smaller numbers from the front while reading forwards, the larger ones from the back while reading backwards. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a pivot.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 9, 5, 1, 5, 8, 3], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 12, 5, 10, 14, 3, 10], 10] },
    ex1: { name: ["Mọi số bằng pivot", "Everything equals the pivot"], input: [[5, 5, 5], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 9), () => r(1, 9)); return [a, a[r(0, a.length - 1)]];
  },
  code: [
    ["kết quả = n ô, tất cả bằng pivot;     đầu = 0,     cuối = n − 1", "result = n cells, all equal to pivot;     front = 0,     back = n − 1"],
    ["với i từ 0 tới n − 1,     j = n − 1 − i:", "for i from 0 to n − 1,     j = n − 1 − i:"],
    ["    nums[i] < pivot:     ghi vào ô đầu,     đầu += 1", "    nums[i] < pivot:     write it at front,     front += 1"],
    ["    nums[j] > pivot:     ghi vào ô cuối,     cuối −= 1", "    nums[j] > pivot:     write it at back,     back −= 1"],
    ["trả về kết quả", "return result"],
  ],

  record([A, p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = Array(n).fill(p), src = Array(n).fill(null), sm = n <= 9 && Math.max(...A.map(Math.abs)) < 1000, T = []; let lo = 0, hi = n - 1; for (let i = 0; i < n; i++) { const j = n - 1 - i; let a = false, b = false; if (A[i] < p) { answer[lo] = A[i]; src[lo++] = i; a = true; } if (A[j] > p) { answer[hi] = A[j]; src[hi--] = j; b = true; } if (sm) T.push({ i, j, a, b, S: [...src], lo, hi }); } const S0 = Array(n).fill(null), s = (v) => String(v).replace("-", "−"), sq = [...A]; { let l = 0, m = 0, h = n - 1; while (m <= h) { if (sq[m] < p) { [sq[l], sq[m]] = [sq[m], sq[l]]; l++; m++; } else if (sq[m] > p) { [sq[h], sq[m]] = [sq[m], sq[h]]; h--; } else m++; } } const mix = sq.some((v, i) => v !== answer[i]), w = [lo, n - 1 - hi, hi - lo + 1];
    push(0, [`Chia ba khối quanh ${s(num(p))}`, `Three blocks around ${s(numE(p))}`], ["Nhỏ hơn đứng trước, bằng ở giữa, lớn hơn ở sau. Trong mỗi khối phải <b>giữ thứ tự ban đầu</b>.", "Smaller first, equal in the middle, larger last. Inside each block the <b>original order stays</b>."], { S: null });
    push(0, ["Kết quả", "The result"], [`${num(w[0])} số nhỏ hơn, ${num(w[2])} số bằng, ${num(w[1])} số lớn hơn.`, `${numE(w[0])} smaller, ${numE(w[2])} equal, ${numE(w[1])} larger.`], { S: src });
    push(1, ["Hoán đổi tại chỗ?", "Swap in place?"], mix ? ["Chia đúng ba khối, nhưng <b>thứ tự trong khối bị xáo trộn</b>.", "The three blocks are right, but <b>the order inside them is mixed up</b>."] : ["Lần này may, nhưng hoán đổi thường <b>xáo trộn thứ tự</b> trong khối.", "Lucky this time, but swapping usually <b>mixes up the order</b> inside a block."], { S: null, Q: sm ? sq : null, bad: mix });
    push(2, ["Ghi vào mảng mới từ hai đầu", "Write into a new array from both ends"], ["Tô sẵn mọi ô bằng pivot. Số nhỏ đọc <b>xuôi</b>, ghi từ đầu. Số lớn đọc <b>ngược</b>, ghi từ cuối. Thứ tự được giữ.", "Fill all with the pivot first. Read <b>forwards</b> for small ones, <b>backwards</b> for large ones. Both keep the order."], { S: S0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`i = ${t.i}, j = ${t.j}`, `i = ${t.i}, j = ${t.j}`], [`${t.a ? `${s(A[t.i])} nhỏ hơn: ghi vào <b>ô ${t.lo - 1}</b>.` : `${s(A[t.i])} không nhỏ hơn.`} ${t.b ? `${s(A[t.j])} lớn hơn: ghi vào <b>ô ${t.hi + 1}</b>.` : `${s(A[t.j])} không lớn hơn.`}`, `${t.a ? `${s(A[t.i])} is smaller: write to <b>cell ${t.lo - 1}</b>.` : `${s(A[t.i])} is not smaller.`} ${t.b ? `${s(A[t.j])} is larger: write to <b>cell ${t.hi + 1}</b>.` : `${s(A[t.j])} is not larger.`}`], { i: t.i, j: t.j, a: t.a, b: t.b, S: t.S, pa: t.a ? t.lo - 1 : null, pb: t.b ? t.hi + 1 : null, lines: [1, 2, 3] })); else push(2, ["Hai con trỏ đọc, hai con trỏ ghi", "Two readers, two writers"], ["Một vòng lặp là xong.", "One loop does it all."], { lines: [1, 2, 3] });
    end(["Phần giữa không ai ghi đè, vẫn là <b>pivot</b>.", "Nobody overwrote the middle, it is still the <b>pivot</b>."], ["Một vòng lặp: <b>O(n)</b>.", "One loop: <b>O(n)</b>."], ["Cần giữ thứ tự khi chia nhóm? <b>Ghi sang mảng mới</b>, đừng hoán đổi.", "Splitting while keeping the order? <b>Write to a new array</b>, do not swap."], { S: src, lines: [4] });
    return { answer, steps, A: sm ? A : [], p, sm, answer };
  },

  draw(st, g, { A, p, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const n = A.length, sw = 46, cw = Math.min(44, (W - sw - 6) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, ya = y + 40, yb = ya + 74, f = (v) => String(v).replace("-", "−"), col = (v) => (v < p ? "g0" : v > p ? "g1" : "g2"); g.text("l0", x0 - sw / 2 - 2, ya, "nums", { size: 13, c: "soft" }); A.forEach((v, i) => { const on = st.i === i || st.j === i; g.box("a" + i, X(i), ya, cw - 5, 36, { t: f(v), size: Math.abs(v) > 99 ? 12 : 17, bold: true, r: 6, c: col(v), fill: "tint", on }); }); if (st.i != null) { const m = st.i === st.j; g.text("pi", X(st.i), ya - 29, m ? "i j" : "i", { size: 14, bold: true, c: "g0" }); if (!m) g.text("pj", X(st.j), ya - 29, "j", { size: 14, bold: true, c: "g1" }); } const R = st.Q || (st.S ? answer : null); if (R) { g.text("l1", x0 - sw / 2 - 2, yb, ["kết quả", "result"], { size: 12, c: "soft" }); for (let i = 0; i < n; i++) { const v = st.Q ? st.Q[i] : st.S[i] == null ? p : A[st.S[i]], nw = i === st.pa || i === st.pb; g.box("r" + i, X(i), yb, cw - 5, 36, { t: f(v), size: Math.abs(v) > 99 ? 12 : 17, bold: true, r: 6, c: st.bad ? "red" : col(v), fill: nw ? "solid" : "tint", on: nw }); } if (st.a) g.line("la", X(st.i), ya + 20, X(st.pa), yb - 21, { c: "g0", w: 2.4, arrow: true }); if (st.b) g.line("lb", X(st.j), ya + 20, X(st.pb), yb - 21, { c: "g1", w: 2.4, arrow: true }); y = yb + 28; } else y = ya + 28; note("lg", ["xanh: nhỏ hơn, xanh lá: bằng, cam: lớn hơn", "blue: smaller, green: equal, orange: larger"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(sm ? `[${answer.map((v) => String(v).replace("-", "−")).join(", ")}]` : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
