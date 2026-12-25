const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 946, Validate Stack Sequences. No guessing needed, just run a real stack. If the top is the value due next, take it out at once, since anything pushed later would only bury it. Viewers play, pause, step or scrub, switch language, change speed and try random small orders of pushing and popping.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5], [2, 4, 3, 5, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], [4, 5, 3, 2, 1]] },
    ex1: { name: ["Bị kẹt", "Stuck"], input: [[1, 2, 3, 4, 5], [4, 3, 5, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 6), v = Array.from({ length: 10 }, (_, i) => i); const sh = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }; const A = sh(v).slice(0, n); if (r(0, 2) === 0) return [A, sh([...A])]; const o = [], s = []; let i = 0; while (o.length < n) { if (i < n && (!s.length || r(0, 1))) s.push(A[i++]); else o.push(s.pop()); } return [A, o];
  },
  code: [
    ["chồng rỗng,     j = 0", "empty stack,     j = 0"],
    ["với mỗi số x theo thứ tự đẩy vào:", "for each x in the pushing order:"],
    ["    đặt x lên chồng", "    put x on the stack"],
    ["    chừng nào đỉnh chồng = số cần ra thứ j:     lấy ra,     j += 1", "    while the top = the j-th value due:     take it out,     j += 1"],
    ["đúng khi j = n (mọi số đã ra)", "true when j = n (all are out)"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, st = [], S = []; let j = 0; A.forEach((x, i) => { st.push(x); if (n <= 8) S.push({ t: 0, x, i: i + 1, j, s: [...st] }); const o = []; while (st.length && st.at(-1) === B[j]) { o.push(st.pop()); j++; } if (o.length && n <= 8) S.push({ t: 1, o, i: i + 1, j, s: [...st] }); }); const answer = j === n, sm = n <= 8, cat = (() => { let c = 1; for (let i = 0; i < n && n <= 12; i++) c = (c * 2 * (2 * i + 1)) / (i + 2); return Math.round(c); })();
    push(0, ["Thứ tự lấy ra có thể xảy ra không?", "Is this popping order possible?"], ["Các số được đẩy vào chồng theo hàng trên. Lúc nào cũng có thể lấy số <b>trên đỉnh</b> ra. Có cách nào để chúng ra đúng theo hàng dưới không?", "Numbers are pushed in the order of the upper row. At any time the <b>top</b> one may be taken out. Can they come out in the order of the lower row?"], { i: 0, j: 0, s: [] });
    push(0, answer ? ["Có thể", "Yes"] : ["Không thể", "No"], [answer ? "Xen kẽ đẩy và lấy đúng lúc là được." : `Sau khi ra được ${j} số thì kẹt.`, answer ? "Pushing and popping at the right times does it." : `After ${j} value${es(j)} it gets stuck.`], { i: 0, j: 0, s: [] });
    push(1, ["Thử mọi cách xen kẽ?", "Try every way to interleave?"], [n <= 12 ? `Với ${num(n)} số có ${num(cat)} cách. Với 20 số đã hơn <b>6 tỉ</b>.` : "Với 20 số đã hơn <b>6 tỉ</b> cách.", n <= 12 ? `With ${numE(n)} number${es(n)} there ${cat === 1 ? "is 1 way" : `are ${numE(cat)} ways`}. With 20 numbers, over <b>6 billion</b>.` : "With 20 numbers there are over <b>6 billion</b> ways."], { i: 0, j: 0, s: [] });
    push(2, ["Lấy ra được thì lấy ngay", "Take it as soon as you can"], ["Đỉnh chồng đúng là số cần ra thì <b>lấy liền</b>. Chờ thêm chỉ khiến số khác đè lên nó. Vậy không có gì phải chọn.", "If the top is the value due, <b>take it now</b>. Waiting only puts others on top of it. So there is nothing to choose."], { i: 0, j: 0, s: [], lines: [0] });
    if (sm) S.forEach((t) => push(2, t.t ? [`Lấy ra ${t.o.join(", ")}`, `Take out ${t.o.join(", ")}`] : [`Đặt ${t.x} lên chồng`, `Put ${t.x} on the stack`], t.t ? [t.j < n ? `Đúng số cần ra. Kế tiếp cần <b>${B[t.j]}</b>.` : "Đủ hết các số.", t.j < n ? `Just what was due. Next is <b>${B[t.j]}</b>.` : "That is all of them."] : t.x === B[t.j] ? [`Đang cần ${B[t.j]}: <b>trúng</b>.`, `${B[t.j]} is due: <b>a hit</b>.`] : [`Đang cần ${B[t.j]}, chưa phải.${t.i === n ? " Hết số để đẩy: <b>kẹt</b>." : ""}`, `${B[t.j]} is due, not yet.${t.i === n ? " Nothing left to push: <b>stuck</b>." : ""}`], { i: t.i, j: t.j, s: t.s, w: t.t, h: t.t ? t.o : [t.x], lines: t.t ? [3] : [1, 2] })); else push(2, ["Chạy chồng thật", "Run the real stack"], [`${num(n)} số.`, `${numE(n)} numbers.`], { i: 0, j: 0, s: [], lines: [1, 2, 3] });
    end([answer ? "<b>true</b>: mọi số đã ra đúng thứ tự." : `<b>false</b>: ${num(n - j)} số còn kẹt trong chồng.`, answer ? "<b>true</b>: all came out in order." : `<b>false</b>: ${numE(n - j)} number${es(n - j)} stay stuck in the stack.`], ["Mỗi số vào một lần, ra tối đa một lần: <b>O(n)</b>.", "Each goes in once and out at most once: <b>O(n)</b>."], ["Hỏi \"có thể không?\" thì cứ <b>làm thử theo cách tốt nhất</b> và xem có kẹt không.", "Asked \"is it possible?\", <b>play it out in the best way</b> and see if you get stuck."], { i: n, j, s: sm ? st : [], bad: answer ? 0 : 1 });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], n, sm, answer };
  },

  draw(st, g, { A, B, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const sw = 62, u = Math.min(42, (W - sw - 10) / n), x0 = sw + (W - sw - 10 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y1 = y + 18, y2 = y1 + 42, bh = 27, yb = y2 + 42 + n * bh, cx = W / 2, hot = new Set(st.h || []); g.text("l1", x0 - 8, y1, ["đẩy vào", "push"], { size: 13, c: "soft", a: "end" }); g.text("l2", x0 - 8, y2, ["cần ra", "due out"], { size: 13, c: "soft", a: "end" }); for (let i = 0; i < n; i++) { g.box("o" + i, X(i), y1, u - 6, 29, { r: 6, c: "line", fill: "none", dash: true, layer: 0 }); g.box("t" + i, X(i), y2, u - 6, 29, { t: i < st.j ? "" : String(B[i]), size: 15, r: 6, c: i === st.j ? "g1" : "line", ink: "soft", fill: "pane", dash: true, on: i === st.j && !st.done, layer: 0 }); } g.line("bs", cx - 48, yb, cx + 48, yb, { c: "soft", w: 3 }); g.line("bl", cx - 48, yb, cx - 48, y2 + 42, { c: "soft", w: 3 }); g.line("br", cx + 48, yb, cx + 48, y2 + 42, { c: "soft", w: 3 }); A.forEach((v, i) => { const k = st.s.indexOf(v), o = B.indexOf(v), out = o < st.j, a = k >= 0 ? cx : out ? X(o) : X(i), b = k >= 0 ? yb - 4 - (k + 0.5) * bh : out ? y2 : y1; g.box("v" + v, a, b, k >= 0 ? 82 : u - 6, k >= 0 ? bh - 4 : 29, { t: String(v), size: 15.5, bold: true, r: 6, c: st.bad && k >= 0 ? "red" : out ? "g2" : k >= 0 ? "g0" : "soft", fill: "tint", on: hot.has(v) }); }); y = yb + 12; }
    if (st.done) ans(answer ? ["true: ra đúng thứ tự", "true: possible"] : ["false: bị kẹt", "false: stuck"]);
    g.text("floor", 0, y, "");
  },
};
