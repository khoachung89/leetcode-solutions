const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3238, Find the Number of Winning Players. Count balls by player and colour in a table. Player i wins when the largest count in their own row is strictly more than i. Viewers play, pause, step or scrub, switch language, change speed and try random games with 3 to 5 players and up to 9 picks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, [[0, 0], [1, 0], [2, 1], [1, 0], [2, 1], [2, 0], [3, 2]]] },
    ex1: { name: ["Đủ bi nhưng khác màu", "Enough balls, but all colours differ"], input: [3, [[1, 0], [1, 1], [2, 2], [2, 0], [2, 1]]] },
    ex2: { name: ["Ai cũng thắng", "Everybody wins"], input: [3, [[2, 1], [2, 1], [0, 3], [1, 2], [2, 1], [1, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5); return [n, arr(r(5, 9), () => [r(0, n - 1), r(0, 2)])];
  },
  code: [
    "def winningPlayerCount(n, pick):",
    "    counts = [[0] * 11 for _ in range(n)]",
    "    for player, color in pick:",
    "        counts[player][color] += 1",
    "    wins = 0",
    "    for i in range(n):",
    "        if max(counts[i]) > i:",
    "            wins += 1",
    "    return wins",
  ],

  record([n, K]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cs = [...new Set(K.map((k) => k[1]))].sort((a, b) => a - b), M = Array.from({ length: n }, () => cs.map(() => 0)), all = Array.from({ length: n }, (_, i) => K.filter((k) => k[0] === i).length), win = [], full = Array.from({ length: n }, (_, i) => cs.map((c) => K.filter((k) => k[0] === i && k[1] === c).length));
    const plainW = full.map((_, i) => K.some(([, c]) => K.filter((k) => k[0] === i && k[1] === c).length > i)), plain = plainW.filter(Boolean).length, naiveW = all.map((v, i) => v > i), naive = naiveW.filter(Boolean).length, cp = () => M.map((r) => [...r]), W1 = plainW.map((w, i) => (w ? i : -1)).filter((i) => i >= 0), bad = naiveW.findIndex((w, i) => w && !plainW[i]);
    push(0, ["Ai có đủ bi cùng màu?", "Who has enough balls of one colour?"], ["Mỗi lượt [người, màu] là một người nhặt một viên. Người <b>i</b> thắng khi có <b>nhiều hơn i</b> viên <b>cùng một màu</b>.", "Each pick [player, colour] is one ball taken. Player <b>i</b> wins with <b>more than i</b> balls of <b>the same colour</b>."], { M: cp(), p: 0 });
    push(0, [`Có ${plain} người thắng`, `${plain} player${es(plain)} win${plain === 1 ? "s" : ""}`], [plain ? `Người thắng: <b>${W1.join(", ")}</b>. Người 0 cần 1 viên, người 1 cần 2 viên cùng màu, cứ thế tăng dần.` : "Không ai có đủ bi cùng màu.", plain ? `Winner${es(plain)}: <b>${W1.join(", ")}</b>. Player 0 needs 1 ball, player 1 needs 2 of one colour, and so on.` : "Nobody has enough balls of one colour."], { M: full, p: K.length, w: plainW });
    push(1, bad >= 0 ? [`Đếm tổng số bi: người ${bad} thắng nhầm`, `Counting all balls: player ${bad} wins by mistake`] : ["Đếm tổng số bi là chưa đủ", "Counting all balls is not enough"], bad >= 0 ? [`Người ${bad} có ${all[bad]} viên, nhưng nhiều nhất chỉ <b>${Math.max(...full[bad])}</b> viên cùng màu. Gộp mọi màu lại thì ra ${naive} người thắng, <b>sai</b>.`, `Player ${bad} has ${all[bad]} ball${es(all[bad])}, but at most <b>${Math.max(...full[bad])}</b> of one colour. Lumping colours together gives ${naive} winner${es(naive)}, which is <b>wrong</b>.`] : [`Lần này gộp mọi màu cũng ra ${naive}, nhưng chỉ là tình cờ: đề đòi bi <b>cùng màu</b>.`, `Here lumping colours together also gives ${naive}, but only by luck: the balls must share <b>one colour</b>.`], { M: full, p: K.length, w: naiveW, all, bad: bad >= 0 ? bad : undefined });
    push(1, ["Đếm theo cặp (người, màu)", "Count by (player, colour)"], ["Lập bảng: mỗi người một hàng, mỗi màu một cột. Đếm xong, mỗi người chỉ cần <b>số lớn nhất trên hàng của mình</b>.", "Make a table: one row per player, one column per colour. After counting, each player needs only <b>the largest number in their row</b>."], { M: cp(), p: 0 });
    push(2, ["Bảng đếm toàn số 0", "The table starts at 0"], [`${n} người, chỉ vẽ ${cs.length} màu có xuất hiện.`, `${n} players; only the ${cs.length} colour${es(cs.length)} that appear${cs.length === 1 ? "s" : ""} ${cs.length === 1 ? "is" : "are"} drawn.`], { M: cp(), p: 0, lines: [1] });
    const big = K.length > 10;
    K.forEach(([i, c], t) => { const j = cs.indexOf(c); M[i][j]++; if (!big) push(2, [`Người ${i} nhặt một viên màu ${c}`, `Player ${i} takes a ball of colour ${c}`], [`Ô (người ${i}, màu ${c}) thành <b>${M[i][j]}</b>.`, `Cell (player ${i}, colour ${c}) becomes <b>${M[i][j]}</b>.`], { M: cp(), p: t + 1, i, j, lines: [2, 3] }); });
    if (big) push(2, ["Đếm hết các lượt nhặt", "Count all the picks"], [`${K.length} lượt.`, `${K.length} picks.`], { M: cp(), p: K.length, lines: [2, 3] });
    const w = Array(n).fill(null); let answer = 0;
    M.forEach((row, i) => { const m = Math.max(...row); w[i] = m > i; if (w[i]) answer++; push(2, w[i] ? [`Người ${i}: ${m} > ${i}, thắng`, `Player ${i}: ${m} > ${i}, wins`] : [`Người ${i}: ${m} ${m === i ? "=" : "<"} ${i}, không thắng`, `Player ${i}: ${m} ${m === i ? "=" : "<"} ${i}, does not win`], [m === i ? `Nhiều nhất ${m} viên cùng màu, phải <b>hơn hẳn</b> ${i} mới được. Đang có ${answer} người thắng.` : `Nhiều nhất ${m} viên cùng màu. Đang có ${answer} người thắng.`, m === i ? `At most ${m} of one colour; it must be <b>strictly more</b> than ${i}. ${answer} winner${es(answer)} so far.` : `At most ${m} of one colour. ${answer} winner${es(answer)} so far.`], { M: cp(), p: K.length, w: [...w], row: i, m, lines: w[i] ? [5, 6, 7] : [5, 6] }); });
    if (answer !== plain) throw new Error("differs");
    end([`Có <b>${answer}</b> người thắng.`, `<b>${answer}</b> player${es(answer)} win${answer === 1 ? "s" : ""}.`], ["Đếm một lượt rồi quét bảng n × 11: <b>O(số lượt nhặt + 11n)</b>.", "One pass to count, then scan an n × 11 table: <b>O(picks + 11n)</b>."], ["Điều kiện gắn với <b>hai thứ cùng lúc</b> (người và màu) thì đếm theo cặp, bằng <b>bảng hai chiều</b> khi cả hai đều nhỏ.", "When a rule ties <b>two things together</b> (player and colour), count by pair, in a <b>two-dimensional table</b> when both are small."], { M: cp(), p: K.length, w: [...w], lines: [8] });
    return { answer, steps, n, K, cs, big };
  },

  draw(st, g, { n, K, cs, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!big) { const c = Math.min(44, (W - 8) / K.length); K.forEach(([i, k], t) => { const on = st.i !== undefined && t === st.p - 1; g.box("k" + t, W / 2 + (t - (K.length - 1) / 2) * c, y + 17, c - 4, 30, { t: i + "," + k, size: Math.min(15, (c - 9) / 3 * 1.8), bold: true, r: 6, c: on ? "g1" : t < st.p ? "g0" : "line", fill: on ? "solid" : t < st.p ? "tint" : "pane" }); }); y += 38; note("kn", ["mỗi lượt: người, màu", "each pick: player, colour"], { size: 13 }); }
    y += 6;
    const q = cs.length > 4, sw = 62, tail = 64, R = table("m", st.M, (v, i, j) => (st.i === i && st.j === j ? "g1#" : st.row === i ? (v === st.m && v ? (st.w[i] ? "g2#" : "red") : "g1") : v ? "g0" : "line"), { max: 50, h: 40, w: W - 8 - tail, x: W / 2 - tail / 2, side: st.M.map((_, i) => [`người ${i}`, `player ${i}`]), sw, top: cs.map((c) => (q ? c : [`màu ${c}`, `col. ${c}`])), size: 18 });
    const tx = R.X(cs.length - 1) + R.c / 2 + 32;
    g.text("th", tx, R.Y(0) - 28, st.all ? ["cộng cả", "in all"] : ["cần >", "needs >"], { size: 13 });
    st.M.forEach((_, i) => { const z = st.w && st.w[i] !== null ? st.w[i] : null; g.box("w" + i, tx, R.Y(i), 50, 32, { t: st.all ? st.all[i] + (st.all[i] > i ? " > " : " ≤ ") + i : i + (z === null ? "" : z ? " ✓" : " ✗"), size: 15, bold: true, r: 7, c: st.bad === i ? "red" : z ? "g2" : z === false ? "soft" : "line", fill: z && st.done ? "solid" : z || st.bad === i ? "tint" : "pane" }); });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
