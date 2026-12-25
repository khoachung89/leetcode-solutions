const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2222, Number of Ways to Select Buildings. Three picks that alternate can only read 010 or 101. Keep how many beginnings of each pattern have been seen, and every new building stretches the beginnings that wait for it. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0110100"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["001101"] },
    ex1: { name: ["Không xen kẽ được", "Never alternating"], input: ["11100"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => r(0, 1)).join("")];
  },
  code: [
    ["đếm[0], đếm[1], đếm[01], đếm[10], cách = 0", "count[0], count[1], count[01], count[10], ways = 0"],
    ["với mỗi toà nhà c:", "for each building c:"],
    ["    c = 0:   cách += đếm[01];     đếm[10] += đếm[1];     đếm[0] += 1", "    c = 0:   ways += count[01];     count[10] += count[1];     count[0] += 1"],
    ["    c = 1:   cách += đếm[10];     đếm[01] += đếm[0];     đếm[1] += 1", "    c = 1:   ways += count[10];     count[01] += count[0];     count[1] += 1"],
    ["trả về cách", "return ways"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, sm = n <= 11, T = []; let z = 0, o = 0, zo = 0, oz = 0, a = 0, b = 0; [...S].forEach((c, i) => { const p = c === "0" ? [zo, o] : [oz, z]; if (c === "0") { a += zo; oz += o; z++; } else { b += oz; zo += z; o++; } if (sm) T.push({ i, c, p, K: [[z, zo, a], [o, oz, b]] }); }); const answer = a + b, KF = [[z, zo, a], [o, oz, b]], K0 = [[0, 0, 0], [0, 0, 0]], tri = n * (n - 1) * (n - 2) / 6; let ex = null; if (sm) for (let i = 0; i < n && !ex; i++) for (let j = i + 1; j < n && !ex; j++) for (let k = j + 1; k < n && !ex; k++) if (S[i] !== S[j] && S[j] !== S[k]) ex = [i, j, k];
    push(0, ["Chọn ba toà nhà xen kẽ", "Pick three alternating buildings"], ["Giữ đúng thứ tự, hai toà được chọn <b>kế nhau</b> phải khác loại. Có bao nhiêu cách?", "Keep the order. Two picks <b>next to each other</b> must differ in type. How many ways?"], { H: ex || [] });
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], [`${num(a)} cách kiểu 010 và ${num(b)} cách kiểu 101.`, `${numE(a)} of the form 010 and ${numE(b)} of the form 101.`], { K: sm ? KF : null });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], [`Ở đây ${num(tri)} bộ, nhưng với 100.000 toà nhà là khoảng <b>10¹⁴</b> bộ.`, `Only ${numE(tri)} triple${es(tri)} here, but 100,000 buildings give about <b>10¹⁴</b>.`], {});
    push(2, ["Chỉ có hai mẫu: 010 và 101", "Only two patterns: 010 and 101"], ["Đếm số lần đã thấy <b>phần đầu</b> của mỗi mẫu: 0, 01, 010 và 1, 10, 101.", "Count how often each <b>beginning</b> was seen: 0, 01, 010 and 1, 10, 101."], { K: sm ? K0 : null, lines: [0] });
    if (sm) T.forEach((t) => { const q = t.c === "0" ? ["01", "1", "010", "10"] : ["10", "0", "101", "01"]; push(2, [`Toà ${t.i} loại ${t.c}`, `Building ${t.i} is a ${t.c}`], t.p[0] || t.p[1] ? [`${t.p[1]} cái “${q[1]}” thành “${q[3]}”, ${t.p[0]} cái “${q[0]}” thành “<b>${q[2]}</b>”.`, `${t.p[1]} of “${q[1]}” become “${q[3]}”, ${t.p[0]} of “${q[0]}” become “<b>${q[2]}</b>”.`] : [`Chưa có gì để nối. Thêm một “${t.c}”.`, `Nothing to extend yet. One more “${t.c}”.`], { i: t.i, c: t.c, K: t.K, lines: [1, t.c === "0" ? 2 : 3] }); }); else push(2, ["Đi một lượt, năm con số", "One pass, five numbers"], ["Mỗi toà nhà chỉ ba phép cộng.", "Three additions per building."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Một lượt: <b>O(n)</b>, bộ nhớ O(1).", "One pass: <b>O(n)</b>, O(1) memory."], ["Đếm dãy con theo mẫu? Đếm <b>từng phần đầu của mẫu</b>.", "Counting subsequences of a pattern? Count <b>its beginnings</b>."], { K: sm ? KF : null, lines: [4] });
    return { answer, steps, S: sm ? S : "", sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = S.length, s = Math.min(38, (W - 12) / n), yb = y + 58; [...S].forEach((c, i) => { const h = c === "1" ? 48 : 30, on = i === st.i, hl = st.H && st.H.includes(i); g.box("b" + i, W / 2 + (i - (n - 1) / 2) * s, yb - h / 2, s - 5, h, { t: c, size: 17, bold: true, r: 4, c: c === "1" ? "g1" : "g0", fill: hl || on ? "solid" : st.i != null && i > st.i ? "pane" : "tint", on }); g.text("x" + i, W / 2 + (i - (n - 1) / 2) * s, yb + 10, String(i), { size: 12, c: on ? "ink" : "soft" }); }); y = yb + 28; if (st.K) { const cw = Math.min(100, W / 3 - 4), X = (j) => W / 2 + (j - 1) * cw, nm = [["0", "01", "010"], ["1", "10", "101"]]; st.K.forEach((q, r0) => { const Y = y + 26 + r0 * 62; q.forEach((v, j) => { const need = nm[r0][j][j], act = st.c === need, c = j === 2 ? "g2" : "g3"; if (j) g.line(`l${r0}_${j}`, X(j - 1) + 27, Y, X(j) - 29, Y, { c: act ? "red" : "soft", w: act ? 3 : 1.8, arrow: true }); g.box(`k${r0}_${j}`, X(j), Y, 52, 32, { t: String(v), size: 17, bold: true, r: 7, c, fill: v ? "tint" : "pane", on: act }); g.text(`n${r0}_${j}`, X(j), Y - 24, nm[r0][j], { size: 13.5, bold: true, c: act ? "red" : "soft" }); }); }); y += 26 + 62 + 26; } }
    if (st.done) ans([`${out} cách`, `${outE} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
