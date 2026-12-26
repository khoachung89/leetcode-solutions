const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3375, Minimum Operations to Make Array Values Equal to K. Only the group of largest values may be lowered, and at best down to the next distinct value. So each move removes one distinct value above k, and the answer is how many there are. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 9, 6, 9, 4], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 5, 4, 5], 2] },
    ex1: { name: ["Có số nhỏ hơn k", "A number below k"], input: [[4, 7, 2, 7], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 4); return [arr(r(4, 8), () => r(r(0, 9) ? k : 1, k + 6)), k];
  },
  code: [
    "if min(nums) < k:",
    "    return -1",
    "return len({x for x in nums if x > k})",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, lo = Math.min(...A), up = [...new Set(A.filter((x) => x > k))].sort((a, b) => b - a), answer = lo < k ? -1 : up.length;
    let plain = 0, B = [...A]; if (lo < k) plain = -1; else while (B.some((x) => x !== k)) { const M = Math.max(...B), rest = B.filter((x) => x < M), h = Math.max(k, ...rest); B = B.map((x) => (x > h ? h : x)); plain++; } if (plain !== answer) throw new Error("count differs from the simulation");
    const above = A.filter((x) => x > k).length, bad = A.indexOf(lo), lst = (f) => up.slice(0, 10).map(f).join(", ") + (up.length > 10 ? ", …" : "");
    push(0, [`Đưa mọi số về ${num(k)}`, `Bring every number to ${numE(k)}`], ["Mỗi lần chọn mức h, rồi hạ mọi số <b>lớn hơn h</b> xuống h. Chỉ được làm khi các số đó <b>bằng nhau</b>.", "Each move picks a level h and lowers every number <b>above h</b> to h. It is allowed only if those numbers are <b>all equal</b>."], { B: A });
    push(0, answer < 0 ? ["Không làm được: −1", "Impossible: −1"] : [`Cần ${num(answer)} lần`, `${numE(answer)} move${es(answer)} needed`], answer < 0 ? [`Số ${num(lo)} nhỏ hơn ${num(k)}, mà ta chỉ có thể <b>hạ xuống</b>.`, `${numE(lo)} is below ${numE(k)}, and numbers can only <b>go down</b>.`] : up.length ? [`Các mức cao hơn ${num(k)} là ${lst(num)}: mỗi mức một lần.`, `The levels above ${numE(k)} are ${lst(numE)}: one move for each.`] : [`Mọi số đã bằng ${num(k)}.`, `Every number is already ${numE(k)}.`], answer < 0 ? { B: A, low: 1 } : { B: A, show: 1 });
    push(1, answer >= 0 && above !== answer ? [`Đếm số phần tử lớn hơn ${num(k)}: ${num(above)}, sai`, `Counting items above ${numE(k)}: ${numE(above)}, wrong`] : ["Đếm từng phần tử?", "Count the items one by one?"], ["Các số <b>bằng nhau</b> cùng hạ trong <b>một lần</b>, nên không đếm riêng từng số.", "<b>Equal</b> numbers go down together in <b>one move</b>, so they are not counted one by one."], { B: A, show: 1 });
    push(1, up.length > 1 ? [`Hạ thẳng xuống ${num(k)} luôn?`, `Drop straight to ${numE(k)}?`] : ["Chỉ đụng được nhóm cao nhất", "Only the top group can move"], up.length > 1 ? [`Không được: các số trên ${num(k)} gồm ${lst(num)}, <b>không bằng nhau</b>. Chỉ hạ được <b>nhóm cao nhất</b>, xa nhất là tới mức kế tiếp.`, `Not allowed: the numbers above ${numE(k)} are ${lst(numE)}, <b>not all equal</b>. Only <b>the top group</b> can move, at most down to the next level.`] : ["Mỗi lần hạ <b>nhóm cao nhất</b>, xa nhất là tới mức kế tiếp. Vậy mỗi mức tốn một lần.", "Each move lowers <b>the top group</b>, at most to the next level. So each level costs one move."], { B: A, h: up.length > 1 ? k : undefined, no: up.length > 1 });
    if (answer < 0) push(2, [`Số nhỏ nhất ${num(lo)} < ${num(k)}: dừng`, `The smallest, ${numE(lo)}, is below ${numE(k)}: stop`], ["Không có thao tác nào <b>nâng</b> một số lên, nên trả về −1.", "No move can <b>raise</b> a number, so return −1."], { B: A, low: 1, lines: [0, 1] });
    else { push(2, [`Không số nào nhỏ hơn ${num(k)}`, `Nothing is below ${numE(k)}`], [up.length ? "Làm được. Giờ hạ dần từ nhóm cao nhất." : "Cũng không có số nào lớn hơn, khỏi làm gì.", up.length ? "So it can be done. Now lower the top group, again and again." : "Nothing is above it either, so there is nothing to do."], { B: A, c: 0, lines: [0] }); let C = [...A]; up.forEach((M, t) => { const h = t + 1 < up.length ? up[t + 1] : k, m = C.filter((x) => x === M).length; const hot = C.map((x) => x === M); C = C.map((x) => (x === M ? h : x)); push(2, [`Lần ${num(t + 1)}: hạ ${num(M)} xuống ${num(h)}`, `Move ${numE(t + 1)}: lower ${numE(M)} to ${numE(h)}`], [m > 1 ? `Cả ${num(m)} số ${num(M)} cùng xuống một lượt. Mức ${num(M)} <b>biến mất</b>.` : `Mức ${num(M)} <b>biến mất</b>.`, m > 1 ? `All ${numE(m)} numbers at ${numE(M)} go down at once. The level ${numE(M)} <b>disappears</b>.` : `The level ${numE(M)} <b>disappears</b>.`], { B: [...C], hot, h, c: t + 1, lines: [2] }); }); }
    const F = answer < 0 ? A : A.map(() => k);
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Số lần ít nhất: <b>${num(answer)}</b>.`, `The fewest moves: <b>${numE(answer)}</b>.`], ["Chỉ cần đếm các giá trị khác nhau lớn hơn k: <b>O(n)</b>, khỏi mô phỏng.", "Just count the distinct values above k: <b>O(n)</b>, with no simulation."], ["Các số bằng nhau luôn đi cùng nhau? Hãy nghĩ theo <b>từng giá trị khác nhau</b>, dùng tập hợp.", "Equal numbers always move together? Think in <b>distinct values</b> and use a set."], { B: F, low: answer < 0 ? 1 : 0, lines: answer < 0 ? [1] : [2] });
    return { answer, steps, A, k, up };
  },

  draw(st, g, { A, k, up, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 24; const B = st.B, top = Math.max(...A, k), pal = ["g3", "g0", "g4", "g1", "g3", "g0", "g4", "g1", "g3", "g0"];
    const R = bars("b", B, 150, (v, i) => (st.low && v < k ? "red#" : st.hot && st.hot[i] ? "g1#" : st.no && v > k ? "red" : v === k ? "g2" : st.show ? pal[up.indexOf(v) % 10] + "#" : "g0"), { top, max: 50 });
    const x1 = Math.max(26, R.X(0) - R.c / 2 - 6), x2 = Math.min(W - 6, R.X(B.length - 1) + R.c / 2 + 6);
    g.line("k", x1, R.Y(k), x2, R.Y(k), { c: "g2", w: 2, dash: true, layer: 2 });
    if (st.h !== undefined && st.h !== k) g.line("h", x1, R.Y(st.h), x2, R.Y(st.h), { c: "g1", w: 2, dash: true, layer: 2 });
    note("kk", st.h !== undefined && st.h !== k ? [`đường xanh: k = ${k}, đường cam: h = ${st.h}`, `green line: k = ${k}, orange line: h = ${st.h}`] : st.h !== undefined ? [`đường xanh: k = h = ${k}`, `green line: k = h = ${k}`] : [`đường xanh: k = ${k}`, `green line: k = ${k}`], { size: 13, c: "soft" });
    if (st.c !== undefined && !st.done) note("c", [`số lần: ${st.c}`, `moves: ${st.c}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
