const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2521, Distinct Prime Factors of Product of Array. A prime divides the product exactly when it divides one of the numbers. So factor each small number on its own and collect the primes, never touching the huge product. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 35, 18, 22, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 3, 7, 10, 6]] },
    ex1: { name: ["Chỉ một ước nguyên tố", "Only one prime"], input: [[2, 4, 8, 16]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(2, 60))];
  },
  code: [
    ["tập = rỗng", "set = empty"],
    ["với mỗi số x:", "for each number x:"],
    ["    với p = 2,   3,   4, …   khi p × p ≤ x:", "    for p = 2,   3,   4, …   while p × p ≤ x:"],
    ["        p chia hết x:   thêm p vào tập,     chia x cho p tới khi hết chia được", "        p divides x:   add p to the set,     divide x by p until it no longer fits"],
    ["    x > 1:   phần còn lại là số nguyên tố,   thêm x vào tập", "    x > 1:   what is left is prime,   add x to the set"],
    ["trả về số phần tử của tập", "return the size of the set"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, fac = (x) => { const F = []; for (let p = 2; p * p <= x; p++) if (x % p === 0) { let c = 0; while (x % p === 0) { x /= p; c++; } F.push([p, c, 0]); } if (x > 1) F.push([x, 1, 1]); return F; }, F = A.map(fac), S = new Set(), T = []; F.forEach((f, i) => { const nw = f.filter((q) => !S.has(q[0])).map((q) => q[0]); f.forEach((q) => S.add(q[0])); T.push({ i, f, nw, c: S.size }); }); const P = [...S].sort((a, b) => a - b), answer = S.size, sm = n <= 7 && P.length <= 8; let pr = 1n; if (n <= 8) A.forEach((v) => { pr *= BigInt(v); }); const ps = String(pr).replace(/\B(?=(\d{3})+$)/g, "."), pE = ps.replace(/\./g, ",");
    push(0, ["Ước nguyên tố của tích", "Prime factors of the product"], ["Nhân tất cả các số lại. Tích có <b>bao nhiêu ước nguyên tố khác nhau</b>?", "Multiply all the numbers. How many <b>different primes</b> divide the product?"], {});
    push(0, [`Có ${num(answer)} ước nguyên tố`, `${numE(answer)} prime${es(answer)}`], P.length <= 8 ? [`Đó là <b>${P.join(", ")}</b>.`, `${answer === 1 ? "It is" : "They are"} <b>${P.join(", ")}</b>.`] : ["Mỗi số nguyên tố chỉ đếm một lần.", "Each prime counts once."], {});
    push(1, ["Nhân ra rồi phân tích?", "Multiply, then factor?"], n <= 8 ? [`Ở đây tích là <b>${ps}</b>. Với 10.000 số, nó dài hàng chục nghìn chữ số.`, `Here the product is <b>${pE}</b>. With 10,000 numbers it has tens of thousands of digits.`] : ["Với 10.000 số, tích dài hàng chục nghìn chữ số.", "With 10,000 numbers the product has tens of thousands of digits."], { bad: true });
    push(2, ["Phân tích từng số là đủ", "Factoring each number is enough"], ["Số nguyên tố chia hết tích thì phải chia hết <b>một thừa số nào đó</b>. Vậy chỉ cần gom lại.", "A prime dividing the product must divide <b>one of the factors</b>. So just collect them."], { up: -1, lines: [0] });
    if (sm) T.forEach((t) => { const w = t.f.map((q) => (q[1] > 1 ? Array(q[1]).fill(q[0]).join(" × ") : q[0])).join(" × "), one = t.f.length === 1 && t.f[0][1] === 1; push(2, one ? [`${A[t.i]} là số nguyên tố`, `${A[t.i]} is prime`] : [`${A[t.i]} = ${w}`, `${A[t.i]} = ${w}`], t.nw.length ? [`Mới: <b>${t.nw.join(", ")}</b>. Tập có ${t.c} số.`, `New: <b>${t.nw.join(", ")}</b>. The set holds ${t.c}.`] : [`Không có gì mới. Tập vẫn ${t.c} số.`, `Nothing new. The set stays at ${t.c}.`], { up: t.i, nw: t.nw, lines: one ? [1, 2, 4] : t.f[t.f.length - 1][2] ? [1, 2, 3, 4] : [1, 2, 3] }); }); else push(2, ["Chia thử từng số", "Trial division on each"], ["Số không quá 1.000 nên chỉ thử tới 31.", "Numbers are at most 1,000, so trying up to 31 is enough."], { lines: [1, 2, 3, 4] });
    end([`Số ước nguyên tố: <b>${num(answer)}</b>.`, `Distinct primes: <b>${numE(answer)}</b>.`], ["Mỗi số chia thử tới căn của nó: <b>O(n√M)</b>, M = 1.000.", "Trial division up to the root: <b>O(n√M)</b>, M = 1,000."], ["Hỏi về một tích khổng lồ? Xét <b>từng thừa số</b>, đừng nhân.", "Asked about a huge product? Look at <b>each factor</b>, never multiply."], { up: n - 1, lines: [5] });
    return { answer, steps, A, n, sm, F: sm ? F : [], P: sm ? P : [], out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, F, P, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else if (st.up == null) { cells("a", A, () => (st.bad ? "red" : "g0"), { max: 48, idx: false }); note("x", ["nhân tất cả lại", "multiplied together"], { size: 12.5 }); } else { note("h", ["cột: số nguyên tố, hàng: từng số", "columns: primes, rows: the numbers"], { size: 12.5 }); const seen = (j, u) => F.slice(0, u + 1).some((f) => f.some((q) => q[0] === P[j])); table("t", [...A.map((v, i) => P.map((p) => { if (i > st.up) return ""; const q = F[i].find((z) => z[0] === p); return q ? (q[1] > 1 ? "×" + q[1] : "✓") : ""; })), P.map((p, j) => (seen(j, st.up) ? String(p) : ""))], (v, i, j) => { if (i === n) return seen(j, st.up) ? "g2" + ((st.nw || []).includes(P[j]) ? "!" : "") : "~"; if (i > st.up) return "~"; if (!v) return ""; return (!st.done && i === st.up ? "g1!" : "g0"); }, { top: P.map((p, j) => (seen(j, st.up) ? String(p) : "?")), side: [...A.map(String), ["tập", "set"]], sw: 34, max: 44, h: 26, size: 14 }); }
    if (st.done) ans([`${out} số nguyên tố`, `${outE} prime${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
