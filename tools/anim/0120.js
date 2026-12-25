const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 120, Triangle. Always stepping to the smaller number is shown to miss the cheapest path, then the triangle is solved from the bottom row up, each cell taking the cheaper of the two cells below it, in one array that is overwritten in place. Viewers play, pause, step or scrub, switch language, change speed and try random triangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2], [3, 4], [6, 7, 1], [5, 8, 9, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]] },
    minus: { name: ["Có số âm", "Negative numbers"], input: [[[5], [-1, 9], [40, 30, -50]]] },
  },
  random() { const n = 3 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, (_, i) => Array.from({ length: i + 1 }, () => Math.floor(Math.random() * 13) - (Math.random() < .2 ? 6 : 0)))]; },
  code: [
    "best = list(triangle[-1])",
    "for i in range(len(triangle) - 2, -1, -1):",
    "    row = triangle[i]",
    "    for j in range(len(row)):",
    ["        # best[j], best[j+1] vẫn là của hàng dưới", "        # best[j], best[j+1] still hold the row below"],
    "        best[j] = row[j] + min(best[j], best[j+1])",
    "return best[0]",
  ],

  record([tri]) {
    const n = tri.length, steps = [], show = (v) => String(v).replace("-", "−"), minus = (v) => v < 0 ? `(${show(v)})` : show(v);
    const B = tri.map((r) => r.map(() => null));
    let best;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, B: B.map((r) => [...r]), best: best && [...best], ...extra });
    // The answer by plain recursion on a copy, to know the cheapest path before the run starts.
    const low = tri.map((r) => [...r]);
    for (let i = n - 2; i >= 0; i--) for (let j = 0; j <= i; j++) low[i][j] += Math.min(low[i + 1][j], low[i + 1][j + 1]);
    const path = [0], greedy = [0];
    for (let i = 1; i < n; i++) {
      const p = path[i - 1], q = greedy[i - 1];
      path.push(low[i][p + 1] < low[i][p] ? p + 1 : p);
      greedy.push(tri[i][q + 1] < tri[i][q] ? q + 1 : q);
    }
    const sum = (js) => js.reduce((a, j, i) => a + tri[i][j], 0), eq = (js) => js.map((j, i) => i ? minus(tri[i][j]) : show(tri[i][j])).join(" + "), bad = sum(greedy) > sum(path), ways = 2 ** (n - 1);

    push(0, ["Đi từ đỉnh xuống đáy", "Walk from the top to the bottom"], ["Mỗi bước xuống một hàng, tới ô <b>ngay dưới bên trái</b> hoặc <b>ngay dưới bên phải</b>. Cộng mọi số đi qua.", "Each step goes down one row, to the cell just <b>below left</b> or just <b>below right</b>. Add up every number on the way."]);
    push(0, ["Tìm tổng nhỏ nhất", "Find the smallest total"], [`Ở đây tổng nhỏ nhất là <b>${eq(path)}${n > 1 ? ` = ${show(sum(path))}` : ""}</b>.`, `Here the smallest total is <b>${eq(path)}${n > 1 ? ` = ${show(sum(path))}` : ""}</b>.`], { path, tone: "g2" });
    push(1, ["Cứ chọn số nhỏ hơn?", "Always take the smaller number?"], n === 1 ? ["Chỉ có một ô thì chưa sai được. Có thêm hàng, một số nhỏ có thể dẫn vào <b>vùng toàn số lớn</b>.", "One cell leaves no room for error. With more rows, a small number can lead into <b>a region of large ones</b>."] : bad ? [`Tham lam được ${eq(greedy)} = <b>${show(sum(greedy))}</b>, tệ hơn <b>${show(sum(path))}</b>. Số nhỏ trước mắt dẫn vào vùng số lớn.`, `Greedy gets ${eq(greedy)} = <b>${show(sum(greedy))}</b>, worse than <b>${show(sum(path))}</b>. A small number now led into large ones.`] : [`Lần này tham lam cũng được <b>${show(sum(greedy))}</b>, nhưng chỉ là <b>may</b>: nó không hề nhìn các hàng phía dưới.`, `This time greedy also gets <b>${show(sum(greedy))}</b>, but that is <b>luck</b>: it never looks at the rows further down.`], { path: greedy, tone: "red" });
    push(1, ["Thử hết mọi đường?", "Try every path?"], [`${n} hàng có <b>${ways}</b> đường, thêm mỗi hàng lại <b>gấp đôi</b>. 200 hàng thì không thể thử hết.`, `${n} ${n > 1 ? "rows have" : "row has"} <b>${ways}</b> path${ways > 1 ? "s" : ""}, and every extra row <b>doubles</b> that. With 200 rows it is hopeless.`]);
    push(2, ["Các đường dùng chung phần dưới", "Paths share what lies below"], n > 2 ? [`Tới ô <b>${show(tri[2][1])}</b> bằng lối nào thì đoạn <b>rẻ nhất từ đó xuống đáy</b> vẫn như nhau. Tính một lần là đủ, gọi là <b>best</b>.`, `Whichever way we reach <b>${show(tri[2][1])}</b>, the <b>cheapest way down from there</b> is the same. Work it out once and call it <b>best</b>.`] : ["Đoạn <b>rẻ nhất từ một ô xuống đáy</b> không phụ thuộc ta tới ô đó bằng lối nào. Tính một lần là đủ, gọi là <b>best</b>.", "The <b>cheapest way down from a cell</b> does not depend on how we got there. Work it out once and call it <b>best</b>."], { share: n > 2 });

    best = [...tri[n - 1]];
    tri[n - 1].forEach((v, j) => { B[n - 1][j] = v; });
    push(2, ["Bắt đầu từ hàng đáy", "Start at the bottom row"], ["Ở đáy không còn đường đi tiếp, nên best của mỗi ô là <b>chính số đó</b>. Chép cả hàng vào mảng best.", "From the bottom there is nowhere to go, so each cell's best is <b>its own number</b>. Copy the row into the array best."], { row: n - 1, lines: [0] });
    for (let i = n - 2; i >= 0; i--) for (let j = 0; j <= i; j++) {
      const a = best[j], b = best[j + 1], v = tri[i][j], got = v + Math.min(a, b), first = i === n - 2 && !j;
      best[j] = got;
      B[i][j] = got;
      push(2, [`Ô ${show(v)}: chọn ${show(Math.min(a, b))}`, `Cell ${show(v)}: take ${show(Math.min(a, b))}`], first ? [`Hai ô bên dưới có best <b>${show(a)}</b> và <b>${show(b)}</b>. Lấy số nhỏ hơn: ${show(v)} + ${minus(Math.min(a, b))} = <b>${show(got)}</b>, ghi đè vào best[${j}].`, `The two cells below have best <b>${show(a)}</b> and <b>${show(b)}</b>. Take the smaller: ${show(v)} + ${minus(Math.min(a, b))} = <b>${show(got)}</b>, written over best[${j}].`] : [`min(${show(a)}, ${show(b)}) = ${show(Math.min(a, b))}, nên best = ${show(v)} + ${minus(Math.min(a, b))} = <b>${show(got)}</b>.${j < i ? ` best[${j + 1}] vẫn là số của hàng dưới, ô kế còn cần.` : ""}`, `min(${show(a)}, ${show(b)}) = ${show(Math.min(a, b))}, so best = ${show(v)} + ${minus(Math.min(a, b))} = <b>${show(got)}</b>.${j < i ? ` best[${j + 1}] still holds the row below, for the next cell.` : ""}`], { now: [i, j], pick: b < a ? j + 1 : j, lines: j ? [3, 4, 5] : [1, 2, 3, 4, 5] });
    }
    const answer = best[0];
    if (answer !== sum(path)) throw new Error("best[0] differs from the sum of the path");
    push(3, ["Đáp án nằm ở đỉnh", "The answer is at the top"], [`best[0] = <b>${show(answer)}</b>. Đi từ dưới lên nên mọi đường dồn về <b>một ô duy nhất</b>, không phải dò lại hàng đáy.`, `best[0] = <b>${show(answer)}</b>. Going bottom up, everything ends in <b>one single cell</b>, so there is no last row to scan.`], { path, tone: "g2", lines: [6] });
    push(3, ["Chi phí", "Cost"], [`Mỗi ô tính một lần: thời gian <b>O(n²)</b> với n hàng, ở đây ${n * (n + 1) / 2} ô. Mảng best dài n: bộ nhớ <b>O(n)</b>.`, `Each cell is worked out once: <b>O(n²)</b> time for n rows, here ${n * (n + 1) / 2} cell${n > 1 ? "s" : ""}. The array best has length n: <b>O(n)</b> memory.`], { path, tone: "g2" });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi nhiều đường <b>dùng chung đoạn cuối</b>, hãy giải đoạn cuối trước rồi dựng ngược lên.", "When many paths <b>share the same ending</b>, solve the endings first and build upwards."], { path, tone: "g2" });
    return { tri, answer, steps };
  },

  draw(st, g, { tri }) {
    const { W } = g, n = tri.length, pitch = Math.min(116, (W - 8) / Math.max(4, n)), w = Math.min(72, pitch - 12), h = 46, lh = 68, top = 54, show = (v) => String(v).replace("-", "−"), X = (i, j) => W / 2 + (j - i / 2) * pitch, Y = (i) => top + i * lh;
    if (st.best) g.text("key", W / 2, 12, ["số đậm trong ô: best, rẻ nhất từ đó xuống đáy", "bold in a cell: best, the cheapest way down"], { size: 14, c: "g2" });
    const onPath = (i, j) => st.path?.[i] === j;
    tri.forEach((row, i) => row.forEach((v, j) => {
      for (const k of i + 1 < n ? [j, j + 1] : []) {
        const cur = st.now && st.now[0] === i && st.now[1] === j, on = onPath(i, j) && onPath(i + 1, k), into = st.share && i === 1 && k === 1, below = st.share && i >= 2 && j >= 1 && j <= i - 1;
        g.line(`e${i},${j},${k}`, X(i, j), Y(i), X(i + 1, k), Y(i + 1), on ? { c: st.tone, w: 5 } : cur ? k === st.pick ? { c: "red", w: 5 } : { c: "red", w: 2, dash: true } : into ? { c: "red", w: 4 } : below ? { c: "g2", w: 3 } : { c: "line", w: 1.5 });
      }
      const b = st.B[i][j], now = st.now && st.now[0] === i && st.now[1] === j, under = st.now && st.now[0] + 1 === i && (j === st.now[1] || j === st.now[1] + 1), sub = st.share && i >= 2 && j >= 1 && j <= i - 1, on = onPath(i, j), c = now ? "red" : on ? st.tone : b !== null || sub ? "g2" : "soft";
      g.box(`c${i},${j}`, X(i, j), Y(i), w, h, { layer: 1, c, fill: now || on || under || sub ? "tint" : "pane", on: now || on, r: 10 });
      g.text(`v${i},${j}`, X(i, j), b === null ? Y(i) : Y(i) - 13, show(v), { c: b === null ? "ink" : "soft", size: b === null ? 19 : 14 });
      if (b !== null) g.text(`b${i},${j}`, X(i, j), Y(i) + 7, show(b), { c: now ? "red" : "g2", bold: true, size: 18 });
    }));
    const y = Y(n - 1) + h / 2 + 28, c = Math.min(60, (W - 8) / Math.max(4, n));
    if (st.best) {
      g.text("cap", W / 2, y, ["mảng best, bị ghi đè dần", "the array best, overwritten in place"], { size: 15, c: "ink" });
      st.best.forEach((v, j) => {
        const now = st.now?.[1] === j, x = W / 2 + (j - (n - 1) / 2) * c;
        g.box("a" + j, x, y + 34, c - 4, 34, { t: show(v), size: 17, c: now ? "red" : "g2", fill: now ? "tint" : "pane", on: now, dim: st.now && j > st.now[0] + 1 ? .45 : undefined });
        g.text("i" + j, x, y + 66, String(j), { size: 13 });
      });
    }
    g.text("floor", 0, y + 66, "", { size: 13 });
  },
};
