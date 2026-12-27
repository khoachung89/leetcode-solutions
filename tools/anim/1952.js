const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1952, Three Divisors. Divisors come in pairs, so an odd count needs a perfect square, and exactly three means the square of a prime; check the root, then check that the root is prime. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 2 to 121.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [36] },
    ex1: { name: ["Bình phương của số nguyên tố", "The square of a prime"], input: [49] },
    ex2: { name: ["Không phải số chính phương", "Not a perfect square"], input: [12] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = r(2, 11); return [r(0, 2) ? p * p : r(2, 99)];
  },
  code: [
    "r = isqrt(n)",
    "if r * r != n or r < 2:",
    "    return False",
    "d = 2",
    "while d * d <= r:",
    "    if r % d == 0:",
    "        return False",
    "    d += 1",
    "return True",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = []; for (let d = 1; d <= n; d++) if (n % d === 0) V.push(d); const c = V.length, q = Math.floor(Math.sqrt(n) + 1e-9), sq = q * q === n, D = []; let answer = sq && q >= 2; if (answer) for (let d = 2; d * d <= q; d++) { D.push([d, q % d]); if (q % d === 0) { answer = false; break; } }
    if (answer !== (c === 3)) throw new Error("recorded run differs from counting the divisors"); const ls = V.length > 12 ? V.slice(0, 12).join(", ") + ", …" : V.join(", "), z = { r: 0, k: 0 }, F = D.find((x) => !x[1]), bigD = Math.floor(Math.sqrt(q)) + 1;
    push(0, [`${num(n)} có đúng ba ước không?`, `Does ${numE(n)} have exactly three divisors?`], [`Ước là số mà ${num(n)} chia hết cho. Cần đếm được <b>đúng ba</b>, không hơn không kém.`, "A divisor divides the number with nothing left. There must be <b>exactly three</b>, no more and no fewer."], z);
    push(0, answer ? ["Đáp án: có", "The answer: yes"] : ["Đáp án: không", "The answer: no"], [`${num(n)} có <b>${num(c)}</b> ước: ${ls}.`, `${numE(n)} has <b>${numE(c)}</b> divisor${es(c)}: ${ls}.`], { ...z, v: 1 });
    push(1, sq && !answer && n > 1 ? ["Là số chính phương vẫn chưa đủ", "Being a perfect square is not enough"] : ["Thử chia cho mọi số?", "Try dividing by every number?"], [(sq && !answer && n > 1 ? `${num(n)} = ${q} × ${q} mà có tới <b>${num(c)}</b> ước. ` : "") + `${sq && !answer && n > 1 ? "Còn thử" : "Thử"} chia cho mọi số từ 1 tới ${num(n)} thì mất <b>${num(n)}</b> phép chia.`, (sq && !answer && n > 1 ? `${numE(n)} = ${q} × ${q}, yet it has <b>${numE(c)}</b> divisors. ` : "") + `Trying every number from 1 to ${numE(n)} takes <b>${numE(n)}</b> division${es(n)}.`], { ...z, v: 1 });
    push(1, ["Ước luôn đi theo cặp", "Divisors come in pairs"], ["d đi với n : d, nên số ước chỉ lẻ khi có một ước <b>tự ghép với mình</b>: căn bậc hai. Đúng ba ước là 1, p, p², với <b>p nguyên tố</b>.", "d goes with n ÷ d, so the count is odd only when one divisor <b>pairs with itself</b>: the square root. Exactly three means 1, p, p² with <b>p prime</b>."], { ...z, v: 1, arc: 1 });
    push(2, [`Lấy căn: r = ${q}`, `Take the root: r = ${q}`], [`${q} là số lớn nhất có bình phương không quá ${num(n)}.`, `${q} is the largest number whose square is at most ${numE(n)}.`], { r: 1, k: 0, lines: [0] });
    push(2, sq ? (q < 2 ? ["1 chỉ có một ước", "1 has a single divisor"] : [`${q} × ${q} = ${num(n)}: chính phương`, `${q} × ${q} = ${numE(n)}: a perfect square`]) : [`${q} × ${q} = ${num(q * q)}, không phải ${num(n)}`, `${q} × ${q} = ${numE(q * q)}, not ${numE(n)}`], sq ? (q < 2 ? ["Căn là 1, nhỏ hơn 2: trả về <b>false</b>.", "The root is 1, below 2: return <b>false</b>."] : [`Số ước là lẻ. Còn phải xem <b>${q} có nguyên tố</b> không.`, `The number of divisors is odd. Now check whether <b>${q} is prime</b>.`]) : ["Không chính phương nên số ước là chẵn: trả về <b>false</b>.", "Not a perfect square, so the count is even: return <b>false</b>."], { r: 2, k: 0, lines: sq && q > 1 ? [1] : [1, 2] });
    D.forEach(([d, m], i) => push(2, [`${q} : ${d} dư ${m}`, `${q} ÷ ${d} leaves ${m}`], m ? [`${d} không phải ước của ${q}. Thử số tiếp theo.`, `${d} does not divide ${q}. Try the next number.`] : [`${q} = ${d} × ${q / d}, không nguyên tố. Vậy ${d} cũng là ước của ${num(n)}, thành quá ba ước: <b>false</b>.`, `${q} = ${d} × ${q / d} is not prime. So ${d} also divides ${numE(n)}, making more than three divisors: <b>false</b>.`], { r: 2, k: i + 1, lines: m ? [4, 5, 7] : [4, 5, 6] }));
    if (answer) push(2, [`${bigD} × ${bigD} > ${q}: dừng, ${q} nguyên tố`, `${bigD} × ${bigD} > ${q}: stop, ${q} is prime`], [`Ước của ${num(n)} chỉ có 1, ${q} và ${num(n)}: trả về <b>true</b>.`, `The divisors of ${numE(n)} are only 1, ${q} and ${numE(n)}: return <b>true</b>.`], { r: 2, k: D.length, prime: 1, lines: D.length ? [4, 8] : [3, 4, 8] });
    end(answer ? [`<b>true</b>: đúng ba ước là ${ls}.`, `<b>true</b>: exactly three divisors, ${ls}.`] : [`<b>false</b>: ${num(n)} có ${num(c)} ước.`, `<b>false</b>: ${numE(n)} has ${numE(c)} divisor${es(c)}.`], ["Kiểm tra căn của n có nguyên tố không: <b>O(⁴√n)</b>. Với n = 10.000 chỉ cần thử tới 10.", "Checking whether the root of n is prime: <b>O(⁴√n)</b>. For n = 10,000 we only try up to 10."], ["Số ước <b>lẻ</b> khi và chỉ khi n là số chính phương. <b>Đúng ba</b> khi và chỉ khi n là bình phương của số nguyên tố.", "The number of divisors is <b>odd</b> exactly when n is a perfect square, and <b>exactly three</b> when n is the square of a prime."], { ...z, v: 1, arc: 1 });
    return { answer, steps, n, V, q, sq, D, c, answer };
  },

  draw(st, g, { n, V, q, sq, D, c, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!st.r) { if (!st.v) { y += 16; g.box("n", W / 2, y + 28, 92, 56, { t: String(n), size: 26, bold: true, r: 9, ...look("g0#") }); y += 66; } else { const m = V.length, mid = m % 2 ? (m - 1) / 2 : -1; if (st.arc) y += 14 + Math.floor(m / 2) * 11; const R = cells("v", V.map(String), (v, i) => (st.arc && i === mid ? "g1#" : st.done && answer ? "g2#" : "g0"), { idx: false, max: 58, h: 38, size: 18 }); if (st.arc) for (let i = 0; i < Math.floor(m / 2); i++) g.line("a" + i, R.X(i), R.y - 21, R.X(m - 1 - i), R.y - 21, { bend: 14 + (Math.floor(m / 2) - 1 - i) * 11, c: "g3", w: 2.4 }); y += 4; note("c", [`${c} ước`, `${c} divisor${c === 1 ? "" : "s"}`], { size: 15, bold: true, c: st.done ? (answer ? "g2" : "red") : "ink" }); if (st.arc) note("lg", mid >= 0 ? [`cung nối hai ước của một cặp; ${V[mid]} tự ghép với mình`, `arcs join a pair; ${V[mid]} pairs with itself`] : ["cung nối hai ước của một cặp; không số nào đứng lẻ", "arcs join a pair; no divisor is left alone"], { size: 13.5 }); } }
    else { y += 8; const ok = st.r > 1 ? (sq && q > 1 ? "g2" : "red") : "g1", yy = y + 24, b = Math.min(62, W / 5.4), put = (k, i, t, l) => g.box(k, W / 2 + (i - 2) * b, yy, b - 6, 46, { t: String(t), size: 20, bold: true, r: 8, ...look(l) }), op = (k, i, t) => g.text(k, W / 2 + (i - 2) * b, yy, t, { size: 22, bold: true, c: "ink" });
    put("r1", 0, q, st.prime ? "g2#" : "g1#"); op("x", 1, "×"); put("r2", 2, q, st.prime ? "g2#" : "g1#"); op("eq", 3, st.r > 1 ? (sq ? "=" : "≠") : "?"); put("n", 4, n, st.r > 1 ? ok : "g0"); y = yy + 36;
    if (sq && q > 1 && st.r > 1) { if (D.length) { note("tt", [`${q} có chia hết cho d không?`, `does d divide ${q}?`], { size: 14 }); table("d", [D.map((x) => String(x[0])), D.map((x, i) => (i < st.k ? String(x[1]) : ""))], (v, i, j) => (j >= st.k ? "line" : D[j][1] ? (j === st.k - 1 && !st.prime ? "g1" : "g0") : "red#"), { side: ["d", ["dư", "left"]], sw: 40, max: 54 }); } note("pr", st.prime ? [`${q} là số nguyên tố`, `${q} is prime`] : [" ", " "], { size: 15, bold: true, c: "g2" }); } }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
