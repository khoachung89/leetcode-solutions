const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2434, Using a Robot to Print the Lexicographically Smallest String. The robot's hand works like a stack. Write its top letter as soon as nothing smaller is still waiting to be read; otherwise keep reading. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cbadbe"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["bdda"] },
    ex1: { name: ["Đọc hết rồi mới ghi", "Read everything first"], input: ["dcba"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => "abcdef"[r(0, 5)]).join("")];
  },
  code: [
    ["nhỏ[i] = chữ nhỏ nhất trong s từ i tới cuối          (hết chữ: lớn hơn mọi chữ)", "least[i] = smallest letter of s from i on          (past the end: above every letter)"],
    ["ngăn xếp = rỗng,     giấy = rỗng", "stack = empty,     paper = empty"],
    ["với mỗi i:   đẩy s[i] vào ngăn xếp", "for each i:   push s[i] on the stack"],
    ["    chừng nào đỉnh ≤ nhỏ[i + 1]:   lấy đỉnh ra,   ghi lên giấy", "    while top ≤ least[i + 1]:   pop it,   write it on paper"],
    ["trả về chuỗi trên giấy", "return the text on paper"],
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 11, mi = Array(n + 1).fill("{"); for (let i = n - 1; i >= 0; i--) mi[i] = s[i] < mi[i + 1] ? s[i] : mi[i + 1]; const K = [], O = [], T = []; for (let i = 0; i < n; i++) { K.push(i); const pp = []; while (K.length && s[K[K.length - 1]] <= mi[i + 1]) { const q = K.pop(); O.push(q); pp.push(q); } if (sm) T.push({ i, pp, K: [...K], O: [...O] }); } const answer = O.map((i) => s[i]).join(""), rv = [...s].reverse().join(""), nm = (c) => c;
    push(0, ["Robot ghi chuỗi nhỏ nhất", "The robot writes the smallest string"], ["Mỗi bước: đưa chữ đầu của s vào <b>tay</b>, hoặc ghi <b>chữ cuối trong tay</b> ra giấy.", "Each step: take the first letter of s into its <b>hand</b>, or write the <b>last letter in the hand</b>."], { rd: 0, K: [], O: [] });
    push(0, n <= 16 ? [`Kết quả: ${answer}`, `The result: ${answer}`] : ["Kết quả nhỏ nhất theo từ điển", "The smallest in dictionary order"], ["Nhỏ nhất theo <b>thứ tự từ điển</b>.", "Smallest in <b>dictionary order</b>."], { rd: n, K: [], O });
    push(1, ["Đọc hết rồi mới ghi ngược ra?", "Read everything, then write it backwards?"], n <= 16 && rv !== answer ? [`Được <b>${rv}</b>, chưa phải nhỏ nhất. Còn thử mọi cách xen kẽ thì số cách tăng theo <b>hàm mũ</b>.`, `That gives <b>${rv}</b>, not the smallest. And trying every interleaving is <b>exponential</b>.`] : ["Chỉ thỉnh thoảng mới đúng. Còn thử mọi cách xen kẽ thì số cách tăng theo <b>hàm mũ</b>.", "Only sometimes right. And trying every interleaving is <b>exponential</b>."], { rd: 0, K: [], O: [] });
    push(2, ["Ghi ngay hay chờ?", "Write now or wait?"], ["Nếu phần chưa đọc còn chữ <b>nhỏ hơn</b> đỉnh thì chờ. Nếu không, <b>ghi luôn</b>. Tính trước chữ nhỏ nhất của mỗi đoạn cuối.", "If a <b>smaller</b> letter is still unread, wait. Otherwise <b>write now</b>. Precompute the smallest letter of each ending."], { rd: 0, K: [], O: [], lines: [0, 1] });
    if (sm) T.forEach((t) => { const w = mi[t.i + 1], c = s[t.i], e = t.i === n - 1; push(2, t.pp.length ? [`Đọc ${c}, ghi ${t.pp.map((q) => s[q]).join(", ")}`, `Read ${c}, write ${t.pp.map((q) => s[q]).join(", ")}`] : [`Đọc ${c}, chờ`, `Read ${c}, wait`], e ? ["Không còn gì để đọc: ghi hết những gì trong tay.", "Nothing left to read: write out the whole hand."] : t.pp.length ? [`Phía sau nhỏ nhất là <b>${w}</b>. ${t.K.length ? `Dừng vì đỉnh ${s[t.K[t.K.length - 1]]} lớn hơn ${w}.` : "Tay đã trống."}`, `The smallest ahead is <b>${w}</b>. ${t.K.length ? `Stop: the top ${s[t.K[t.K.length - 1]]} is above ${w}.` : "The hand is empty."}`] : [`Phía sau còn chữ <b>${w}</b> nhỏ hơn ${c}.`, `A smaller letter <b>${w}</b> is still ahead of ${c}.`], { rd: t.i + 1, K: t.K, O: t.O, pp: t.pp, cur: t.i, mi: e ? null : w, lines: t.pp.length ? [2, 3] : [2] }); }); else push(2, ["Mỗi chữ vào tay một lần, ra một lần", "Each letter goes in once, out once"], ["So đỉnh với chữ nhỏ nhất phía sau.", "Compare the top with the smallest ahead."], { lines: [2, 3] });
    end([n <= 16 ? `Trên giấy: <b>${answer}</b>.` : "Đã ghi xong.", n <= 16 ? `On paper: <b>${answer}</b>.` : "All written."], ["Mỗi chữ vào và ra ngăn xếp một lần: <b>O(n)</b>.", "Each letter is pushed and popped once: <b>O(n)</b>."], ["Có nên chờ không? Biết trước <b>thứ nhỏ nhất còn ở phía sau</b> là quyết được.", "Should you wait? Knowing the <b>smallest thing still ahead</b> decides it."], { rd: n, K: [], O, lines: [4] });
    return { answer, steps, s, n, sm, short: n <= 14 ? answer : "" };
  },

  draw(st, g, { s, n, sm, short }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const cw = Math.min(40, (W - 74) / n), x0 = 62 + (W - 74 - cw * n) / 2, R = [["s", "s"], ["tay", "hand"], ["giấy", "paper"]], yy = [0, 1, 2].map((i) => y + 20 + i * 52); R.forEach((t, i) => { g.text("l" + i, 26, yy[i], t, { size: 13.5, bold: true, c: "soft" }); for (let j = 0; j < n; j++) g.box(`f${i}_${j}`, x0 + (j + 0.5) * cw, yy[i], cw - 4, 32, { fill: "none", c: "line", r: 5, layer: 0, edge: 1 }); }); const w = st.mi ? [...s].findIndex((c, i) => i >= st.rd && c === st.mi) : -1; [...s].forEach((c, i) => { const o = st.O.indexOf(i), k = st.K.indexOf(i), row = o >= 0 ? 2 : k >= 0 ? 1 : 0, col = o >= 0 ? o : k >= 0 ? k : i, on = i === w || (st.pp || []).includes(i) || i === st.cur; g.box("c" + i, x0 + (col + 0.5) * cw, yy[row], cw - 4, 32, { t: c, size: Math.min(18, cw * 0.55), bold: true, r: 5, c: row === 2 ? "g2" : row === 1 ? "g1" : i === w ? "red" : "g0", fill: "tint", on }); }); y = yy[2] + 22; note("lg", st.mi ? ["viền đỏ: chữ nhỏ nhất còn chưa đọc", "red: the smallest unread letter"] : ["tay: chỉ thêm và lấy ở đầu bên phải", "hand: add and take only at the right end"], { size: 12.5 }); }
    if (st.done) ans(short || ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
