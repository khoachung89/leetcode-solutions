const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1953, Maximum Number of Weeks for Which You Can Work. Only one project can stop us early, the largest one. Lay out its weeks as pillars and count whether the other projects can fill the gaps between them. Viewers play, pause, step or scrub, switch language, change speed and try random project sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Chỉ một dự án", "A single project"], input: [[7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return r(0, 3) ? [arr(r(1, 4), () => r(1, 5))] : [arr(r(2, 6), () => r(1, 1000000))];
  },
  code: [
    ["lớn = dự án nhiều cột mốc nhất", "big = the project with the most milestones"],
    ["khác = tổng các dự án còn lại", "rest = the sum of all the others"],
    ["lớn ≤ khác + 1:     trả về lớn + khác          (làm hết)", "big ≤ rest + 1:     return big + rest          (everything)"],
    ["còn không:     trả về 2 × khác + 1          (hết vách ngăn)", "otherwise:     return 2 × rest + 1          (separators run out)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, big = Math.max(...A), sum = A.reduce((a, b) => a + b, 0), rest = sum - big, dom = big > rest + 1, answer = dom ? 2 * rest + 1 : sum, sm = sum <= 14 && n <= 5, bi = A.indexOf(big), nm = (i) => "ABCDE"[i];
    const line = [], pil = [], bad = []; if (sm) { const o = A.map((_, i) => i).sort((a, b) => (a === bi ? -1 : b === bi ? 1 : A[b] - A[a])); const len = answer, q = []; o.forEach((i) => { for (let x = 0; x < A[i]; x++) q.push(i); }); for (let i = 0; i < len; i++) line.push(-1); if (dom) { for (let i = 0; i < len; i += 2) line[i] = bi; let p = 1; q.filter((x) => x !== bi).forEach((x) => { line[p] = x; p += 2; }); } else { let p = 0; q.forEach((x) => { line[p] = x; p += 2; if (p >= len && p % 2 === 0) p = 1; }); } line.forEach((x) => pil.push(x === bi ? bi : -1)); const c = A.slice(); let last = -1; for (;;) { let b = -1; c.forEach((v, i) => { if (v > 0 && i !== last && (b < 0 || A[i] < A[b])) b = i; }); if (b < 0) break; bad.push(b); c[b]--; last = b; } }
    const use = (L) => A.map((_, i) => L.filter((x) => x === i).length);
    push(0, ["Không làm một dự án hai tuần liền", "Never the same project two weeks running"], ["Mỗi tuần xong đúng một cột mốc. Hết cách chọn dự án khác tuần trước thì <b>phải dừng</b>. Làm được nhiều nhất mấy tuần?", "One milestone a week. When no project other than last week’s is left, <b>we stop</b>. How many weeks at most?"], { L: [], u: sm ? A.map(() => 0) : [] });
    push(0, [`Nhiều nhất ${num(answer)} tuần`, `At most ${numE(answer)} week${es(answer)}`], dom ? [`Còn <b>${num(sum - answer)}</b> cột mốc không làm được.`, `<b>${numE(sum - answer)}</b> milestone${es(sum - answer)} can’t be done.`] : ["Làm được hết mọi cột mốc.", "Every milestone gets done."], { L: line, u: sm ? use(line) : [] });
    push(1, ["Làm dự án nhỏ trước?", "Small projects first?"], sm && bad.length < answer ? [`Được <b>${bad.length}</b> tuần. Hết dự án khác thì ${nm(bi)} <b>không còn gì để xen</b>.`, `Only <b>${bad.length}</b> week${es(bad.length)}. Once the others are gone, ${nm(bi)} <b>has nothing to alternate with</b>.`] : ["Dễ làm cạn các dự án khác, để dự án lớn <b>không còn gì để xen</b>. Mô phỏng từng tuần cũng quá lâu: có thể tới 10¹⁴ tuần.", "The others may run out, and the big one then <b>has nothing to alternate with</b>. Simulating is also too slow: up to 10¹⁴ weeks."], { L: bad, u: sm ? use(bad) : [], red: true });
    push(2, [`Dự án lớn nhất: ${num(big)}`, `The largest project: ${numE(big)}`], [`Các dự án khác cộng lại: <b>${num(rest)}</b>. Chỉ dự án lớn nhất mới có thể làm ta kẹt.`, `All the others together: <b>${numE(rest)}</b>. Only the largest can get us stuck.`], { L: [], u: sm ? A.map(() => 0) : [], hot: bi, lines: [0, 1] });
    push(2, ["Các tuần của nó là những cột", "Its weeks are pillars"], [dom ? `${num(rest)} vách ngăn chỉ tách được <b>${num(rest + 1)}</b> cột. Dự án lớn nhất có ${num(big)}, dư ra.` : `${num(big)} cột cần ít nhất ${num(big - 1)} vách ngăn, ta có <b>${num(rest)}</b>: đủ.`, dom ? `${numE(rest)} separator${es(rest)} can part only <b>${numE(rest + 1)}</b> pillar${es(rest + 1)}. The largest project has ${numE(big)}, too many.` : `${numE(big)} pillar${es(big)} need at least ${numE(big - 1)} separator${es(big - 1)}, and we have <b>${numE(rest)}</b>: enough.`], { L: pil, u: sm ? use(pil) : [], hot: bi, lines: [2, 3] });
    push(2, ["Xen các dự án khác vào giữa", "Fill the gaps with the others"], dom ? [`${num(rest)} + ${num(rest + 1)} = <b>${num(answer)}</b> tuần.`, `${numE(rest)} + ${numE(rest + 1)} = <b>${numE(answer)}</b> week${es(answer)}.`] : [`Làm hết: ${num(big)} + ${num(rest)} = <b>${num(answer)}</b> tuần.`, `Everything: ${numE(big)} + ${numE(rest)} = <b>${numE(answer)}</b> week${es(answer)}.`], { L: line, u: sm ? use(line) : [], hot: bi, lines: [dom ? 3 : 2] });
    end([`Làm được nhiều nhất <b>${num(answer)}</b> tuần.`, `At most <b>${numE(answer)}</b> week${es(answer)}.`], ["Một lượt tìm tổng và lớn nhất: <b>O(n)</b>.", "One pass for the sum and the largest: <b>O(n)</b>."], ["“Không hai cái giống nhau kề nhau”? So <b>nhóm lớn nhất</b> với phần còn lại.", "“No two equal in a row”? Compare <b>the largest group</b> with the rest."], { L: line, u: sm ? use(line) : [], lines: [dom ? 3 : 2] });
    return { answer, steps, A: sm ? A : [], sm, len: Math.max(answer, bad.length), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, sm, len, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều tuần để vẽ)", "(too many weeks to draw)"]); else { const C = ["g0", "g1", "g3", "g2", "g4"], u = 26, q = Math.min(26, (W - 60) / Math.max(...A)); A.forEach((v, i) => { const yy = y + 18 + i * 30, x0 = W / 2 - (Math.max(...A) * q) / 2 + 12; g.text("n" + i, x0 - 16, yy, "ABCDE"[i], { size: 16, bold: true, c: C[i] }); for (let x = 0; x < v; x++) { const done = x < st.u[i]; g.box(`m${i}_${x}`, x0 + (x + 0.5) * q, yy, q - 4, 22, { t: done ? "✓" : "", size: 13, bold: true, r: 5, c: done ? C[i] : C[i], fill: done ? "tint" : "pane", on: st.hot === i, dash: !done }); } }); y += 18 + A.length * 30 + 10; const s = Math.min(34, (W - 10) / len), X = (i) => W / 2 + (i - (len - 1) / 2) * s; g.text("tl", W / 2, y + 2, ["các tuần", "weeks"], { size: 13, c: "soft" }); for (let i = 0; i < len; i++) { const k = i < st.L.length ? st.L[i] : -2; g.box("w" + i, X(i), y + 32, s - 4, 34, { t: k >= 0 ? "ABCDE"[k] : "", size: Math.min(17, s - 8), bold: true, r: 5, c: k >= 0 ? C[k] : "line", fill: k >= 0 ? "tint" : "pane", dash: k === -1 }); } y += 58; if (st.red) chips("bad", [[`kẹt sau ${st.L.length} tuần`, `stuck after ${st.L.length}`]], () => "red", { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
