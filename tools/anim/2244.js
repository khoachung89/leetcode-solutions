const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2244, Minimum Rounds to Complete All Tasks. Only the number of tasks per level matters. Use threes, and when a single task is left over break one three so that four becomes two and two. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of tasks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 8, 5, 8, 3, 5, 8, 5, 3, 5, 8, 3, 5, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3, 3, 2, 4, 4, 4, 4, 4]] },
    ex1: { name: ["Một mức chỉ có một việc", "One level has a single task"], input: [[2, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 14), () => r(1, 4))];
  },
  code: [
    ["đếm số nhiệm vụ của mỗi mức", "count the tasks of each level"],
    ["vòng = 0;     với mỗi số lượng c:", "rounds = 0;     for each count c:"],
    ["    c = 1:   trả về −1", "    c = 1:   return −1"],
    ["    vòng += c / 3   (làm tròn lên)", "    rounds += c / 3   (rounded up)"],
    ["trả về vòng", "return rounds"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); A.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); const L = [...C], sm = L.length <= 6 && Math.max(...L.map((v) => v[1])) <= 10 && A.length <= 24 && Math.max(...A) < 1000, bad = L.findIndex((v) => v[1] === 1), pt = (c) => { if (c === 1) return [1]; const q = Array(Math.floor(c / 3)).fill(3); if (c % 3 === 2) q.push(2); if (c % 3 === 1) { q.pop(); q.push(2, 2); } return q; }, answer = bad >= 0 ? -1 : L.reduce((a, v) => a + Math.ceil(v[1] / 3), 0), G = L.map((v) => pt(v[1])), g1 = L.findIndex((v) => v[1] % 3 === 1 && v[1] > 1), nv = (c) => Array(Math.floor(c / 3)).fill(3).concat(c % 3 ? [c % 3] : []);
    push(0, ["Ít vòng nhất để làm hết việc", "Fewest rounds to finish everything"], ["Mỗi vòng làm đúng <b>2 hoặc 3</b> nhiệm vụ <b>cùng mức</b>.", "Each round finishes exactly <b>2 or 3</b> tasks of <b>the same level</b>."], { raw: true });
    push(0, answer < 0 ? ["Không thể: −1", "Impossible: −1"] : [`Cần ${num(answer)} vòng`, `${numE(answer)} round${es(answer)}`], answer < 0 ? ["Có mức chỉ có một nhiệm vụ.", "Some level has only one task."] : ["Mỗi khung là một vòng.", "Each frame is one round."], { up: L.length, badS: bad });
    push(1, ["Cứ lấy ba việc cho tới hết?", "Keep taking three?"], g1 >= 0 ? [`Mức ${num(L[g1][0])} có ${num(L[g1][1])} việc: lấy ba mãi thì <b>còn lẻ một</b>, không vòng nào làm được.`, `Level ${numE(L[g1][0])} has ${numE(L[g1][1])} tasks: only threes <b>leave one</b>, and no round can do it.`] : ["Nếu số việc chia 3 dư 1 thì sẽ <b>còn lẻ một</b>, không làm được.", "If the count leaves remainder 1, <b>one task is stranded</b>."], { nv: g1 >= 0 ? g1 : null });
    push(2, ["Mỗi mức tính riêng", "Each level on its own"], ["Các mức không ảnh hưởng nhau. Chỉ cần <b>số lượng</b> c của từng mức.", "Levels do not affect each other. Only the <b>count</b> c of each level matters."], { up: 0, lines: [0] });
    if (sm) { let t = 0; for (let i = 0; i < L.length; i++) { const [v, c] = L[i]; if (c === 1) { push(2, [`Mức ${v}: chỉ có 1 việc`, `Level ${v}: only 1 task`], ["Không vòng nào nhận một việc lẻ. Trả về <b>−1</b>.", "No round takes a single task. Return <b>−1</b>."], { up: i, cur: i, badS: i, t, lines: [1, 2] }); break; } const k = G[i].length; t += k; push(2, [`Mức ${v}: ${c} việc, ${k} vòng`, `Level ${v}: ${c} tasks, ${k} round${es(k)}`], c % 3 === 0 ? [`Chia hết cho 3: ${G[i].join(" + ")}.`, `Divisible by 3: ${G[i].join(" + ")}.`] : c % 3 === 2 ? [`Dư 2: thêm một vòng hai việc. ${G[i].join(" + ")}.`, `Remainder 2: one more round of two. ${G[i].join(" + ")}.`] : [`Dư 1: đổi 3 + 1 thành <b>2 + 2</b>. ${G[i].join(" + ")}.`, `Remainder 1: turn 3 + 1 into <b>2 + 2</b>. ${G[i].join(" + ")}.`], { up: i + 1, cur: i, t, lines: [1, 3] }); } } else push(2, ["Mỗi mức một phép tính", "One small sum per level"], ["c / 3 làm tròn lên.", "c / 3 rounded up."], { lines: [1, 2, 3] });
    if (answer >= 0) push(2, ["Không thể ít hơn", "Fewer is impossible"], ["Mỗi vòng xong tối đa 3 việc nên c việc cần ít nhất <b>c / 3 làm tròn lên</b>, và ta đạt đúng số đó.", "A round finishes at most 3, so c tasks need at least <b>c / 3 rounded up</b>, and we reach it."], { up: L.length, t: answer, lines: [3] });
    end(answer < 0 ? ["Không làm hết được: <b>−1</b>.", "It cannot be done: <b>−1</b>."] : [`Cần <b>${num(answer)}</b> vòng.`, `<b>${numE(answer)}</b> round${es(answer)}.`], ["Đếm một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Chia thành nhóm 2 và 3? Chỉ <b>1</b> là không chia được.", "Splitting into twos and threes? Only <b>1</b> fails."], { up: answer < 0 ? bad : L.length, badS: bad, lines: [answer < 0 ? 2 : 4] });
    return { answer, steps, A: sm ? A : [], L: sm ? L : [], G: sm ? G : [], NV: sm && g1 >= 0 ? nv(L[g1][1]) : [], sm, out: answer < 0 ? "−1" : num(answer), outE: answer < 0 ? "−1" : numE(answer), answer };
  },

  draw(st, g, { A, L, G, NV, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều việc để vẽ)", "(too many tasks to draw)"]); else if (st.raw) { const c = L.map((v) => v[0]); chips("a", A.map(String), (_, i) => "g" + (c.indexOf(A[i]) % 5), { size: 16, h: 32, min: 34 }); } else { const mc = Math.max(...L.map((v) => v[1])), sw = 62, s = Math.min(26, (W - sw - 12) / (mc + 1.2)), rh = 42, x0 = W / 2 - (sw + s * (mc + 1.2)) / 2 + sw, yt = y + rh / 2; L.forEach(([v, c], i) => { const Y = yt + i * rh, on = i < st.up || st.nv === i, q = st.nv === i ? NV : G[i], bd = st.badS === i, col = "g" + (i % 5); g.text("l" + i, x0 - sw / 2 - 2, Y, [`mức ${v}`, `level ${v}`], { size: 13, c: st.cur === i ? "ink" : "soft", bold: st.cur === i }); let p = 0; q.forEach((k, z) => { const one = k === 1; if (on || bd) g.box(`f${i}_${z}`, x0 + (p + k / 2) * s + z * 6, Y, k * s + 1, 31, { t: "", r: 7, c: one ? "red" : col, fill: "none", on: one, layer: 0 }); for (let w = 0; w < k; w++) g.box(`t${i}_${p + w}`, x0 + (p + w + 0.5) * s + (on || bd ? z * 6 : 0), Y, s - 6, 22, { t: "", r: 5, c: one && (on || bd) ? "red" : col, fill: on || bd ? "solid" : "tint" }); p += k; }); }); y = yt + (L.length - 1) * rh + rh / 2 + 6; if (st.t != null && !st.done) chips("t", [[`tổng: ${st.t} vòng`, `total: ${st.t} round${st.t === 1 ? "" : "s"}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`${out} vòng`, `${outE} round${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
