const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 781, Rabbits in Forest. A rabbit that says a lives in a colour group of exactly a + 1. Rabbits with the same answer share groups, filling each one before opening the next, and empty places are rabbits nobody asked. Viewers play, pause, step or scrub, switch language, change speed and try random one to eight small answers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 2, 2, 0, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2]] },
    ex1: { name: ["Ba con cùng trả lời 10", "Three that say 10"], input: [[10, 10, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, 4))];
  },
  code: [
    ["đếm mỗi câu trả lời có bao nhiêu con", "count how many rabbits gave each answer"],
    ["với mỗi câu trả lời a, có c con:", "for each answer a, given by c rabbits:"],
    ["    cỡ nhóm = a + 1", "    group size = a + 1"],
    ["    số nhóm = c / cỡ nhóm,     làm tròn lên", "    groups = c / group size,     rounded up"],
    ["    tổng += số nhóm × cỡ nhóm", "    total += groups × group size"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = {}; A.forEach((a, i) => { (C[a] = C[a] || []).push(i); }); const K = Object.keys(C).map(Number).sort((a, b) => a - b), n = A.length, Q = [], S = []; let answer = 0; K.forEach((a) => { const c = C[a].length, z = a + 1, g = Math.ceil(c / z); for (let q = 0; q < g; q++) Q.push({ a, z, m: C[a].slice(q * z, q * z + z), k: S.length }); answer += g * z; S.push({ a, c, z, g, t: answer }); }); const sm = n <= 12 && Q.reduce((s, q) => s + q.z, 0) <= 26, one = K.reduce((s, a) => s + a + 1, 0), all = A.reduce((s, a) => s + a + 1, 0);
    push(0, ["Ít nhất có bao nhiêu con thỏ?", "How few rabbits can there be?"], [`Hỏi ${num(n)} con thỏ: \"có bao nhiêu <b>con khác</b> cùng màu với bạn?\". Từ các câu trả lời, trong rừng có <b>ít nhất</b> bao nhiêu con?`, `${numE(n)} rabbit${es(n)} answered: \"how many <b>others</b> have your colour?\". Judging by the answers, <b>at least</b> how many live in the forest?`], { k: 0 });
    push(0, [`Ít nhất ${num(answer)} con`, `At least ${numE(answer)}`], answer > n ? [`Trong đó ${num(answer - n)} con chưa được hỏi.`, `${numE(answer - n)} of them ${answer - n === 1 ? "was" : "were"} not asked.`] : ["Mọi con đều đã được hỏi.", "All of them were asked."], { k: S.length });
    push(1, ["Trả lời giống nhau thì cùng một màu?", "Same answer, same colour?"], one !== answer ? [`Tính vậy chỉ ra <b>${num(one)}</b>. Nhưng con trả lời a thì nhóm có <b>đúng a + 1 con</b>: đông hơn thế thì phải có nhóm thứ hai.`, `That gives only <b>${numE(one)}</b>. But a rabbit that says a is in a group of <b>exactly a + 1</b>: with more of them a second group is needed.`] : [`Ở đây thì được. Nhưng con trả lời a thì nhóm có <b>đúng a + 1 con</b>: đông hơn thế thì phải có nhóm thứ hai.${all !== answer ? ` Còn cho mỗi con một màu riêng thì ra ${num(all)}, quá nhiều.` : ""}`, `It works here. But a rabbit that says a is in a group of <b>exactly a + 1</b>: with more of them a second group is needed.${all !== answer ? ` And a colour of its own for each gives ${numE(all)}, too many.` : ""}`], { k: 0 });
    push(2, ["Lấp đầy nhóm cũ trước khi mở nhóm mới", "Fill a group before opening another"], ["Trả lời <b>khác nhau</b> thì chắc chắn khác màu. Trả lời <b>giống nhau</b> thì dồn chung cho ít nhóm nhất. Nhóm nào đã mở cũng phải <b>đủ a + 1 con</b>, kể cả con chưa hỏi.", "<b>Different</b> answers surely mean different colours. <b>Equal</b> answers share as few groups as possible. Every opened group must have <b>all a + 1 members</b>, asked or not."], { k: 0, lines: [0] });
    (S.length > 9 ? [] : S).forEach((t, i) => push(2, [`Trả lời ${num(t.a)}: ${num(t.c)} con, ${num(t.g)} nhóm`, `Answer ${numE(t.a)}: ${numE(t.c)} rabbit${es(t.c)}, ${numE(t.g)} group${es(t.g)}`], [`Mỗi nhóm ${num(t.z)} con, ${num(t.g)} × ${num(t.z)} = <b>${num(t.g * t.z)}</b>. Tổng ${num(t.t)}.${t.g * t.z > t.c ? " Chỗ có dấu ? là con chưa hỏi." : ""}`, `Groups of ${numE(t.z)}: ${numE(t.g)} × ${numE(t.z)} = <b>${numE(t.g * t.z)}</b>. Total ${numE(t.t)}.${t.g * t.z > t.c ? " Places with ? were not asked." : ""}`], { k: i + 1, cur: i, tot: t.t, lines: [1, 2, 3, 4] }));
    if (S.length > 9) push(2, ["Cộng từng loại trả lời", "Add up answer by answer"], [`${num(S.length)} loại.`, `${numE(S.length)} kinds.`], { k: S.length, lines: [1, 2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> con.`, `At least <b>${numE(answer)}</b>.`], ["Đếm một lượt rồi cộng: <b>O(n)</b>.", "Count once, then add up: <b>O(n)</b>."], ["\"c món chia vào hộp z chỗ\" cần <b>c / z làm tròn lên</b> cái hộp.", "\"c items into boxes of z\" needs <b>c / z rounded up</b> boxes."], { k: S.length, tot: answer });
    return { answer, steps, A: sm ? A : [], Q: sm ? Q : [], sm, as: num(answer), answer };
  },

  draw(st, g, { A, Q, sm, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều để vẽ)", "(too many to draw)"]); else { const n = A.length, u = Math.min(36, (W - 16) / n), G = ["g0", "g1", "g2", "g3", "g4", "red"], x0 = (W - n * u) / 2; note("a1", ["các con được hỏi, số là câu trả lời", "rabbits asked, the number is the answer"], { size: 12.5, c: "soft" }); const y1 = y + 18, zz = Math.max(...Q.map((q) => q.z)), s = Math.min(31, (W - 28) / zz), at = {}; let px = 0, r = 0; const pl = [], rw = [0]; Q.forEach((q) => { const w = q.z * s + 10; if (px && px + w > W - 8) { r++; px = 0; rw[r] = 0; } pl.push([px, r, w]); px += w + 8; rw[r] = px - 8; }); const y2 = y1 + 62; Q.forEach((q, i) => { const [p, rr, w] = pl[i], X = (W - rw[rr]) / 2 + p, cy = y2 + rr * 48, on = q.k < st.k, c = G[i % 6], cur = st.cur === q.k; if (on) g.box("G" + i, X + w / 2, cy, w, 38, { r: 10, c, fill: "pane", on: cur, layer: 0 }); for (let j = 0; j < q.z; j++) { const cx = X + 5 + (j + 0.5) * s; if (j < q.m.length) { if (on) at[q.m[j]] = [cx, cy, c]; } else if (on) g.box("q" + i + "_" + j, cx, cy, s - 5, s - 5, { t: "?", size: 13, r: (s - 5) / 2, c: "soft", dash: true, fill: "none" }); } }); A.forEach((a, i) => { g.box("s" + i, x0 + (i + 0.5) * u, y1, u - 6, u - 6, { r: (u - 6) / 2, c: "line", dash: true, fill: "none", layer: 0 }); const p = at[i] || [x0 + (i + 0.5) * u, y1, "ink"], z = at[i] ? s - 5 : u - 6; g.box("r" + i, p[0], p[1], z, z, { t: String(a), size: 14.5, bold: true, r: z / 2, c: p[2], fill: at[i] ? "tint" : "pane", layer: 1 }); }); y = y2 + r * 48 + 30; note("tt", st.tot != null ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : [" ", " "], { size: 14.5, bold: true }); }
    if (st.done) ans([`ít nhất ${as}`, `at least ${as.replace(/\./g, ",")}`]);
    g.text("floor", 0, y, "");
  },
};
