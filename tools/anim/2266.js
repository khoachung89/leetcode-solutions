const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2266, Count Number of Texts. Ask what the last letter was. It used the last one, two or three presses of the same key, four for keys 7 and 9, so add up the counts for what stood before it. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of key presses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2222777"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["22233"] },
    ex1: { name: ["Phím nào cũng khác nhau", "All keys differ"], input: ["23456789"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = ""; while (s.length < 9 && (s.length < 2 || r(0, 3))) s += String(r(2, 9)).repeat(r(1, 4)); return [s.slice(0, 9)];
  },
  code: [
    ["cách[0] = 1", "ways[0] = 1"],
    ["với i từ 1 tới n:     tối đa = 4 nếu phím là 7 hoặc 9,   không thì 3", "for i from 1 to n:     limit = 4 for keys 7 and 9,   otherwise 3"],
    ["    cách[i] = tổng cách[i − j]     với j = 1 … tối đa,   khi j phím cuối còn giống nhau", "    ways[i] = sum of ways[i − j]     for j = 1 … limit,   while the last j keys are equal"],
    ["    lấy phần dư cho 1.000.000.007", "    keep it modulo 1,000,000,007"],
    ["trả về cách[n]", "return ways[n]"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, MD = 1000000007, W0 = Array(n + 1).fill(0), T = [], LT = { 2: "abc", 3: "def", 4: "ghi", 5: "jkl", 6: "mno", 7: "pqrs", 8: "tuv", 9: "wxyz" }; W0[0] = 1; for (let i = 1; i <= n; i++) { const c = s[i - 1], L = c === "7" || c === "9" ? 4 : 3, js = []; let t = 0; for (let j = 1; j <= L && i - j >= 0 && s[i - j] === c; j++) { t += W0[i - j]; js.push(j); } W0[i] = t % MD; if (n <= 12) T.push({ i, c, js, t: W0[i], L }); } const answer = W0[n], sm = n <= 12, gr = s.match(/(.)\1*/g), g1 = gr.reduce((a, q) => a * (q.length <= 40 ? 2 ** (q.length - 1) : NaN), 1), l0 = LT[s[0]];
    push(0, ["Có mấy tin nhắn cho các lần bấm này?", "How many texts fit these presses?"], [`Phím ${s[0]}: bấm 1 lần ra ${l0[0]}, 2 lần ra ${l0[1]}, 3 lần ra ${l0[2]}. Phím 7 và 9 có <b>bốn chữ</b>, các phím khác ba chữ.`, `Key ${s[0]}: one press gives ${l0[0]}, two ${l0[1]}, three ${l0[2]}. Keys 7 and 9 have <b>four letters</b>, the others three.`], {});
    push(0, [`Có ${num(answer)} tin nhắn`, `${numE(answer)} text${es(answer)}`], sm && gr.length > 1 && gr.length < 5 ? [`Các cụm phím khác nhau <b>độc lập</b> với nhau: ${gr.join(", ")}.`, `Runs of different keys are <b>independent</b>: ${gr.join(", ")}.`] : ["Một chữ không thể trải qua hai phím khác nhau.", "A letter never spans two different keys."], { k: n + 1 });
    push(1, ["Cắt đâu cũng được?", "Cut anywhere we like?"], g1 > answer && sm ? [`Như vậy ra <b>${num(g1)}</b>. Quên rằng một phím chỉ có 3 hoặc 4 chữ, nên không bấm quá số đó cho một chữ.`, `That gives <b>${numE(g1)}</b>. It forgets that a key has only 3 or 4 letters, so one letter takes no more presses.`] : ["Còn phải nhớ: một chữ dùng tối đa <b>3 hoặc 4 lần bấm</b> tuỳ phím. Và liệt kê hết thì quá nhiều.", "Remember: a letter takes at most <b>3 or 4 presses</b>, depending on the key. And listing all is too much."], {});
    push(2, ["Chữ cuối cùng dùng mấy lần bấm?", "How many presses did the last letter take?"], ["Bỏ các lần bấm của chữ cuối đi, phần còn lại là <b>bài toán nhỏ hơn</b>. Cộng các trường hợp lại.", "Remove the presses of the last letter and a <b>smaller problem</b> is left. Add the cases up."], { k: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${t.i} lần bấm: ${num(t.t)} cách`, `${t.i} press${t.i === 1 ? "" : "es"}: ${numE(t.t)} way${es(t.t)}`], [`Chữ cuối là <b>${t.js.map((j) => LT[t.c][j - 1]).join(", ")}</b>: ${t.js.map((j) => num(W0[t.i - j])).join(" + ")}${t.js.length > 1 ? ` = <b>${num(t.t)}</b>` : ""}.${t.js.length === t.L ? ` Phím ${t.c} chỉ có ${t.L} chữ.` : ""}`, `The last letter is <b>${t.js.map((j) => LT[t.c][j - 1]).join(", ")}</b>: ${t.js.map((j) => numE(W0[t.i - j])).join(" + ")}${t.js.length > 1 ? ` = <b>${numE(t.t)}</b>` : ""}.${t.js.length === t.L ? ` Key ${t.c} has only ${t.L} letters.` : ""}`], { k: t.i + 1, i: t.i, js: t.js, ls: t.js.map((j) => LT[t.c][j - 1]), lines: [1, 2] })); else push(2, ["Đi từ trái sang phải", "Go from left to right"], ["Mỗi lần bấm chỉ nhìn lại tối đa 4 ô.", "Each press looks back at most 4 cells."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> tin nhắn.`, `<b>${numE(answer)}</b> text${es(answer)}.`], ["Mỗi vị trí cộng tối đa 4 số: <b>O(n)</b>.", "At most 4 additions per position: <b>O(n)</b>."], ["Giống <b>leo cầu thang</b>, nhưng không được bước qua ranh giới hai phím.", "Like <b>climbing stairs</b>, without stepping over a change of key."], { k: n + 1, lines: [4] });
    return { answer, steps, s: sm ? s : "", WS: sm ? W0.map((v) => [num(v), numE(v)]) : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, WS, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, cw = Math.min(42, (W - 34) / n), X = (i) => W / 2 + (i - n / 2) * cw, yc = y + 18, runs = []; let k = -1; [...s].forEach((c, i) => { if (!i || c !== s[i - 1]) k++; runs.push(k); }); const kd = ["g0", "g3", "g4", "g2"]; [...s].forEach((c, i) => { const used = st.i != null && i >= st.i - st.js.length && i < st.i; g.box("k" + i, X(i + 0.5), yc, cw - 6, 32, { t: c, size: 17, bold: true, r: 6, c: used ? "g1" : kd[runs[i] % 4], fill: "tint", on: used }); }); const py = yc + 46, big = Math.max(...WS.map((v) => v[1].length)); WS.forEach((v, i) => { const on = i < (st.k || 0); g.line("t" + i, X(i), yc + 18, X(i), py - 13, { c: "soft", w: 1 }); g.box("w" + i, X(i), py, Math.min(cw - 4, 30), 24, { t: on ? v : "", size: big > 3 ? 11 : 13, bold: true, r: 6, c: on ? (st.i === i ? "g1" : "g2") : "line", fill: on ? "tint" : "none", dash: !on, on: st.i === i || (st.done && i === n) }); }); if (st.i != null) st.js.forEach((j, z) => { const a = X(st.i - j), b = X(st.i), dp = 14 + j * 11; g.line("a" + j, a, py + 14, b, py + 14, { c: "g1", w: 2.2, arrow: true, bend: -dp }); g.box("al" + j, (a + b) / 2, py + 14 + dp * 0.98, 18, 17, { t: st.ls[z], size: 13, bold: true, r: 5, c: "g1", fill: "solid", layer: 2 }); }); y = py + 78; note("lg", ["hàng dưới: số cách đọc tới chỗ đó", "lower row: ways to read up to there"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} tin nhắn`, `${outE} text${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
