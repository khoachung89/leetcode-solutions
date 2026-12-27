const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2427, Number of Common Factors. Every common factor of two numbers divides their greatest common divisor, so count the divisors of that one number, in pairs up to its square root. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of numbers up to 96.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [24, 36] },
    ex1: { name: ["Gặp số chính phương", "A perfect square"], input: [36, 72] },
    ex2: { name: ["Chỉ có số 1", "Only 1"], input: [7, 13] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const g0 = r(1, 16); return [g0 * r(1, 6), g0 * r(1, 6)];
  },
  code: [
    "def commonFactors(a, b):",
    "    g = gcd(a, b)",
    "    count, i = 0, 1",
    "    while i * i <= g:",
    "        if g % i == 0:",
    "            count += 1 if i * i == g else 2",
    "        i += 1",
    "    return count",
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const fac = (v) => Array.from({ length: v }, (_, i) => i + 1).filter((d) => v % d === 0), FA = fac(a), FB = fac(b), com = FA.filter((d) => b % d === 0), E = []; let p = Math.max(a, b), q = Math.min(a, b); while (q) { E.push([p, q, p % q]); [p, q] = [q, p % q]; } const G = p, S = []; let cnt = 0; for (let i = 1; i * i <= G; i++) { const ok = G % i === 0, sq = i * i === G; if (ok) cnt += sq ? 1 : 2; S.push({ i, ok, sq, cnt }); } const answer = cnt; if (com.length !== answer) throw new Error("recorded run differs from testing every number");
    const lo = Math.min(a, b), small = Math.max(a, b) <= 100 && FA.length <= 12 && FB.length <= 12, li = (l) => l.slice(0, 12).join(", "), found = (k) => { const s = new Set(); S.slice(0, k + 1).forEach((v) => { if (v.ok) { s.add(v.i); s.add(G / v.i); } }); return [...s]; };
    push(0, [`${a} và ${b} có mấy ước chung?`, `How many common factors do ${a} and ${b} have?`], ["Ước chung là số chia hết được <b>cả hai</b>, không dư.", "A common factor divides <b>both</b> numbers with nothing left over."], { mode: "f" });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], com.length === 1 ? ["Chỉ có số <b>1</b>.", "Only the number <b>1</b>."] : [`Đó là <b>${li(com)}</b>${com.length > 12 ? ", …" : ""}.`, `They are <b>${li(com)}</b>${com.length > 12 ? ", …" : ""}.`], { mode: "f", com: 1 });
    push(1, [`Thử mọi số từ 1 đến ${num(lo)}?`, `Try every number from 1 to ${numE(lo)}?`], [`Mỗi số chia thử hai lần: tới <b>${num(2 * lo)}</b> phép chia chỉ để thấy ${answer} ước chung. Số càng lớn càng phí.`, `Two divisions each: up to <b>${numE(2 * lo)}</b> divisions just to find ${answer} common factor${es(answer)}. The larger the numbers, the bigger the waste.`], { mode: "f" });
    push(1, ["Ý chính: hai số thu về một số", "Key idea: turn two numbers into one"], [`Mọi ước chung đều là ước của <b>ước chung lớn nhất</b> g, và ngược lại. Vậy chỉ cần <b>đếm ước của g</b>.`, `Every common factor divides the <b>greatest common divisor</b> g, and every divisor of g is common. So just <b>count the divisors of g</b>.`], { mode: "f", com: 1, top: 1 });
    if (small) { E.forEach(([u, v, m], k) => push(2, m ? [`${u} chia ${v} dư ${m}`, `${u} divided by ${v} leaves ${m}`] : [`${u} chia hết cho ${v}: g = ${v}`, `${v} divides ${u} exactly: g = ${v}`], m ? [`Ước chung của ${u} và ${v} cũng là của ${v} và ${m}. <b>Đổi sang cặp nhỏ hơn</b>.`, `${u} and ${v} have the same common factors as ${v} and ${m}. <b>Move to the smaller pair</b>.`] : [`Không còn dư. Ước chung lớn nhất là <b>${v}</b>.`, `Nothing is left over. The greatest common divisor is <b>${v}</b>.`], { mode: "e", e: [u, v, m], lines: [1] }));
    S.forEach((s, k) => push(2, s.ok ? (s.sq ? [`${s.i} × ${s.i} = ${G}: thêm 1 ước`, `${s.i} × ${s.i} = ${G}: 1 more divisor`] : [`${s.i} × ${G / s.i} = ${G}: thêm 2 ước`, `${s.i} × ${G / s.i} = ${G}: 2 more divisors`]) : [`${G} không chia hết cho ${s.i}`, `${s.i} does not divide ${G}`], s.ok ? (s.sq ? [`Hai số của cặp <b>trùng nhau</b> nên chỉ tính một lần. Đếm được <b>${s.cnt}</b>.`, `Both halves of the pair are <b>the same number</b>, so count it once. Count: <b>${s.cnt}</b>.`] : [`Ước luôn đi theo <b>cặp</b>. Đếm được <b>${s.cnt}</b>.`, `Divisors come in <b>pairs</b>. Count: <b>${s.cnt}</b>.`]) : [`Còn dư ${G % s.i}. Số đếm vẫn là <b>${s.cnt}</b>.`, `It leaves ${G % s.i}. The count stays at <b>${s.cnt}</b>.`], { mode: "p", k, d: found(k), cnt: s.cnt, lines: s.ok ? [3, 4, 5] : [3, 4] }));
    const z = S.length + 1; push(2, [`${z} × ${z} = ${z * z} > ${G}: dừng`, `${z} × ${z} = ${z * z} > ${G}: stop`], ["Ước lớn hơn thì đã được đếm cùng <b>số nhỏ trong cặp</b> của nó rồi.", "Any larger divisor was already counted with <b>its smaller partner</b>."], { mode: "p", k: S.length, d: found(S.length), cnt, lines: [3, 7] }); } else push(2, [`g = ${num(G)}, thử đến căn bậc hai của g`, `g = ${numE(G)}, test up to its square root`], [`Đếm được ${answer}.`, `The count is ${answer}.`], { mode: "p", k: 0, d: [], cnt, lines: [3, 4, 5, 6] });
    end([`Có <b>${answer}</b> ước chung.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> common factor${es(answer)}.`], [`Tìm g mất O(log(min(a, b))), đếm ước mất <b>O(√g)</b>: ở đây chỉ thử ${S.length} số.`, `Finding g takes O(log(min(a, b))), counting takes <b>O(√g)</b>: only ${S.length} number${es(S.length)} tested here.`], ["Hỏi về <b>ước chung</b>? Nghĩ tới <b>ƯCLN</b> trước. Đếm ước thì đếm theo cặp, cẩn thận với số chính phương.", "A question on <b>common factors</b>? Think of the <b>gcd</b> first. Count divisors in pairs, and watch out for perfect squares."], { mode: "f", com: 1, lines: [7] });
    return { answer, steps, a, b, FA, FB, com, G, S, small };
  },

  draw(st, g, { a, b, FA, FB, com, G, S, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(số lớn, không vẽ)", "(numbers too large to draw)"]); return; }
    if (st.mode === "f") { [["fa", a, FA], ["fb", b, FB]].forEach(([k, v, F]) => { note("t" + k, [`các ước của ${v}`, `factors of ${v}`], { size: 14, bold: true, c: "ink" }); chips(k, F, (d) => (st.com && com.includes(d) ? (st.top && d !== G ? "g2" : "g2#") : "g0"), { min: 34 }); y += 4; }); if (st.top) note("gg", [`g = ${G} là số lớn nhất trong các ước chung`, `g = ${G} is the largest common factor`], { size: 14, bold: true, c: "g2" }); }
    if (st.mode === "e") { const [u, v, m] = st.e, ww = Math.min(W - 24, 480), x0 = (W - ww) / 2, X = (t) => x0 + t / u * ww, k = Math.floor(u / v); y += 4; g.box("eu", W / 2, y + 18, ww, 32, { t: String(u), size: 17, bold: true, r: 6, c: "g0", fill: "tint", ink: "ink" }); for (let i = 0; i < k; i++) { const w = X(v) - X(0); g.box("ev" + i, X(i * v) + w / 2, y + 58, Math.max(3, w - 3), 32, { t: w > 20 ? String(v) : "", size: 15.5, bold: true, r: 6, c: m ? "g3" : "g2", fill: m ? "tint" : "solid", ink: m ? "ink" : undefined }); } if (m) { const w = X(u) - X(k * v); g.box("em", X(k * v) + w / 2, y + 58, Math.max(3, w - 3), 32, { t: w > 20 ? String(m) : "", size: 15.5, bold: true, r: 6, c: "g1", fill: "solid" }); } y += 84; note("et", m ? [`${u} = ${k} × ${v} + ${m}`, `${u} = ${k} × ${v} + ${m}`] : [`${u} = ${k} × ${v}`, `${u} = ${k} × ${v}`], { size: 16, bold: true, c: "ink" }); }
    if (st.mode === "p") { note("pg", `g = ${G}`, { size: 17, bold: true, c: "ink" }); const c = Math.min(42, (W - 12) / Math.min(G, 8)), rows = Math.ceil(G / 8), nn = Math.min(8, G), now = S[st.k]; for (let d = 1; d <= G; d++) { const x = W / 2 + ((d - 1) % 8 - (nn - 1) / 2) * c, yy = y + Math.floor((d - 1) / 8) * 34 + 18, hit = st.d.includes(d), cur = now && (d === now.i || (now.ok && d === G / now.i)); g.box("d" + d, x, yy, c - 4, 30, { t: String(d), size: 15.5, bold: hit || cur, r: 6, c: cur ? (now.ok ? "g1" : "red") : hit ? "g2" : "line", fill: cur ? "solid" : hit ? "tint" : "pane", ink: cur ? undefined : "ink" }); } y += rows * 34 + 10; note("pc", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 15.5, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
