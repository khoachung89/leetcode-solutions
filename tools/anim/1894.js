const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1894, Find the Student that Will Replace the Chalk. Every full round uses the same amount and ends at the same student, so whole rounds can be dropped with one division. The remainder is used up within a single round. Viewers play, pause, step or scrub, switch language, change speed and try random chalk needs and box sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 1, 2, 5], 39] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 1, 5], 22] },
    ex1: { name: ["Hộp phấn khổng lồ", "A huge box"], input: [[3, 4, 1, 2], 1000000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(1, 9)), r(1, 200)];
  },
  code: [
    ["một vòng = tổng phấn của mọi học sinh", "round = the chalk all students use together"],
    ["k = k mod một vòng          (bỏ các vòng trọn vẹn)", "k = k mod round          (drop the full rounds)"],
    ["với học sinh i = 0, 1, …:", "for student i = 0, 1, …:"],
    ["    k < phấn cần của i:     trả về i", "    k < what i needs:     return i"],
    ["    k = k − phấn cần của i", "    k = k − what i needs"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.reduce((a, b) => a + b, 0), z = K % S, q = Math.floor(K / S); let k = z, answer = 0; const T = []; for (let i = 0; i < n; i++) { if (k < A[i]) { answer = i; T.push({ i, k, no: true }); break; } T.push({ i, k, l: k - A[i] }); k -= A[i]; } const sm = n <= 9 && Math.max(...A) <= 999, tn = q * n + answer;
    push(0, ["Ai là người hết phấn?", "Who runs out of chalk?"], [`Hộp có <b>${num(K)}</b> viên. Học sinh lần lượt lên bảng theo vòng, mỗi em dùng một lượng cố định. Em nào đến lượt mà <b>không đủ phấn</b>?`, `The box holds <b>${numE(K)}</b> piece${es(K)}. Students take turns in a circle, each using a fixed amount. Whose turn finds <b>too little chalk</b>?`], { k: K });
    push(0, [`Học sinh số ${num(answer)}`, `Student ${numE(answer)}`], [`Còn ${num(k)} viên, mà em cần ${num(A[answer])}.`, `${numE(k)} left, but ${numE(A[answer])} needed.`], { k, stop: answer });
    push(1, ["Trừ dần từng lượt?", "Subtract turn by turn?"], [tn > n ? `Phải đi <b>${num(tn)}</b> lượt trọn vẹn. Với k = 10⁹ và mỗi em 1 viên thì là <b>một tỉ</b> lượt.` : "Ở đây thì nhanh, nhưng với k = 10⁹ và mỗi em 1 viên thì là <b>một tỉ</b> lượt.", tn > n ? `That takes <b>${numE(tn)}</b> full turns. With k = 10⁹ and 1 piece each it is <b>a billion</b> turns.` : "Quick here, but with k = 10⁹ and 1 piece each it is <b>a billion</b> turns."], { k: K });
    push(2, [`Một vòng tốn ${num(S)} viên`, `One round uses ${numE(S)}`], ["Hết một vòng thì <b>quay về đúng học sinh 0</b>, chỉ có hộp phấn vơi đi.", "After a round we are <b>back at student 0</b>; only the box is lower."], { k: K, all: true, lines: [0] });
    push(2, [`${num(K)} mod ${num(S)} = ${num(z)}`, `${numE(K)} mod ${numE(S)} = ${numE(z)}`], [q ? `Bỏ <b>${num(q)}</b> vòng trọn vẹn, còn ${num(z)} viên: ít hơn một vòng.` : `Chưa đủ một vòng, giữ nguyên ${num(z)} viên.`, q ? `Drop <b>${numE(q)}</b> full round${es(q)}; ${numE(z)} left, less than one round.` : `Not even one round, so ${numE(z)} stays.`], { k: z, lines: [1] });
    if (sm) T.forEach((t) => push(2, t.no ? [`Học sinh ${t.i} cần ${A[t.i]}, chỉ còn ${t.k}`, `Student ${t.i} needs ${A[t.i]}, only ${t.k} left`] : [`Học sinh ${t.i} dùng ${A[t.i]} viên`, `Student ${t.i} uses ${A[t.i]}`], t.no ? ["Không đủ: <b>đây là đáp án</b>.", "Not enough: <b>this is the answer</b>."] : [`Còn ${t.k} − ${A[t.i]} = ${t.l}.`, `${t.k} − ${A[t.i]} = ${t.l} left.`], { k: t.no ? t.k : t.l, i: t.i, stop: t.no ? t.i : null, lines: t.no ? [2, 3] : [2, 4] })); else push(2, ["Đi một vòng cuối", "One last round"], ["Trừ dần tới khi không đủ.", "Subtract until it falls short."], { k, lines: [2, 3, 4] });
    end([`Học sinh <b>${num(answer)}</b> hết phấn.`, `Student <b>${numE(answer)}</b> runs out.`], ["Một lượt tính tổng, một lượt đi: <b>O(n)</b>.", "One pass to sum, one to walk: <b>O(n)</b>."], ["Mô phỏng lặp theo vòng? Bỏ các vòng trọn vẹn bằng <b>phép chia lấy dư</b>.", "Simulating a cycle? Remove the full rounds with <b>a remainder</b>."], { k, stop: answer, lines: [3] });
    return { answer, steps, A: sm ? A : [], n, sm, S: [num(S), numE(S)], ks: 0, answer };
  },

  draw(st, g, { A, n, sm, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (v) => { const t = String(v); return [t.replace(/\B(?=(\d{3})+$)/g, "."), t.replace(/\B(?=(\d{3})+$)/g, ",")]; };
    if (!sm) { note("b", ["(quá nhiều học sinh để vẽ)", "(too many students to draw)"]); chips("kk", [f(st.k)], () => "g3!", { size: 16, h: 32 }); } else { const R = 84, cx = W / 2, cy = y + 44 + R, at = (i, q) => { const a = -Math.PI / 2 + (i / n) * 2 * Math.PI; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }; g.box("circ", cx, cy, 2 * R, 2 * R, { t: "", r: R, c: st.all ? "g1" : "line", fill: "none", on: st.all, layer: 0 }); A.forEach((v, i) => { const [a, b] = at(i, R), [p, q] = at(i, R + 32), stop = st.stop === i, now = st.i === i; g.box("s" + i, a, b, 38, 38, { t: String(v), size: v > 99 ? 14 : 17, bold: true, r: 19, c: stop ? "red" : now ? "g1" : st.all ? "g1" : "g0", fill: stop ? "solid" : "tint", on: now || stop }); g.text("n" + i, p, q, String(i), { size: 14, bold: now || stop, c: stop ? "red" : now ? "g1" : "soft" }); }); g.text("kl", cx, cy - 17, ["còn lại", "left"], { size: 13, c: "soft" }); const t = f(st.k); g.text("k", cx, cy + 5, t, { size: t[0].length > 8 ? 18 : 24, bold: true, c: st.stop != null ? "red" : "g3" }); y = cy + R + 44; if (st.all) chips("S", [[`một vòng: ${S[0]}`, `one round: ${S[1]}`]], () => "g1", { size: 14, h: 28 }); }
    if (st.done) ans([`học sinh ${f(answer)[0]}`, `student ${f(answer)[1]}`]);
    g.text("floor", 0, y, "");
  },
};
