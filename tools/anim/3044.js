const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3044, Most Frequent Prime. The grid is tiny, so walk all eight directions from every cell and grow a number digit by digit. Count each prime you meet, then take the most frequent one, the larger on ties. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 9], [7, 1, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1], [9, 9], [1, 1]]] },
    ex1: { name: ["Không có số nguyên tố", "There is no prime"], input: [[[4, 6], [8, 8]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 3), n = r(2, 4); return [arr(m, () => arr(n, () => r(1, 9)))];
  },
  code: [
    ["với mỗi ô, mỗi hướng trong 8 hướng:", "for each cell and each of 8 directions:"],
    ["    v = chữ số của ô", "    v = digit of the cell"],
    ["    còn đi tiếp được:   v = v × 10 + chữ số ô kế", "    while there is a next cell:   v = v × 10 + its digit"],
    ["        v là số nguyên tố:   lần[v] += 1", "        v is prime:   times[v] += 1"],
    ["trả về v có lần[v] lớn nhất          (hòa: v lớn hơn;   không có: −1)", "return v with the largest times[v]          (ties: larger v;   none: −1)"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m * n <= 12, F = new Map(), Q = new Map(), pr = (v) => { if (Q.has(v)) return Q.get(v); let ok = v > 1; for (let d = 2; d * d <= v; d++) if (v % d === 0) { ok = false; break; } Q.set(v, ok); return ok; }, T = [], tp = () => [...F].sort((a, b) => b[1] - a[1] || b[0] - a[0]); let all = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const L = []; let c = 0; for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { if (!di && !dj) continue; let a = i + di, b = j + dj, v = G[i][j]; while (a >= 0 && b >= 0 && a < m && b < n) { v = v * 10 + G[a][b]; c++; all++; if (pr(v)) { F.set(v, (F.get(v) || 0) + 1); L.push([v, a, b]); } a += di; b += dj; } } if (sm) T.push({ i, j, L, c, F: tp().slice(0, 8), z: F.size }); } const R = tp(), answer = R.length ? R[0][0] : -1, AL = [];
    if (sm && answer > 0) for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { if (!di && !dj) continue; let a = i + di, b = j + dj, v = G[i][j]; while (a >= 0 && b >= 0 && a < m && b < n) { v = v * 10 + G[a][b]; if (v === answer) AL.push([i, j, a, b]); a += di; b += dj; } }
    push(0, ["Đi thẳng, ghép chữ số thành số", "Walk straight, join digits to a number"], ["Từ một ô đi theo một trong <b>8 hướng</b>, mỗi bước tạo một số. Tìm <b>số nguyên tố</b> trên 10 gặp nhiều nhất.", "From a cell go in one of <b>8 directions</b>; each step makes a number. Find the <b>prime</b> above 10 met most often."], {});
    push(0, answer > 0 ? [`Đó là ${num(answer)}`, `It is ${numE(answer)}`] : ["Không gặp số nào", "None is met"], answer > 0 ? [`Gặp <b>${R[0][1]}</b> lần. Hòa thì lấy số lớn hơn.`, `Met <b>${R[0][1]}</b> time${es(R[0][1])}. Ties go to the larger number.`] : ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."], { AL });
    push(1, ["Có quá nhiều số không?", "Are there too many numbers?"], ["Lưới nhiều nhất 6 × 6: 36 ô × 8 hướng × 5 bước = <b>1.440</b> số. Cứ liệt kê hết.", "At most 6 × 6: 36 cells × 8 directions × 5 steps = <b>1,440</b> numbers. Just list them."], {});
    push(2, ["Thêm chữ số: v × 10 + chữ số", "One more digit: v × 10 + digit"], ["Không cần ghép lại từ đầu sau mỗi bước.", "No need to rebuild the number at each step."], { F: [], lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`Từ ô ${G[t.i][t.j]} (hàng ${t.i + 1}, cột ${t.j + 1})`, `From ${G[t.i][t.j]} (row ${t.i + 1}, column ${t.j + 1})`], [`${t.c} số, trong đó <b>${t.L.length}</b> số nguyên tố.`, `${t.c} number${es(t.c)}, <b>${t.L.length}</b> of them prime.`], { ...t, lines: [0, 1, 2, 3] })); if (!sm) push(2, ["Đi từ mọi ô", "Start from every cell"], [`Tạo ra ${num(all)} số.`, `That makes ${numE(all)} numbers.`], { lines: [0, 1, 2, 3] });
    end(answer > 0 ? [`Số gặp nhiều nhất: <b>${num(answer)}</b>.`, `The most frequent: <b>${numE(answer)}</b>.`] : ["Không có số nguyên tố nào: <b>−1</b>.", "There is no prime: <b>−1</b>."], ["Nhiều nhất 1.440 số, mỗi số thử chia tới <b>√v</b>.", "At most 1,440 numbers, each tested up to <b>√v</b>."], ["Nhìn <b>giới hạn</b> trước: nhỏ thế này thì liệt kê hết là cách tốt nhất.", "Check the <b>limits</b> first: when this small, listing everything is best."], { AL, F: R.slice(0, 8), z: R.length, lines: [4] });
    return { answer, steps, G, sm, answer };
  },

  draw(st, g, { G, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const on = st.i != null, al = st.AL || [], hit = (i, j) => al.some(([a, b, c, d]) => { const s = Math.max(Math.abs(c - a), Math.abs(d - b)); for (let q = 0; q <= s; q++) if (a + (c - a) / s * q === i && b + (d - b) / s * q === j) return true; return false; }); const yy = y, u = Math.min(74, (W - 40) / G[0].length), X = (j) => W / 2 + (j - (G[0].length - 1) / 2) * u, v = 58, Y = (i) => yy + 22 + i * v; G.forEach((w, i) => w.forEach((d, j) => g.box("c" + i + "_" + j, X(j), Y(i), 32, 32, { t: d, size: 18, bold: true, r: 7, ...look(on ? (i === st.i && j === st.j ? "g1#" : st.L.some((l) => l[1] === i && l[2] === j) ? "g2!" : "") : hit(i, j) ? "g2!" : "") }))); const ar = (k, a, b, c, d, cl) => { const dx = X(d) - X(b), dy = Y(c) - Y(a), L = Math.hypot(dx, dy), e = 20 / Math.max(Math.abs(dx), Math.abs(dy)); g.line(k, X(b) + dx * e, Y(a) + dy * e, X(d) - dx * e, Y(c) - dy * e, { c: cl, w: 2.6, arrow: true }); }; if (on) { const far = {}; st.L.forEach(([, a, b]) => { const s = Math.sign(a - st.i) + "," + Math.sign(b - st.j), q = Math.max(Math.abs(a - st.i), Math.abs(b - st.j)); if (!far[s] || far[s][0] < q) far[s] = [q, a, b]; }); Object.values(far).forEach(([, a, b], q) => ar("w" + q, st.i, st.j, a, b, "g2")); } else al.forEach(([a, b, c, d], q) => ar("w" + q, a, b, c, d, "g2")); y = Y(G.length - 1) + 24; if (on) { note("pn", ["số nguyên tố gặp từ ô này:", "primes met from this cell:"], { size: 13 }); chips("p", st.L.length ? st.L.map((l) => l[0]) : [["không có", "none"]], () => (st.L.length ? "g2" : "soft"), { size: 14 }); } if (st.F && st.F.length) { note("fn", st.z > 8 ? ["gặp nhiều nhất (số: số lần):", "most frequent (number: times):"] : ["đã đếm (số: số lần):", "counted (number: times):"], { size: 13 }); chips("f", st.F.map(([a, b]) => `${a}: ${b}`), (_, i) => (st.done ? (i ? "" : "g2!") : i ? "" : "g4!"), { size: 13 }); } }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
