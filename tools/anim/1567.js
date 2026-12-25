const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1567, Maximum Length of Subarray With Positive Product. Only signs matter. Remember two lengths ending at each place: the longest stretch with a positive product and the longest with a negative one. A negative number swaps them, a zero wipes both. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -1, 3, -4, -2, 0, 5, -3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, -2, -3, -4]] },
    ex1: { name: ["Âm một số rồi dương mãi", "One negative, then all positive"], input: [[-1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => (r(0, 6) ? r(1, 9) * (r(0, 1) ? 1 : -1) : 0))];
  },
  code: [
    ["dương = âm = 0,     tốt nhất = 0", "pos = neg = 0,     best = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    x = 0:     dương = âm = 0", "    x = 0:     pos = neg = 0"],
    ["    x > 0:     dương + 1,     âm + 1 nếu đang có", "    x > 0:     pos + 1,     neg + 1 if it exists"],
    ["    x &lt; 0:     đổi vai:     dương mới = âm + 1 nếu đang có,     âm mới = dương + 1", "    x &lt; 0:     swap roles:     new pos = neg + 1 if it exists,     new neg = pos + 1"],
    ["    tốt nhất = max(tốt nhất, dương)", "    best = max(best, pos)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = []; let p = 0, q = 0, answer = 0, be = -1, z = 0, zb = 0; A.forEach((x, i) => { if (x === 0) p = q = 0; else if (x > 0) { p++; q = q ? q + 1 : 0; } else [p, q] = [q ? q + 1 : 0, p + 1]; const up = p > answer; if (up) { answer = p; be = i; } z = x > 0 ? z + 1 : 0; zb = Math.max(zb, z); if (n <= 10) T.push({ i, x, p, q, up, best: answer }); }); const sm = n <= 10 && A.every((x) => Math.abs(x) <= 99), S = (v) => String(v).replace("-", "−"), sg = answer && n <= 10 ? A.slice(be - answer + 1, be + 1) : [], M = (v) => (v < 0 ? `(${S(v)})` : S(v));
    push(0, ["Đoạn dài nhất có tích dương", "Longest stretch with a positive product"], ["Tìm <b>đoạn liền dài nhất</b> mà nhân hết các số trong đó ra số <b>lớn hơn 0</b>.", "Find the <b>longest consecutive stretch</b> whose numbers multiply to something <b>above 0</b>."], {});
    push(0, answer ? [`Dài ${num(answer)}`, `Length ${numE(answer)}`] : ["Không có đoạn nào", "No such stretch"], answer ? (sg.length ? [`${sg.map(M).join(" × ")} > 0.`, `${sg.map(M).join(" × ")} > 0.`] : ["Đó là đoạn dài nhất.", "That is the longest."]) : ["Đáp án là 0.", "The answer is 0."], answer ? { a: be - answer + 1, b: be } : {});
    push(1, ["Gặp số âm thì bắt đầu lại?", "Start over at a negative number?"], zb < answer ? [`Chỉ được <b>${num(zb)}</b>. Hai số âm nhân nhau lại thành dương, nên đoạn đang âm <b>vẫn còn dùng được</b>.`, `That gives only <b>${numE(zb)}</b>. Two negatives make a positive, so a negative stretch is <b>still useful</b>.`] : ["Dễ sót: hai số âm nhân nhau lại thành dương, nên đoạn đang âm <b>vẫn còn dùng được</b>.", "Risky: two negatives make a positive, so a negative stretch is <b>still useful</b>."], {});
    push(2, ["Nhớ hai độ dài", "Remember two lengths"], ["Không cần nhân, chỉ cần <b>dấu</b>. Ở mỗi chỗ, giữ đoạn dài nhất kết thúc tại đó có tích <b>dương</b>, và đoạn dài nhất có tích <b>âm</b>.", "No multiplying, only <b>signs</b>. At each place keep the longest stretch ending there with a <b>positive</b> product, and the longest with a <b>negative</b> one."], { d: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${S(t.x)}: dương ${t.p}, âm ${t.q}`, `${S(t.x)}: positive ${t.p}, negative ${t.q}`], [`${t.x === 0 ? "Số 0 xóa sạch cả hai." : t.x > 0 ? "Số dương nối dài cả hai." : "Số âm <b>đổi vai</b> hai đoạn."} ${t.up ? `Dài nhất giờ là <b>${t.best}</b>.` : ""}`, `${t.x === 0 ? "Zero wipes out both." : t.x > 0 ? "A positive number extends both." : "A negative number <b>swaps</b> the two."} ${t.up ? `The longest is now <b>${t.best}</b>.` : ""}`], { d: t.i + 1, i: t.i, p: t.p, q: t.q, lines: [1, t.x === 0 ? 2 : t.x > 0 ? 3 : 4, 5] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Mỗi số chỉ nối dài, đổi vai, hoặc xóa.", "Each number extends, swaps or wipes."], { lines: [1, 2, 3, 4, 5] });
    end([`Đoạn dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Một lượt, hai con số: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One pass with two numbers: <b>O(n)</b>, memory <b>O(1)</b>."], ["Dấu có thể lật ngược? Giữ <b>cả hai trạng thái</b> song song.", "Can the sign flip? Keep <b>both states</b> side by side."], answer ? { a: be - answer + 1, b: be, lines: [6] } : { lines: [6] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const sw = st.part === 2 && !st.done ? 48 : 0, u = Math.min(44, (W - sw - 12) / n), x0 = (W - sw - n * u) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, y0 = y + 26, has = st.a != null; A.forEach((v, i) => { const inn = has && i >= st.a && i <= st.b, wait = st.d != null && i >= st.d; g.box("a" + i, X(i), y0, u - 5, 40, { t: String(v).replace("-", "−"), size: 18, bold: true, r: 7, c: inn ? "g2" : v > 0 ? "g0" : v < 0 ? "g1" : "line", fill: v === 0 && !inn ? "pane" : "tint", dim: wait || (has && !inn), on: st.i === i || inn }); }); y = y0 + 28; if (st.d != null) { [["p", ["dương", "pos"], "g2", st.p], ["q", ["âm", "neg"], "red", st.q]].forEach(([k, nm, c, L], r) => { const yy = y + 16 + r * 30; g.text(k + "n", 24, yy, nm, { size: 13, bold: true, c }); if (L) g.box(k + "s", (X(st.i - L + 1) + X(st.i)) / 2, yy, L * u - 6, 22, { t: String(L), size: 14, bold: true, r: 6, c, fill: "tint" }); else if (st.i != null) g.text(k + "z", X(st.i), yy, "0", { size: 14, bold: true, c }); }); y += 66; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
