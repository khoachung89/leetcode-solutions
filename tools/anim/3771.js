const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3771, Total Score of Dungeon Runs. Count by room instead of by start: a room pays every start whose earlier damage is large enough. Prefix sums only grow, so those starts form a tail found by binary search. Viewers play, pause, step or scrub, switch language, change speed and try random dungeons.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12, [3, 6, 2, 5, 4], [4, 5, 2, 6, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [11, [3, 6, 7], [4, 2, 5]] },
    ex1: { name: ["Yêu cầu quá cao", "Requirements too high"], input: [5, [2, 2, 2], [100, 100, 100]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [r(3, 18), arr(n, () => r(1, 7)), arr(n, () => r(1, 8))];
  },
  code: [
    ["pre[0] = 0,   pre[i + 1] = pre[i] + damage[i]", "pre[0] = 0,   pre[i + 1] = pre[i] + damage[i]"],
    ["tổng = 0", "total = 0"],
    ["với mỗi phòng j:", "for each room j:"],
    ["    ngưỡng = pre[j + 1] + requirement[j] − hp", "    need = pre[j + 1] + requirement[j] − hp"],
    ["    p = vị trí đầu tiên trong pre[0..j] có pre ≥ ngưỡng  (tìm nhị phân)", "    p = first place in pre[0..j] with pre ≥ need  (binary search)"],
    ["    tổng += (j + 1) − p", "    total += (j + 1) − p"],
    ["return tổng", "return total"],
  ],

  record([hp, D, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, P = [0]; D.forEach((d, i) => P.push(P[i] + d)); const J = []; let tot = 0; for (let j = 0; j < n; j++) { const need = P[j + 1] + Q[j] - hp; let a = 0, b = j + 1; while (a < b) { const m = (a + b) >> 1; P[m] >= need ? (b = m) : (a = m + 1); } tot += j + 1 - a; J.push({ j, need, p: a, c: j + 1 - a, tot }); } const answer = tot; let h0 = hp; const row0 = []; for (let j = 0; j < Math.min(n, 5); j++) { h0 -= D[j]; row0.push([h0, h0 >= Q[j]]); } const g0 = J.filter((q) => q.p === 0).length;
    push(0, ["Vào phòng nào cũng mất máu", "Every room costs health"], [`Có ${num(hp)} máu, chọn phòng bắt đầu rồi <b>đi tới cuối</b>. Máu còn ≥ yêu cầu của phòng thì được 1 điểm.`, `With ${numE(hp)} health, pick a first room and <b>walk to the end</b>. If the health left is ≥ the requirement, score 1.`], { m: "none" });
    push(0, [`Tổng điểm mọi cách bắt đầu: ${num(answer)}`, `Total over all starts: ${numE(answer)}`], ["Mỗi hàng là một phòng bắt đầu, số trong ô là <b>máu còn lại</b>. Xanh là được điểm.", "Each row is a start; each cell shows the <b>health left</b>. Green scores."], { m: "all" });
    push(1, ["Đi thử từ từng phòng?", "Walk from every room?"], [`Từ phòng 0 được ${g0} điểm, rồi lại đi từ phòng 1, … 100.000 phòng là <b>5 tỉ</b> bước.`, `Room 0 gives ${g0} point${es(g0)}, then again from room 1, … 100,000 rooms mean <b>5 billion</b> steps.`], { m: "row" });
    push(1, ["Hết máu thì dừng?", "Stop when health runs out?"], ["Không, vẫn <b>đi tiếp</b>, máu có thể âm. Mà yêu cầu phòng sau cũng không theo thứ tự nào.", "No, you <b>keep walking</b> and health may go negative. Requirements follow no order either."], { m: "row" });
    push(2, ["Đếm theo cột", "Count by column"], ["Đổi câu hỏi: phòng j được <b>bao nhiêu điểm bắt đầu</b> ghi điểm?", "Flip the question: <b>how many starts</b> score at room j?"], { m: "col", t: 0, tot: 0 });
    push(2, ["Tổng tiền tố của sát thương", "Prefix sums of the damage"], ["pre[i] là sát thương <b>tránh được</b> khi bắt đầu ở i. Càng bắt đầu muộn, càng <b>nhiều máu</b>.", "pre[i] is the damage <b>avoided</b> by starting at i. The later the start, the <b>healthier</b> you arrive."], { m: "col", t: 0, tot: 0, pr: true, lines: [0, 1] });
    J.slice(0, 9).forEach((q) => push(2, [`Phòng ${q.j}: cần pre ≥ ${num(q.need)}`, `Room ${q.j}: need pre ≥ ${numE(q.need)}`], [`${num(P[q.j + 1])} + ${num(Q[q.j])} − ${num(hp)} = ${num(q.need)}. ${q.c ? `Đạt từ hàng ${q.p}: thêm <b>${q.c}</b> điểm` : "Không hàng nào đạt: thêm <b>0</b>"}.`, `${numE(P[q.j + 1])} + ${numE(Q[q.j])} − ${numE(hp)} = ${numE(q.need)}. ${q.c ? `Reached from row ${q.p}: add <b>${q.c}</b>` : "No row reaches it: add <b>0</b>"}.`], { m: "col", pr: true, t: q.j, at: q.j, p: q.p, tot: q.tot, lines: [2, 3, 4, 5] }));
    end([`Tổng cộng <b>${num(answer)}</b> điểm.`, `<b>${numE(answer)}</b> point${es(answer)} in total.`], ["Mỗi phòng một lần <b>tìm nhị phân</b>: O(n log n).", "One <b>binary search</b> per room: O(n log n)."], ["Đếm cặp theo hàng quá chậm? Thử <b>đếm theo cột</b>.", "Counting pairs by row is slow? Try <b>counting by column</b>."], { m: "all", lines: [6] });
    return { answer, steps, hp, D, Q, P, n };
  },

  draw(st, g, { hp, D, Q, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"); chips("h", [[`máu = ${hp}`, `health = ${hp}`]], () => "g3", { size: 14 });
    const rows = [D, Q, ...D.map((_, i) => D.map((_, j) => (j < i ? null : M(hp - P[j + 1] + P[i]))))], ok = (i, j) => hp - P[j + 1] + P[i] >= Q[j], sh = (i, j) => (st.m === "all" ? true : st.m === "row" ? i === 0 : st.m === "col" ? (st.at == null ? false : j <= st.at) : false);
    const t = table("t", rows, (v, r, j) => { if (r < 2) return (r ? "g3" : "red") + (j === st.at ? "!" : ""); const i = r - 2; if (!sh(i, j)) return st.m === "none" || st.m === "col" ? "-" : "-"; if (j === st.at) return ok(i, j) ? "g2!" : "!"; return ok(i, j) ? "g2" : ""; }, { side: [["trừ máu", "damage"], ["yêu cầu", "required"], ...D.map((_, i) => (st.pr ? [`từ ${i} (pre ${P[i]})`, `from ${i} (pre ${P[i]})`] : [`từ phòng ${i}`, `from room ${i}`]))], top: D.map((_, j) => j), sw: 92, max: 44, h: 30, size: 15 });
    if (st.tot != null) chips("s", [[`tổng = ${st.tot}`, `total = ${st.tot}`]], () => "g2"); if (st.done) ans([`${answer} điểm`, `${answer} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
