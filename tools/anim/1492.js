const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1492, The kth Factor of n. Factors come in pairs i and n / i, one on each side of the square root. Walk i up to the root for the small half, then walk back down and read off the partners: they come out in increasing order. Viewers play, pause, step or scrub, switch language, change speed and try random numbers n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [36, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12, 3] },
    ex1: { name: ["Không đủ ước", "Not enough factors"], input: [4, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 64); return [n, r(1, Math.min(n, 9))];
  },
  code: [
    ["đi lên:     i = 1, 2, … khi i × i ≤ n", "going up:     i = 1, 2, … while i × i ≤ n"],
    ["    n chia hết cho i:     k − 1;     k = 0 thì trả về i", "    i divides n:     k − 1;     if k = 0 return i"],
    ["đi xuống:     i từ căn n về 1", "going down:     i from the root of n back to 1"],
    ["    n chia hết cho i và i × i ≠ n:", "    i divides n and i × i ≠ n:"],
    ["        k − 1;     k = 0 thì trả về n / i", "        k − 1;     if k = 0 return n / i"],
    ["trả về −1", "return −1"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = []; for (let i = 1; i <= n; i++) if (n % i === 0) F.push(i); const m = F.length, T = [], sm = n <= 64; let c = 0, answer = -1, i = 1; for (; i * i <= n && answer < 0; i++) { const d = n % i === 0; if (d) c++; T.push({ i, up: 1, d, c, v: i }); if (d && c === k) answer = i; } const s = Math.floor(Math.sqrt(n) + 1e-9), half = c; if (answer < 0) for (i = s; i >= 1 && answer < 0; i--) { const d = n % i === 0, sq = i * i === n; if (d && !sq) c++; T.push({ i, up: 0, d, sq, c, v: n / i }); if (d && !sq && c === k) answer = n / i; } const tries = T.length;
    push(0, [`Ước thứ ${num(k)} của ${num(n)}`, `Factor number ${numE(k)} of ${numE(n)}`], ["Xếp các ước của n từ nhỏ tới lớn. Ước <b>thứ k</b> là số nào? Không đủ k ước thì trả về −1.", "List the factors of n from small to large. Which one is <b>number k</b>? If there are fewer than k, return −1."], { c: 0 });
    push(0, answer < 0 ? [`Chỉ có ${m} ước: −1`, `Only ${m} factor${es(m)}: −1`] : [`Là ${num(answer)}`, `It is ${numE(answer)}`], answer < 0 ? [`Không có ước thứ ${num(k)}.`, `There is no factor number ${numE(k)}.`] : [`${num(n)} có ${m} ước.`, `${numE(n)} has ${m} factor${es(m)}.`], { c: m, res: 1 });
    push(1, ["Thử chia cho mọi số tới n?", "Try every number up to n?"], [`Phải thử tới ${num(answer > 0 ? answer : n)} phép chia. Đi theo cặp thì chỉ cần <b>${num(tries)}</b>, và nhiều nhất là 2√n.`, `That may take ${numE(answer > 0 ? answer : n)} division${es(answer > 0 ? answer : n)}. Going by pairs needs just <b>${numE(tries)}</b>, never more than 2√n.`], { c: 0 });
    push(2, ["Ước luôn đi thành cặp", "Factors come in pairs"], [`i là ước thì n / i cũng là ước. Một bên không quá căn của n, bên kia không nhỏ hơn. Chỉ cần thử <b>i từ 1 tới ${s}</b>.`, `If i is a factor, so is n / i. One is at most the root of n, the other at least that. Only <b>i from 1 to ${s}</b> need testing.`], { c: 0, tr: 1, pr: 1, lines: [0] });
    if (sm) T.forEach((t) => { const hit = t.c === k && t.d && !t.sq; push(2, t.up ? (t.d ? [`${n} chia hết cho ${t.i}: ước thứ ${t.c}`, `${t.i} divides ${n}: factor number ${t.c}`] : [`${n} không chia hết cho ${t.i}`, `${t.i} does not divide ${n}`]) : t.d ? (t.sq ? [`${t.i} × ${t.i} = ${n}: đã đếm rồi`, `${t.i} × ${t.i} = ${n}: already counted`] : [`Quay về ${t.i}: ước thứ ${t.c} là ${t.v}`, `Back at ${t.i}: factor number ${t.c} is ${t.v}`]) : [`Quay về ${t.i}: không phải ước`, `Back at ${t.i}: not a factor`], hit ? [`Đủ ${k}, dừng: <b>${t.v}</b>.`, `That is number ${k}, stop: <b>${t.v}</b>.`] : t.up ? (t.d ? ["Các ước nhỏ hiện ra theo thứ tự tăng dần.", "The small factors come out in increasing order."] : ["Bỏ qua.", "Skip it."]) : t.sq ? ["Bạn của nó là chính nó, không đếm hai lần.", "Its partner is itself, do not count it twice."] : t.d ? [`Bạn của ${t.i} là ${n} / ${t.i} = ${t.v}. i càng nhỏ thì bạn càng <b>lớn</b>, nên vẫn đúng thứ tự.`, `The partner of ${t.i} is ${n} / ${t.i} = ${t.v}. Smaller i, <b>larger</b> partner, so the order holds.`] : ["Bỏ qua.", "Skip it."], { c: t.c, tr: 1, i: t.i, d: t.d && !t.sq, up: t.up, pt: t.d && !t.up && !t.sq ? t.i : 0, lines: t.up ? [0, 1] : [2, 3, ...(t.d && !t.sq ? [4] : [])] }); }); else push(2, ["Đi lên rồi đi xuống", "Go up, then come back down"], ["Đi lên cho nửa nhỏ, đi xuống cho nửa lớn.", "Up gives the small half, down gives the large half."], { c: 0, lines: [0, 1, 2, 3, 4] });
    end([answer < 0 ? `Chỉ có ${m} ước: <b>−1</b>.` : `<b>${num(answer)}</b>`, answer < 0 ? `Only ${m} factor${es(m)}: <b>−1</b>.` : `<b>${numE(answer)}</b>`], ["Đi tới căn n rồi quay về: <b>O(√n)</b>.", "Up to the root of n and back: <b>O(√n)</b>."], ["Việc gì về ước số cũng nên nhớ: chúng <b>đi theo cặp</b> quanh căn bậc hai.", "Anything about factors: remember they <b>pair up</b> around the square root."], { c: answer < 0 ? m : k, res: 1, lines: [answer < 0 ? 5 : answer * answer <= n ? 1 : 4] });
    return { answer, steps, n, k, F: sm ? F : [], m, s, sm, answer };
  },

  draw(st, g, { n, k, F, m, s, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(number too large to draw)"]); else { const M = Math.max(m, k), v = Math.min(44, (W - 16) / M), xf = W / 2 - (M * v) / 2, X = (p) => xf + (p + 0.5) * v, y0 = y + 40; for (let p = 0; p < M; p++) { const has = p < m, on = p < st.c && has, kk = p === k - 1; g.text("ix" + p, X(p), y0 - 26, String(p + 1), { size: 12.5, bold: kk, c: kk ? "g1" : "soft" }); g.box("f" + p, X(p), y0, v - 6, 34, { t: on ? String(F[p]) : "", size: 16, bold: true, r: 7, c: kk && on && (st.res || st.d) ? "g2" : on ? "g0" : kk ? "g1" : "line", fill: on ? "tint" : "pane", dash: !on, on: kk && !!on && !!(st.res || st.d) }); } y = y0 + 20; const h = 12 + (m / 2) * 7; if (st.pr || st.pt) for (let p = 0; p < m - 1 - p; p++) if (st.pr || F[p] === st.pt) g.line("ar" + p, X(p), y0 + 19, X(m - 1 - p), y0 + 19, { c: st.pt ? "g1" : "soft", w: 2.4, bend: -(8 + (m - 1 - 2 * p) * 5) }); y += 12 + Math.max(0, m - 1) * 5; if (st.tr) { const u = Math.min(40, (W - 90) / s), x0 = W / 2 - (s * u) / 2 + 16; g.text("il", x0 - 22, y + 18, "i", { size: 16, bold: true, c: "soft" }); for (let q = 1; q <= s; q++) g.box("i" + q, x0 + (q - 0.5) * u, y + 18, u - 5, 32, { t: String(q), size: 15.5, bold: true, r: 7, c: st.i === q ? (st.d ? "g1" : "red") : "line", fill: st.i === q ? "tint" : "pane", on: st.i === q }); if (st.i) g.text("dr", x0 + s * u + 16, y + 18, st.up ? "→" : "←", { size: 18, bold: true, c: "g1" }); y += 42; } }
    if (st.done) ans([String(answer).replace("-", "−"), String(answer).replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
