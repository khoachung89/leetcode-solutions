const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1561, Maximum Number of Coins You Can Get. One pile per round is lost to each of the others anyway. Let Ben have the smallest third, then pair up what is left from the top: Ann takes the larger, you take the next. Viewers play, pause, step or scrub, switch language, change speed and try random piles of coins.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 3, 8, 5, 10, 1, 7, 4, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 1, 2, 7, 8]] },
    ex1: { name: ["Chỉ một lượt", "Just one round"], input: [[2, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(3 * r(1, 3), () => r(1, 15))];
  },
  code: [
    ["xếp các đống tăng dần", "sort the piles from small to large"],
    ["n = số đống / 3          (Bình nhận n đống nhỏ nhất)", "n = piles / 3          (Ben gets the n smallest)"],
    ["lấy tổng các đống ở vị trí     n, n + 2, n + 4, …", "add the piles at positions     n, n + 2, n + 4, …"],
    ["trả về tổng", "return the sum"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = A.slice().sort((x, z) => x - z), m = S.length, n = m / 3; let answer = 0; const T = [], mine = []; for (let q = 0; q < n; q++) { const a = m - 1 - 2 * q, b = a - 1; answer += S[b]; mine.push(S[b]); if (m <= 12) T.push({ a, b, c: q, sum: answer }); } let ad = 0; const adr = Array(m); for (let q = 0; q < n; q++) { const h = m - 1 - 3 * q; ad += S[h - 1]; adr[h] = 0; adr[h - 1] = 1; adr[h - 2] = 2; } const sm = m <= 12 && S[m - 1] <= 99, rl = Array(m).fill(null); T.forEach((t) => { rl[t.a] = 0; rl[t.b] = 1; rl[t.c] = 2; }); const at = (k) => { const o = Array(m).fill(null); T.slice(0, k).forEach((t) => { o[t.a] = 0; o[t.b] = 1; o[t.c] = 2; }); return o; };
    push(0, ["Mỗi lượt chọn ba đống xu", "Pick three piles each round"], ["Bạn chọn ba đống bất kỳ. <b>An lấy đống lớn nhất, bạn lấy đống thứ hai, Bình lấy đống nhỏ nhất</b>. Bạn gom được nhiều nhất bao nhiêu?", "You choose any three piles. <b>Ann takes the largest, you the second, Ben the smallest</b>. How much can you collect at most?"], { o: Array(sm ? m : 0).fill(null) });
    push(0, [`Nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], n <= 6 ? [`${mine.join(" + ")} = ${num(answer)}.`, `${mine.join(" + ")} = ${numE(answer)}.`] : [`Sau ${num(n)} lượt.`, `After ${numE(n)} rounds.`], { o: sm ? rl : [] });
    push(1, ["Lấy ba đống lớn nhất mỗi lượt?", "Take the top three each time?"], ad < answer ? [`Chỉ được <b>${num(ad)}</b>. Bình nhận cả những đống lớn, <b>phí mất</b>.`, `That gives only <b>${numE(ad)}</b>. Ben gets large piles, which is a <b>waste</b>.`] : ["Bình sẽ nhận cả những đống lớn, <b>phí mất</b>. Ở đây may mà không sao.", "Ben would get large piles, a <b>waste</b>. Here it happens not to matter."], { o: sm ? adr : [], bad: ad < answer });
    push(2, ["Bình thì cho đống nhỏ nhất", "Give Ben the smallest"], ["Đống nào cho Bình cũng mất, nên cho <b>những đống nhỏ nhất</b>. Còn lại, An luôn hơn bạn một bậc: lấy hai đống lớn nhất, bạn được đống thứ hai.", "Whatever Ben gets is lost, so give him <b>the smallest piles</b>. For the rest, Ann is always one step ahead: use the two largest and you get the second."], { o: Array(sm ? m : 0).fill(null), lines: [0, 1] });
    if (sm) T.forEach((t, q) => push(2, [`Lượt ${q + 1}: bạn được ${S[t.b]}`, `Round ${q + 1}: you get ${S[t.b]}`], [`An ${S[t.a]}, bạn ${S[t.b]}, Bình ${S[t.c]}. Tổng của bạn: <b>${t.sum}</b>.`, `Ann ${S[t.a]}, you ${S[t.b]}, Ben ${S[t.c]}. Your total: <b>${t.sum}</b>.`], { o: at(q + 1), now: [t.a, t.b, t.c], lines: [2] })); else push(2, ["Cứ hai đống lấy một", "Every second pile"], ["Bắt đầu ngay sau phần của Bình.", "Starting right after Ben's share."], { o: [], lines: [2] });
    end([`Bạn gom được <b>${num(answer)}</b> xu.`, `You collect <b>${numE(answer)}</b> coin${es(answer)}.`], ["Chủ yếu là sắp xếp: <b>O(m log m)</b>.", "Mostly sorting: <b>O(m log m)</b>."], ["Có phần chắc chắn mất? Hãy để mất <b>thứ ít giá trị nhất</b>.", "Something must be lost? Lose <b>the least valuable</b>."], { o: sm ? rl : [], lines: [3] });
    return { answer, steps, S: sm ? S : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đống để vẽ)", "(too many piles to draw)"]); else { const C = ["g0", "g2", "g1"]; bars("a", S, 140, (v, i) => { const o = st.o[i]; return o == null ? "" : C[o] + (st.now && st.now.includes(i) ? "!" : o === 1 && !st.now ? "!" : ""); }, { max: 44 }); y += 4; chips("lg", [["An", "Ann"], ["bạn", "you"], ["Bình", "Ben"]], (v, i) => C[i], { size: 14, h: 26 }); }
    if (st.done) ans([`${out} xu`, `${outE} coins`]);
    g.text("floor", 0, y, "");
  },
};
