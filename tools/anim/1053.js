const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1053, Previous Permutation With One Swap. Change the list as late as possible and by as little as possible: the last drop marks the spot, and the largest smaller value behind it (its first copy) moves in. Viewers play, pause, step or scrub, switch language, change speed and try random small lists, sometimes already sorted.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6, 1, 3, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 9, 4, 6, 7]] },
    ex1: { name: ["Đã nhỏ nhất", "Already the smallest"], input: [[1, 1, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 9))];
  },
  code: [
    ["i = vị trí cuối cùng có a[i] > a[i + 1]", "i = the last place with a[i] > a[i + 1]"],
    ["không có i:     trả về dãy cũ", "no such i:     return the list as it is"],
    ["j = số lớn nhất nhỏ hơn a[i] ở phía sau i,     nhiều số bằng nhau thì lấy số trái nhất", "j = the largest value below a[i] after i,     among equal ones the leftmost"],
    ["đổi chỗ a[i] và a[j]", "swap a[i] and a[j]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let i = n - 2; while (i >= 0 && A[i] <= A[i + 1]) i--; let j = -1, jr = -1; const answer = [...A]; if (i >= 0) { j = n - 1; while (A[j] >= A[i]) j--; jr = j; while (A[j - 1] === A[j]) j--; answer[i] = A[j]; answer[j] = A[i]; } const sm = n <= 14 && Math.max(...A) < 1000, no = i < 0, w = [...A]; if (!no) { w[i] = A[i + 1]; w[i + 1] = A[i]; } const wq = w.join() === answer.join(), od = A.map((_, k) => k), sw = (a, b) => od.map((x) => (x === a ? b : x === b ? a : x)), L = (x) => (sm ? x.join(", ") : "…");
    push(0, ["Đổi chỗ một lần để nhỏ đi ít nhất", "One swap to get just a little smaller"], ["Trong các dãy <b>nhỏ hơn</b> dãy ban đầu (theo thứ tự từ điển) đạt được bằng một lần đổi, tìm dãy <b>lớn nhất</b>.", "Among the lists <b>below</b> the given one in dictionary order that one swap can reach, find the <b>largest</b>."], { o: od });
    push(0, no ? ["Không thể nhỏ hơn", "It cannot get smaller"] : [`Kết quả: ${L(answer)}`, `Result: ${L(answer)}`], no ? ["Trả về dãy ban đầu.", "Return the list as it is."] : [`Đổi ${num(A[i])} với ${num(A[j])}.`, `Swap ${numE(A[i])} and ${numE(A[j])}.`], { o: no ? od : sw(i, j), m: no ? [] : [i, j] });
    push(1, no ? ["Thử mọi cặp?", "Try every pair?"] : ["Đổi hai số kề nhau ở chỗ giảm?", "Swap the two neighbours at the drop?"], no ? [`${num((n * (n - 1)) / 2)} cặp, mỗi cặp lại phải so cả dãy. Với 10.000 số thì quá chậm.`, `${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)}, each needing a full comparison. Far too slow for 10,000 numbers.`] : wq ? [`Được ${L(w)}, lần này trúng. Nhưng phía sau có thể có số lớn hơn mà vẫn nhỏ hơn ${num(A[i])}.`, `That gives ${L(w)}, right this time. But a larger value still below ${numE(A[i])} may stand further back.`] : [`Được ${L(w)}, <b>nhỏ quá mức cần thiết</b>. Còn dãy lớn hơn mà vẫn nhỏ hơn dãy đầu.`, `That gives ${L(w)}, <b>smaller than needed</b>. A larger list still lies below the original.`], { o: no ? od : sw(i, i + 1), m: no ? [] : [i, i + 1], bad: !no && !wq });
    push(2, ["Đổi càng về sau càng tốt", "The later the change, the better"], ["Mọi số trước chỗ đổi giữ nguyên, nên dãy mới gần dãy cũ nhất. Đi từ phải sang tìm <b>chỗ giảm đầu tiên</b>.", "Everything before the change stays, so the new list is as close as can be. From the right, look for the <b>first drop</b>."], { o: od, lines: [0] });
    if (no) push(2, ["Không có chỗ giảm nào", "There is no drop"], ["Dãy đã tăng dần: đổi cặp nào cũng làm nó lớn lên hoặc giữ nguyên.", "The list never goes down: any swap makes it larger or leaves it alone."], { o: od, sf: 0, lines: [0, 1] }); else {
    push(2, [`Chỗ giảm: ${num(A[i])} > ${num(A[i + 1])} ở i = ${num(i)}`, `The drop: ${numE(A[i])} > ${numE(A[i + 1])} at i = ${numE(i)}`], ["Từ sau i trở đi dãy không giảm, nên không thể đổi muộn hơn nữa.", "After i the list never goes down, so no later change is possible."], { o: od, i, sf: i + 1, lines: [0] });
    push(2, [`Số lớn nhất nhỏ hơn ${num(A[i])}: là ${num(A[j])}`, `The largest below ${numE(A[i])}: it is ${numE(A[j])}`], jr > j ? [`Có ${num(jr - j + 1)} số ${num(A[j])}. Lấy số <b>trái nhất</b> (j = ${num(j)}) để số lớn ${num(A[i])} rơi vào chỗ sớm hơn.`, `There are ${numE(jr - j + 1)} copies of ${numE(A[j])}. Take the <b>leftmost</b> (j = ${numE(j)}), so the large ${numE(A[i])} lands earlier.`] : ["Phía sau đã tăng dần, chỉ cần dò từ phải sang.", "The part behind is sorted, so scan it from the right."], { o: od, i, j, sf: i + 1, cap: 1, lines: [2] });
    push(2, [`Đổi ${num(A[i])} với ${num(A[j])}`, `Swap ${numE(A[i])} and ${numE(A[j])}`], ["Dãy nhỏ đi đúng ở chỗ i, và chỉ nhỏ đi ít nhất có thể.", "The list shrinks exactly at i, by the least possible amount."], { o: sw(i, j), m: [i, j], lines: [3] }); }
    end([sm ? `<b>[${L(answer)}]</b>` : "Đã đổi xong.", sm ? `<b>[${L(answer)}]</b>` : "The swap is done."], ["Dò từ phải sang hai lần: <b>O(n)</b>.", "Two scans from the right: <b>O(n)</b>."], ["Muốn thay đổi ít nhất theo từ điển? <b>Đổi muộn nhất, và đổi ít nhất</b> ở chỗ đó.", "Smallest change in dictionary order? <b>Change as late as possible, and by as little</b> there."], { o: no ? od : sw(i, j), m: no ? [] : [i, j] });
    return { answer, steps, A: sm ? A : [], n, sm, tx: n <= 10 && sm ? answer.join(", ") : "✓", answer };
  },

  draw(st, g, { A, n, sm, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(list too long to draw)"]); else { const u = Math.min(48, (W - 12) / n), H = 96, mx = Math.max(...A), bs = y + H + 22, X = (p) => W / 2 + (p - (n - 1) / 2) * u, hh = (v) => Math.max(6, (v / mx) * H); g.line("bs", X(0) - u / 2, bs, X(n - 1) + u / 2, bs, { c: "line", w: 1.5 }); A.forEach((v, k) => { const p = st.o[k], h = hh(v), mv = st.m && st.m.includes(k), c = mv ? (st.bad ? "red" : "g2") : st.i === k ? "g1" : st.j === k ? "g2" : st.sf != null && p >= st.sf ? "g0" : "soft"; g.box("b" + k, X(p), bs - h / 2, u - 6, h, { r: 5, c, fill: mv ? "solid" : "tint", on: st.i === k || st.j === k }); g.text("v" + k, X(p), bs - h - 10, String(v), { size: Math.max(11, Math.min(16, ((u - 4) / String(v).length) * 1.7)), bold: true, c: c === "soft" ? "ink" : c }); }); for (let p = 0; p < n; p++) g.text("x" + p, X(p), bs + 12, String(p), { size: 12.5, c: "soft" }); if (st.cap) { const hy = bs - hh(A[st.i]); g.line("cp", X(st.i), hy, X(n - 1) + u / 2, hy, { c: "g1", w: 1.6, dash: true, layer: 0 }); } y = bs + 24; if (st.i != null) { g.text("mi", X(st.o[st.i]), y + 6, "i", { size: 15, bold: true, c: "g1" }); if (st.j != null) g.text("mj", X(st.o[st.j]), y + 6, "j", { size: 15, bold: true, c: "g2" }); y += 18; } else if (st.m && st.m.length) { g.line("sw", X(Math.min(...st.m.map((k) => st.o[k]))), bs + 22, X(Math.max(...st.m.map((k) => st.o[k]))), bs + 22, { c: st.bad ? "red" : "g2", w: 2, bend: -14 }); y += 18; } if (st.sf != null) note("sf", ["phần cuối không giảm", "the tail never goes down"], { size: 13, bold: true, c: "g0" }); }
    if (st.done) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
