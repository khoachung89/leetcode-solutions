const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 502, IPO. Project cards wait behind a gate that opens as capital grows, drop into a max-heap, and the most profitable one is taken each round. Viewers play, pause, step or scrub, switch language, change speed and try random projects. It reads like a greedy algorithm and heap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 1, [1, 5, 2, 8, 3, 2, 4], [0, 3, 1, 8, 1, 4, 9]] },
    stuck: { name: ["Dừng sớm", "Stops early"], input: [3, 0, [5, 1, 9, 4], [0, 0, 7, 8]] },
    locked: { name: ["Không làm được gì", "Nothing affordable"], input: [2, 0, [1, 2, 3], [1, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = r(4, 7);
    return [r(2, 3), r(0, 2), Array.from({ length: n }, () => r(1, 9)), Array.from({ length: n }, () => r(0, 9))];
  },
  code: [
    "projects = sorted(zip(capital, profits))",
    "heap = []; i = 0",
    "for _ in range(k):",
    "    while i < len(projects) and projects[i][0] <= w:",
    "        heappush(heap, -projects[i][1])",
    "        i += 1",
    ["    if not heap: break  # không còn dự án vừa vốn", "    if not heap: break  # nothing affordable"],
    "    w -= heappop(heap)",
    "return w",
  ],

  record([k, w0, profits, capital]) {
    const n = profits.length, cards = profits.map((p, i) => ({ p, c: capital[i] })).sort((a, b) => a.c - b.c || a.p - b.p), steps = [], all = cards.map((_, i) => i);
    // Where every card is: waiting in the sorted row, in the heap, or taken.
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, w: w0, open: 0, heap: [], done: [], ws: [w0], ...extra });
    const S = (x, one = "project", many = "projects") => `${x} ${x === 1 ? one : many}`;
    // Rounds with a rule for choosing among the affordable cards.
    const play = (rule) => { let w = w0; const left = new Set(all), done = [], ws = [w]; for (let r = 0; r < k; r++) { const can = [...left].filter((i) => cards[i].c <= w); if (!can.length) break; const i = rule(can); left.delete(i); done.push(i); w += cards[i].p; ws.push(w); } return { w, done, ws }; };
    const top = (can) => can.reduce((a, b) => cards[b].p > cards[a].p ? b : a), best = play(top), first = play((can) => can[0]);

    push(0, ["Chọn dự án để vốn lớn nhất", "Pick projects to grow capital"], [`Có vốn <b>${w0}</b>, làm nhiều nhất <b>${k}</b> dự án. Mỗi thẻ ghi lãi (+) và vốn cần có. Đủ vốn thì làm được, vốn không bị trừ, xong thì được cộng lãi.`, `Start with capital <b>${w0}</b> and do at most <b>${S(k)}</b>. Each card shows its profit (+) and the capital it needs. That capital is not spent, and the profit is added.`]);
    push(0, best.done.length ? [`Ở đây tốt nhất là ${best.w}`, `Here the best is ${best.w}`] : ["Ở đây không làm được gì", "Here nothing can be done"], best.done.length ? [`Vốn đi qua các mức <b>${best.ws.join(" → ")}</b>. Mỗi dự án xong lại mở khóa thêm dự án khác.`, `Capital goes through <b>${best.ws.join(" → ")}</b>. Each finished project can unlock others.`] : [`Dự án rẻ nhất cần vốn ${cards[0].c}, mà ta chỉ có ${w0}. Vốn giữ nguyên.`, `The cheapest project needs ${cards[0].c}, but we only have ${w0}. Capital stays the same.`], { done: best.done, ws: best.ws, w: best.w });

    let orders = 1;
    const slots = Math.min(k, n);
    for (let i = 0; i < slots; i++) orders *= n - i;
    push(1, ["Thử mọi thứ tự", "Try every order"], [`Chọn ${slots} trong ${n} dự án theo mọi thứ tự là <b>${orders}</b> cách. Với hàng nghìn dự án thì không thể thử hết.`, `Choosing ${slots} of ${n} projects in every order gives <b>${orders}</b> way${orders === 1 ? "" : "s"}. With thousands of projects that is hopeless.`]);
    if (first.done.length) push(1, ["Làm dự án cần ít vốn trước?", "Do the cheapest first?"], first.w < best.w
      ? [`Lấy dự án cần ít vốn nhất trước thì chỉ tới <b>${first.w}</b>, thua ${best.w}. Dự án cần ít vốn chưa chắc lãi nhiều.`, `Taking the lowest requirement first only reaches <b>${first.w}</b>, short of ${best.w}. A low requirement does not mean a good profit.`]
      : [`Lần này cũng tới <b>${first.w}</b>, nhưng chỉ do may. Dự án cần ít vốn chưa chắc lãi nhiều, gặp dữ liệu khác là thua.`, `This time it also reaches <b>${first.w}</b>, but by luck. A low requirement does not mean a good profit, so other data breaks it.`], { done: first.done, ws: first.ws, w: first.w });
    push(1, ["Quét lại cả danh sách mỗi vòng", "Rescan the list each round"], [`Chọn đúng nhưng mỗi vòng đọc lại hết ${n} dự án thì tốn k × n bước. Với k = n = 100 000 là <b>10 tỉ</b> bước.`, `Picking well but reading all ${n} projects every round costs k × n steps. With k = n = 100,000 that is <b>10 billion</b>.`], { scan: true });

    const ready = [], done = [], ws = [w0];
    let w = w0, i = 0, gate = w0;
    const now = (extra) => ({ w, gate, open: i, heap: [...ready].sort((a, b) => cards[b].p - cards[a].p || a - b), done: [...done], ws: [...ws], calc: [{ c: "g2", t: [`vốn <strong>${w}</strong>`, `capital <strong>${w}</strong>`] }, { c: "g0", t: [`đã làm <strong>${done.length}</strong>/${k}`, `done <strong>${done.length}</strong>/${k}`] }], ...extra });
    push(2, ["Vốn không bao giờ giảm", "Capital never goes down"], ["Dự án đã mở khóa thì <b>mở mãi</b>. Vậy cứ chọn dự án lãi cao nhất trong số đang mở: vốn lớn hơn sẽ mở được mọi thứ mà cách chọn khác mở được.", "Once unlocked, a project <b>stays unlocked</b>. So take the best profit among the unlocked ones: more capital opens everything any other choice would open."], now({}));
    push(2, ["Xếp theo vốn cần có", "Sort by required capital"], ["Thẻ đã xếp tăng dần theo vốn cần, nên cái cổng <b>chỉ dịch sang phải</b>. Thẻ qua cổng rơi vào <b>max-heap</b>, nơi lãi lớn nhất luôn ra trước.", "Cards are sorted by required capital, so the gate <b>only moves right</b>. Cards behind it drop into a <b>max-heap</b>, where the best profit always comes out first."], now({ lines: [0, 1] }));
    for (let r = 0; r < k; r++) {
      const from = i;
      gate = w;
      while (i < n && cards[i].c <= w) ready.push(i++);
      const fresh = all.slice(from, i), names = fresh.slice(0, 6).map((x) => "+" + cards[x].p).join(", ") + (fresh.length > 6 ? "…" : "");
      if (fresh.length) push(2, [`Vốn ${w}: mở thêm ${fresh.length} dự án`, `Capital ${w}: ${fresh.length} more unlocked`], [`Mọi thẻ cần không quá ${w} rơi vào heap: <b>${names}</b>.${i < n ? ` Thẻ kế tiếp cần ${cards[i].c}, nên cổng dừng ở đây.` : " Không còn thẻ nào bị khóa."}`, `Every card needing at most ${w} drops into the heap: <b>${names}</b>.${i < n ? ` The next one needs ${cards[i].c}, so the gate stops here.` : " No card is locked any more."}`], now({ fresh, lines: [2, 3, 4, 5] }));
      if (!ready.length) {
        push(2, ["Heap rỗng: dừng", "Empty heap: stop"], i < n ? [`Vốn ${w} không đủ cho dự án nào còn lại, và vốn không tự tăng. Làm thêm vòng nữa cũng <b>vô ích</b>.`, `Capital ${w} is not enough for any remaining project, and it will not grow by itself. More rounds are <b>pointless</b>.`] : ["Đã làm hết mọi dự án, không còn gì để chọn.", "Every project is done, so nothing is left to choose."], now({ lines: [6], halt: true }));
        break;
      }
      const x = top([...ready].sort((a, b) => a - b)), was = w, tail = !fresh.length;
      ready.splice(ready.indexOf(x), 1);
      done.push(x); w += cards[x].p; ws.push(w);
      push(2, [`Vòng ${r + 1}: lấy +${cards[x].p}`, `Round ${r + 1}: take +${cards[x].p}`], [`${tail ? "Không thẻ nào mới mở. " : ""}Lãi lớn nhất trong heap là <b>${cards[x].p}</b>. Vốn: ${was} + ${cards[x].p} = <b>${w}</b>.`, `${tail ? "Nothing new unlocks. " : ""}The best profit in the heap is <b>${cards[x].p}</b>. Capital: ${was} + ${cards[x].p} = <b>${w}</b>.`], now({ took: x, lines: [2, 6, 7] }));
      if (done.length > 12) { r = k; }
    }
    if (n <= 7 && k <= 4) { // compare with every order
      const every = (w, used, left) => { let m = w; if (left) for (const x of all) if (!(used >> x & 1) && cards[x].c <= w) m = Math.max(m, every(w + cards[x].p, used | 1 << x, left - 1)); return m; };
      if (every(w0, 0, k) !== w) throw new Error("greedy result differs from trying every order");
    }
    const look = { done: [...done], ws: [...ws], w, gate, open: i, heap: now().heap };
    push(3, ["Đáp án", "Answer"], [`Vốn cuối cùng lớn nhất là <b>${w}</b>, sau ${done.length} dự án.`, `The largest final capital is <b>${w}</b>, after ${S(done.length)}.`], { ...look, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp tốn O(n log n). Mỗi dự án vào và ra heap nhiều nhất một lần, nên tổng là <b>O(n log n)</b>. Bộ nhớ O(n).", "Sorting takes O(n log n). Each project enters and leaves the heap at most once, so the total is <b>O(n log n)</b>. Memory is O(n)."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi lựa chọn được <b>mở dần theo một ngưỡng chỉ tăng</b>: sắp xếp theo ngưỡng, đẩy những gì vừa mở vào heap, rồi lấy cái tốt nhất.", "When choices <b>unlock as a threshold only grows</b>: sort by the threshold, push what just unlocked into a heap, then take the best."], look);
    return { answer: w, steps, n, cards, slots };
  },

  draw(st, g, { n, cards, slots }) {
    const { W } = g, wide = W > 600, pitch = Math.min(wide ? 92 : 58, (W - 4) / n), cw = Math.min(wide ? 74 : 50, pitch - 5), ch = wide ? 52 : 44, x0 = (W - pitch * n) / 2, X = (i) => x0 + (i + .5) * pitch;
    const y1 = 58 + ch / 2, y2 = y1 + ch + 62, y3 = y2 + ch + 46, left = Math.min(x0, W / 2 - 160);
    const card = (i, x, y, o) => {
      g.box("c" + i, x, y, cw, ch, { r: 8, c: "line", ...o });
      g.text("p" + i, x, y - ch * .17, "+" + cards[i].p, { size: wide ? 20 : 17, bold: true, c: o.fill === "solid" ? "bg" : "ink", dim: o.dim });
      g.text("n" + i, x, y + ch * .25, [`cần ${cards[i].c}`, `${wide ? "needs" : "need"} ${cards[i].c}`], { size: 13, c: o.fill === "solid" ? "bg" : "soft", dim: o.dim });
    };
    const lx = Math.max(2, left);
    g.text("l1", lx, 14, ["Dự án, xếp theo vốn cần", "Projects, by required capital"], { a: "start", size: 14, c: "ink", bold: true });
    const heapAt = {}, doneAt = {};
    st.heap.forEach((i, q) => { heapAt[i] = q; });
    st.done.forEach((i, q) => { doneAt[i] = q; });
    // The chain of capital values: number, project, number, project...
    const dp = Math.min(wide ? 84 : 54, (W - 4) / (2 * slots + 1)), dx = (W - dp * (2 * slots + 1)) / 2, D = (q) => dx + (q + .5) * dp;
    for (let i = 0; i < n; i++) {
      const gone = i in heapAt || i in doneAt;
      if (gone) g.box("hole" + i, X(i), y1, cw, ch, { r: 8, fill: "none", dash: true, layer: 0 });
      if (i in doneAt) card(i, D(2 * doneAt[i] + 1), y3 + 24, { c: st.took === i ? "red" : "g0", fill: "tint", on: st.took === i });
      else if (i in heapAt) card(i, x0 + (heapAt[i] + .5) * pitch, y2 + 24, { c: heapAt[i] === 0 ? "g1" : "g2", fill: "tint", on: heapAt[i] === 0 || st.fresh?.includes(i) });
      else card(i, X(i), y1, { c: st.scan ? "red" : "line", on: st.scan, dim: st.part === 2 && .6 });
    }
    // The gate: everything on its left is affordable.
    if (st.part >= 2) {
      const gx = Math.max(x0 + 1, Math.min(W - 3, x0 + st.open * pitch)), words = [`cổng: vốn ${st.gate}`, `gate: ${st.gate}`], half = g.t(words).length * 4;
      g.line("gate", gx, y1 - ch / 2 - 10, gx, y1 + ch / 2 + 8, { c: "red", w: 4, layer: 2 });
      g.text("gt", Math.max(half, Math.min(W - half, gx)), y1 - ch / 2 - 21, words, { c: "red", bold: true, size: 14 });
      g.text("l2", lx, y2 - ch / 2 + 10, ["Max-heap: lãi lớn nhất đứng đầu", "Max-heap: best profit comes first"], { a: "start", size: 14, c: "ink", bold: true });
      if (!st.heap.length) g.text("he", W / 2, y2 + 24, ["(rỗng)", "(empty)"], { size: 15 });
    }
    g.text("l3", lx, y3 - ch / 2 + 8, ["Vốn sau từng dự án", "Capital after each project"], { a: "start", size: 14, c: "ink", bold: true });
    for (let q = 0; q <= slots; q++) {
      const v = st.ws[q], x = D(2 * q), last = q === st.ws.length - 1;
      if (v !== undefined) g.box("w" + q, x, y3 + 24, dp - 8, 34, { t: v, size: 17, r: 17, c: "g2", fill: last ? "solid" : "tint", edge: 2 });
      if (q && v === undefined) { g.box("we" + q, x, y3 + 24, dp - 8, 34, { r: 17, fill: "none", dash: true }); g.box("de" + q, D(2 * q - 1), y3 + 24, cw, ch, { r: 8, fill: "none", dash: true }); }
    }
    g.text("floor", 0, y3 + 24 + ch / 2, "");
  },
};
