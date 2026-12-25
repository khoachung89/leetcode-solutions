const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 647, Palindromic Substrings. Palindromes with the same middle sit inside each other like onion skins. So stand on each letter and each gap, widen while both ends agree, and count one for every step. Viewers play, pause, step or scrub, switch language, change speed and try random strings of up to eight letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaa"] },
    ex1: { name: ["Không chữ nào lặp", "No letter repeats"], input: ["abc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => "ab"[r(0, 1)]).join("")];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với mỗi tâm (n chữ và n − 1 khe):", "for each centre (n letters and n − 1 gaps):"],
    ["    trái, phải = hai chữ sát tâm", "    left, right = the letters at the centre"],
    ["    còn trong chuỗi và hai chữ bằng nhau:", "    while inside and both letters are equal:"],
    ["        tổng += 1,     lùi trái,     tiến phải", "        total += 1,     left one back,     right one on"],
    ["trả về tổng", "return total"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let answer = 0; for (let c = 0; c < 2 * n - 1; c++) { let a = c >> 1, b = a + (c % 2), k = 0; const a0 = a, b0 = b; while (a >= 0 && b < n && s[a] === s[b]) { k++; a--; b++; } answer += k; if (n <= 12) S.push({ c, k, a, b, a0, b0, edge: a < 0 || b >= n, sum: answer }); } const sm = n <= 9, sub = n * (n + 1) / 2, bestc = S.reduce((q, t, i) => (t.k > S[q].k || (t.k === S[q].k && t.c % 2 && !(S[q].c % 2)) ? i : q), 0);
    push(0, ["Có mấy đoạn đọc xuôi ngược như nhau?", "How many stretches read the same both ways?"], [`Đếm mọi đoạn <b>liền nhau</b> của chuỗi mà đọc từ hai phía đều giống. Khác vị trí thì tính riêng, một chữ cũng tính.`, `Count every <b>unbroken</b> stretch of the string that reads the same from both sides. Different places count separately, and a single letter counts too.`], { k: -1 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`${num(n)} đoạn là một chữ, ${num(answer - n)} đoạn dài hơn.`, `${numE(n)} single letter${es(n)} and ${numE(answer - n)} longer one${es(answer - n)}.`], { k: -1, all: 1 });
    push(1, ["Kiểm tra từng đoạn?", "Check every stretch?"], [`Có <b>${num(sub)}</b> đoạn, mỗi đoạn lại phải đọc từ hai đầu vào. Chuỗi 1.000 chữ thì có 500.500 đoạn, tốn tới <b>n³</b> bước.`, `There ${sub === 1 ? "is" : "are"} <b>${numE(sub)}</b>, and each must be read from both ends. A string of 1,000 letters has 500,500 of them, up to <b>n³</b> steps.`], { k: -1 });
    push(2, ["Đứng ở giữa rồi mở rộng ra", "Stand in the middle and widen"], [`Bỏ hai chữ ở hai đầu thì đoạn vẫn đối xứng, nên các đoạn <b>cùng tâm lồng vào nhau</b>. Tâm là một chữ hoặc <b>khe giữa hai chữ</b>: ${num(2 * n - 1)} tâm.`, `Remove both end letters and it still reads the same, so those with <b>one centre sit inside each other</b>. A centre is a letter or <b>a gap between two</b>: ${numE(2 * n - 1)} centre${es(2 * n - 1)}.`], { k: -1, ct: 1, lines: [0, 1] });
    if (sm) S.forEach((t, k) => push(2, t.c % 2 ? [`Khe giữa ${s[t.a0]} và ${s[t.b0]}: ${t.k} đoạn`, `Gap between ${s[t.a0]} and ${s[t.b0]}: ${t.k}`] : [`Tâm là chữ ${s[t.a0]}: ${t.k} đoạn`, `Centre at letter ${s[t.a0]}: ${t.k}`], [`${t.edge ? "Chạm mép chuỗi thì dừng." : `<b>${s[t.a]} khác ${s[t.b]}</b> nên dừng.`} Tổng <b>${t.sum}</b>.`, `${t.edge ? "Stop at the edge of the string." : `<b>${s[t.a]} and ${s[t.b]} differ</b>, so stop.`} Total <b>${t.sum}</b>.`], { k, ct: 1, lines: t.k ? [2, 3, 4] : [2, 3] })); else push(2, ["Mở rộng từ từng tâm", "Widen from every centre"], [`${num(2 * n - 1)} tâm.`, `${numE(2 * n - 1)} centres.`], { k: -1, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn đối xứng.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>.`], ["2n − 1 tâm, mỗi tâm mở nhiều nhất n/2 lần: <b>O(n²)</b>, bộ nhớ O(1).", "2n − 1 centres, each widened at most n/2 times: <b>O(n²)</b> time, O(1) memory."], ["Bài về đoạn đối xứng: nghĩ từ <b>tâm mở ra</b>, nhớ cả <b>tâm ở khe</b>.", "For palindromes think <b>from the centre outwards</b>, and remember <b>the gaps</b>."], { k: -1, all: 1, ct: 1 });
    return { answer, steps, s: sm ? s : "", n, S: sm ? S : [], sm, bestc, as: num(answer), answer };
  },

  draw(st, g, { s, n, S, sm, bestc, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const mk = Math.max(...S.map((t) => t.k)), cw = Math.min(44, (W - 20) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, h = 30, t0 = y + h / 2 + 7 * mk + 2, t = S[st.k]; if (t) { for (let q = t.k - 1; q >= 0; q--) { const a = t.a0 - q, b = t.b0 + q; g.box("f" + q, (X(a) + X(b)) / 2, t0, (b - a + 1) * cw - 2, h + 8 + q * 12, { t: "", r: 8, c: "g2", fill: q ? "none" : "tint", on: true, layer: 0 }); } } [...s].forEach((c, i) => { const bad = t && !t.edge && (i === t.a || i === t.b), inn = t && i > t.a && i < t.b; g.box("c" + i, X(i), t0, Math.min(28, cw - 8), h - 4, { t: c, size: 17, bold: true, r: 5, c: bad ? "red" : inn ? "g2" : "g0", fill: bad ? "solid" : "tint", layer: 1 }); }); const y1 = t0 + h / 2 + 7 * mk + 12; const show = st.ct || st.all; if (show) { const cs = Math.max(11, Math.min(13.5, cw * 0.36)); S.forEach((z, i) => { const kn = st.all || i <= st.k, cur = i === st.k, x = X(0) + (i * cw) / 2; g.box("k" + i, x, y1, Math.min(22, cw / 2 - 1.5), 22, { t: kn ? String(z.k) : "", size: cs, bold: true, r: 5, c: cur ? "g1" : kn ? (z.k ? "g2" : "soft") : "line", fill: cur ? "solid" : kn ? "tint" : "pane", on: cur }); }); } y = y1 + 18; note("lg", show ? ["số đoạn của từng tâm (chữ và khe)", "count for each centre (letters and gaps)"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
