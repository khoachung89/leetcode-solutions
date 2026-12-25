const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2109, Adding Spaces to a String. Do not insert into the old string, every insertion shifts what follows. The indices cut the string into slices, so copy them one after another with a space in between. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and positions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["seeyounextweek", [3, 6, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["LeetcodeHelpsMeLearn", [8, 13, 15]] },
    ex1: { name: ["Dấu cách ở đầu", "A space at the front"], input: ["abc", [0, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 12), s = arr(n, () => "abcdefg"[r(0, 6)]).join(""), q = []; for (let i = 0; i < n; i++) if (!r(0, 2)) q.push(i); return [s, q.length ? q : [r(0, n - 1)]];
  },
  code: [
    ["trước = 0,     các lát = rỗng", "prev = 0,     pieces = empty"],
    ["với mỗi vị trí p trong spaces:", "for each position p in spaces:"],
    ["    thêm lát s[trước … p − 1],     trước = p", "    add the slice s[prev … p − 1],     prev = p"],
    ["thêm lát cuối s[trước … ]", "add the last slice s[prev … ]"],
    ["nối các lát bằng dấu cách", "join the pieces with spaces"],
  ],

  record([s, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = Q.length, B = [0, ...Q, n], P = [], sm = n <= 24 && m <= 9; for (let i = 0; i <= m; i++) P.push(s.slice(B[i], B[i + 1])); const answer = P.join(" "); let w = null; if (sm) { let q = s; Q.forEach((p) => { q = q.slice(0, p) + " " + q.slice(p); }); w = q; } const bad = sm && w !== answer, vs = (t) => (t === "" ? ["lát rỗng", "an empty slice"] : [`“${t}”`, `“${t}”`]);
    push(0, ["Chèn dấu cách vào chuỗi", "Add spaces to a string"], ["Mỗi vị trí đã cho cần một dấu cách <b>ngay trước</b> ký tự ở đó.", "Each given position needs a space <b>right before</b> its character."], { cut: true });
    push(0, [`Thêm ${num(m)} dấu cách`, `${numE(m)} space${es(m)} added`], ["Kết quả ở hàng dưới.", "The result is in the lower row."], { cut: true, R: m + 1 });
    push(1, ["Chèn thẳng từng dấu cách?", "Insert the spaces one by one?"], bad ? ["Sau mỗi lần chèn, mọi vị trí phía sau <b>bị lệch một ô</b>, nên các dấu sau rơi sai chỗ. Mà mỗi lần còn phải dời cả đoạn đuôi.", "After each insertion all later positions <b>are off by one</b>, so the next spaces land wrong. And the whole tail moves every time."] : ["Mỗi lần chèn phải <b>dời cả phần đuôi</b>, và các vị trí sau bị lệch đi.", "Every insertion <b>moves the whole tail</b>, and later positions shift."], { cut: true, bad: bad ? w : null });
    push(2, ["Cắt thành lát rồi nối lại", "Cut into slices, then join"], [`${num(m)} vị trí cắt chuỗi thành <b>${num(m + 1)} lát</b>. Chép lần lượt sang chuỗi mới.`, `${numE(m)} cut${es(m)} make <b>${numE(m + 1)} slices</b>. Copy them one after another into a new string.`], { cut: true, R: 0, lines: [0] });
    if (sm) P.forEach((t, i) => push(2, i < m ? [`Lát từ ${B[i]} tới trước ${B[i + 1]}`, `Slice from ${B[i]} up to ${B[i + 1]}`] : [`Lát cuối, từ ${B[i]}`, `The last slice, from ${B[i]}`], i < m ? [`${vs(t)[0]}, rồi một dấu cách.`, `${vs(t)[1]}, then a space.`] : [`${vs(t)[0]}, không thêm dấu cách ở cuối.`, `${vs(t)[1]}, with no space at the end.`], { cut: true, R: i + 1, cur: i, lines: i < m ? [1, 2] : [3, 4] })); else push(2, ["Chép từng lát", "Copy slice by slice"], ["Mỗi ký tự chép đúng một lần.", "Each character is copied once."], { lines: [1, 2, 3] });
    end(["Mọi dấu cách đúng chỗ.", "Every space is in place."], ["Mỗi ký tự chép một lần: <b>O(n + m)</b>.", "Each character copied once: <b>O(n + m)</b>."], ["Phải chèn nhiều chỗ? <b>Xây chuỗi mới</b>, đừng sửa chuỗi cũ.", "Many insertions? <b>Build a new string</b>, do not patch the old one."], { cut: true, R: m + 1, lines: [4] });
    return { answer, steps, s0: sm ? s : "", Q: sm ? Q : [], P: sm ? P : [], sm, m, w0: sm ? answer : "" };
  },

  draw(st, g, { s0, Q, P, sm, m, w0 }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s0.length, c = Math.min(30, Math.max(21, (W - 14) / n)), pr = Math.min(n, Math.floor((W - 10) / c)), X = (k, q) => W / 2 + (k - (q - 1) / 2) * c, pc = (i) => Q.filter((p) => p <= i).length, y0 = y + 22; [...s0].forEach((ch, i) => { const r0 = Math.floor(i / pr), k = i % pr, Y = y0 + r0 * 56, z = pc(i), cur = st.cur === z; g.box("a" + i, X(k, pr), Y, c - 3, 30, { t: ch, size: 15, bold: true, r: 4, c: "g" + (z % 5), fill: cur ? "solid" : "tint" }); if (Q.includes(i)) { g.line("q" + i, X(k, pr) - c / 2, Y - 19, X(k, pr) - c / 2, Y + 19, { c: "red", w: 2.6, layer: 2 }); g.text("n" + i, X(k, pr) - (k ? c / 2 : 0), Y + 27, String(i), { size: 12, bold: true, c: "red" }); } }); y = y0 + Math.floor((n - 1) / pr) * 56 + 38; const show = st.bad || (st.R != null ? P.slice(0, st.R).join(" ") + (st.R <= m && st.R ? " " : "") : null); if (show != null) { g.text("rl", W / 2, y + 6, st.bad ? ["chèn thẳng: sai chỗ", "plain insertion: wrong places"] : ["chuỗi mới", "the new string"], { size: 12.5, c: st.bad ? "red" : "soft" }); const L = [...show], T = w0.length, c2 = Math.min(28, Math.max(18, (W - 14) / T)), p2 = Math.min(T, Math.floor((W - 10) / c2)), y1 = y + 32; let z = 0; for (let i = 0; i < T; i++) { const ch = L[i], r0 = Math.floor(i / p2), k = i % p2, XX = W / 2 + (k - (p2 - 1) / 2) * c2; if (ch === " ") z++; if (ch == null) g.box("e" + i, XX, y1 + r0 * 36, c2 - 3, 28, { t: "", r: 4, c: "line", fill: "none", dash: true }); else g.box("e" + i, XX, y1 + r0 * 36, c2 - 3, 28, { t: ch === " " ? "" : ch, size: c2 < 21 ? 13 : 15, bold: true, r: 4, c: ch === " " ? "soft" : st.bad ? "red" : "g" + (z % 5), fill: ch === " " ? "solid" : "tint" }); } y = y1 + Math.floor((T - 1) / p2) * 36 + 24; } }
    if (st.done) ans([`thêm ${m} dấu cách`, `${m} space${m === 1 ? "" : "s"} added`]);
    g.text("floor", 0, y, "");
  },
};
