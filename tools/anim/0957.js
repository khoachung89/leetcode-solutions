const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 957, Prison Cells After N Days. Eight cells have only 256 patterns, so the days must start repeating soon. Find the repeat, then let a remainder skip almost a billion days. Viewers play, pause, step or scrub, switch language, change speed and try random a row of eight cells and a number of days, sometimes huge.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 0, 1, 0, 0, 1, 0], 1000000000] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 0, 1, 1, 0, 0, 1], 7] },
    ex1: { name: ["Vòng ngắn hơn", "A shorter loop"], input: [[1, 1, 0, 1, 1, 0, 1, 1], 100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(8, () => r(0, 1)), r(0, 1) ? r(1, 20) : r(1, 1000000000)];
  },
  code: [
    ["ghi lại hàng của từng ngày,     từ ngày 0", "write down the row of each day,     from day 0"],
    ["chưa tới ngày n và chưa thấy hàng lặp lại:", "until day n,     or until a row repeats:"],
    ["    ô giữa = 1 nếu hai bên nó giống nhau,     hai đầu = 0", "    inner cell = 1 if both neighbours are equal,     ends = 0"],
    ["hàng ngày b giống ngày a:     vòng dài L = b − a", "day b looks like day a:     loop length L = b − a"],
    ["đáp án là hàng của ngày a + (n − a) chia L lấy dư", "the answer is the row of day a + (n − a) mod L"],
  ],

  record([C, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const nx = (s) => s.map((_, i) => (i && i < 7 && s[i - 1] === s[i + 1] ? 1 : 0)), R = [C], ky = new Map([[C.join(""), 0]]); let a = -1, b = -1; while (R.length <= n) { const s = nx(R.at(-1)), k = s.join(""); R.push(s); if (ky.has(k)) { a = ky.get(k); b = R.length - 1; break; } ky.set(k, R.length - 1); } const jp = b > 0 && n > b, L = b - a, d = jp ? a + ((n - a) % L) : n, answer = R[d], m = R.length - 1;
    push(0, [`${num(n)} ngày sau trông thế nào?`, `What does it look like after ${numE(n)} day${es(n)}?`], ["Mỗi ngày, ô ở giữa thành 1 (có người) nếu <b>hai ô hai bên giống nhau</b>, không thì thành 0. Hai ô đầu luôn thành 0.", "Each day an inner cell becomes 1 (taken) if <b>its two neighbours are equal</b>, else 0. The two end cells always become 0."], { k: 0 });
    push(0, [`Đáp án: ${answer.join(" ")}`, `The answer: ${answer.join(" ")}`], ["Đậm là có người, nhạt là trống.", "Dark is taken, light is empty."], { k: 0 });
    push(1, ["Tính từng ngày một?", "Work it out day by day?"], ["n có thể tới <b>một tỉ</b>. Tính từng ngày thì quá lâu.", "n can be <b>a billion</b>. Going day by day takes far too long."], { k: 0 });
    push(2, ["Rồi sẽ phải lặp lại", "It has to repeat"], ["8 ô, mỗi ô 0 hoặc 1: chỉ có <b>256</b> kiểu hàng. Hàng hôm nay quyết định hàng ngày mai, nên <b>gặp lại một hàng cũ là cả chuỗi lặp lại</b>.", "8 cells of 0 or 1 make only <b>256</b> rows. Today fixes tomorrow, so <b>once a row comes back, the whole run repeats</b>."], { k: 0, lines: [0] });
    for (let i = 1; i <= Math.min(2, m); i++) { const c = R[i].reduce((s, v) => s + v, 0); push(2, [`Ngày ${i}`, `Day ${i}`], i === 1 ? ["Nhìn hàng trên: ô nào có hai bên giống nhau thì thành 1.", "Look at the row above: a cell whose neighbours are equal becomes 1."] : [`Làm tiếp từ hàng của ngày ${i - 1}: có ${c} ô thành 1.`, `Go on from the row of day ${i - 1}: ${c} cell${es(c)} become${c === 1 ? "s" : ""} 1.`], { k: i, u: i, lines: [1, 2] }); }
    if (m > 2) push(2, b > 0 ? [`Ngày ${b} giống hệt ngày ${a}`, `Day ${b} looks just like day ${a}`] : [`Tới ngày ${m} là xong`, `Day ${m} is the end`], b > 0 ? [`Vậy cứ <b>${L} ngày</b> là lặp lại một lần.`, `So everything repeats every <b>${L} day${es(L)}</b>.`] : ["n nhỏ nên tính thẳng, chưa kịp lặp lại.", "n is small, so we get there before anything repeats."], b > 0 ? { k: m, a, b, lines: [2, 3] } : { k: m, u: m, lines: [1, 2] });
    if (jp) push(2, [`Nhảy thẳng tới ngày ${d}`, `Jump straight to day ${d}`], [`(${num(n)} − ${a}) chia ${L} dư ${d - a}, nên ngày ${num(n)} giống ngày ${a} + ${d - a} = <b>${d}</b>.`, `(${numE(n)} − ${a}) mod ${L} = ${d - a}, so day ${numE(n)} looks like day ${a} + ${d - a} = <b>${d}</b>.`], { k: m, a, b, d, lines: [4] });
    end([`<b>[${answer.join(", ")}]</b>`, `<b>[${answer.join(", ")}]</b>`], ["Tối đa 256 hàng, <b>không phụ thuộc n</b>.", "At most 256 rows, <b>whatever n is</b>."], ["Ít trạng thái mà số bước khổng lồ? <b>Tìm vòng lặp</b>, rồi chia lấy dư.", "Few states but a huge number of steps? <b>Find the loop</b>, then take the remainder."], { k: m, a: jp ? a : -1, b: jp ? b : -1, d });
    return { answer, steps, R, n, m, answer };
  },

  draw(st, g, { R, n, m, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const h = 20, u = Math.min(29, (W - 130) / 8), x0 = W / 2 - 4 * u + 8, X = (j) => x0 + (j + 0.5) * u, y0 = y + 12, Y = (i) => y0 + i * h; for (let i = 0; i <= st.k; i++) { const hot = i === st.d, pr = i === st.a || i === st.b, now = st.u === i; g.text("d" + i, x0 - 8, Y(i), [`ngày ${i}`, `day ${i}`], { size: 12.5, a: "end", bold: hot || pr || now, c: hot ? "g2" : pr ? "g1" : now ? "ink" : "soft" }); R[i].forEach((v, j) => g.box("c" + i + "_" + j, X(j), Y(i), u - 3, h - 3, { t: String(v), size: 12, bold: !!v, r: 4, c: v ? (hot ? "g2" : pr ? "g1" : "g0") : "line", ink: v ? undefined : "soft", fill: v ? "tint" : "pane" })); if (hot) g.box("hb", x0 + 4 * u, Y(i), 8 * u + 3, h + 1, { r: 5, c: "g2", fill: "none", on: true, layer: 2 }); } if (st.b > 0) { const xr = x0 + 8 * u + 7; g.line("l1", xr, Y(st.a), xr, Y(st.b), { c: "g1", w: 3 }); g.line("l2", xr - 4, Y(st.a), xr, Y(st.a), { c: "g1", w: 3 }); g.line("l3", xr - 4, Y(st.b), xr, Y(st.b), { c: "g1", w: 3 }); g.text("lt", xr + 7, (Y(st.a) + Y(st.b)) / 2, String(st.b - st.a), { size: 15, bold: true, c: "g1", a: "start" }); } y = Y(st.k) + 20;
    if (st.done) ans([answer.join(" "), answer.join(" ")]);
    g.text("floor", 0, y, "");
  },
};
