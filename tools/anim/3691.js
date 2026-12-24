const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3691, Maximum Total Subarray Value II. For each left end the values only shrink as the right end moves back, so the best k are found by looking at one waiting cell per row. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a merge of sorted lists visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 3, 6, 1], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 5, 1], 3] },
    same: { name: ["Toàn số bằng nhau", "All equal"], input: [[5, 5, 5, 5], 4] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 20)), 3 + Math.floor(Math.random() * 6)];
  },
  code: [
    ["value(l, r) = max - min của đoạn, tra bảng O(1)", "value(l, r) = max - min of the piece, table O(1)"],
    ["heap = value(l, n-1) với mọi l", "heap = value(l, n-1) for every l"],
    "total = 0",
    ["repeat k lần:", "repeat k times:"],
    ["    lấy (v, l, r) lớn nhất trong heap", "    take the largest (v, l, r) from heap"],
    "    total += v",
    ["    if r > l: thêm value(l, r-1) vào heap", "    if r > l: add value(l, r-1) to heap"],
    "return total",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], pic = n <= 7 && k <= 16 && Math.max(...nums) < 1000, num = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (x) => (x === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const val = (l, r) => { let a = -Infinity, b = Infinity; for (let i = l; i <= r; i++) { a = Math.max(a, nums[i]); b = Math.min(b, nums[i]); } return a - b; }, heap = nums.map((_, l) => ({ l, r: n - 1, v: val(l, n - 1) })), order = []; let answer = 0; for (let t = 0; t < k; t++) { let b = -1; heap.forEach((h, i) => { if (h && (b < 0 || h.v > heap[b].v)) b = i; }); const h = heap[b]; answer += h.v; const nx = h.r > h.l ? { l: h.l, r: h.r - 1, v: val(h.l, h.r - 1) } : null; heap[b] = nx; order.push({ ...h, nx, tot: answer }); }
    const all = []; if (n <= 60) { for (let l = 0; l < n; l++) for (let r = l; r < n; r++) all.push(val(l, r)); all.sort((a, b) => b - a); if (all.slice(0, k).reduce((a, b) => a + b, 0) !== answer) throw new Error("the heap differs from sorting every piece"); }
    const top = val(0, n - 1), lazy = top * k, bad = lazy !== answer, cells = n * (n + 1) / 2, start = nums.map((_, l) => `${l},${n - 1}`), last = order[order.length - 1]; const hi = nums.indexOf(Math.max(...nums)), lo = nums.indexOf(Math.min(...nums));

    push(0, ["Lớn nhất trừ nhỏ nhất", "Largest minus smallest"], [`Giá trị một đoạn liền nhau là <b>số lớn nhất trừ số nhỏ nhất</b>. Cả mảng có giá trị ${num(nums[hi])} − ${num(nums[lo])} = <b>${num(top)}</b>.`, `The value of a run is its <b>largest number minus its smallest</b>. The whole array is worth ${numE(nums[hi])} − ${numE(nums[lo])} = <b>${numE(top)}</b>.`], { seg: [0, n - 1] });
    push(0, [`Chọn ${num(k)} đoạn khác nhau`, `Pick ${numE(k)} different run${es(k)}`], [`Các đoạn được chồng lên nhau, miễn là khác điểm đầu hoặc điểm cuối. Tổng giá trị lớn nhất ở đây là <b>${num(answer)}</b>.`, `They may overlap as long as they start or end at different places. The largest total here is <b>${numE(answer)}</b>.`], {});
    push(1, [`Lấy ${num(top)} nhân ${num(k)}?`, `Just ${numE(top)} times ${numE(k)}?`], bad ? [`Được <b>${num(lazy)}</b>, không phải <b>${num(answer)}</b>. Không có đủ ${num(k)} đoạn cùng chứa số lớn nhất và số nhỏ nhất, mà mỗi đoạn chỉ được <b>chọn một lần</b>.`, `That gives <b>${numE(lazy)}</b>, not <b>${numE(answer)}</b>. There aren't ${numE(k)} runs holding both the largest and the smallest number, and each run can be <b>picked only once</b>.`] : ["Ở đây tình cờ đúng vì có đủ đoạn cùng đạt giá trị cao nhất. Khi hết những đoạn đó thì phải lấy đoạn kém hơn, vì mỗi đoạn chỉ được <b>chọn một lần</b>.", "It happens to work here, since enough runs reach the top value. Once those run out we must take weaker ones, because each run can be <b>picked only once</b>."], { seg: [0, n - 1], bad });
    push(1, ["Tính mọi đoạn rồi sắp xếp?", "Compute every run and sort?"], ["Mảng dài 50.000 có hơn <b>một tỉ</b> đoạn, trong khi chỉ cần nhiều nhất 100.000 đoạn.", "An array of 50,000 has over <b>a billion</b> runs, while at most 100,000 are needed."], { all: true });
    push(2, ["Mỗi hàng đã xếp sẵn", "Each row is already sorted"], ["Hàng l, cột r là đoạn từ l tới r. Trong một hàng, đi sang trái là <b>bớt số ở cuối</b>: số lớn nhất không tăng, số nhỏ nhất không giảm. Vậy giá trị <b>chỉ có thể giảm hoặc giữ nguyên</b>.", "Row l, column r is the run from l to r. Moving left in a row <b>drops the last number</b>: the largest can't grow and the smallest can't shrink. So the value <b>only falls or stays</b>."], { all: true, arrow: true, lines: [0] });
    push(2, ["Chỉ cần nhìn đầu mỗi hàng", "Only the head of each row matters"], ["Đoạn tốt nhất chưa lấy luôn là một trong các <b>ô đầu hàng</b>, tính từ bên phải. Bỏ chúng vào heap để lấy ô lớn nhất thật nhanh. Các ô khác chưa cần tính.", "The best run not yet taken is always one of the <b>row heads</b>, counted from the right. Keep them in a heap to get the largest quickly. The other cells need not be computed yet."], { wait: start, taken: [], tot: 0, lines: [1, 2] });
    const w = [...start], tk = []; if (pic) order.forEach((o, t) => { tk.push(`${o.l},${o.r}`); w[o.l] = o.nx ? `${o.l},${o.r - 1}` : null; push(2, [`Lần ${t + 1}: lấy ${o.v}`, `Pick ${t + 1}: take ${o.v}`], [`Lớn nhất đang chờ là đoạn ${o.l}…${o.r}, giá trị <b>${o.v}</b>. Tổng <b>${o.tot}</b>. ${o.nx ? `Ô kế bên trái, giá trị ${o.nx.v}, vào chờ thay.` : "Hàng này đã hết."}`, `The largest waiting is run ${o.l}…${o.r}, worth <b>${o.v}</b>. Total <b>${o.tot}</b>. ${o.nx ? `The cell to its left, worth ${o.nx.v}, now waits instead.` : "This row is finished."}`], { wait: w.filter(Boolean), taken: [...tk], cur: `${o.l},${o.r}`, seg: [o.l, o.r], tot: o.tot, lines: [4, 5, 6] }); });
    const end = { wait: w.filter(Boolean), taken: [...tk], tot: answer, final: true }; push(3, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], pic ? [`${order.map((o) => o.v).join(" + ")} = <b>${answer}</b>. Chỉ phải tính <b>${tk.length + w.filter(Boolean).length}</b> trong ${cells} đoạn.`, `${order.map((o) => o.v).join(" + ")} = <b>${answer}</b>. Only <b>${tk.length + w.filter(Boolean).length}</b> of ${cells} runs were computed.`] : [`Tổng của ${num(k)} đoạn tốt nhất: <b>${num(answer)}</b>.`, `The best ${numE(k)} run${es(k)} together: <b>${numE(answer)}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Bảng tra max và min mất <b>O(n log n)</b>, rồi k lần dùng heap mất <b>O(k log n)</b>: vài triệu bước.", "The max and min tables take <b>O(n log n)</b>, then k heap picks take <b>O(k log n)</b>: a few million steps."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần k thứ lớn nhất trong một kho khổng lồ thì tìm xem kho có chia được thành <b>các hàng đã xếp sẵn</b> không. Có thì chỉ cần giữ <b>đầu mỗi hàng</b> trong heap.", "Need the k largest from a huge pool? See whether it splits into <b>rows already in order</b>. Then a heap of the <b>row heads</b> is enough."], end);
    return { nums, k, pic, answer, steps };
  },

  draw(st, g, { nums, k, pic, answer }) {
    const { W } = g, side = W >= 640, n = nums.length; if (!pic) { g.text("big", W / 2, 60, [`${n} số, chọn ${k} đoạn`, `${n} numbers, pick ${k}`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const small = { size: side ? 14 : 12.5, c: "soft" }, lab = side ? 90 : 44, a = Math.min(74, (W - lab - 4) / n), x0 = W / 2 - (lab + a * n) / 2 + lab, X = (i) => x0 + (i + .5) * a, h = 32, Y0 = 122, Y = (l) => Y0 + l * h, F = Y0 + n * h + 34, val = (l, r) => { const q = nums.slice(l, r + 1); return Math.max(...q) - Math.min(...q); };
    const s = st.seg, q = s ? nums.slice(s[0], s[1] + 1) : [], mx = s ? s[0] + q.indexOf(Math.max(...q)) : -1, mn = s ? s[0] + q.indexOf(Math.min(...q)) : -1; nums.forEach((v, i) => { const on = s && i >= s[0] && i <= s[1], m = on && (i === mx || i === mn); g.box("n" + i, X(i), 32, a - 6, 38, { t: v, size: Math.min(19, (a - 8) * 1.6 / String(v).length), bold: true, r: 8, c: m ? (i === mx ? "g1" : "g0") : on ? "ink" : "line", fill: m ? "solid" : on ? "tint" : "pane" }); });
    if (s && mx !== mn) { g.text("mx", X(mx), 64, ["lớn", "max"], { ...small, bold: true, c: "g1" }); g.text("mn", X(mn), 64, ["nhỏ", "min"], { ...small, bold: true, c: "g0" }); }
    g.text("hc", x0 - 8, 94, side ? ["cuối r", "end r"] : ["cuối", "end"], { a: "end", ...small }); for (let i = 0; i < n; i++) { g.text("c" + i, X(i), 94, i, { size: 13, c: "soft" }); g.text("r" + i, x0 - 8, Y(i), side ? [`đầu l = ${i}`, `start l = ${i}`] : [`đầu ${i}`, `at ${i}`], { a: "end", ...small }); }
    for (let l = 0; l < n; l++) for (let r = l; r < n; r++) { const id = `${l},${r}`, tk = st.taken?.includes(id), wt = st.wait?.includes(id), cur = st.cur === id, show = st.all || tk || wt; g.box("x" + id, X(r), Y(l), a - 5, h - 5, { t: show ? val(l, r) : "", size: 15, bold: tk || wt, r: 6, c: cur ? "g1" : tk ? "g2" : wt ? "g0" : st.all ? "g3" : "line", fill: cur || tk && st.final ? "solid" : show ? "tint" : "pane", on: wt && !st.final }); }
    if (st.arrow) for (let l = 0; l < n - 1; l++) g.line("ar" + l, X(n - 1) + a / 2 - 4, Y(l) + h / 2 - 1, X(l) - a / 2 + 6, Y(l) + h / 2 - 1, { c: "g3", w: 2, arrow: true, layer: 2 });
    g.text("cap", W / 2, F - 14, st.tot !== undefined ? st.final ? [`tổng = ${answer}`, `total = ${answer}`] : [`tổng: ${st.tot} · viền xanh: đang chờ`, `total: ${st.tot} · blue frame: waiting`] : st.arrow ? ["trong mỗi hàng, sang trái chỉ giảm", "in every row, leftward only falls"] : st.bad ? [`${val(0, n - 1)} × ${k} = ${val(0, n - 1) * k} là quá nhiều`, `${val(0, n - 1)} × ${k} = ${val(0, n - 1) * k} is too much`] : "", st.final ? { size: 18, bold: true, c: "g2" } : { ...small, c: st.bad ? "red" : "soft" }); g.text("floor", 0, F, "");
  },
};
