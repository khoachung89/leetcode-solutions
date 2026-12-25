const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1535, Find the Winner of an Array Game. The front number meets challengers in their first order, so one walk from left to right replays every match. If nobody reaches k wins by the end, the front number is the largest and wins forever. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 6, 1, 3, 8, 5], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 5, 4, 6, 7], 2] },
    ex1: { name: ["k rất lớn", "A huge k"], input: [[3, 1, 5, 2, 4], 1000000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(9, (v) => 0).map((_, i) => i + 1).sort(() => r(0, 1) - 0.5).slice(0, r(2, 9)), r(1, 9)];
  },
  code: [
    ["vua = số đầu tiên,     thắng = 0", "champion = the first number,     wins = 0"],
    ["với mỗi số x tiếp theo:", "for each next number x:"],
    ["    x > vua:     vua = x,     thắng = 1", "    x > champion:     champion = x,     wins = 1"],
    ["    ngược lại:     thắng + 1", "    otherwise:     wins + 1"],
    ["    thắng = k:   trả về vua", "    wins = k:   return champion"],
    ["trả về vua          (là số lớn nhất)", "return champion          (it is the largest)"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = [], mx = Math.max(...A); let c = 0, w = 0, answer = null, Q = A.map((_, i) => i); for (let i = 1; i < n; i++) { const o = c, up = A[i] > A[c]; if (up) { c = i; w = 1; } else w++; if (n <= 10) { Q = Q.filter((q) => q !== o && q !== i); Q = [c, ...Q, up ? o : i]; T.push({ i, o, c, w, up, Q }); } if (w === k) { answer = A[c]; break; } } const full = answer === null; if (full) answer = A[c]; const sm = n <= 10 && A.every((v) => v < 1000), q0 = A.map((_, i) => i), L = T[T.length - 1];
    push(0, ["Hai số đầu đấu với nhau", "The first two numbers play"], [`Số lớn hơn <b>ở lại đầu</b>, số nhỏ hơn <b>xuống cuối</b> hàng. Số nào thắng liên tiếp <b>${num(k)}</b> trận trước tiên?`, `The larger one <b>stays in front</b>, the smaller one goes <b>to the back</b>. Which number is the first to win <b>${numE(k)}</b> in a row?`], { Q: q0 });
    push(0, [`Số ${num(answer)} thắng`, `Number ${numE(answer)} wins`], full ? [`Số ${num(answer)} lớn nhất nên cứ thắng mãi.`, `${numE(answer)} is the largest, so it keeps winning.`] : [`Nó thắng liền ${num(k)} trận trước mọi số khác.`, `It is the first to win ${numE(k)} in a row.`], { Q: q0, m: 1 });
    push(1, ["Chắc là số lớn nhất?", "Surely the largest one?"], answer !== mx ? [`Số lớn nhất là ${num(mx)}, nhưng ${num(answer)} đã đủ ${num(k)} trận <b>trước khi gặp nó</b>.`, `The largest is ${numE(mx)}, but ${numE(answer)} gets its ${numE(k)} win${es(k)} <b>before meeting it</b>.`] : [`Ở đây đúng là số lớn nhất. Nhưng với k nhỏ, một số khác có thể đủ trận <b>trước khi gặp nó</b>.`, `Here it is. But with a small k another number may get there <b>before meeting it</b>.`], { Q: q0, mx: 1 });
    push(2, ["Đối thủ đến theo thứ tự cũ", "Challengers come in the old order"], ["Kẻ thua xuống cuối, nên trước khi ai phải đấu lại, mọi số đều đã ra <b>đúng thứ tự ban đầu</b>. Đi một lượt là đủ.", "Losers go to the back, so nobody plays again until everyone has come up <b>in the first order</b>. One walk is enough."], { Q: q0, w: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.up ? [`${A[t.i]} thắng ${A[t.o]}: đổi vua`, `${A[t.i]} beats ${A[t.o]}: new champion`] : [`${A[t.c]} thắng ${A[t.i]}`, `${A[t.c]} beats ${A[t.i]}`], t.w === k ? [`Đủ <b>${num(k)}</b> trận liên tiếp, dừng.`, `That makes <b>${numE(k)}</b> in a row, stop.`] : t.up ? ["Nó vừa thắng một trận, nên đếm lại từ <b>1</b>, không phải 0.", "It has just won one match, so the count restarts at <b>1</b>, not 0."] : [`Thắng liên tiếp ${t.w} trận.`, `${t.w} win${es(t.w)} in a row.`], { Q: t.Q, w: t.w, now: t.c, lose: t.up ? t.o : t.i, lines: t.w === k ? [1, t.up ? 2 : 3, 4] : [1, t.up ? 2 : 3] })); else push(2, ["Một lượt từ trái sang", "One walk from the left"], ["Mỗi số lên thách đấu một lần.", "Each number challenges once."], { Q: q0, lines: [1, 2, 3, 4] });
    if (full) push(2, ["Hết lượt mà chưa ai đủ trận", "Nobody got there in one walk"], [`Vua lúc này là <b>${num(answer)}</b>, số lớn nhất: từ giờ nó thắng mọi trận. Không cần đấu tiếp dù k lớn cỡ nào.`, `The champion is now <b>${numE(answer)}</b>, the largest: it wins every match from here. No need to play on, however big k is.`], { Q: L ? L.Q : q0, w, now: c, lines: [5] });
    end([`Số <b>${num(answer)}</b>.`, `Number <b>${numE(answer)}</b>.`], ["Một lượt, không phụ thuộc k: <b>O(n)</b>.", "One walk, whatever k is: <b>O(n)</b>."], ["k rất lớn thì tìm xem từ lúc nào kết quả <b>không đổi nữa</b>.", "With a huge k, look for the moment when the result <b>stops changing</b>."], { Q: L ? L.Q : q0, w, now: c, lines: [full ? 5 : 4] });
    return { answer, steps, A: sm ? A : [], n, k, mx, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, k, mx, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(44, (W - 34) / n), tw = n * u + 14, x0 = W / 2 - tw / 2, X = (p) => x0 + (p + 0.5) * u + (p ? 14 : 0), y0 = y + 48; g.text("vu", Math.max(X(0), 26), y0 - 32, ["vua", "champion"], { size: 13.5, c: "soft", a: g.t(["1", ""]) ? "middle" : "start" }); g.box("fr", X(0), y0, u + 2, 50, { t: "", r: 11, c: "g2", fill: "none", layer: 0 }); st.Q.forEach((q, p) => { const win = st.now === q, lo = st.lose === q; g.box("a" + q, X(p), y0, u - 6, 40, { t: String(A[q]), size: A[q] > 99 ? 13 : 18, bold: true, r: 8, c: win ? "g2" : lo ? "red" : (st.m && A[q] === answer) || (st.mx && A[q] === mx) ? "g1" : "g0", fill: "tint", on: win || (st.m && A[q] === answer) || (st.mx && A[q] === mx) }); }); y = y0 + 34; if (st.w != null) { if (k <= 7) { const d = 30, xs = W / 2 - (k * d) / 2 + 40; g.text("wt", xs - 44, y + 21, ["thắng liền", "in a row"], { size: 14.5, c: "soft" }); for (let e = 0; e < k; e++) g.box("w" + e, xs + (e + 0.5) * d, y + 16, 22, 22, { t: e < st.w ? "✓" : "", size: 13, bold: true, r: 11, c: e < st.w ? "g2" : "line", fill: e < st.w ? "tint" : "pane" }); y += 40; } else chips("sc", [g.t(["thắng liền: ", "wins in a row: "]) + st.w], () => "g2", { size: 15.5, h: 32 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
