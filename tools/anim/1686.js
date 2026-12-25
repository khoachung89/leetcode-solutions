const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1686, Stone Game VI. Taking a stone earns its value and also denies the opponent theirs. So its true worth is the two values added, and both players go by that sum, largest first. Viewers play, pause, step or scrub, switch language, change speed and try random two lists of values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 2, 5], [7, 1, 6, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3], [2, 1]] },
    ex1: { name: ["Hai bên hòa", "A draw"], input: [[1, 2], [3, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 9))];
  },
  code: [
    ["xếp các viên theo a[i] + b[i] giảm dần", "sort the stones by a[i] + b[i], largest first"],
    ["hiệu = 0", "lead = 0"],
    ["lượt chẵn     (An):     hiệu + a[i]", "even turn     (Ann):     lead + a[i]"],
    ["lượt lẻ     (Bình):     hiệu − b[i]", "odd turn     (Ben):     lead − b[i]"],
    ["trả về 1 nếu hiệu > 0,     −1 nếu hiệu &lt; 0,     0 nếu hòa", "return 1 if lead > 0,     −1 if lead &lt; 0,     0 for a draw"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, O = A.map((_, i) => i).sort((x, z) => A[z] + B[z] - A[x] - B[x]), T = []; let d = 0, sa = 0, sb = 0; O.forEach((i, t) => { if (t % 2) { d -= B[i]; sb += B[i]; } else { d += A[i]; sa += A[i]; } if (n <= 9) T.push({ t, i, sa, sb }); }); const answer = Math.sign(d) || 0, U = new Set(A.map((_, i) => i)); let na = 0, nb = 0; if (n <= 60) for (let t = 0; U.size; t++) { let m = -1; const V = t % 2 ? B : A; U.forEach((i) => { if (m < 0 || V[i] > V[m]) m = i; }); if (t % 2) nb += V[m]; else na += V[m]; U.delete(m); } const nv = Math.sign(na - nb), sm = n <= 8 && Math.max(...A, ...B) <= 99, ow = {}; O.forEach((i, t) => { ow[i] = t; }); const wv = answer > 0 ? "An thắng" : answer < 0 ? "Bình thắng" : "Hòa", we = answer > 0 ? "Ann wins" : answer < 0 ? "Ben wins" : "A draw";
    push(0, ["Mỗi viên đá có hai giá trị", "Every stone has two values"], ["An và Bình thay nhau lấy một viên bất kỳ, An đi trước. Mỗi người tính điểm theo <b>giá trị riêng của mình</b>. Ai được nhiều điểm hơn?", "Ann and Ben take turns picking any stone, Ann first. Each scores by <b>their own values</b>. Who gets more?"], { k: 0 });
    push(0, [wv, we], [`${num(sa)} so với ${num(sb)}.`, `${numE(sa)} against ${numE(sb)}.`], { k: n });
    push(1, ["Lấy viên mình thấy quý nhất?", "Take the one you value most?"], nv !== answer && n <= 60 ? [`Ai cũng làm vậy thì ra ${num(na)} và ${num(nb)}. An đã <b>để lọt viên mà Bình rất quý</b>.`, `If both do that it ends ${numE(na)} to ${numE(nb)}. Ann <b>let Ben have a stone he values highly</b>.`] : ["Có khi nên lấy viên mình không quý lắm, để <b>đối thủ khỏi lấy</b>.", "Sometimes it pays to take a stone of little value to you, just to <b>deny the opponent</b>."], { k: 0 });
    push(2, ["Lấy một viên được lợi hai lần", "Taking a stone pays twice"], ["Được <b>a[i]</b> cho mình và lấy mất <b>b[i]</b> của đối thủ. So với để lọt, chênh nhau <b>a[i] + b[i]</b>. Ai cũng nhìn theo tổng này.", "You gain <b>a[i]</b> and deny <b>b[i]</b>. Compared with letting it go, the swing is <b>a[i] + b[i]</b>. Both players look at this sum."], { k: 0, su: true, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.t % 2 ? [`Bình lấy viên ${t.i}: + ${B[t.i]}`, `Ben takes stone ${t.i}: + ${B[t.i]}`] : [`An lấy viên ${t.i}: + ${A[t.i]}`, `Ann takes stone ${t.i}: + ${A[t.i]}`], [`Tổng ${A[t.i]} + ${B[t.i]} = <b>${A[t.i] + B[t.i]}</b> là lớn nhất trong các viên còn lại.`, `The sum ${A[t.i]} + ${B[t.i]} = <b>${A[t.i] + B[t.i]}</b> is the largest left.`], { k: t.t + 1, su: true, i: t.i, sa: t.sa, sb: t.sb, lines: [t.t % 2 ? 3 : 2] })); else push(2, ["Chia xen kẽ theo thứ tự", "Deal them out in turn"], ["Đã xếp rồi thì cứ thay nhau lấy.", "Once sorted, simply alternate."], { k: n, su: true, lines: [2, 3] });
    end([`${num(sa)} và ${num(sb)}: <b>${wv}</b>, trả về ${num(answer)}.`, `${numE(sa)} to ${numE(sb)}: <b>${we}</b>, return ${numE(answer)}.`], ["Sắp xếp: <b>O(n log n)</b>.", "Sorting: <b>O(n log n)</b>."], ["Trong trò chơi, giá trị một nước đi gồm cả <b>phần lấy mất của đối thủ</b>.", "In games, a move is worth what you gain <b>plus what the opponent loses</b>."], { k: n, su: true, sa, sb, lines: [4] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], ow, n, sm, wv, we, answer };
  },

  draw(st, g, { A, B, ow, n, sm, wv, we }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đá để vẽ)", "(too many stones to draw)"]); else { const sw = 52, u = Math.min(56, (W - sw - 10) / n), x0 = (W - sw - u * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, y0 = y + 26, row = (k, yy, nm, V, c, lk) => { g.text(k + "n", 26, yy, nm, { size: 14, bold: true, c }); V.forEach((v, i) => { const z = lk(i); g.box(k + i, X(i), yy, Math.min(40, u - 6), 32, { t: String(v), size: 17, bold: true, r: 8, c: z[0], fill: z[1], on: z[2], dim: z[3] }); }); }; const tk = (i) => ow[i] < st.k, who = (i) => ow[i] % 2; row("a", y0, ["An", "Ann"], A, "g0", (i) => (tk(i) ? (who(i) ? ["line", "pane", false, true] : ["g0", "solid", st.i === i, false]) : ["g0", "tint", false, false])); row("b", y0 + 40, ["Bình", "Ben"], B, "g1", (i) => (tk(i) ? (who(i) ? ["g1", "solid", st.i === i, false] : ["line", "pane", false, true]) : ["g1", "tint", false, false])); y = y0 + 62; if (st.su) { row("s", y + 18, ["tổng", "sum"], A.map((v, i) => v + B[i]), "soft", (i) => [st.i === i ? "g3" : "line", st.i === i ? "tint" : "pane", st.i === i, tk(i) && st.i !== i]); y += 42; } if (st.sa != null) chips("c", [[`An: ${st.sa}`, `Ann: ${st.sa}`], [`Bình: ${st.sb}`, `Ben: ${st.sb}`]], (v, i) => (i ? "g1" : "g0"), { size: 14.5, h: 28 }); }
    if (st.done) ans([wv, we]);
    g.text("floor", 0, y, "");
  },
};
