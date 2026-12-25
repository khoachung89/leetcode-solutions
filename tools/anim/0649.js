const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 649, Dota2 Senate. The best ban always hits the opponent who would act next. So keep one queue per party, compare the two in front, and the earlier one bans the other and lines up again for the next round. Viewers play, pause, step or scrub, switch language, change speed and try random rows of up to ten senators.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["RRDDRDD"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["RDD"] },
    ex1: { name: ["Đi trước có lợi", "Going first helps"], input: ["DDRRR"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => "RD"[r(0, 1)]).join("")];
  },
  code: [
    ["hàng R = vị trí các R,     hàng D = vị trí các D", "queue R = places of the R,     queue D = places of the D"],
    ["khi cả hai hàng còn người:", "while both queues have someone:"],
    ["    lấy r và d ở đầu hai hàng", "    take r and d from the fronts"],
    ["    r < d:     d bị cấm,     r xếp lại với số r + n", "    r < d:     d is banned,     r lines up again as r + n"],
    ["    d < r:     r bị cấm,     d xếp lại với số d + n", "    d < r:     r is banned,     d lines up again as d + n"],
    ["phe còn người là phe thắng", "the party with someone left wins"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, R = [], D = [], S = []; [...s].forEach((c, i) => (c === "R" ? R : D).push(i)); const nR = R.length, nD = n - nR, out = Array(n).fill(0), R0 = [...R], D0 = [...D]; while (R.length && D.length) { const a = R.shift(), b = D.shift(), w = a < b; (w ? R : D).push((w ? a : b) + n); out[(w ? b : a) % n] = 1; S.push({ a: (w ? a : b) % n, b: (w ? b : a) % n, w: w ? 1 : 0, rd: Math.floor((w ? a : b) / n) + 1, R: [...R], D: [...D], out: [...out] }); } const answer = R.length ? "Radiant" : "Dire", sm = n <= 16, pn = { R: "Radiant", D: "Dire" }, maj = nR === nD ? null : nR > nD ? "Radiant" : "Dire", lose = maj && maj !== answer;
    push(0, ["Phe nào giữ được quyền cuối cùng?", "Which party is left in the end?"], ["Lần lượt từ trái sang phải rồi quay vòng, mỗi người còn quyền <b>cấm vĩnh viễn một người</b> phe kia. Hết đối thủ là thắng. Ai cũng chơi giỏi nhất.", "From left to right and around again, each senator still in play <b>bans one opponent for good</b>. With no opponents left the party wins. Everybody plays as well as possible."], { k: -1 });
    push(0, [`${answer} thắng`, `${answer} wins`], [`Sau ${num(S.length)} lần cấm.`, `After ${numE(S.length)} ban${es(S.length)}.`], { k: S.length - 1, fi: 1 });
    push(1, lose ? ["Phe đông hơn thắng?", "The larger party wins?"] : ["Mỗi lần cấm lại đi vòng tìm?", "Search around for each ban?"], lose ? [`${maj} có ${Math.max(nR, nD)} người, phe kia chỉ ${Math.min(nR, nD)}, nhưng <b>${answer} vẫn thắng</b>. Thứ tự hành động quan trọng hơn số đông.`, `${maj} has ${Math.max(nR, nD)} senators against ${Math.min(nR, nD)}, yet <b>${answer} wins</b>. The order of turns matters more than numbers.`] : ["Đếm người thôi thì không đủ, vì <b>thứ tự</b> mới quyết định. Còn mỗi lần cấm lại dò cả vòng tìm đối thủ thì tốn tới <b>n²</b> bước.", "Counting heads is not enough, since <b>the order</b> decides. And searching the whole circle for each ban takes up to <b>n²</b> steps."], { k: -1 });
    push(2, ["Cấm người sắp tới lượt", "Ban whoever acts next"], ["Đối thủ nguy hiểm nhất là người <b>sẽ ra tay sớm nhất</b>. Đó chính là người đứng đầu hàng phe kia. Giữ hai hàng đợi, so hai người đứng đầu: ai <b>số nhỏ hơn</b> thì đi trước.", "The most dangerous opponent is the one <b>who acts soonest</b>, the first in the other party's queue. Keep two queues and compare the fronts: the <b>smaller number</b> acts first."], { k: -1, q: 1, lines: [0] });
    if (sm) S.forEach((t, k) => push(2, [`${t.w ? "R" : "D"} số ${t.a} cấm ${t.w ? "D" : "R"} số ${t.b}`, `${t.w ? "R" : "D"} at ${t.a} bans ${t.w ? "D" : "R"} at ${t.b}`], [`${t.w ? "R" : "D"} hành động trước. Người thắng xếp lại cuối hàng, chờ vòng sau với số ${(t.w ? t.R : t.D).at(-1)}.`, `${t.w ? "R" : "D"} acts first and lines up again for the next round as ${(t.w ? t.R : t.D).at(-1)}.`], { k, q: 1, lines: [1, 2, t.w ? 3 : 4] })); else push(2, ["So hai đầu hàng", "Compare the two fronts"], [`${num(S.length)} lần cấm.`, `${numE(S.length)} bans.`], { k: -1, lines: [1, 2, 3, 4] });
    push(2, [`Chỉ còn phe ${answer}`, `Only ${answer} is left`], [S.length ? "Hàng của phe kia đã trống." : "Phe kia không có ai ngay từ đầu.", S.length ? "The other queue is empty." : "The other party had nobody from the start."], { k: S.length - 1, q: 1, fi: 1, lines: [5] });
    end([`<b>${answer}</b> thắng.`, `<b>${answer}</b> wins.`], ["Mỗi lần so loại hẳn một người: <b>O(n)</b>.", "Every comparison removes one senator: <b>O(n)</b>."], ["Lượt chơi xoay vòng: dùng <b>hàng đợi</b>, người xếp lại thì <b>cộng thêm n</b>.", "Turns going round: use <b>queues</b>, and whoever lines up again <b>adds n</b>."], { k: S.length - 1, fi: 1 });
    return { answer, steps, s: sm ? s : "", n, S: sm ? S : [], R0, D0, sm, answer };
  },

  draw(st, g, { s, n, S, R0, D0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều người để vẽ)", "(too many senators to draw)"]); else { const t = S[st.k], cur = t && !st.fi, cw = Math.min(46, (W - 12) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, t0 = y + 52, r = Math.min(34, cw - 4), col = (c) => (c === "R" ? "g2" : "g1"); for (let i = 0; i < n; i++) { const o = t && t.out[i], a = cur && t.a === i, b = cur && t.b === i; g.box("s" + i, X(i), t0, r, r, { t: o ? "✗" : s[i], size: Math.min(18, r * 0.55), bold: true, r: r / 2, c: o ? "red" : col(s[i]), fill: a || b ? "solid" : o ? "none" : "tint", dash: o && !b, on: a || b }); g.text("i" + i, X(i), t0 + r / 2 + 11, String(i), { size: 12, c: "soft" }); } if (cur) { const L = t.b < t.a; g.line("ar", X(t.a), t0 - r / 2 - 4, X(t.b), t0 - r / 2 - 4, { c: "red", w: 2.6, bend: (L ? -1 : 1) * Math.min(32, 12 + Math.abs(t.a - t.b) * 5), arrow: true, layer: 2 }); } y = t0 + r / 2 + 30; if (st.q) { const nq = Math.max(R0.length, D0.length, 1), qw = Math.min(38, (W - 74) / nq), xq = Math.max(66, (W - nq * qw) / 2); [["R", t ? t.R : R0], ["D", t ? t.D : D0]].forEach(([c, Q], j) => { const yy = y + 16 + j * 38; g.text("q" + j, xq - 8, yy, [`hàng ${c}`, `queue ${c}`], { size: 13, bold: true, a: "end", c: col(c) }); Q.forEach((v, i) => g.box("q" + c + (v % n), xq + (i + 0.5) * qw, yy, qw - 4, 28, { t: String(v), size: Math.max(11, Math.min(15, qw * 0.42)), bold: true, r: 6, c: col(c), fill: i === 0 ? "solid" : "tint" })); if (!Q.length) g.text("z" + c, xq + 6, yy, ["trống", "empty"], { size: 13, a: "start", c: "soft" }); }); y += 80; } }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
