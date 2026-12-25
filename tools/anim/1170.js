const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1170, Compare Strings by Frequency of the Smallest Character. After counting how often the smallest letter occurs, the strings no longer matter. The counts are only 1 to 10, so a small table of \"how many words have more\" answers every question at once. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cbd", "abba"], ["zaaaz", "dd", "e", "bcbb"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["bbb", "cc"], ["a", "aa", "aaa", "aaaa"]] },
    ex1: { name: ["Không từ nào hơn", "No word beats it"], input: [["a"], ["b"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => Array.from({ length: r(1, 6) }, () => "abc"[r(0, 2)]).join(""); return [arr(r(1, 4), w), arr(r(1, 5), w)];
  },
  code: [
    ["f(s) = số lần chữ nhỏ nhất xuất hiện trong s", "f(s) = how many times the smallest letter occurs in s"],
    ["với mỗi từ w:     đếm[f(w)] tăng 1", "for each word w:     count[f(w)] goes up by 1"],
    ["hơn[v] = đếm[v + 1] + đếm[v + 2] + …          (cộng dồn từ phải sang)", "more[v] = count[v + 1] + count[v + 2] + …          (added up from the right)"],
    ["với mỗi truy vấn q:     trả lời hơn[f(q)]", "for each query q:     answer more[f(q)]"],
  ],

  record([Q, w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mn = (s) => [...s].sort()[0], f = (s) => [...s].filter((c) => c === mn(s)).length, C = Array(12).fill(0), M = Array(12).fill(0), fw = w.map(f), fq = Q.map(f); fw.forEach((v) => C[v]++); for (let v = 10; v >= 0; v--) M[v] = M[v + 1] + C[v + 1]; const answer = fq.map((v) => M[v]), sm = w.length <= 6 && [...w, ...Q].every((x) => x.length <= 10) && Q.length <= 8, nq = Q.length;
    push(0, ["Đếm chữ cái nhỏ nhất trong mỗi chuỗi", "Count the smallest letter in each string"], ["f(s) là số lần <b>chữ nhỏ nhất</b> xuất hiện trong s. Với mỗi truy vấn, có mấy từ có f <b>lớn hơn hẳn</b>?", "f(s) is how often the <b>smallest letter</b> occurs in s. For each query, how many words have a <b>strictly larger</b> f?"], { w: 0 });
    push(0, nq <= 8 ? [`Trả lời: ${answer.join(", ")}`, `Answer${es(nq)}: ${answer.join(", ")}`] : [`${num(nq)} câu trả lời`, `${numE(nq)} answers`], sm ? [`${Q.map((q, i) => `f(${q}) = ${fq[i]}`).join(", ")}.`, `${Q.map((q, i) => `f(${q}) = ${fq[i]}`).join(", ")}.`] : ["Mỗi truy vấn một số.", "One number per query."], { w: 0 });
    push(1, ["So mỗi truy vấn với mọi từ?", "Compare each query with every word?"], ["2.000 × 2.000 = <b>4 triệu</b> lần so, mà mỗi lần lại đếm chữ thì còn lâu hơn. Làm được gọn hơn nhiều.", "2,000 × 2,000 = <b>4 million</b> comparisons, and more if letters are recounted each time. There is a far neater way."], { w: 0 });
    push(2, ["Tính f của từng từ một lần", "Compute f once for every word"], [sm ? `${w.map((x, i) => `${x}: ${fw[i]}`).join(", ")}. Từ đây không cần nhìn chuỗi nữa.` : "Từ đây không cần nhìn chuỗi nữa.", sm ? `${w.map((x, i) => `${x}: ${fw[i]}`).join(", ")}. The strings are not needed any more.` : "The strings are not needed any more."], { w: 1, lines: [0] });
    push(2, ["f chỉ từ 1 tới 10: đếm theo giá trị", "f is only 1 to 10: count by value"], ["Mỗi từ dài tối đa 10 chữ. Bảng đếm nhỏ xíu, khỏi cần sắp xếp.", "Words have at most 10 letters. The count table is tiny, so no sorting is needed."], { w: 1, t: 1, lines: [1] });
    push(2, ["Cộng dồn từ phải sang", "Add up from the right"], ["hơn[v] = hơn[v + 1] + đếm[v + 1]: số từ có f <b>lớn hơn</b> v.", "more[v] = more[v + 1] + count[v + 1]: words whose f is <b>larger</b> than v."], { w: 1, t: 2, lines: [2] });
    if (sm) Q.forEach((q, i) => push(2, [`${q}: f = ${fq[i]}, trả lời ${answer[i]}`, `${q}: f = ${fq[i]}, answer ${answer[i]}`], [`Chữ nhỏ nhất là ${mn(q)}, có ${fq[i]} lần. Tra hơn[${fq[i]}] = <b>${answer[i]}</b>.`, `The smallest letter is ${mn(q)}, ${fq[i]} time${es(fq[i])}. Look up more[${fq[i]}] = <b>${answer[i]}</b>.`], { w: 1, t: 2, q: i, v: fq[i], lines: [3] })); else push(2, ["Mỗi truy vấn một lần tra bảng", "One lookup per query"], [`${num(nq)} câu trả lời.`, `${numE(nq)} answers.`], { w: 1, t: 2, lines: [3] });
    end([nq <= 8 ? `<b>${answer.join(", ")}</b>` : `Đã trả lời ${num(nq)} truy vấn.`, nq <= 8 ? `<b>${answer.join(", ")}</b>` : `${numE(nq)} queries answered.`], ["Đọc mỗi chữ một lần, mỗi truy vấn tra O(1): <b>O(tổng số chữ)</b>.", "Each letter is read once, each query looks up in O(1): <b>O(total letters)</b>."], ["Giá trị nằm trong <b>miền rất nhỏ</b>? Đếm theo giá trị rồi cộng dồn, hơn hẳn sắp xếp.", "Values from a <b>very small range</b>? Count by value and add up; it beats sorting."], { w: 1, t: 2 });
    return { answer, steps, Q: sm ? Q : [], w: sm ? w : [], fw, C: C.slice(1, 11), M: M.slice(1, 11), sm, tx: nq <= 6 ? answer.join(", ") : "✓", answer };
  },

  draw(st, g, { Q, w, fw, C, M, sm, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(the lists are too long to draw)"]); else { const mn = (s) => [...s].sort()[0], ml = Math.max(...w.map((x) => x.length), ...Q.map((x) => x.length)), u = Math.min(27, (W - 80) / ml), x0 = W / 2 - (ml * u) / 2 - 14, h = 30, row = (k, s, yy, mark, cl, f, on) => { [...s].forEach((c, j) => g.box(k + "_" + j, x0 + (j + 0.5) * u, yy, u - 3, 25, { t: c, size: 14.5, bold: mark && c === mn(s), r: 5, c: mark && c === mn(s) ? "g1" : cl, fill: mark && c === mn(s) ? "tint" : "pane", on: !!on && c === mn(s) })); if (mark) g.box(k + "f", x0 + ml * u + 26, yy, 30, 25, { t: String(f), size: 15, bold: true, r: 12, c: "g1", fill: "tint" }); }; g.text("hw", W / 2, y + 6, ["các từ", "words"], { size: 12.5, c: "soft" }); w.forEach((s, i) => row("w" + i, s, y + 30 + i * h, st.w, "g0", fw[i])); y += 30 + w.length * h - 6; g.text("hq", W / 2, y + 6, ["truy vấn", "queries"], { size: 12.5, c: "soft" }); Q.forEach((s, i) => row("q" + i, s, y + 30 + i * h, st.q === i, "g3", st.v, st.q === i)); y += 30 + Q.length * h - 4; if (st.t) { const sw = 50, c = Math.min(34, (W - sw - 8) / 10), xx = sw + (W - sw - 8 - 10 * c) / 2; g.text("t0", xx - 6, y + 8, "f", { size: 13, c: "soft", a: "end" }); g.text("t1", xx - 6, y + 32, ["đếm", "count"], { size: 13, c: "soft", a: "end" }); g.text("t2", xx - 6, y + 62, ["hơn", "more"], { size: 13, bold: true, c: "g2", a: "end" }); C.forEach((v, j) => { const X = xx + (j + 0.5) * c, on = st.v === j + 1; g.text("n" + j, X, y + 8, String(j + 1), { size: 12.5, c: on ? "g1" : "soft", bold: on }); g.box("c" + j, X, y + 32, c - 4, 25, { t: String(v), size: 14, bold: !!v, r: 5, c: v ? "g1" : "line", fill: v ? "tint" : "pane" }); const s = st.t > 1; g.box("m" + j, X, y + 62, c - 4, 25, { t: s ? String(M[j]) : "", size: 14, bold: s, r: 5, c: s ? "g2" : "line", fill: s && M[j] ? "tint" : "pane", on, dash: !s }); }); y += 82; } }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
