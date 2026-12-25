const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3175, Find The First Player to win K Games in a Row. The front player meets the others in their starting order, so one pass is enough: keep the champion and the winning streak. If nobody reaches k in that pass, the strongest player wins forever. Viewers play, pause, step or scrub, switch language, change speed and try random short lines of players.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 6, 2, 4, 9, 1], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 6, 3, 9], 2] },
    ex1: { name: ["k rất lớn", "A very large k"], input: [[2, 5, 4, 3], 1000000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(); const n = r(3, 8); while (s.size < n) s.add(r(1, 12)); return [[...s], r(1, 5)];
  },
  code: [
    ["đứng đầu = người 0,     thắng = 0", "champion = player 0,     wins = 0"],
    ["lần lượt với từng người i = 1, 2, …, n − 1:", "for each player i = 1, 2, …, n − 1:"],
    ["    i mạnh hơn:   đứng đầu = i,     thắng = 1", "    i is stronger:   champion = i,     wins = 1"],
    ["    i yếu hơn:   thắng += 1", "    i is weaker:   wins += 1"],
    ["    thắng = k:   trả về đứng đầu", "    wins = k:   return champion"],
    ["hết lượt:   trả về đứng đầu          (người mạnh nhất, thắng mãi)", "after the pass:   return champion          (the strongest, wins forever)"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && Math.max(...A) <= 100, T = []; let c = 0, w = 0, answer = -1; for (let i = 1; i < n; i++) { const p = c, up = A[i] > A[c]; if (up) { c = i; w = 1; } else w++; if (sm) T.push({ i, p, up, c, w }); if (w === k) { answer = c; break; } } const ful = answer < 0; if (ful) answer = c;
    push(0, ["Thắng thì ở lại, thua về cuối hàng", "Winner stays, loser goes to the back"], [`Hai người đầu hàng đấu với nhau. Ai là người đầu tiên thắng <b>${num(k)}</b> trận liên tiếp?`, `The two at the front play. Who is first to win <b>${numE(k)}</b> game${es(k)} in a row?`], {});
    push(0, [`Người ở vị trí ${num(answer)}`, `The player at position ${numE(answer)}`], [`Kỹ năng của người này là <b>${num(A[answer])}</b>.`, `This player has skill <b>${numE(A[answer])}</b>.`], { win: answer });
    push(1, ["Mô phỏng hàng người thật?", "Simulate the real queue?"], ["k có thể tới <b>một tỉ</b>, không đấu hết từng trận được.", "k can be <b>a billion</b>, too many games to play out."], {});
    push(2, ["Chỉ cần một lượt qua hàng", "One pass over the line is enough"], ["Người thua về cuối, nên đối thủ tới <b>đúng thứ tự ban đầu</b>. Hết lượt thì người đứng đầu là <b>người mạnh nhất</b>.", "Losers go to the back, so opponents come <b>in the starting order</b>. After the pass the champion is <b>the strongest</b>."], { c: 0, w: 0, i: 0, lines: [0] });
    T.forEach((t) => push(2, t.up ? [`${A[t.i]} thắng ${A[t.p]}: đổi người đứng đầu`, `${A[t.i]} beats ${A[t.p]}: new champion`] : [`${A[t.p]} thắng ${A[t.i]}: ${num(t.w)} trận liên tiếp`, `${A[t.p]} beats ${A[t.i]}: ${numE(t.w)} in a row`], [t.up ? "Chuỗi thắng tính lại từ <b>1</b>." : `Chuỗi thắng thành <b>${num(t.w)}</b>.`, t.up ? "The streak starts again at <b>1</b>." : `The streak is now <b>${numE(t.w)}</b>.`].map((s, q) => s + (t.w === k ? [" Đủ k trận, <b>dừng</b>.", " That is k, <b>so stop</b>."][q] : "")), { ...t, lines: t.w === k ? [t.up ? 2 : 3, 4] : [t.up ? 2 : 3] })); if (!sm) push(2, ["Từng người lần lượt thách đấu", "Players challenge one by one"], ["Mỗi người chỉ gặp một lần.", "Each is met only once."], { lines: [1, 2, 3, 4] });
    if (ful) push(2, ["Hết lượt mà chưa ai đủ k trận", "The pass ends and nobody has k wins"], [`${num(A[c])} mạnh nhất, <b>không ai thắng nổi nữa</b>, nên sớm muộn cũng đủ k.`, `${numE(A[c])} is the strongest and <b>will never lose</b>, so k wins come sooner or later.`], { c, w, i: n, lines: [5] });
    end([`Người ở vị trí <b>${num(answer)}</b>.`, `The player at position <b>${numE(answer)}</b>.`], ["Một lượt, không phụ thuộc k: <b>O(n)</b>.", "One pass, no matter how large k is: <b>O(n)</b>."], ["k khổng lồ? Tìm lúc trạng thái <b>không đổi nữa</b>.", "A giant k? Find when the state <b>stops changing</b>."], { win: answer, lines: [ful ? 5 : 4] });
    return { answer, steps, A, k, n, sm, out: num(answer), outE: numE(answer), ks: num(k), ksE: numE(k) };
  },

  draw(st, g, { A, k, n, sm, out, outE, ks, ksE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(line too long to draw)"]); else { bars("a", A, 120, (_, i) => (st.win != null ? (i === st.win ? "g2!" : "-") : st.c == null ? "g0" : i === st.c ? "g2!" : i === st.i || (st.up && i === st.p) ? "red!" : i < st.i ? "-" : "g0"), { max: 46, idx: true }); y += 4; if (st.c != null) chips("z", [[`đứng đầu: vị trí ${st.c}`, `champion: position ${st.c}`], [`thắng liên tiếp: ${st.w} / ${ks}`, `streak: ${st.w} / ${ksE}`]], (_, i) => (i ? (st.w >= k ? "g2!" : "g4") : "g2"), { size: 12.5 }); }
    if (st.done) ans([`vị trí ${out}`, `position ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
