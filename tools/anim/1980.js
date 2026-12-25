const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1980, Find Unique Binary String. There are n strings and n positions, so give every string its own position. Taking the opposite of each character on the diagonal makes a string that differs from all of them. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["0110", "1001", "1100", "0011"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["111", "011", "001"]] },
    ex1: { name: ["Một chuỗi", "A single string"], input: [["0"]] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6), s = new Set(); while (s.size < n) s.add(arr(n, () => r(0, 1)).join("")); return [[...s]];
  },
  code: [
    ["kết quả = \"\"", "result = \"\""],
    ["với i = 0 … n − 1:", "for i = 0 … n − 1:"],
    ["    lấy ký tự thứ i của chuỗi thứ i,     thêm ký tự ngược lại vào kết quả", "    take character i of string i,     append its opposite to the result"],
    ["trả về kết quả", "return the result"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = N.length, answer = N.map((s, i) => (s[i] === "0" ? "1" : "0")).join(""), fl = [...N[0]].map((c) => (c === "0" ? "1" : "0")).join(""), at = N.indexOf(fl), ps = (i) => i + 1;
    push(0, ["Tìm chuỗi chưa có", "Find a missing string"], [`Có ${num(n)} chuỗi nhị phân khác nhau, đều dài ${num(n)}. Viết một chuỗi dài ${num(n)} <b>không trùng chuỗi nào</b>.`, `There ${n === 1 ? "is 1 binary string" : `are ${numE(n)} different binary strings`} of length ${numE(n)}. Write one of the same length that <b>equals none of them</b>.`], { k: 0 });
    push(0, [`Ví dụ “${answer}”`, `For example “${answer}”`], ["Có thể có nhiều đáp án, chỉ cần một.", "There may be several answers; one is enough."], { k: n, plain: true });
    push(1, ["Lật ngược chuỗi đầu tiên?", "Flip the first string?"], at >= 0 ? [`“${fl}” <b>đã có</b> ở dòng ${num(at)}. Khác một chuỗi thì dễ, phải khác <b>tất cả</b>.`, `“${fl}” is <b>already there</b> in row ${numE(at)}. Differing from one is easy; we must differ from <b>all</b>.`] : [`“${fl}” khác chuỗi đầu, nhưng không có gì bảo đảm nó <b>khác các chuỗi còn lại</b>.`, `“${fl}” differs from the first, but nothing guarantees that it <b>differs from the others</b>.`], { k: 0, bad: at >= 0 ? at : null, fl });
    push(2, ["Mỗi chuỗi một vị trí riêng", "One position per string"], ["Có n chuỗi và n vị trí. Để khác chuỗi i, chỉ cần khác nó ở <b>vị trí i</b>.", "There are n strings and n positions. To differ from string i, just differ at <b>position i</b>."], { k: 0, dg: true, lines: [0] });
    N.forEach((s, i) => push(2, [`Chuỗi ${i}: ký tự thứ ${i} là ${s[i]}, viết ${answer[i]}`, `String ${i}: character ${i} is ${s[i]}, write ${answer[i]}`], [`Từ giờ kết quả <b>chắc chắn khác</b> “${s}”.`, `From now on the result <b>surely differs</b> from “${s}”.`], { k: i + 1, i, dg: true, lines: [1, 2] }));
    end([`Đáp án: <b>${answer}</b>.`, `The answer: <b>${answer}</b>.`], ["Mỗi chuỗi chỉ đọc một ký tự: <b>O(n)</b>.", "Reads one character per string: <b>O(n)</b>."], ["Phải khác tất cả? Giao cho mỗi cái <b>một chỗ riêng</b> để khác: đường chéo Cantor.", "Must differ from all? Give each <b>its own place</b> to differ: Cantor's diagonal."], { k: n, dg: true, lines: [3] });
    return { answer, steps, N, n, answer };
  },

  draw(st, g, { N, n, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const s = Math.min(40, (W - 60) / n, 300 / (n + 1)), X = (j) => W / 2 + 10 + (j - (n - 1) / 2) * s, y0 = y + s / 2 + 2, Y = (i) => y0 + i * s; N.forEach((t, i) => { const bad = st.bad === i; g.text("r" + i, X(0) - s / 2 - 16, Y(i), String(i), { size: 12, c: st.i === i ? "g1" : bad ? "red" : "soft", bold: st.i === i || bad }); [...t].forEach((c, j) => { const d = st.dg && i === j, on = d && i < st.k; g.box(`c${i}_${j}`, X(j), Y(i), s - 4, s - 4, { t: c, size: Math.min(18, s - 10), bold: d || bad, r: 5, c: bad ? "red" : d ? "g1" : "line", fill: bad ? "tint" : on ? "solid" : d ? "tint" : "pane", on: st.i === i && d }); }); }); const Yr = Y(n) + 14; g.line("sep", X(0) - s / 2, Yr - s / 2 - 6, X(n - 1) + s / 2, Yr - s / 2 - 6, { c: "soft", w: 1.6 }); const L = st.fl || answer; for (let j = 0; j < n; j++) { const on = st.fl ? true : j < st.k; g.box("a" + j, X(j), Yr, s - 4, s - 4, { t: on ? L[j] : "", size: Math.min(18, s - 10), bold: true, r: 5, c: st.fl ? "red" : on ? "g2" : "line", fill: on ? "tint" : "none", dash: !on, on: st.i === j }); } if (st.i != null && st.i < n - 1) g.line("ar", X(st.i), Y(st.i) + s / 2 - 1, X(st.i), Yr - s / 2 - 1, { c: "g1", w: 3, arrow: true, layer: 0 }); y = Yr + s / 2 + 10;
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
