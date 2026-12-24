const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 801, Minimum Swaps To Make Sequences Increasing. Two rows of numbers trade places column by column, and under them a two-row graph of keep and swap grows with an arrow for every legal move. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 4, 6], [0, 3, 4, 5, 7]] },
    leet: { name: ["Ví dụ của đề", "LeetCode example"], input: [[1, 3, 5, 4], [1, 2, 3, 7]] },
    two: { name: ["Đổi hai lần", "Two swaps"], input: [[0, 4, 3, 7, 8, 12], [1, 2, 5, 6, 10, 9]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 3), up = () => { let x = -1; return Array.from({ length: n }, () => x += 1 + Math.floor(Math.random() * 3)); }, a = up(), b = up();
    for (let i = 0; i < n; i++) if (Math.random() < .4) [a[i], b[i]] = [b[i], a[i]];
    return [a, b];
  },
  code: [
    "keep, swap = 0, 1",
    "for i in range(1, len(a)):",
    '    nkeep = nswap = float("inf")',
    ["    if a[i-1] < a[i] and b[i-1] < b[i]:    # cùng kiểu", "    if a[i-1] < a[i] and b[i-1] < b[i]:    # same choice"],
    "        nkeep = min(nkeep, keep)",
    "        nswap = min(nswap, swap + 1)",
    ["    if a[i-1] < b[i] and b[i-1] < a[i]:    # khác kiểu", "    if a[i-1] < b[i] and b[i-1] < a[i]:    # opposite choice"],
    "        nkeep = min(nkeep, swap)",
    "        nswap = min(nswap, keep + 1)",
    "    keep, swap = nkeep, nswap",
    "return min(keep, swap)",
  ],

  record([a, b]) {
    const n = a.length, steps = [], times = (x) => `${x} swap${x === 1 ? "" : "s"}`, none = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, A: a, B: b, sw: none, D: null, edges: [], at: -1, checks: null, path: null, bad: [], calc: [], ...extra });
    // Walk once and swap a column as soon as it breaks the order.
    const greedy = (x, y) => { const out = []; let p = x[0], q = y[0]; for (let i = 1; i < x.length; i++) { let u = x[i], v = y[i]; if (!(p < u && q < v)) { out.push(i); [u, v] = [v, u]; } [p, q] = [u, v]; } return out; };

    // The table first, so that the best swaps are known for the opening scenes.
    const D = [[0, 1]], from = [null], same = [null], opp = [null];
    for (let i = 1; i < n; i++) {
      same[i] = a[i - 1] < a[i] && b[i - 1] < b[i]; opp[i] = a[i - 1] < b[i] && b[i - 1] < a[i];
      const [keep, swap] = D[i - 1], nk = Math.min(same[i] ? keep : Infinity, opp[i] ? swap : Infinity), ns = 1 + Math.min(same[i] ? swap : Infinity, opp[i] ? keep : Infinity);
      D[i] = [nk, ns];
      from[i] = [same[i] && keep === nk ? 0 : 1, same[i] && swap + 1 === ns ? 1 : 0];
    }
    const ans = Math.min(...D[n - 1]), path = [D[n - 1][0] <= D[n - 1][1] ? 0 : 1];
    for (let i = n - 1; i > 0; i--) path.unshift(from[i][path[0]]);
    const best = path.flatMap((x, i) => x ? [i] : []), fixed = [0, 1].map((r) => path.map((x, i) => (x ^ r ? b : a)[i]));
    const up = (x) => x.every((v, i) => !i || x[i - 1] < v), cols = (x) => x.join(", ");
    if (!up(fixed[0]) || !up(fixed[1]) || best.length !== ans) throw new Error("traced swaps do not sort both rows");
    if (n <= 12) for (let m = 0; m < 1 << n; m++) {
      let c = 0, ok = true;
      for (let i = 0; i < n; i++) { const s = m >> i & 1; c += s; if (i) { const p = m >> i - 1 & 1; ok &&= p === s ? same[i] : opp[i]; } }
      if (ok && c < ans) throw new Error("a cheaper set of swaps exists");
    }

    const bad = [];
    for (let i = 1; i < n; i++) { if (a[i - 1] >= a[i]) bad.push([0, i]); if (b[i - 1] >= b[i]) bad.push([1, i]); }
    const w = bad[0];
    push(0, ["Hai hàng đều phải tăng dần", "Both rows must keep rising"], w
      ? [`Mỗi hàng phải <b>tăng nghiêm ngặt</b> từ trái sang phải. Hàng ${"ab"[w[0]]} đang hỏng: ${[a, b][w[0]][w[1] - 1]} rồi tới ${[a, b][w[0]][w[1]]}, không tăng.`, `Each row must be <b>strictly increasing</b> from left to right. Row ${"ab"[w[0]]} is broken: ${[a, b][w[0]][w[1] - 1]} is followed by ${[a, b][w[0]][w[1]]}, which is not larger.`]
      : ["Mỗi hàng phải <b>tăng nghiêm ngặt</b> từ trái sang phải. Ở đây cả hai hàng đã tăng sẵn.", "Each row must be <b>strictly increasing</b> from left to right. Here both rows already are."], { bad });
    const demo = w ? w[1] : 0;
    push(0, ["Chỉ được đổi trong cùng một cột", "Swap only inside one column"], [`Một lần đổi là hai số <b>trên cùng một cột</b> đổi chỗ cho nhau, như ${a[demo]} và ${b[demo]} ở cột ${demo}. Không được kéo số sang cột khác.`, `One swap lets the two numbers <b>of one column</b> trade places, like ${a[demo]} and ${b[demo]} in column ${demo}. Nothing moves to another column.`], { sw: [demo] });
    push(0, [`Đổi ít nhất mấy lần?`, "How few swaps are enough?"], ans ? [`Ở đây chỉ cần <b>${ans} lần</b>: đổi cột ${cols(best)}. Bây giờ cả hai hàng đều tăng.`, `Here <b>${times(ans)}</b> ${ans === 1 ? "is" : "are"} enough: column${ans === 1 ? "" : "s"} ${cols(best)}. Now both rows rise.`] : ["Ở đây đáp án là <b>0</b>, không cần đổi gì.", "Here the answer is <b>0</b>: nothing needs a swap."], { sw: best });

    const gr = greedy(a, b), toy = [[2, 1, 3, 4, 6], [0, 3, 4, 5, 7]], tg = greedy(...toy), worse = gr.length > ans;
    push(1, ["Hỏng đâu đổi đó?", "Swap wherever it breaks?"], worse
      ? [`Đi từ trái sang, cột nào làm hỏng thứ tự thì đổi cột đó. Ở đây phải đổi cột ${cols(gr)}: <b>${gr.length} lần</b>, trong khi ${ans} lần là đủ.`, `Walk from the left and swap each column that breaks the order. Here that swaps column${gr.length === 1 ? "" : "s"} ${cols(gr)}: <b>${times(gr.length)}</b>, while ${ans} would do.`]
      : [`Cách này tình cờ đúng với đầu vào của ta. Nhưng với hai hàng trên hình nó đổi cột ${cols(tg)}: <b>${tg.length} lần</b>, trong khi chỉ đổi cột 0 là đủ.`, `This happens to work on our input. But on the two rows drawn here it swaps columns ${cols(tg)}: <b>${tg.length} swaps</b>, while swapping column 0 alone is enough.`], worse ? { sw: gr } : { A: toy[0], B: toy[1], sw: tg });
    push(1, ["Thử hết mọi cách đổi?", "Try every set of swaps?"], [`Mỗi cột có 2 lựa chọn: giữ hoặc đổi. ${n} cột là 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[n] || "ⁿ"} = <b>${2 ** n}</b> cách. Đề cho tới 100.000 cột: không thể thử hết.`, `Each column has 2 choices, keep or swap. ${n} column${n === 1 ? "" : "s"} give <b>${2 ** n}</b> sets. The problem allows 100,000 columns: hopeless.`]);

    push(2, ["Chỉ cần nhìn cột ngay trước", "Only the previous column matters"], ["Cột i chỉ bị so với cột i − 1. Vậy tới mỗi cột ta nhớ đúng <b>hai con số</b>: số lần đổi ít nhất nếu cột này được <b>giữ</b> (keep), và nếu nó bị <b>đổi</b> (swap).", "Column i is only compared with column i − 1. So at each column remember just <b>two numbers</b>: the fewest swaps if this column is <b>kept</b>, and if it is <b>swapped</b>."], { D: [] });
    push(2, ["Cột 0: giữ 0 lần, đổi 1 lần", "Column 0: keep 0, swap 1"], ["Chưa có cột nào phía trước để so. Giữ nguyên thì tốn <b>0</b>, đổi thì tốn <b>1</b>.", "There is no earlier column to compare with. Keeping costs <b>0</b>, swapping costs <b>1</b>."], { D: D.slice(0, 1), at: 0, lines: [0] });
    const edges = [];
    for (let i = 1; i < n; i++) {
      const [keep, swap] = D[i - 1], s = same[i], o = opp[i], cmp = (x, y) => `${x} ${x < y ? "&lt;" : "≥"} ${y}`;
      const calc = [{ c: "g0", t: [`cùng kiểu: ${cmp(a[i - 1], a[i])}, ${cmp(b[i - 1], b[i])} <strong>${s ? "được" : "không"}</strong>`, `same: ${cmp(a[i - 1], a[i])}, ${cmp(b[i - 1], b[i])} <strong>${s ? "yes" : "no"}</strong>`] }, { c: "g1", t: [`khác kiểu: ${cmp(a[i - 1], b[i])}, ${cmp(b[i - 1], a[i])} <strong>${o ? "được" : "không"}</strong>`, `opposite: ${cmp(a[i - 1], b[i])}, ${cmp(b[i - 1], a[i])} <strong>${o ? "yes" : "no"}</strong>`] }];
      const why = i === 1 ? ["<b>Cùng kiểu</b> (cùng giữ hoặc cùng đổi): so theo hàng ngang. <b>Khác kiểu</b> (chỉ một cột đổi): so theo đường chéo. ", "<b>Same choice</b> (both kept or both swapped): compare along the rows. <b>Opposite choice</b> (only one swapped): compare along the diagonals. "] : ["", ""];
      push(2, [`Cột ${i}: đi tiếp được kiểu nào?`, `Column ${i}: which moves are legal?`], [why[0] + (s && o ? "Ở đây <b>cả hai</b> kiểu đều hợp lệ." : s ? "Ở đây chỉ được chọn <b>cùng kiểu</b> với cột trước." : "Ở đây buộc phải chọn <b>khác kiểu</b> với cột trước."), why[1] + (s && o ? "Here <b>both</b> are legal." : s ? "Here only the <b>same</b> choice as the column before is legal." : "Here we must take the <b>opposite</b> of the column before.")], { D: D.slice(0, i), edges: [...edges], at: i, checks: { i, s, o }, calc, lines: s && o ? [1, 2, 3, 6] : s ? [1, 2, 3] : [1, 2, 6] });
      const [fk, fs] = from[i], [nk, ns] = D[i];
      if (s) edges.push([i, 0, 0, fk === 0], [i, 1, 1, fs === 1]);
      if (o) edges.push([i, 1, 0, fk === 1], [i, 0, 1, fs === 0]);
      push(2, [`Cột ${i}: giữ ${nk}, đổi ${ns}`, `Column ${i}: keep ${nk}, swap ${ns}`], s && o
        ? [`Vào mỗi ô có hai mũi tên, lấy cái <b>rẻ hơn</b>. Giữ: min(${keep}, ${swap}) = <b>${nk}</b>. Đổi: min(${swap}, ${keep}) + 1 = <b>${ns}</b>.`, `Two arrows enter each cell; take the <b>cheaper</b>. Keep: min(${keep}, ${swap}) = <b>${nk}</b>. Swap: min(${swap}, ${keep}) + 1 = <b>${ns}</b>.`]
        : s ? [`Giữ thì cột trước cũng giữ: <b>${nk}</b>. Đổi thì cột trước cũng đổi: ${swap} + 1 = <b>${ns}</b>.`, `To keep, the column before was kept: <b>${nk}</b>. To swap, it was swapped too: ${swap} + 1 = <b>${ns}</b>.`]
        : [`Giữ thì cột trước phải đổi: <b>${nk}</b>. Đổi thì cột trước phải giữ: ${keep} + 1 = <b>${ns}</b>.`, `To keep, the column before must be swapped: <b>${nk}</b>. To swap, it must be kept: ${keep} + 1 = <b>${ns}</b>.`], { D: D.slice(0, i + 1), edges: [...edges], at: i, checks: { i, s, o }, calc, lines: [...(s ? [4, 5] : []), ...(o ? [7, 8] : []), 9] });
    }
    const [lk, ls] = D[n - 1], end = { D, edges, path, sw: best };
    push(2, [`Cột cuối: lấy số nhỏ hơn, ${ans}`, `Last column: take the smaller, ${ans}`], [`min(${lk}, ${ls}) = <b>${ans}</b>. Đi ngược các mũi tên đã chọn sẽ biết cần đổi cột nào.`, `min(${lk}, ${ls}) = <b>${ans}</b>. Following the chosen arrows back tells which columns to swap.`], { D, edges, path, lines: [10] });
    push(3, ans ? [`Kết quả: ${ans} lần đổi`, `Result: ${times(ans)}`] : ["Kết quả: 0 lần đổi", "Result: 0 swaps"], ans ? [`Đường đi rẻ nhất ghé hàng “đổi” ở cột ${cols(best)}. Đổi đúng chỗ đó, cả hai hàng đều tăng.`, `The cheapest path visits the “swap” row at column${ans === 1 ? "" : "s"} ${cols(best)}. Swap there and both rows rise.`] : ["Đường đi rẻ nhất ở mãi hàng “giữ”: không cần đổi cột nào.", "The cheapest path stays in the “keep” row: no column needs a swap."], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cột chỉ vài phép so: thời gian <b>O(n)</b>. Mỗi lúc chỉ cần keep và swap của cột trước: bộ nhớ <b>O(1)</b>. Hình vẽ cả bảng chỉ để dễ nhìn.", "A few comparisons per column: <b>O(n)</b> time. Only keep and swap of the previous column are needed: <b>O(1)</b> memory. The full table is drawn just for us."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một lựa chọn chỉ ảnh hưởng tới <b>bước ngay sau nó</b>, hãy giữ một đáp án tốt nhất cho <b>mỗi trạng thái cuối</b>, thay vì nhớ cả lịch sử.", "When a choice affects only <b>the very next step</b>, keep one best answer for <b>each last state</b> instead of the whole history."], end);
    return { a, b, n, answer: ans, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, side = W >= 640, lab = side ? 90 : 50, N = Math.max(n, st.A.length), pitch = Math.min(side ? 118 : 62, (W - lab - 2) / N), x0 = (W - lab - pitch * st.A.length) / 2 + lab, X = (i) => x0 + (i + .5) * pitch;
    const cw = Math.min(side ? 60 : 42, pitch - (side ? 34 : 12)), ch = side ? 42 : 34, ya = 26 + ch / 2, yb = ya + ch + (side ? 34 : 28), Y = [ya, yb];
    const yk = yb + ch / 2 + (side ? 62 : 56), ys = yk + ch + (side ? 48 : 38), Z = [yk, ys], left = x0 - (side ? 30 : 20);
    g.text("ra", left, ya, "a", { size: 18, bold: true, c: "ink" });
    g.text("rb", left, yb, "b", { size: 18, bold: true, c: "ink" });
    if (st.checks) {
      const { i, s, o } = st.checks, m = (ok, c) => ({ c: ok ? c : "red", w: ok ? 4 : 2, dash: !ok });
      g.line("s0", X(i - 1), ya, X(i), ya, m(s, "g0")); g.line("s1", X(i - 1), yb, X(i), yb, m(s, "g0"));
      g.line("o0", X(i - 1), ya, X(i), yb, m(o, "g1")); g.line("o1", X(i - 1), yb, X(i), ya, m(o, "g1"));
    }
    for (const [r, i] of st.bad) g.line(`bad${r}-${i}`, X(i - 1), Y[r], X(i), Y[r], { c: "red", w: 4 });
    st.A.forEach((v, i) => {
      const s = st.sw.includes(i), now = st.at === i || st.checks?.i === i + 1;
      g.text("i" + i, X(i), 10, String(i), { size: 14, c: st.at === i ? "red" : "soft", bold: st.at === i });
      [v, st.B[i]].forEach((x, r) => {
        const broken = st.bad.some(([q, j]) => q === r && (j === i || j === i + 1));
        g.box("ab"[r] + i, X(i), Y[s ? 1 - r : r], cw, ch, { t: String(x), size: side ? 21 : 18, c: broken ? "red" : s ? "g3" : now ? "ink" : "line", fill: s ? "tint" : "pane", on: s || broken || st.at === i });
      });
      if (s) g.text("sw" + i, X(i), (ya + yb) / 2, "⇅", { size: 17, c: "g3", bold: true });
    });
    if (!st.D) { if (st.sw.length) g.text("cs", W / 2, yb + ch / 2 + 22, [`${st.sw.length} lần đổi`, `${st.sw.length} swap${st.sw.length === 1 ? "" : "s"}`], { size: 16, c: "g3", bold: true }); }
    else {
      g.text("dt", W / 2, yb + ch / 2 + (side ? 24 : 21), ["số lần đổi ít nhất tính tới cột này", "fewest swaps up to this column"], { size: 14 });
      g.text("lk", left - (side ? 8 : 4), yk, ["giữ", "keep"], { size: 15, bold: true, c: "ink" });
      g.text("ls", left - (side ? 8 : 4), ys - 8, ["đổi", "swap"], { size: 15, bold: true, c: "g3" });
      g.text("l1", left - (side ? 8 : 4), ys + 10, "+1", { size: 14, bold: true, c: "g3" });
      for (const [i, p, q, won] of st.edges) {
        const on = st.path && st.path[i - 1] === p && st.path[i] === q && won, dy = p === q ? 0 : (q ? -1 : 1) * ch * .28;
        g.line(`e${i}-${p}${q}`, X(i - 1) + cw / 2 + 1, Z[p] - dy, X(i) - cw / 2 - 3, Z[q] + dy, { c: on ? "g2" : p === q ? "g0" : "g1", w: on ? 5 : won ? 3 : 1.5, arrow: true, dash: !won, dim: st.path ? !on : !won });
      }
      for (let i = 0; i < n; i++) for (const q of [0, 1]) {
        const v = st.D[i]?.[q], on = st.path?.[i] === q, now = st.at === i && v !== undefined;
        g.box(`d${i}-${q}`, X(i), Z[q], cw, ch, { t: v === undefined ? "" : String(v), size: side ? 21 : 18, r: ch / 2, c: on ? "g2" : now ? "red" : "line", fill: on || now ? "tint" : v === undefined ? "none" : "pane", on: on || now, dash: v === undefined, dim: st.path && !on });
      }
    }
    g.text("floor", 0, ys + ch / 2 - 8, "");
  },
};
