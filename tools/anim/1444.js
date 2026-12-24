const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1444, Number of Ways of Cutting a Pizza. The piece still in hand is always a bottom-right corner, so one small table per number of people is enough. Viewers play, pause, step or scrub, switch language, change speed and try random pizzas. It reads like a grid dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[".AAA", ".AA.", ".A.."], 3] },
    lc: { name: ["Bánh 3 × 3", "A 3 × 3 pizza"], input: [["A..", "AAA", "..."], 3] },
    none: { name: ["Không đủ táo", "Too few apples"], input: [["A..", "...", "..A"], 3] },
  },
  random() { const r = 3 + Math.floor(Math.random() * 2), c = 3 + Math.floor(Math.random() * 2); return [Array.from({ length: r }, () => Array.from({ length: c }, () => (Math.random() < 0.5 ? "A" : ".")).join("")), 2 + Math.floor(Math.random() * 2)]; },
  code: [
    ["apples[r][c] = số táo ở góc dưới phải từ (r, c)", "apples[r][c] = apples in the corner from (r, c)"],
    ["dp[r][c] = 1 nếu góc đó có táo      # một người", "dp[r][c] = 1 if it has an apple     # one person"],
    "for _ in range(2, k + 1):",
    "    for r, c in cells:",
    ["        for nr > r: if hàng r..nr-1 có táo: new += dp[nr][c]", "        for nr > r: if rows r..nr-1 have one: new += dp[nr][c]"],
    ["        for nc > c: if cột c..nc-1 có táo: new += dp[r][nc]", "        for nc > c: if cols c..nc-1 have one: new += dp[r][nc]"],
    "return dp[0][0]",
  ],

  record([pz, k]) {
    const R = pz.length, C = pz[0].length, M = 1000000007, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), small = R <= 5 && C <= 5 && k <= 4;
    const ap = Array.from({ length: R + 1 }, () => Array(C + 1).fill(0)); for (let r = R - 1; r >= 0; r--) for (let c = C - 1; c >= 0; c--) ap[r][c] = (pz[r][c] === "A") + ap[r + 1][c] + ap[r][c + 1] - ap[r + 1][c + 1];
    const cuts = (r, c, d) => { const l = []; for (let q = r + 1; q < R; q++) l.push({ v: false, at: q, to: [q, c], ok: ap[r][c] > ap[q][c], n: d[q][c] }); for (let q = c + 1; q < C; q++) l.push({ v: true, at: q, to: [r, q], ok: ap[r][c] > ap[r][q], n: d[r][q] }); return l; };
    let dp = Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => +(ap[r][c] > 0))); const logs = [dp]; for (let p = 2; p <= k; p++) { const d = dp; dp = d.map((row, r) => row.map((_, c) => cuts(r, c, d).reduce((s, q) => (q.ok ? (s + q.n) % M : s), 0))); if (small) logs.push(dp); } const ans = dp[0][0];
    if (small) { const has = (r0, r1, c0, c1) => { for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) if (pz[r][c] === "A") return true; return false; }; const go = (r, c, p) => { if (p === 1) return +has(r, R, c, C); let s = 0; for (let q = r + 1; q < R; q++) if (has(r, q, c, C)) s += go(q, c, p - 1); for (let q = c + 1; q < C; q++) if (has(r, R, c, q)) s += go(r, q, p - 1); return s; }; const z = go(0, 0, k); if (z !== ans) throw new Error(`trying every cut gives ${z}, not ${ans}`); }

    const pe = (p) => (p === 1 ? "1 person" : `${p} people`), cN = (x) => `${x} ${x === 1 ? "cut" : "cuts"}`;
    push(0, ["Cắt bánh có táo", "Cut a pizza with apples"], [`Cắt thẳng ${k - 1} nhát để chia cho ${k} người. Cắt ngang thì cho đi <b>phần trên</b>, cắt dọc thì cho đi <b>phần trái</b>. <b>Miếng nào cũng phải có táo</b>. Có mấy cách?`, `Make ${k === 1 ? "no cuts" : `${k - 1} straight ${k === 2 ? "cut" : "cuts"}`} to serve ${pe(k)}. A flat cut gives away <b>the top</b>, an upright cut <b>the left</b>. <b>Every piece needs an apple</b>. How many ways?`], {});
    push(1, ["Thử mọi thứ tự cắt?", "Try every order of cuts?"], ["Mỗi nhát lại mở ra hàng chục nhát tiếp theo. Bánh 50 × 50 chia cho 10 người thì <b>quá nhiều</b>, mà nhiều cách cắt lại để lại <b>cùng một miếng</b>.", "Each cut opens dozens more. A 50 × 50 pizza for 10 people has <b>far too many</b>, yet many of them leave <b>the very same piece</b>."], {});
    push(2, ["Miếng còn lại luôn là góc dưới phải", "What is left is always a corner"], ["Cho đi phần trên hoặc phần trái thì còn lại <b>góc dưới phải</b>. Chỉ cần nhớ ô ở <b>góc trên trái của miếng đó</b>.", "Giving away the top or the left leaves <b>a bottom-right corner</b>. Just remember <b>the cell where it starts</b>."], small ? { cor: [Math.min(1, R - 1), Math.min(1, C - 1)], lines: [0] } : { lines: [0] });
    if (small) {
      push(2, ["Một người", "One person"], ["Miếng bắt đầu ở mỗi ô: có táo thì <b>1 cách</b>, không có thì <b>0</b>.", "For the piece starting at each cell: <b>1 way</b> if it has an apple, otherwise <b>0</b>."], { t: 0, lines: [1] });
      for (let p = 2; p < k; p++) { const d = logs[p - 2], w = logs[p - 1]; let b = null; w.forEach((row, r) => row.forEach((x, c) => { if ((r || c) && x && (!b || cuts(r, c, d).filter((q) => q.ok && q.n).length > cuts(...b, d).filter((q) => q.ok && q.n).length)) b = [r, c]; })); b = b || [0, 0]; const l = cuts(...b, d).filter((q) => q.ok); push(2, [`${p} người`, pe(p)], [`Mỗi ô: cộng số cách của <b>những miếng còn lại</b> sau mỗi nhát cắt hợp lệ. Ô tô cam lấy từ các ô xanh lá ở bảng trước.`, `For each cell, add the ways of <b>every piece left</b> after a valid cut. The orange cell adds the green cells of the table before.`], { prev: p - 2, t: p - 1, hot: b, src: l.map((q) => q.to), cor: b, calc: [{ t: `${l.map((q) => q.n).join(" + ") || 0} = ${w[b[0]][b[1]]}`, c: "g1" }].slice(l.length > 1 ? 0 : 1), lines: [2, 3, 4, 5] }); }
      if (k > 1) { let s = 0; const d = logs[k - 2]; cuts(0, 0, d).forEach((q) => { if (q.ok) s += q.n; const nm = q.v ? [`cột ${q.at}`, `column ${q.at}`] : [`hàng ${q.at}`, `row ${q.at}`]; push(2, [`Cả bánh: cắt sau ${nm[0]}`, `Whole pizza: cut after ${nm[1]}`], q.ok ? [`Phần cho đi có táo. Phần còn lại chia cho ${k - 1} người được <b>${q.n} cách</b>.`, `The part given away has an apple. The rest serves ${pe(k - 1)} in <b>${q.n} ${q.n === 1 ? "way" : "ways"}</b>.`] : ["Phần cho đi <b>không có táo</b>: nhát cắt này không được.", "The part given away has <b>no apple</b>, so this cut is not allowed."], { cut: q, t: k - 2, src: q.ok ? [q.to] : [], sum: s, lines: [q.v ? 5 : 4] }); }); } }
    else push(2, ["Thêm từng người", "One more person at a time"], ["Mỗi ô cộng số cách của những miếng còn lại sau mỗi nhát cắt có táo.", "Each cell adds the ways of the pieces left after every cut with an apple."], { lines: [1, 2, 3, 4, 5] });
    const E = small ? { t: k - 1, win: true } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], ans ? [`Cả chiếc bánh bắt đầu ở ô trên cùng bên trái: <b>${ans} cách</b>.`, `The whole pizza starts at the top-left cell: <b>${ans} ${ans === 1 ? "way" : "ways"}</b>.`] : ["Không cách nào cho ai cũng có táo: <b>0</b>.", "No way gives everyone an apple: <b>0</b>."], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi người một bảng, mỗi ô thử mọi nhát cắt: <b>k × R × C × (R + C)</b>.", "One table per person, every cut tried at each cell: <b>k × R × C × (R + C)</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cắt tới đâu cũng chỉ còn <b>một góc</b>, nên trạng thái nhỏ lại. Đếm sẵn táo trong mỗi góc để kiểm tra <b>chỉ bằng một phép trừ</b>.", "Every cut leaves just <b>a corner</b>, so there is little to remember. Count apples per corner first and each check is <b>one subtraction</b>."], E);
    return { answer: ans, steps, pz, k, R, C, logs, small };
  },

  draw(st, g, { pz, R, C, logs, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`bánh ${R} × ${C}`, `a ${R} × ${C} pizza`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const three = st.prev !== undefined, two = st.t !== undefined, u = Math.min(side ? 50 : 40, side ? (W - 154) / (3 * C) : ((W - 24) / 2) / C), gw = u * C, gap = side ? 70 : 18, px = two ? (side && three ? W / 2 - gw * 1.5 - gap : W / 2 - gw - gap / 2) : W / 2 - gw / 2, py = 40;
    pz.forEach((row, r) => [...row].forEach((ch, c) => { const X = px + (c + 0.5) * u, Y = py + (r + 0.5) * u, q = st.cut, gone = q && (q.v ? c < q.at : r < q.at), inC = st.cor && r >= st.cor[0] && c >= st.cor[1], col = gone ? (q.ok ? "g1" : "red") : (q && q.ok) || inC ? "g2" : "soft"; g.box(`p${r}-${c}`, X, Y, u - 3, u - 3, { c: col, fill: col === "soft" ? "pane" : "tint", dim: st.cor && !inC, r: 4 }); if (ch === "A") g.box(`a${r}-${c}`, X, Y, u * 0.4, u * 0.4, { c: "red", fill: "solid", r: 20, layer: 2, dim: st.cor && !inC }); }));
    if (two || st.cut) g.text("pl", px + gw / 2, 18, ["bánh", "pizza"], { size: 15, bold: true }); if (st.cut) { const q = st.cut; if (q.v) g.line("cut", px + q.at * u, py - 8, px + q.at * u, py + R * u + 8, { c: q.ok ? "g2" : "red", w: 4, layer: 2 }); else g.line("cut", px - 6, py + q.at * u, px + gw + 6, py + q.at * u, { c: q.ok ? "g2" : "red", w: 4, layer: 2 }); }
    const tab = (id, t, L, Y0) => { g.text("t" + id, L + gw / 2, Y0 - 22, [`${t + 1} người`, t ? `${t + 1} people` : "1 person"], { size: 15, bold: true }); logs[t].forEach((row, r) => row.forEach((v, c) => { const src = (three ? id === "o" : true) && st.src?.some(([a, b]) => a === r && b === c), hot = id === "n" && st.hot && st.hot[0] === r && st.hot[1] === c, fin = st.win && !r && !c, cc = hot ? "g1" : src || fin ? "g2" : "soft"; g.box(`${id}${r}-${c}`, L + (c + 0.5) * u, Y0 + (r + 0.5) * u, u - 3, u - 3, { t: String(v), size: 16, bold: cc !== "soft", c: cc, fill: cc === "soft" ? "pane" : "tint", on: hot || fin || (src && !!st.cut), dim: !v && cc === "soft", r: 4 }); })); };
    let bot = py + R * u; if (three) { if (side) { tab("o", st.prev, W / 2 - gw / 2, py); tab("n", st.t, W / 2 + gw / 2 + gap, py); } else { tab("o", st.prev, W / 2 + gap / 2, py); tab("n", st.t, W / 2 - gw / 2, bot + 42); bot += 42 + R * u; } } else if (two) tab("o", st.t, W / 2 + gap / 2, py);
    if (st.sum !== undefined) g.text("sum", W / 2, bot + 28, [`cộng dồn: ${st.sum} cách`, `total so far: ${st.sum}`], { size: 16, bold: true, c: "ink" }); g.text("floor", 0, bot + 46, "");
  },
};
