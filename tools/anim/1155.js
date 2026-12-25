const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1155, Number of Dice Rolls With Target Sum. The last die shows 1 to k, so the ways to reach s are the sum of k neighbouring cells in the row above. Moving one cell right adds one number and drops one. Viewers play, pause, step or scrub, switch language, change speed and try random small n, k, target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 4, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 6, 7] },
    ex1: { name: ["Không thể", "Impossible"], input: [1, 6, 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 4), r(1, 6), r(1, 11)];
  },
  code: [
    ["cách[0] = 1,     các tổng khác = 0          (chưa tung con nào)", "ways[0] = 1,     all other sums = 0          (no die rolled yet)"],
    ["lặp n lần, mỗi lần thêm một con:", "repeat n times, one more die each time:"],
    ["    cửa sổ = 0", "    window = 0"],
    ["    với s từ 1 đến target:     cửa sổ + cách[s − 1],     bỏ cách[s − k − 1]", "    for s from 1 to target:     window + ways[s − 1],     minus ways[s − k − 1]"],
    ["        mới[s] = cửa sổ          (tổng k ô liền trước ở hàng trên)", "        new[s] = window          (the k cells just before, one row up)"],
    ["trả về cách[target]          (mod 1.000.000.007)", "return ways[target]          (mod 1,000,000,007)"],
  ],

  record([n, k, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MOD = 1000000007, W0 = [[1, ...Array(G).fill(0)]]; for (let i = 0; i < n; i++) { const a = W0[i], b = Array(G + 1).fill(0); let w = 0; for (let s = 1; s <= G; s++) { w += a[s - 1]; if (s - k - 1 >= 0) w -= a[s - k - 1]; w = ((w % MOD) + MOD) % MOD; b[s] = w; } W0.push(b); } const answer = W0[n][G], sm = n <= 5 && G <= 12, tot = k ** n;
    push(0, [`${num(n)} xúc xắc ${num(k)} mặt, tổng ${num(G)}`, `${numE(n)} ${k === 1 ? "one" : numE(k)}-sided di${n === 1 ? "e" : "ce"}, total ${numE(G)}`], ["Mỗi con ra một số từ 1 tới k. Có bao nhiêu kết quả <b>(tính cả thứ tự)</b> có tổng đúng bằng target?", "Each die shows 1 to k. How many outcomes <b>(order counts)</b> add up to exactly the target?"], { r: 0 });
    push(0, [`${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], n * k < G ? [`Tổng lớn nhất chỉ là ${num(n * k)}.`, `The largest possible total is just ${numE(n * k)}.`] : G < n ? [`Tổng nhỏ nhất đã là ${num(n)}.`, `The smallest total is already ${numE(n)}.`] : ["Đếm mà không cần liệt kê.", "They can be counted without listing them."], { r: 0 });
    push(1, ["Liệt kê mọi kết quả?", "List every outcome?"], [tot < 1e6 ? `Ở đây có ${num(k)}<sup>${n}</sup> = ${num(tot)} kết quả. Với 30 con 30 mặt thì <b>không bao giờ xong</b>.` : `Có ${num(k)}<sup>${n}</sup> kết quả, <b>không bao giờ xong</b>.`, tot < 1e6 ? `Here there are ${numE(k)}<sup>${n}</sup> = ${numE(tot)}. With 30 dice of 30 sides it would <b>never end</b>.` : `There are ${numE(k)}<sup>${n}</sup>, which would <b>never end</b>.`], { r: 0 });
    push(2, ["Nhìn vào con xúc xắc cuối", "Look at the last die"], ["Nó ra f thì các con trước phải có tổng <b>s − f</b>. Chỉ cần <b>số cách cho mỗi tổng</b>, không cần biết từng con ra gì.", "If it shows f, the earlier ones must total <b>s − f</b>. Only the <b>number of ways per total</b> matters, not each die."], { r: 0, z: 1, lines: [0] });
    if (sm) { const sum = (i, s) => { const p = []; for (let q = Math.max(0, s - k); q < s; q++) p.push(W0[i - 1][q]); return p; }, tw = (i, s, l) => { const p = sum(i, s); push(2, [`Con ${i}, tổng ${s}: ${num(W0[i][s])} cách`, `Die ${i}, total ${s}: ${numE(W0[i][s])} way${es(W0[i][s])}`], [`${p.length > 1 ? `${p.map(num).join(" + ")} = <b>${num(W0[i][s])}</b>` : `Chỉ có một ô: <b>${num(W0[i][s])}</b>`}${l ? ". Sang phải một ô: thêm một số, bỏ một số" : ""}.`, `${p.length > 1 ? `${p.map(numE).join(" + ")} = <b>${numE(W0[i][s])}</b>` : `Just one cell: <b>${numE(W0[i][s])}</b>`}${l ? ". One cell to the right: one number joins, one leaves" : ""}.`], { r: i, s, z: 1, lines: [3, 4] }); }; for (let i = 1; i <= n; i++) { if (i === 1) { push(2, ["Con thứ nhất", "The first die"], [`Mỗi tổng từ 1 tới ${num(Math.min(k, G))} có đúng 1 cách.`, `Each total from 1 to ${numE(Math.min(k, G))} has exactly 1 way.`], { r: 1, s: G + 1, z: 1, lines: [1, 2, 3, 4] }); if (n === 1) tw(1, G, 0); continue; } const s0 = Math.min(k + 1, G); if (i < n || G > 2) { if (s0 < G || i < n) tw(i, s0, 0); if (s0 + 1 < G && (i === 2 || n <= 3)) tw(i, s0 + 1, 1); } if (i < n) push(2, [`Xong hàng ${i} xúc xắc`, `The row for ${i} dice is done`], ["Dùng nó để tính hàng tiếp theo.", "It feeds the next row."], { r: i, s: G + 1, z: 1, lines: [1] }); else tw(i, G, 0); } } else push(2, ["Mỗi hàng một lượt cửa sổ trượt", "One sliding window per row"], [`${num(n)} hàng, mỗi hàng ${num(G)} ô.`, `${numE(n)} rows of ${numE(G)} cells.`], { r: 0, z: 1, lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi ô O(1) nhờ cửa sổ trượt: <b>O(n · target)</b>.", "O(1) per cell thanks to the sliding window: <b>O(n · target)</b>."], ["Mỗi ô là tổng của <b>k ô liền nhau</b>? Trượt cửa sổ, đừng cộng lại từ đầu.", "Is each cell the sum of <b>k neighbours</b>? Slide the window instead of adding again."], { r: n, s: G + 1, z: 1, f: 1, lines: [5] });
    return { answer, steps, B: sm ? W0 : [], n, k, G, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { B, n, k, G, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) chips("i", ["n = " + n, "k = " + k, "target = " + G], (v, i) => ["g0", "g1", "g3"][i], { size: 14, h: 27 }); else { const sw = 34, u = Math.min(44, (W - sw - 6) / (G + 1)), x0 = sw + (W - sw - 6 - (G + 1) * u) / 2, X = (j) => x0 + (j + 0.5) * u, h = 38, y0 = y + 30, Y = (i) => y0 + i * h; g.text("hs", x0 - 14, y + 7, ["tổng", "sum"], { size: 12, c: "soft" }); for (let j = 0; j <= G; j++) g.text("h" + j, X(j), y + 7, String(j), { size: 13, bold: j === G, c: j === G ? "g2" : "soft" }); for (let i = 0; i <= n; i++) { g.text("r" + i, x0 - 14, Y(i), String(i), { size: 13.5, bold: st.r === i && st.r > 0, c: st.r === i && st.r > 0 ? "g1" : "soft" }); for (let j = 0; j <= G; j++) { const sh = st.z && (i < st.r || (i === st.r && (i === 0 || j < st.s || j === st.s))), cu = i === st.r && j === st.s, src = st.s <= G && i === st.r - 1 && j < st.s && j >= st.s - k, v = B[i][j], fin = st.f && i === n && j === G; const t = sh ? String(v) : ""; g.box("c" + i + "_" + j, X(j), Y(i), u - 4, h - 8, { t, size: Math.max(11, Math.min(15, ((u - 6) / Math.max(1, t.length)) * 1.6)), bold: !!v, r: 6, c: fin || cu ? "g2" : src ? "g1" : sh && v ? "g0" : "line", fill: sh && (v || cu || src) ? "tint" : "pane", on: cu || !!fin, dash: !sh }); } } if (st.s <= G && st.r > 0) { const a = Math.max(0, st.s - k); g.box("win", (X(a) + X(st.s - 1)) / 2, Y(st.r - 1), (st.s - a) * u + 1, h - 1, { t: "", r: 8, c: "g1", fill: "none", on: true, layer: 2 }); } y = Y(n) + 24; note("cp", ["hàng: số xúc xắc, cột: tổng", "row: number of dice, column: total"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} cách`, `${outE} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
