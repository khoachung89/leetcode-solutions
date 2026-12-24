const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1223, Dice Roll Simulation. Roll sequences are counted by last face and by how many times in a row it has come up. Viewers play, pause, step or scrub, switch language, change speed and try random limits. It reads like a dynamic programming table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính, n = 3", "Main example, n = 3"], input: [3, [1, 1, 1, 2, 2, 3]] },
    ones: { name: ["Không được lặp", "No repeats"], input: [2, [1, 1, 1, 1, 1, 1]] },
    loose: { name: ["Giới hạn rộng", "Loose limits"], input: [4, [4, 4, 3, 2, 3, 4]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [2 + R(3), Array.from({ length: 6 }, () => 1 + R(4))]; },
  code: [
    ["run[f][0] = 1       # một lần đổ, mỗi mặt", "run[f][0] = 1       # one roll, each face"],
    "for _ in range(n - 1):",
    ["    total = tổng cả bảng", "    total = sum of the table"],
    "    for f in range(6):",
    ["        new[f][0] = total - sum(run[f])   # chuỗi mới", "        new[f][0] = total - sum(run[f])   # new streak"],
    "        for k in range(1, rollMax[f]):",
    ["            new[f][k] = run[f][k-1]       # nối dài", "            new[f][k] = run[f][k-1]       # one longer"],
    ["return tổng cả bảng % MOD", "return sum of the table % MOD"],
  ],

  record([n, lim]) {
    const MOD = 1000000007, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, sum = (r) => r.reduce((t, x) => (t + x) % MOD, 0), all = (T) => sum(T.map(sum));
    let T = lim.map((m) => Array.from({ length: m }, (_, k) => (k ? 0 : 1))); const tabs = [T];
    for (let i = 1; i < n; i++) { const t = all(T); T = T.map((row) => row.map((_, k) => (k ? row[k - 1] : (t - sum(row) + MOD) % MOD))); tabs.push(T); }
    const answer = all(T);
    if (n <= 5) { let c = 0; const go = (i, f, k) => { if (i === n) { c++; return; } for (let h = 0; h < 6; h++) { const z = h === f ? k + 1 : 1; if (z <= lim[h]) go(i + 1, h, z); } }; go(0, -1, 0); if (c !== answer) throw new Error(`enumeration gives ${c}, not ${answer}`); }
    const tight = lim.indexOf(Math.min(...lim)), bad = lim[tight] < n ? Array(lim[tight] + 1).fill(tight + 1).join("") : null, free = 6 ** Math.min(n, 9), fmt = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    const wide = lim.findIndex((m) => m > 1), f0 = wide < 0 ? 0 : wide;

    push(0, ["Xúc xắc có giới hạn lặp", "A die with a limit on repeats"], [`Đổ ${n} lần. Số dưới mỗi mặt là <b>số lần liền nhau tối đa</b> của mặt đó. Đếm số dãy kết quả hợp lệ.`, `Roll ${s(n, "time", "times")}. The number under each face is the <b>most times in a row</b> it may come up. Count the valid sequences.`], { rule: true });
    push(1, ["Đếm hết rồi trừ?", "Count all, then subtract?"], [bad ? `Dãy có <b>${bad}</b> là sai. Nhưng một dãy có thể phạm luật <b>nhiều chỗ</b>, trừ rất dễ nhầm. Liệt kê 6ⁿ dãy thì quá lâu.` : "Số dãy là 6ⁿ, <b>liệt kê hết thì quá lâu</b> khi n lên tới 5000.", bad ? `A sequence with <b>${bad}</b> is invalid. But one sequence may break the rule in <b>several places</b>, so subtracting is error-prone. Listing 6ⁿ takes too long.` : "There are 6ⁿ sequences, <b>far too many to list</b> when n reaches 5000."], { rule: true, red: bad ? tight : -1 });
    push(2, ["Nhớ mặt cuối và số lần liền", "Remember the last face and its streak"], ["Lần đổ tiếp có được hay không chỉ tùy vào <b>mặt cuối</b> và nó đã ra <b>mấy lần liền</b>. Mỗi ô đếm số dãy như vậy.", "Whether the next roll is allowed depends only on the <b>last face</b> and how many times <b>in a row</b> it came up. Each cell counts such sequences."], { a: 0, blank: true });
    push(2, ["Sau lần đổ 1", "After roll 1"], ["Mỗi mặt có <b>1 dãy</b>, và mới ra liền 1 lần.", "Each face has <b>1 sequence</b>, with a streak of 1."], { a: 0, lines: [0] });
    const cap = Math.min(n, 8);
    for (let i = 1; i < cap; i++) {
      const A = tabs[i - 1], B = tabs[i], t = all(A), drop = lim.map((m, f) => A[f][m - 1]), lost = sum(drop), any = lim.some((m) => m > 1);
      if (any) push(2, [`Lần đổ ${i + 1}: ra lại mặt cũ`, `Roll ${i + 1}: same face again`], [`Số lần liền <b>tăng thêm 1</b>, nên mọi số tụt xuống một hàng.${lost ? " Số ở <b>ô đáy cột</b> đã hết mức, bỏ đi." : ""}`, `The streak <b>grows by 1</b>, so every number moves down a row.${lost ? " Numbers at the <b>bottom of a column</b> are at the limit and drop out." : ""}`], { a: i - 1, b: i, move: true, lines: [5, 6] });
      push(2, [`Lần đổ ${i + 1}: ra mặt khác`, `Roll ${i + 1}: a different face`], [`Hàng đầu: lấy <b>tổng cả bảng cũ</b> trừ cột của chính nó. Mặt ${f0 + 1}: <b>${t} − ${sum(A[f0])} = ${B[f0][0]}</b>.`, `Top row: the <b>old table's total</b> minus the face's own column. Face ${f0 + 1}: <b>${t} − ${sum(A[f0])} = ${B[f0][0]}</b>.`], { a: i, fresh: true, f0, lines: [2, 3, 4] });
    }
    if (n > cap) push(2, [`Làm tiếp tới lần đổ ${n}`, `Continue to roll ${n}`], ["Lặp lại <b>đúng hai việc đó</b>, luôn chia lấy dư cho 10⁹ + 7.", "Repeat <b>the same two things</b>, always modulo 10⁹ + 7."], { a: n - 1, lines: [1] });
    const fin = { a: n - 1, sums: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], n <= 9 ? [`Cộng cả bảng được <b>${fmt(answer)}</b>, trên tổng số ${fmt(free)} dãy không giới hạn.`, `The whole table adds up to <b>${fmt(answer)}</b>, out of ${fmt(free)} sequences without limits.`] : ["Cộng <b>cả bảng</b> rồi chia lấy dư cho 10⁹ + 7.", "Add the <b>whole table</b>, modulo 10⁹ + 7."], { ...fin, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần đổ chỉ tính lại bảng 6 cột, tối đa 15 hàng: thời gian <b>O(n · 6 · 15)</b>, bộ nhớ chỉ <b>một bảng</b>.", "Each roll rebuilds a table of 6 columns and at most 15 rows: time <b>O(n · 6 · 15)</b>, memory just <b>one table</b>."], fin);
    push(3, ["Điều nên nhớ", "What to remember"], ["Luật nói về <b>số lần liền nhau</b> thì đưa số đó vào trạng thái. Đi tiếp chỉ có hai kiểu: <b>nối dài</b> hoặc <b>bắt đầu lại</b>.", "When a rule is about <b>repeats in a row</b>, put that count in the state. Then you only <b>extend</b> or <b>start over</b>."], fin);
    return { answer, steps, tabs, lim };
  },

  draw(st, g, { tabs, lim }) {
    const { W } = g, side = W > 640, R = Math.max(...lim), lx = side ? 90 : 48, gap = side ? 92 : (W - lx - 6) / 6, tot = lx + 6 * gap, x0 = (W - tot) / 2 + lx, X = (f) => x0 + (f + 0.5) * gap, d = 38, rh = 46, Y = (k) => 96 + k * rh, A = tabs[st.a], B = st.b !== undefined ? tabs[st.b] : null, sum = (r) => r.reduce((t, x) => t + x, 0);
    const PIP = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
    g.text("floor", 0, Y(R - 1) + 62, "");
    for (let f = 0; f < 6; f++) {
      const c = st.red === f ? "red" : "g0"; g.box("d" + f, X(f), 24, d, d, { c, r: 8, fill: "pane", on: st.red === f || (st.fresh && f === st.f0) });
      PIP[f + 1].forEach((p) => g.box(`p${f}-${p}`, X(f) + ((p % 3) - 1) * 10, 24 + (Math.floor(p / 3) - 1) * 10, 7, 7, { c, fill: "solid", r: 4, layer: 2 }));
      if (st.rule) { g.text("m" + f, X(f), 66, String(lim[f]), { size: 16, c: st.red === f ? "red" : "ink", bold: true }); for (let k = 0; k < lim[f]; k++) g.box(`c${f}-${k}`, X(f), Y(k), gap - 8, rh - 8, { c, fill: "tint", t: String(f + 1), size: 16 }); continue; }
      for (let k = 0; k < lim[f]; k++) {
        const v = B ? (k ? B[f][k] : null) : st.fresh || !st.blank ? A[f][k] : null, hot = B ? k > 0 : st.fresh ? k === 0 : false;
        g.box(`c${f}-${k}`, X(f), Y(k), gap - 8, rh - 8, { t: v === null ? "" : String(v), size: 16, bold: true, c: hot ? (B ? "g2" : "g1") : v === null ? "soft" : "g0", fill: v ? "tint" : "pane", on: hot && (B || f === st.f0), dim: v === 0 && !hot });
      }
      if (B && A[f][lim[f] - 1]) g.text("x" + f, X(f), Y(lim[f] - 1) + 30, `✕ ${A[f][lim[f] - 1]}`, { size: 14, c: "red", bold: true });
      if (st.sums) g.text("s" + f, X(f), Y(R - 1) + 34, String(sum(A[f])), { size: 15, bold: true, c: "ink" });
    }
    if (!st.rule) { for (let k = 0; k < R; k++) g.text("r" + k, x0 - 6, Y(k), side ? [`${k + 1} lần liền`, `${k + 1} in a row`] : [`${k + 1} lần`, `${k + 1}×`], { size: 14, a: "end" }); if (st.sums) g.text("rs", x0 - 6, Y(R - 1) + 34, ["tổng", "sum"], { size: 14, a: "end" }); }
    else g.text("r0", x0 - 6, 66, ["tối đa", "max"], { size: 14, a: "end" });
  },
};
