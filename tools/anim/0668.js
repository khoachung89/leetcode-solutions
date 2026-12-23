const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 668, Kth Smallest Number in Multiplication Table. A guessed value paints a staircase over the multiplication table, the painted cells are counted row by row, and a binary search narrows the guess. Viewers play, pause, step or scrub, switch language, change speed and try random tables. It reads like a binary search on the answer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 6, 18] },
    small: { name: ["Bảng 3 × 3", "3 × 3 table"], input: [3, 3, 5] },
    tall: { name: ["Bảng cao, k lớn", "Tall table, large k"], input: [6, 4, 21] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), m = R(3, 6), n = R(3, 6); return [m, n, R(2, m * n)]; },
  code: [
    ["if m > n: m, n = n, m    # đi theo cạnh ngắn", "if m > n: m, n = n, m    # loop over the shorter side"],
    "lo, hi = 1, m * n",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    count = 0",
    "    for i in range(1, m + 1):",
    ["        count += min(mid // i, n)    # số ô ≤ mid ở hàng i", "        count += min(mid // i, n)    # cells ≤ mid in row i"],
    "    if count >= k: hi = mid",
    "    else: lo = mid + 1",
    "return lo",
  ],

  record([m0, n0, k]) {
    const steps = [], m = Math.min(m0, n0), n = Math.max(m0, n0), total = m * n, small = total <= 400, ord = (v) => v + (v % 100 > 10 && v % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][v % 10] || "th");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, m, n, ...extra });
    const count = (x) => { let c = 0; for (let i = 1; i <= m; i++) c += Math.min(Math.floor(x / i), n); return c; };
    const solve = [];
    let lo = 1, hi = total, rounds = 0;
    const range = () => ({ lo, hi });
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2), c = count(mid), enough = c >= k;
      rounds++;
      const calc = [{ c: "g0", t: `count <strong>${c}</strong>` }, { c: "g1", t: `k <strong>${k}</strong>` }];
      solve.push([`mid = ${mid}: ${c} ô`, `mid = ${mid}: ${c} cell${c === 1 ? "" : "s"}`, [`Tô các ô <b>≤ ${mid}</b> rồi cộng số ô của từng hàng: ${m <= 8 ? Array.from({ length: m }, (_, i) => Math.min(Math.floor(mid / (i + 1)), n)).join(" + ") + " = " : ""}<b>${c}</b>.`, `Paint the cells <b>≤ ${mid}</b> and add up the rows: ${m <= 8 ? Array.from({ length: m }, (_, i) => Math.min(Math.floor(mid / (i + 1)), n)).join(" + ") + " = " : ""}<b>${c}</b>.`], { ...range(), mid, x: mid, counts: true, calc, lines: [2, 3, 4, 5, 6] }]);
      if (enough) hi = mid; else lo = mid + 1;
      solve.push([enough ? `${c} ≥ ${k}: đáp án ≤ ${mid}` : `${c} < ${k}: đáp án > ${mid}`, enough ? `${c} ≥ ${k}: the answer is ≤ ${mid}` : `${c} < ${k}: the answer is > ${mid}`, enough ? [`Đã có đủ ${k} ô, nên số thứ ${k} là ${mid} hoặc nhỏ hơn. Giữ ${mid} làm ứng viên: <b>hi = ${mid}</b>.`, `There are already ${k} cells, so the ${ord(k)} number is ${mid} or less. Keep ${mid} as a candidate: <b>hi = ${mid}</b>.`] : [`Chưa đủ ${k} ô, nên số thứ ${k} phải lớn hơn ${mid}: <b>lo = ${mid + 1}</b>.`, `Not enough for ${k} cells, so the ${ord(k)} number must be larger than ${mid}: <b>lo = ${mid + 1}</b>.`], { ...range(), mid, x: mid, counts: true, calc, lines: [enough ? 7 : 8] }]);
    }
    const answer = lo;
    let sorted = [];
    if (small) {
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) sorted.push(i * j);
      sorted.sort((a, b) => a - b);
      if (sorted[k - 1] !== answer) throw new Error("recorded run differs from sorting the table");
    }
    const orig = { m: m0, n: n0 };
    const head = sorted.slice(0, k), list = head.length > 16 ? `${head.slice(0, 7).join(", ")}, …, ${head.slice(-5).join(", ")}` : head.join(", ");

    push(0, [`Bảng cửu chương ${m0} × ${n0}`, `A ${m0} × ${n0} multiplication table`], [`Ô ở hàng i, cột j chứa <b>i × j</b>. Nếu xếp cả ${total} ô theo thứ tự tăng dần, số đứng thứ <b>${k}</b> là bao nhiêu?`, `The cell in row i, column j holds <b>i × j</b>. If all ${total} cell${total === 1 ? " is" : "s are"} listed in ascending order, which number is in place <b>${k}</b>?`], orig);
    push(0, [`Đứng thứ ${k} là số ${answer}`, `In place ${k} stands ${answer}`], small ? [`Xếp ra: ${list}. Số lặp lại <b>vẫn được đếm</b> đủ số lần nó xuất hiện.`, `Listed in order: ${list}. A repeated number <b>counts every time</b> it appears.`] : ["Số lặp lại <b>vẫn được đếm</b> đủ số lần nó xuất hiện.", "A repeated number <b>counts every time</b> it appears."], { ...orig, x: answer, ans: answer });
    push(1, ["Liệt kê hết rồi sắp xếp?", "List everything and sort?"], [`Ở đây chỉ có ${total} ô. Nhưng m và n có thể tới 30 000: <b>900 triệu</b> ô, quá nhiều để ghi ra.`, `Here there ${total === 1 ? "is only 1 cell" : `are only ${total} cells`}. But m and n can reach 30 000: <b>900 million</b> cells, too many to write down.`], orig);
    const r = Math.ceil(k / n0), c = k - (r - 1) * n0;
    push(1, [`Đọc từng hàng tới ô thứ ${k}?`, `Read row by row to cell ${k}?`], r * c === answer ? [`Ô đó là ${r} × ${c} = ${r * c}. Lần này tình cờ đúng, nhưng hàng sau <b>lại bắt đầu từ số nhỏ</b>, nên cách này không đáng tin.`, `That cell is ${r} × ${c} = ${r * c}. It happens to be right here, but every row <b>starts again from small numbers</b>, so do not rely on it.`] : [`Ô đó là ${r} × ${c} = ${r * c}, không phải ${answer}. Mỗi hàng tăng dần, nhưng hàng sau <b>lại bắt đầu từ số nhỏ</b>.`, `That cell is ${r} × ${c} = ${r * c}, not ${answer}. Each row ascends, but the next row <b>starts again from small numbers</b>.`], { ...orig, spot: [r, c], upto: k });
    const x = Math.floor((1 + total) / 2), cx = count(x), turned = m0 > n0;
    push(2, ["Đảo câu hỏi lại", "Turn the question around"], [`${turned ? "Lật bảng cho số hàng là cạnh ngắn, các số vẫn thế. " : ""}Tìm số thứ k thì khó, nhưng <b>đếm số ô ≤ x</b> thì dễ. Với x = ${x}, các ô đó tạo thành hình bậc thang.`, `${turned ? "Flip the table so the rows are the shorter side; the numbers stay the same. " : ""}Finding number k is hard, but <b>counting the cells ≤ x</b> is easy. For x = ${x} they form a staircase.`], { x, lines: turned ? [0] : [4, 5, 6] });
    const i2 = Math.min(2, m);
    push(2, ["Mỗi hàng chỉ cần một phép chia", "One division per row"], [`Hàng i chứa i, 2i, 3i… nên có <b>min(x // i, ${n})</b> ô ≤ x. Hàng ${i2}: ${x} // ${i2} = ${Math.floor(x / i2)}, bảng có ${n} cột, nên được ${Math.min(Math.floor(x / i2), n)} ô.`, `Row i holds i, 2i, 3i and so on, so <b>min(x // i, ${n})</b> cells are ≤ x. Row ${i2}: ${x} // ${i2} = ${Math.floor(x / i2)}, the table has ${n} column${n === 1 ? "" : "s"}, so ${Math.min(Math.floor(x / i2), n)}.`], { x, counts: true, row: i2, lines: [5, 6] });
    push(2, ["Tìm nhị phân trên giá trị", "Binary search on the value"], [`x càng lớn thì càng nhiều ô được tô. Vậy đáp án là <b>x nhỏ nhất có ít nhất ${k} ô</b>. Tìm nó trong khoảng 1 đến ${total}.`, `A larger x never paints fewer cells. So the answer is the <b>smallest x with at least ${k} cell${k === 1 ? "" : "s"}</b>. Search between 1 and ${total}.`], { lo: 1, hi: total, lines: [1] });
    for (const [a, b, t, e] of solve) push(2, [a, b], t, e);
    const before = count(answer - 1), ca = count(answer);
    push(2, [`lo = hi = ${answer}: dừng`, `lo = hi = ${answer}: stop`], [`Với ${answer} thì có ${ca} ô, với ${answer - 1} chỉ có ${before}, chưa tới ${k}. Số ô chỉ tăng tại giá trị <b>có thật trong bảng</b>, nên ${answer} nằm trong bảng.`, `For ${answer} there ${ca === 1 ? "is 1 cell" : `are ${ca} cells`}, for ${answer - 1} only ${before}, short of ${k}. The count grows only at values <b>really in the table</b>, so ${answer} is in it.`], { lo, hi, x: answer, ans: answer, counts: true, lines: [9] });
    const end = { x: answer, ans: answer, lo, hi, counts: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Số thứ ${k} trong bảng là <b>${answer}</b>, tìm ra sau ${rounds} lần đoán.`, `Number ${k} in the table is <b>${answer}</b>, found after ${rounds} guess${rounds === 1 ? "" : "es"}.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần đoán đếm qua min(m, n) hàng, và có khoảng log(m·n) lần đoán: <b>O(min(m, n) · log(m·n))</b>. Bộ nhớ <b>O(1)</b>.", "Each guess counts over min(m, n) rows and there are about log(m·n) guesses: <b>O(min(m, n) · log(m·n))</b>. Memory is <b>O(1)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>kiểm tra một đáp án</b> dễ hơn tìm ra nó, và câu trả lời chỉ đổi từ chưa đủ sang đủ một lần, hãy tìm nhị phân trên đáp án.", "When <b>checking an answer</b> is easier than finding it, and the check flips from no to yes only once, binary search on the answer."], end);
    return { total, k, answer, steps };
  },

  draw(st, g, { total }) {
    const { W } = g, { m, n } = st, most = Math.max(m, n), phone = W < 560;
    if (most > 12) { g.text("floor", 0, 300, ""); return; }
    const side = phone ? 88 : 210, lab = 30, cw = Math.min(phone ? 42 : 62, (W - side - lab) / Math.max(most, 4)), ch = Math.min(38, 220 / most), x0 = (W - side - lab - cw * n) / 2 + lab + (phone ? 0 : side / 4), X = (j) => x0 + (j - .5) * cw, Y = (i) => 32 + (i - .5) * ch;
    for (let j = 1; j <= n; j++) g.text("h" + j, X(j), 16, String(j), { size: 15 });
    for (let i = 1; i <= m; i++) {
      g.text("v" + i, x0 - 12, Y(i), String(i), { size: 15, bold: st.row === i, c: st.row === i ? "red" : "soft" });
      for (let j = 1; j <= n; j++) {
        const v = i * j, on = st.x !== undefined && v <= st.x, ans = st.ans === v, spot = st.spot && st.spot[0] === i && st.spot[1] === j, read = st.upto && (i - 1) * n + j <= st.upto;
        g.box(`c${i}-${j}`, X(j), Y(i), cw - 4, ch - 4, { t: v, size: Math.min(18, ch * .5), c: ans || spot ? "red" : on ? "g0" : read ? "g3" : "line", fill: on || ans || spot || read ? "tint" : "pane", on: ans || spot, edge: on ? 2 : 1 });
      }
      // The right end of the painted part of a row: the staircase.
      if (st.x !== undefined) {
        const w = Math.min(Math.floor(st.x / i), n), q = i < m ? Math.min(Math.floor(st.x / (i + 1)), n) : 0, sx = x0 + w * cw, yb = Y(i) + ch / 2;
        g.line("e" + i, sx, Y(i) - ch / 2, sx, yb, { c: "g0", w: 4, layer: 2 });
        if (i < m) g.line("f" + i, sx, yb, x0 + q * cw, yb, { c: "g0", w: 4, layer: 2 });
        if (st.counts) g.text("n" + i, x0 + n * cw + 14, Y(i), phone ? [`${w} ô`, `${w} cell${w === 1 ? "" : "s"}`] : `min(${st.x} // ${i}, ${n}) = ${w}`, { a: "start", size: 16, bold: true, c: st.row === i ? "red" : "g0" });
      }
    }
    // The values still possible, from lo to hi.
    const ly = 32 + most * ch + 44, lw = W > 760 ? 720 : W - 48, lx = (W - lw) / 2, P = (v) => total < 2 ? W / 2 : lx + (v - 1) / (total - 1) * lw;
    if (st.lo !== undefined) {
      g.line("all", lx, ly, lx + lw, ly, { c: "line", w: 6 });
      g.line("seg", P(st.lo), ly, P(st.hi) + .1, ly, { c: "g2", w: 8, layer: 1 });
      g.box("lo", P(st.lo), ly, 10, 22, { c: "g2", fill: "solid", r: 3 });
      g.box("hi", P(st.hi), ly, 10, 22, { c: "g2", fill: "solid", r: 3 });
      const near = Math.abs(P(st.hi) - P(st.lo)) < 80, cl = (v) => Math.max(26, Math.min(W - 26, P(v)));
      g.text("lot", cl(st.lo), ly + 24, `lo ${st.lo}`, { c: "g2", bold: true, size: 15 });
      g.text("hit", cl(st.hi), ly + (near ? 42 : 24), `hi ${st.hi}`, { c: "g2", bold: true, size: 15 });
      if (st.mid !== undefined) {
        g.box("mid", P(st.mid), ly, 14, 14, { c: "red", fill: "solid", r: 7, layer: 2 });
        g.text("midt", Math.max(32, Math.min(W - 32, P(st.mid))), ly - 22, `mid ${st.mid}`, { c: "red", bold: true, size: 15 });
      }
    }
    g.text("floor", 0, ly + 44, "");
  },
};
