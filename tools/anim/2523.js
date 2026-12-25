const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2523, Closest Prime Numbers in Range. Cross out the multiples of each prime to find all primes at once. The closest pair must be neighbours in that list, so one walk over the gaps is enough. Viewers play, pause, step or scrub, switch language, change speed and try random small ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [20, 48] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, 19] },
    ex1: { name: ["Không đủ hai số nguyên tố", "Fewer than two primes"], input: [24, 29] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 40); return [a, r(a, 60)];
  },
  code: [
    ["đánh dấu mọi số từ 2 tới R là nguyên tố", "mark every number from 2 to R as prime"],
    ["với mỗi p còn dấu,   p × p ≤ R:   gạch p × p,   p × p + p, …", "for each p still marked,   p × p ≤ R:   cross out p × p,   p × p + p, …"],
    ["trước = chưa có,     cặp = (−1, −1)", "prev = none,     pair = (−1, −1)"],
    ["với mỗi số nguyên tố x từ L tới R:", "for each prime x from L to R:"],
    ["    x − trước nhỏ hơn hẳn hiệu của cặp:   cặp = (trước, x)", "    x − prev strictly below the gap of the pair:   pair = (prev, x)"],
    ["    trước = x", "    prev = x"],
    ["trả về cặp", "return pair"],
  ],

  record([L, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cm = new Uint8Array(R + 1), by = new Map(), sv = []; for (let p = 2; p * p <= R; p++) if (!cm[p]) { let c = 0; for (let q = p * p; q <= R; q += p) if (!cm[q]) { cm[q] = 1; c++; if (R <= 64) by.set(q, p); } sv.push([p, c]); }
    const P = []; for (let x = Math.max(2, L); x <= R; x++) if (!cm[x]) P.push(x); let answer = [-1, -1]; const T = []; for (let i = 1; i < P.length; i++) { const d = P[i] - P[i - 1], up = answer[0] < 0 || d < answer[1] - answer[0]; if (up) answer = [P[i - 1], P[i]]; if (T.length < 8) T.push({ i, d, up, best: [...answer] }); }
    const sm = R <= 64, ps = P.length <= 9, has = answer[0] > 0, dd = answer[1] - answer[0];
    push(0, [`Hai số nguyên tố gần nhau nhất từ ${num(L)} tới ${num(R)}`, `The closest primes from ${numE(L)} to ${numE(R)}`], ["Hoà nhau thì lấy cặp <b>nhỏ hơn</b>.", "On a tie take the <b>smaller</b> pair."], { m: "g" });
    push(0, has ? [`Đó là ${num(answer[0])} và ${num(answer[1])}`, `They are ${numE(answer[0])} and ${numE(answer[1])}`] : ["Không có cặp nào", "There is no pair"], has ? [`Cách nhau <b>${num(dd)}</b>.`, `They are <b>${numE(dd)}</b> apart.`] : [`Đoạn này chỉ có ${P.length} số nguyên tố, nên trả về <b>−1, −1</b>.`, `This range holds only ${P.length} prime${es(P.length)}, so return <b>−1, −1</b>.`], { m: "g", hit: has ? answer : [], pr: true });
    push(1, ["Thử từng số rồi so mọi cặp?", "Test each number, compare all pairs?"], ["Tới 1.000.000 có <b>78.498</b> số nguyên tố, tức khoảng 3 tỉ cặp.", "Up to 1,000,000 there are <b>78,498</b> primes, about 3 billion pairs."], { m: "g" });
    push(2, ["Gạch bội số để tìm số nguyên tố", "Cross out multiples to find primes"], ["Số nào không bị gạch thì là <b>số nguyên tố</b>.", "Whatever is never crossed out is <b>prime</b>."], { m: "g", sp: 0, lines: [0] });
    if (sm) sv.forEach(([p, c]) => push(2, [`Gạch bội của ${p}`, `Cross out multiples of ${p}`], [`Bắt đầu từ ${p} × ${p} = ${p * p}. Gạch thêm <b>${c}</b> số.`, `Start at ${p} × ${p} = ${p * p}. <b>${c}</b> more crossed out.`], { m: "g", sp: p, lines: [1] })); else push(2, [`Gạch tới ${num(Math.floor(Math.sqrt(R)))} là đủ`, `Stop at ${numE(Math.floor(Math.sqrt(R)))}`], ["Hợp số nào cũng có ước không quá căn của nó.", "Every composite has a factor no larger than its root."], { m: "g", lines: [1] });
    push(2, ["Chỉ cần so hai số cạnh nhau", "Only neighbours matter"], P.length > 1 ? ["Nếu có số nguyên tố <b>chen giữa</b> thì cặp đó chưa phải gần nhất.", "If another prime sits <b>in between</b>, that pair is not the closest."] : ["Ở đây không có hai số cạnh nhau nào.", "Here there are no two neighbours."], { m: "p", lines: [2, 3] });
    if (ps) T.forEach((t) => push(2, [`${num(P[t.i - 1])} và ${num(P[t.i])}: cách ${t.d}`, `${numE(P[t.i - 1])} and ${numE(P[t.i])}: gap ${t.d}`], t.up ? ["<b>Nhỏ hơn</b> trước đó: ghi lại cặp này.", "<b>Smaller</b> than before: keep this pair."] : ["Không nhỏ hơn hẳn nên giữ cặp cũ.", "Not strictly smaller, so keep the old pair."], { m: "p", i: t.i, hit: t.best, lines: [3, 4, 5] })); else push(2, ["Đi một lượt qua các khoảng cách", "One walk over the gaps"], ["Chỉ thay khi nhỏ hơn hẳn, nên hoà vẫn giữ cặp nhỏ.", "Replace only when strictly smaller, so ties keep the smaller pair."], { m: "p", hit: has ? answer : [], lines: [3, 4, 5] });
    end(has ? [`Cặp gần nhất: <b>${num(answer[0])} và ${num(answer[1])}</b>.`, `Closest pair: <b>${numE(answer[0])} and ${numE(answer[1])}</b>.`] : ["Không có cặp: <b>−1, −1</b>.", "No pair: <b>−1, −1</b>."], ["Sàng tới R rồi đi một lượt: <b>O(R log log R)</b>.", "Sieve up to R, then one walk: <b>O(R log log R)</b>."], ["Cần nhiều số nguyên tố trong một khoảng? <b>Sàng</b> một lần cho tất cả.", "Many primes in a range? <b>Sieve</b> them all at once."], { m: "p", i: P.length, hit: has ? answer : [], lines: [6] });
    return { answer, steps, L0: L, R, sm, ps, P: ps ? P : P.slice(0, 0), nP: P.length, by: sm ? Array.from({ length: R + 1 }, (_, i) => by.get(i) || 0) : [], out: has ? answer.map((v) => num(v)).join(", ") : "−1, −1", outE: has ? answer.map((v) => numE(v)).join(", ") : "−1, −1", answer };
  },

  draw(st, g, { L0, R, sm, ps, P, nP, by, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.m === "g") { if (!sm) note("b", ["(khoảng quá lớn để vẽ cả bảng số)", "(range too large to draw every number)"]); else { const q = 10, rows = []; for (let i = 0; i * q < R; i++) rows.push(Array.from({ length: q }, (_, j) => (i * q + j + 1 <= R ? String(i * q + j + 1) : null))); const sp = st.pr ? 99 : st.sp == null ? -1 : st.sp; table("t", rows, (_, i, j) => { const v = i * q + j + 1, inR = v >= L0, e = (st.hit || []).includes(v) ? "!" : ""; if (st.pr) return v > 1 && !by[v] && inR ? "g2" + e : inR ? "" : "-"; if (sp < 0) return inR ? "g0" : "-"; if (v === 1) return "-"; if (by[v] && by[v] === sp) return "red!"; if (by[v] && by[v] < sp) return "-"; return v === sp ? "g1!" : "g0"; }, { max: 29, h: 25, size: 12.5 }); note("gn", st.pr ? ["xanh lá: số nguyên tố trong khoảng", "green: primes in the range"] : sp < 0 ? [`khoảng cần xét: ${L0} tới ${R}`, `the range: ${L0} to ${R}`] : ["mờ: đã bị gạch", "faded: already crossed out"], { size: 12.5 }); } }
    else { if (!ps) note("b2", ["(quá nhiều số nguyên tố để vẽ)", "(too many primes to draw)"]); else if (!nP) note("b3", ["không có số nguyên tố nào trong khoảng", "no prime in the range"]); else { note("pn", ["các số nguyên tố trong khoảng", "the primes in the range"], { size: 12.5 }); y += 40; const top = y, hit = st.hit || [], C = cells("p", P, (v, i) => (hit.includes(v) ? "g2!" : !st.done && (i === st.i || i === st.i - 1) ? "g1!" : "g0"), { max: 58, idx: false, size: R > 9999 ? 11 : 15 }); for (let i = 1; i <= Math.min(P.length - 1, st.i || 0); i++) { const best = hit[0] === P[i - 1] && hit[1] === P[i], c = best ? "g2" : i === st.i ? "g1" : "soft"; g.line("a" + i, C.X(i - 1), top - 2, C.X(i), top - 2, { c, w: best || i === st.i ? 3 : 1.6, bend: 16 }); g.text("d" + i, (C.X(i - 1) + C.X(i)) / 2, top - 27, String(P[i] - P[i - 1]), { size: 14, bold: true, c }); } } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
