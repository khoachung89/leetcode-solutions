const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2614, Prime In Diagonal. Only the cells on the two diagonals count, at most 2n of them, so test each by trial division up to its square root and skip those that cannot beat the best prime so far. Viewers play, pause, step or scrub, switch language, change speed and try random small square matrices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[7, 2, 4, 13], [5, 15, 17, 8], [31, 19, 21, 6], [9, 3, 47, 22]]] },
    ex1: { name: ["Không có số nguyên tố", "No prime at all"], input: [[[4, 6], [8, 9]]] },
    ex2: { name: ["Ô giữa thuộc cả hai đường", "The centre is on both"], input: [[[1, 2, 3], [5, 17, 7], [9, 11, 10]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4); return [arr(n, () => arr(n, () => r(1, 60)))];
  },
  code: [
    "def is_prime(x):",
    "    return x > 1 and all(x % d for d in range(2, isqrt(x) + 1))",
    "best = 0",
    "for i in range(n):",
    "    for x in (nums[i][i], nums[i][n - 1 - i]):",
    "        if x > best and is_prime(x):",
    "            best = x",
    "return best",
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, div = (x) => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return d; return 0; }, prime = (x) => x > 1 && !div(x), S = []; let best = 0, at = null; for (let i = 0; i < n; i++) for (const j of i === n - 1 - i ? [i] : [i, n - 1 - i]) { const x = M[i][j], kind = x <= best ? 0 : x < 2 ? 1 : div(x) ? 2 : 3, was = best; if (kind === 3) { best = x; at = [i, j]; } S.push({ i, j, x, kind, was, best, at, d: div(x) }); }
    const answer = best, dg = S.map((s) => s.x), chk = dg.filter((x) => x > 1 && !Array.from({ length: Math.max(0, Math.floor(Math.sqrt(x)) - 1) }, (_, q) => q + 2).some((q) => x % q === 0)); if (Math.max(0, ...chk) !== answer) throw new Error("differs from testing every diagonal cell");
    let off = null; if (n < 10) M.forEach((v, i) => v.forEach((x, j) => { if (i !== j && i + j !== n - 1 && prime(x) && x > (off ? off.x : answer)) off = { x, i, j }; }));
    const dgM = Math.max(...dg);
    push(0, ["Số nguyên tố lớn nhất trên đường chéo", "The largest prime on a diagonal"], ["Chỉ xét các ô trên <b>hai đường chéo</b>. Không có số nguyên tố nào thì trả về 0.", "Only the cells on <b>the two diagonals</b> count. If none of them is prime, return 0."], { k: 0 });
    push(0, answer ? [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`] : ["Không có: trả về 0", "None: return 0"], answer ? [`${num(answer)} nằm trên đường chéo và là số nguyên tố.`, `${numE(answer)} is on a diagonal and is prime.`] : ["Trên hai đường chéo không có số nguyên tố nào.", "Neither diagonal holds a prime."], { k: S.length, at, fin: 1 });
    push(1, ["Bẫy: xét cả ma trận", "The trap: looking at the whole matrix"], off ? [`Số nguyên tố lớn nhất cả bảng là <b>${num(off.x)}</b>, nhưng nó <b>không nằm trên đường chéo</b> nào: sai.`, `The largest prime anywhere is <b>${numE(off.x)}</b>, but it is <b>on neither diagonal</b>: wrong.`] : ["Vừa phí công, vừa dễ lấy nhầm một số nguyên tố <b>không nằm trên đường chéo</b>.", "It wastes work and may pick a prime that is <b>on neither diagonal</b>."], off ? { k: 0, off: [off.i, off.j] } : { k: 0 });
    push(1, ["Chỉ có khoảng 2n số để thử", "Only about 2n numbers to test"], ["Chia thử tới <b>căn bậc hai</b> là đủ: nếu x = a × b thì số nhỏ hơn không vượt quá √x.", "Dividing up to <b>the square root</b> is enough: if x = a × b, the smaller factor is at most √x."], { k: 0 });
    push(2, ["Chưa có số nào: best = 0", "Nothing yet: best = 0"], ["Đi từng hàng, mỗi hàng xem một ô ở mỗi đường chéo.", "Go row by row and look at one cell on each diagonal."], { k: 0, best: 0, lines: [2] });
    S.forEach((s, q) => { const rt = Math.floor(Math.sqrt(s.x)), T = [[`${num(s.x)} ≤ ${num(s.was)}: bỏ qua`, `${numE(s.x)} ≤ ${numE(s.was)}: skip`], ["1 không phải số nguyên tố", "1 is not prime"], [`${num(s.x)} = ${num(s.d)} × ${num(s.x / s.d)}: không phải`, `${numE(s.x)} = ${numE(s.d)} × ${numE(s.x / s.d)}: not prime`], [`${num(s.x)} là số nguyên tố`, `${numE(s.x)} is prime`]][s.kind], B = [["Dù có là số nguyên tố thì cũng không hơn được, <b>khỏi phải thử</b>.", "Prime or not, it cannot do better, so <b>there is no need to test it</b>."], ["Số nguyên tố phải lớn hơn 1.", "A prime has to be greater than 1."], [`Chia hết cho ${num(s.d)}, dừng thử ngay.`, `It is divisible by ${numE(s.d)}, so stop testing at once.`], [`${rt < 2 ? "Không có ước nào để thử." : rt === 2 ? "Không chia hết cho 2." : `Không chia hết cho số nào từ 2 tới ${num(rt)}.`} best = <b>${num(s.x)}</b>.`, `${rt < 2 ? "There is no divisor to try." : rt === 2 ? "It is not divisible by 2." : `Nothing from 2 to ${numE(rt)} divides it.`} best = <b>${numE(s.x)}</b>.`]][s.kind]; push(2, T, B, { k: q + 1, now: q, kind: s.kind, best: s.best, at: s.at, lines: s.kind === 3 ? [3, 4, 5, 6] : [3, 4, 5] }); });
    push(2, ["Đã xem hết hai đường chéo", "Both diagonals are done"], [`Trả về <b>${num(answer)}</b>.`, `Return <b>${numE(answer)}</b>.`], { k: S.length, best: answer, at, fin: 1, lines: [7] });
    end([answer ? `Số nguyên tố lớn nhất: <b>${num(answer)}</b>.` : "Không có số nguyên tố: <b>0</b>.", answer ? `The largest prime: <b>${numE(answer)}</b>.` : "There is no prime: <b>0</b>."], ["Khoảng 2n số, mỗi số chia thử tới căn bậc hai: <b>O(n · √M)</b>, M là số lớn nhất.", "About 2n numbers, each tried up to its square root: <b>O(n · √M)</b>, where M is the largest value."], ["Đếm xem <b>thật sự phải thử bao nhiêu số</b> trước khi nghĩ tới sàng nguyên tố. Ít số thì chia thử là đủ.", "Count <b>how many numbers really need testing</b> before reaching for a sieve. For a few, trial division will do."], { k: S.length, at, fin: 1 });
    return { answer, steps, M, n, S };
  },

  draw(st, g, { M, n, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    table("m", M, (v, i, j) => { const q = S.findIndex((s) => s.i === i && s.j === j); if (st.off && st.off[0] === i && st.off[1] === j) return "red#"; if (q < 0) return "line-"; if (st.at && st.at[0] === i && st.at[1] === j) return "g2#"; if (q === st.now) return st.kind ? "red#" : "g1"; if (q < st.k) return "line"; return "g0"; }, { max: 56, h: 46, size: 19 });
    y += 4;
    note("k", st.fin ? [" ", " "] : st.off ? ["xanh dương: hai đường chéo, đỏ: nằm ngoài", "blue: the two diagonals, red: off them"] : ["xanh dương: ô đường chéo chưa xem", "blue: diagonal cells still to look at"], { size: 13.5 });
    if (st.best !== undefined && !st.done) note("b", `best = ${st.best}`, { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
