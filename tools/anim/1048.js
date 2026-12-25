const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1048, Longest String Chain. Go from short words to long ones. For each word drop one letter at a time and look the rest up: its best chain is one more than the best among those shorter words. Viewers play, pause, step or scrub, switch language, change speed and try random small word lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["link", "pin", "blink", "ink", "drink", "in", "pink", "sin"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["a", "b", "ba", "bca", "bda", "bdca"]] },
    ex1: { name: ["Không nối được", "Nothing links"], input: [["abcd", "dbqca"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = new Set(); for (let i = r(1, 9); i--;) s.add(arr(r(1, 4), () => "ab"[r(0, 1)]).join("")); const w = [...s]; for (let i = w.length - 1; i > 0; i--) { const j = r(0, i); [w[i], w[j]] = [w[j], w[i]]; } return [w];
  },
  code: [
    ["xếp các từ theo độ dài tăng dần", "sort the words by length, shortest first"],
    ["với mỗi từ w:", "for each word w:"],
    ["    dài[w] = 1", "    len[w] = 1"],
    ["    bỏ thử từng chữ của w,     được từ p:     p có trong bảng thì dài[w] = lớn hơn của (dài[w], dài[p] + 1)", "    drop each letter of w in turn,     giving p:     if p is known, len[w] = max(len[w], len[p] + 1)"],
    ["trả về dài[w] lớn nhất", "return the largest len[w]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, w = [...A].sort((a, b) => a.length - b.length), at = {}, L = [], F = [], E = []; w.forEach((x, i) => { L[i] = 1; F[i] = -1; const s = new Set(); for (let k = 0; k < x.length; k++) { const p = x.slice(0, k) + x.slice(k + 1); if (p in at && !s.has(p)) { s.add(p); E.push([at[p], i]); if (L[at[p]] + 1 > L[i]) { L[i] = L[at[p]] + 1; F[i] = at[p]; } } } at[x] = i; }); const answer = Math.max(...L), en = L.indexOf(answer), P = []; for (let i = en; i >= 0; i = F[i]) P.unshift(i); const by = {}; w.forEach((x, i) => { (by[x.length] ||= []).push(i); }); const R = Object.values(by), sm = n <= 10 && R.length <= 6 && R.every((q) => q.length <= 5 && q.length * (w[q[0]].length * 9 + 16) <= 300); const gd = [0]; for (;;) { const e = E.find(([a]) => a === gd.at(-1)); if (!e) break; gd.push(e[1]); }
    push(0, ["Chuỗi từ dài nhất", "The longest chain of words"], ["Mỗi từ sau là từ trước <b>chèn thêm đúng một chữ</b> vào chỗ nào đó. Chọn được nhiều nhất bao nhiêu từ nối nhau?", "Each next word is the one before with <b>exactly one letter put in</b> somewhere. How many words can be chained at most?"], { k: 0 });
    push(0, [`Dài nhất: ${num(answer)} từ`, `The longest: ${numE(answer)} word${es(answer)}`], [sm ? P.map((i) => w[i]).join(" → ") + "." : "Xem các bước sau.", sm ? P.map((i) => w[i]).join(" → ") + "." : "See the next steps."], { k: 0, p: P });
    push(1, ["Cứ nối vào từ đầu tiên hợp?", "Always go to the first word that fits?"], sm && gd.length < answer ? [`Được ${gd.map((i) => w[i]).join(" → ")}: chỉ <b>${gd.length}</b> từ rồi tắc. Rẽ sớm một chữ là lạc đường.`, `That gives ${gd.map((i) => w[i]).join(" → ")}: only <b>${gd.length}</b> word${es(gd.length)}, then a dead end. One early choice can spoil it.`] : ["Lần này không sao, nhưng một từ có thể nối tới nhiều từ, chọn nhầm là tắc sớm. Phải xét mọi cách nối.", "No harm here, but a word may lead to several others, and a wrong choice ends early. Every link must be considered."], { k: 0, p: gd, bad: gd.length < answer });
    push(2, ["Nhìn ngược lại: bỏ đi một chữ", "Look backwards: drop a letter"], ["Từ w chỉ có vài cách bỏ một chữ. Tra xem phần còn lại có trong danh sách không. Làm từ <b>ngắn tới dài</b> thì từ ngắn hơn luôn đã xong.", "A word w has just a few ways to drop a letter. Look up whether the rest is in the list. Going from <b>short to long</b>, shorter words are always done."], { k: 0, lines: [0] });
    if (sm) w.forEach((x, i) => { const ps = E.filter((e) => e[1] === i).map((e) => e[0]); push(2, [`${x}: dài ${L[i]}`, `${x}: length ${L[i]}`], ps.length ? [`Bỏ một chữ được ${ps.map((q) => `${w[q]} (${L[q]})`).join(", ")}. Lấy số lớn nhất cộng 1.`, `Dropping a letter gives ${ps.map((q) => `${w[q]} (${L[q]})`).join(", ")}. Take the largest, plus 1.`] : ["Bỏ chữ nào cũng không ra từ trong danh sách, nên bắt đầu lại từ 1.", "No dropped letter leads to a word in the list, so it starts at 1."], { k: i + 1, u: i, lines: ps.length ? [1, 2, 3] : [1, 2] }); }); else push(2, ["Tính từng từ", "Word by word"], [`${num(n)} từ.`, `${numE(n)} words.`], { k: 0, lines: [1, 2, 3] });
    end([`Chuỗi dài nhất có <b>${num(answer)}</b> từ.`, `The longest chain has <b>${numE(answer)}</b> word${es(answer)}.`], ["n từ dài tối đa L, mỗi từ L cách bỏ: <b>O(n log n + n · L²)</b>.", "n words of length up to L with L drops each: <b>O(n log n + n · L²)</b>."], ["Tìm từ lớn hơn thì nhiều, <b>bớt đi một chữ thì ít</b>: đi theo chiều ít lựa chọn rồi tra bảng.", "Growing a word has many options, <b>shrinking has few</b>: go the way with few choices and look them up."], { k: sm ? n : 0, p: P });
    return { answer, steps, w: sm ? w : [], L, E: sm ? E : [], F, R, n, sm, answer };
  },

  draw(st, g, { w, L, E, F, R, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const X = [], Y = [], y0 = y + 20, dy = 58; R.forEach((q, a) => { const c = Math.min(92, (W - 8) / q.length); q.forEach((i, b) => { X[i] = W / 2 + (b - (q.length - 1) / 2) * c; Y[i] = y0 + a * dy; }); }); const pr = new Set((st.p || []).map((v, i) => (i ? st.p[i - 1] + "." + v : ""))), on = new Set(st.p || []); E.forEach(([a, b]) => { const h = pr.has(a + "." + b), s = b < st.k, cu = st.u === b; g.line("e" + a + "." + b, X[a], Y[a] + 15, X[b], Y[b] - 15, { c: h ? (st.bad ? "red" : "g2") : cu ? "g1" : s ? "soft" : "line", w: h ? 4 : cu ? 3 : 1.4 }); }); w.forEach((t, i) => { const o = on.has(i), s = i < st.k, bw = Math.max(34, t.length * 9 + 14); g.box("w" + i, X[i], Y[i], bw, 30, { t, size: 15, bold: true, r: 8, c: o ? (st.bad ? "red" : "g2") : st.u === i ? "g1" : s ? "g0" : "soft", fill: o || s ? "tint" : "pane", on: o || st.u === i }); if (s) g.box("l" + i, X[i] + bw / 2 + 3, Y[i] - 13, 17, 17, { t: String(L[i]), size: 12.5, bold: true, r: 8.5, c: o ? "g2" : st.u === i ? "g1" : "g0", fill: "solid", layer: 2 }); }); y = y0 + (R.length - 1) * dy + 24; if (st.k && !st.done) note("lg", ["số tròn: chuỗi dài nhất kết thúc ở từ đó", "round number: longest chain ending there"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${answer} từ`, `${answer} word${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
