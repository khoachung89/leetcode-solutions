const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2660, Determine the Winner of a Bowling Game. Plain simulation with one careful rule. A turn counts double when either of the two turns just before it knocked down all 10 pins, so look back two places, not one. Viewers play, pause, step or scrub, switch language, change speed and try random short bowling games.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 10, 2, 9], [8, 7, 9, 6]] },
    ex1: { name: ["Hòa điểm", "A draw"], input: [[10, 10, 10], [10, 10, 10]] },
    ex2: { name: ["Hai lượt sau đều là 0", "Two zeros right after a strike"], input: [[0, 10, 0, 0, 5], [5, 5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5), t = () => (r(0, 3) === 0 ? 10 : r(0, 9)); return [arr(n, t), arr(n, t)];
  },
  code: [
    "def score(p):",
    "    total = 0",
    "    for i, x in enumerate(p):",
    "        double = 10 in p[max(0, i - 2):i]",
    "        total += 2 * x if double else x",
    "    return total",
    "a, b = score(player1), score(player2)",
    "return 1 if a > b else 2 if b > a else 0",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, G = [A, B], calc = (p, back) => p.map((x, i) => (p.slice(Math.max(0, i - back), i).includes(10) ? 2 * x : x)), sum = (p) => p.reduce((a, v) => a + v, 0), PT = G.map((p) => calc(p, 2)), T = PT.map(sum), win = (t) => (t[0] > t[1] ? 1 : t[1] > t[0] ? 2 : 0), answer = win(T), one = G.map((p) => sum(calc(p, 1))), w1 = win(one);
    G.forEach((p, g) => { let left = 0, t = 0; for (const x of p) { t += left > 0 ? 2 * x : x; left = x === 10 ? 2 : left - 1; } if (t !== T[g]) throw new Error("looking back differs from the countdown"); });
    const who = (w) => (w ? [`người ${w} thắng`, `player ${w} wins`] : ["hòa", "a draw"]), cap = (s) => s[0].toUpperCase() + s.slice(1), W0 = who(answer), W1 = who(w1), missed = one[0] !== T[0] || one[1] !== T[1], none = [0, 0], all = [n, n], pin = (x) => `${x} pin${es(x)}`;
    push(0, ["Ai thắng ván bowling?", "Who wins at bowling?"], ["Mỗi lượt được số điểm bằng số ki đổ. Nếu <b>một trong hai lượt ngay trước</b> đổ đủ 10 ki, lượt đó <b>tính gấp đôi</b>.", "A turn scores the pins it knocks down. If <b>either of the two turns just before</b> knocked down all 10, it <b>counts double</b>."], { k: none });
    push(0, [`${T[0]} và ${T[1]}: ${W0[0]}`, `${T[0]} to ${T[1]}: ${W0[1]}`], ["Trả về 1 hoặc 2 cho người thắng, <b>0</b> nếu hòa.", "Return 1 or 2 for the winner, or <b>0</b> for a draw."], { k: all, fin: 1 });
    push(1, ["Bẫy: chỉ nhìn lại một lượt", "The trap: looking back only one turn"], w1 !== answer ? [`Khi đó điểm là ${one[0]} và ${one[1]}, tức là ${W1[0]}: <b>sai</b>. Lượt cách một lượt sau cú 10 ki cũng được gấp đôi.`, `That gives ${one[0]} to ${one[1]}, so ${W1[1]}: <b>wrong</b>. The second turn after a 10 is doubled too.`] : missed ? [`Khi đó điểm là ${one[0]} và ${one[1]} thay vì ${T[0]} và ${T[1]}. Kết quả chỉ đúng nhờ <b>may mắn</b>.`, `That gives ${one[0]} to ${one[1]} instead of ${T[0]} to ${T[1]}. The result is right only by <b>luck</b>.`] : ["Ở đây tổng điểm không đổi, nhưng nói chung lượt <b>thứ hai</b> sau cú 10 ki cũng được gấp đôi.", "Here the totals do not change, but in general the <b>second</b> turn after a 10 is doubled too."], { k: all, one: 1 });
    push(1, ["Một hàm chung cho cả hai người", "One function for both players"], ["Lượt đầu tiên không có lượt trước, lượt thứ hai chỉ có một: đừng đọc <b>ra ngoài mảng</b>.", "The first turn has none before it and the second has only one: do not read <b>outside the array</b>."], { k: none });
    G.forEach((p, g) => { let t = 0; p.forEach((x, i) => { t += PT[g][i]; const s = p.slice(Math.max(0, i - 2), i).includes(10), k = g ? [n, i + 1] : [i + 1, 0]; push(2, [`Người ${g + 1}, lượt ${i}: ${s ? `2 × ${x} = ${2 * x}` : x} điểm`, `Player ${g + 1}, turn ${i}: ${s ? `2 × ${x} = ${2 * x}` : x} point${es(PT[g][i])}`], [i === 0 ? `Chưa có lượt nào trước đó. Tổng: <b>${t}</b>.` : s ? `Trong hai lượt trước có cú 10 ki: <b>gấp đôi</b>. Tổng: <b>${t}</b>.` : `Ngay trước đó không có cú 10 ki nào. Tổng: <b>${t}</b>.`, i === 0 ? `No turn comes before it. Total: <b>${t}</b>.` : s ? `One of the two turns before was a 10: <b>double</b>. Total: <b>${t}</b>.` : `No 10 just before it. Total: <b>${t}</b>.`], { k, g, i, dbl: s ? 1 : 0, lines: i ? [2, 3, 4] : [0, 1, 2, 3, 4] }); }); });
    push(2, [`${T[0]} ${T[0] > T[1] ? ">" : T[0] < T[1] ? "<" : "="} ${T[1]}: ${W0[0]}`, `${T[0]} ${T[0] > T[1] ? ">" : T[0] < T[1] ? "<" : "="} ${T[1]}: ${W0[1]}`], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { k: all, fin: 1, lines: [6, 7] });
    end([`${cap(W0[0])}, trả về <b>${answer}</b>.`, `${cap(W0[1])}, so return <b>${answer}</b>.`], ["Mỗi lượt nhìn lại nhiều nhất hai ô: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each turn looks back at most two cells: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Bài mô phỏng khó ở chỗ <b>đọc đúng luật</b>. Viết một hàm dùng chung để không sai hai lần.", "In a simulation the hard part is <b>reading the rule right</b>. One shared function avoids making a mistake twice."], { k: all, fin: 1 });
    return { answer, steps, G, PT, P1: G.map((p) => calc(p, 1)), n };
  },

  draw(st, g, { G, PT, P1, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    G.forEach((p, g) => {
      const pts = st.one ? P1[g] : PT[g], t = pts.slice(0, st.k[g]).reduce((a, v) => a + v, 0), bad = st.one && t !== PT[g].reduce((a, v) => a + v, 0);
      note("h" + g, st.k[g] ? [`người ${g + 1}: tổng ${t}`, `player ${g + 1}: total ${t}`] : [`người ${g + 1}`, `player ${g + 1}`], { size: 14.5, bold: true, c: bad ? "red" : st.fin && answer === g + 1 ? "g2" : "ink" });
      table("p" + g, [p, pts.map((v, i) => (i < st.k[g] ? v : ""))], (v, i, j) => { const now = st.g === g && st.i === j; if (i === 0) return now ? "g1#" : st.g === g && st.i !== undefined && j < st.i && j >= st.i - 2 ? (v === 10 ? "g3#" : "g1") : v === 10 ? "g3" : "g0"; if (v === "") return "line-"; if (st.one) return v !== PT[g][j] ? "red#" : "line"; return now ? (st.dbl ? "g3#" : "g1#") : v !== p[j] ? "g3" : "line"; }, { side: [["ki đổ", "pins"], ["điểm", "points"]], sw: 50, h: 35, max: 48 });
      y += 8;
    });
    if (!st.done) note("k", ["tím: cú 10 ki và điểm được gấp đôi", "purple: a 10 and the points it doubles"], { size: 13.5 });
    if (st.done) ans(answer ? [`${answer} (người ${answer} thắng)`, `${answer} (player ${answer} wins)`] : ["0 (hòa)", "0 (a draw)"]);
    g.text("floor", 0, y, "");
  },
};
