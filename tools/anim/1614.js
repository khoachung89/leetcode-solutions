const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1614, Maximum Nesting Depth of the Parentheses. With one kind of bracket, the stack holds only open brackets. So its height, a single counter, is all that is needed. Viewers play, pause, step or scrub, switch language, change speed and try random valid expressions with 2 to 4 bracket pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(1)+((2)+3)"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(1+(2*3)+((8)/4))+1"] },
    ex1: { name: ["Không có ngoặc", "No brackets"], input: ["1+2*3"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let k = r(2, 4), d = 0, t = ""; const e = 2 * k; let o = k; for (let i = 0; i < e; i++) { if (o && (!d || r(0, 1))) { if (t.endsWith(")")) t += "+"; t += "("; o--; d++; } else { if (t.endsWith("(")) t += r(1, 9); t += ")"; d--; } } return [t];
  },
  code: [
    "depth = best = 0",
    "for ch in s:",
    "    if ch == \"(\":",
    "        depth += 1",
    "        best = max(best, depth)",
    "    elif ch == \")\":",
    "        depth -= 1",
    "return best",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, toy = n <= 20, H = [], S = []; let d = 0, b = 0; [...s].forEach((c, i) => { if (c === "(") { d++; const up = d > b; b = Math.max(b, d); H.push(d); S.push({ i, c, d, b, up }); } else if (c === ")") { H.push(d); d--; S.push({ i, c, d, b }); } else H.push(d); });
    const answer = b; { let v = s.replace(/[^()]/g, ""), k = 0; while (v) { v = v.replace(/\(\)/g, ""); k++; if (k > 200) break; } if (k !== answer) throw new Error("differs from peeling layers"); }
    const pairs = S.length / 2, bad = pairs !== answer, deep = H.map((h, i) => (h === b && b ? i : -1)).filter((i) => i >= 0);
    push(0, ["Ngoặc lồng nhau sâu nhất mấy lớp?", "How deep do the brackets nest?"], ["Độ sâu là số cặp ngoặc đang <b>bao quanh</b> một chỗ. Tìm chỗ sâu nhất.", "Depth is the number of bracket pairs <b>around</b> a spot. Find the deepest spot."], {});
    push(0, [`Sâu nhất: ${num(answer)}`, `The deepest: ${numE(answer)}`], answer ? ["Cột càng cao thì chỗ đó càng nằm sâu.", "The taller the bar, the deeper the spot."] : ["Không có dấu ngoặc nào.", "There are no brackets."], { upto: n - 1, best: answer, top: true });
    push(1, ["Đếm số cặp ngoặc?", "Count the bracket pairs?"], bad ? [`Có <b>${num(pairs)}</b> cặp, nhưng có cặp nằm <b>cạnh nhau</b> chứ không lồng nhau. Đáp án là ${num(answer)}.`, `There are <b>${numE(pairs)}</b> pairs, but some stand <b>side by side</b> instead of nesting. The answer is ${numE(answer)}.`] : ["Ở đây không sao, nhưng với (1)+(2) thì có hai cặp mà chỉ sâu <b>1</b>.", "It does no harm here, but (1)+(2) has two pairs and a depth of only <b>1</b>."], bad ? { red: true } : {});
    push(1, ["Đếm số ngoặc đang mở", "Count the brackets still open"], ["Ngăn xếp ở đây chỉ chứa toàn dấu (, nên chỉ cần <b>chiều cao</b> của nó. Gặp ( thì <b>+1</b>, gặp ) thì <b>−1</b>.", "A stack would hold nothing but (, so its <b>height</b> is enough. A ( is <b>+1</b>, a ) is <b>−1</b>."], {});
    if (toy) { S.forEach((e) => push(2, e.c === "(" ? [`Mở ngoặc: sâu ${num(e.d)}`, `Open: depth ${numE(e.d)}`] : [`Đóng ngoặc: còn ${num(e.d)}`, `Close: back to ${numE(e.d)}`], e.c === "(" ? (e.up ? [`Kỷ lục mới: <b>${num(e.b)}</b>.`, `A new best: <b>${numE(e.b)}</b>.`] : [`Kỷ lục vẫn là ${num(e.b)}.`, `The best is still ${numE(e.b)}.`]) : ["Đóng ngoặc không bao giờ lập kỷ lục.", "A closing bracket never sets a record."], { i: e.i, upto: e.i, d: e.d, best: e.b, lines: e.c === "(" ? [1, 2, 3, 4] : [1, 5, 6] })); if (!S.length) push(2, ["Không gặp dấu ngoặc nào", "No bracket is met"], ["Mọi ký tự khác đều bỏ qua.", "All other characters are skipped."], { upto: n - 1, d: 0, best: 0, lines: [0, 1] }); }
    else push(2, ["Đi qua từng ký tự", "Go through the characters"], [`${num(n)} ký tự.`, `${numE(n)} characters.`], { lines: [1, 2, 3, 4, 5, 6] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Một lượt, nhớ hai số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, two numbers: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Chỉ có <b>một loại ngoặc</b> thì biến đếm thay được ngăn xếp. Nhiều loại thì phải dùng ngăn xếp thật, như bài 20.", "With <b>one kind of bracket</b> a counter replaces the stack. With several kinds you need the real stack, as in problem 20."], { upto: n - 1, best: answer, top: true });
    return { answer, steps, s, n, H, toy };
  },

  draw(st, g, { s, n, H, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(biểu thức dài, không vẽ)", "(expression too long to draw)"]); else {
      const c = Math.min(34, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, m = Math.max(1, answer), u = Math.min(30, 96 / m), base = y + m * u + 14;
      g.line("ax", X(0) - c / 2, base, X(n - 1) + c / 2, base, { c: "soft", w: 2 });
      if (st.upto !== undefined) H.forEach((h, i) => { if (i <= st.upto && h) g.box("h" + i, X(i), base - h * u / 2, c - 2, h * u, { r: 3, ...look(st.top && h === answer ? "g2" : i === st.i ? "g1#" : "g0") }); });
      for (let k = 1; k <= m; k++) if (st.upto !== undefined && answer) g.line("k" + k, X(0) - c / 2, base - k * u, X(n - 1) + c / 2, base - k * u, { c: "soft", w: 1, dash: true, layer: 0 });
      y = base + 8;
      [...s].forEach((ch, i) => { const b = ch === "(" || ch === ")"; g.box("c" + i, X(i), y + 18, c - 3, 32, { t: ch, size: Math.min(19, c * .62), bold: true, r: 5, ...look(i === st.i ? "g1#" : st.red && b ? "red" : b ? "g3" : "line") }); }); y += 42;
      if (st.d !== undefined) note("d", [`đang sâu: ${st.d}    kỷ lục: ${st.best}`, `depth: ${st.d}    best: ${st.best}`], { size: 15, bold: true, c: "g2" }); else if (!st.done) y += 25;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
