const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1441, Build an Array With Stack Operations. The numbers come in order and none can be skipped. So every number goes onto the stack; the ones not in the target are taken off again at once. Stop right after the last target number. Viewers play, pause, step or scrub, switch language, change speed and try random increasing targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 5], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3], 3] },
    ex1: { name: ["Lấy liền từ đầu", "Straight from the start"], input: [[1, 2], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 7), a = Array.from({ length: n }, (_, i) => i + 1).filter(() => r(0, 1)); return [a.length ? a : [r(1, n)], n];
  },
  code: [
    ["số tới = 1", "next number = 1"],
    ["với mỗi số t của dãy đích:", "for each number t of the target:"],
    ["    khi số tới < t:     Push,   Pop,     số tới + 1          (không cần thì lấy ra ngay)", "    while next number < t:     Push,   Pop,     next number + 1          (unwanted: take it off at once)"],
    ["    Push,     số tới + 1          (giữ lại)", "    Push,     next number + 1          (keep it)"],
    ["trả về các thao tác", "return the operations"],
  ],

  record([G, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], T = [], sm = n <= 10; let c = 1; const S = []; G.forEach((t) => { while (c < t) { answer.push("Push"); if (sm) T.push({ x: c, S: [...S, c], op: 0, o: answer.length }); answer.push("Pop"); if (sm) T.push({ x: c, S: [...S], op: 1, o: answer.length }); c++; } answer.push("Push"); S.push(c); if (sm) T.push({ x: c, S: [...S], op: 2, o: answer.length }); c++; }); const last = G[G.length - 1], ps = answer.filter((x) => x === "Pop").length, A = answer.length, gt = G.join(", "), vz = sm && A <= 15;
    push(0, ["Dựng dãy đích trong ngăn xếp", "Build the target on a stack"], [`Các số 1, 2, 3, … <b>tới lần lượt</b>. Mỗi số tới phải <b>Push</b> vào; <b>Pop</b> lấy số trên cùng ra. Làm sao để trong ngăn xếp còn đúng ${gt.length < 30 ? gt : "dãy đích"}?`, `The numbers 1, 2, 3, … <b>come one by one</b>. Each must be <b>pushed</b>; <b>Pop</b> removes the top. How do we end with exactly ${gt.length < 30 ? gt : "the target"}?`], { S: [], o: 0 });
    push(0, [`${num(A)} thao tác`, `${numE(A)} operation${es(A)}`], [`${num(A - ps)} lần Push, ${num(ps)} lần Pop.`, `${numE(A - ps)} push${A - ps === 1 ? "" : "es"} and ${numE(ps)} pop${es(ps)}.`], { S: G, o: A, x: last, all: 1 });
    push(1, ["Bỏ qua số không cần?", "Just skip unwanted numbers?"], [ps ? `Không được: số <b>${T.length ? T.find((t) => t.op === 1).x : 1}</b> không có trong đích nhưng vẫn chắn đường, muốn thấy số sau thì phải Push nó vào.` : "Không được bỏ qua số nào. Ở đây may là số nào cũng cần.", ps ? `Not allowed: <b>${T.length ? T.find((t) => t.op === 1).x : 1}</b> is not in the target, yet it stands in the way; to see the next number you must push it.` : "No number may be skipped. Here, luckily, every one is wanted."], { S: [], o: 0, sk: 1 });
    push(2, ["Không cần thì lấy ra ngay", "Not wanted: take it off at once"], ["Số cần thì Push rồi giữ. Số không cần thì <b>Push rồi Pop liền</b>, để nó không nằm dưới các số sau.", "Wanted: push and keep. Unwanted: <b>push and pop at once</b>, before anything lands on top of it."], { S: [], o: 0, lines: [0] });
    if (vz) T.forEach((t) => push(2, t.op === 0 ? [`Push ${t.x}: không có trong đích`, `Push ${t.x}: not in the target`] : t.op === 1 ? [`Pop: lấy ${t.x} ra`, `Pop: ${t.x} comes off`] : [`Push ${t.x}: giữ lại`, `Push ${t.x}: keep it`], t.op === 0 ? ["Vẫn phải đưa vào, vì đó là cách duy nhất để đi qua nó.", "It must still go in; that is the only way past it."] : t.op === 1 ? ["Lấy ra ngay, giờ tới số kế tiếp.", "Off it goes, on to the next number."] : t.x === last ? ["Đã đúng dãy đích, <b>dừng</b> tại đây.", "The target is complete, <b>stop</b> here."] : [`Trong ngăn xếp: ${t.S.join(", ")}.`, `On the stack: ${t.S.join(", ")}.`], { S: t.S, x: t.x, o: t.o, bad: t.op === 0, pp: t.op === 1 ? t.x : null, lines: t.op === 2 ? [1, 3] : [1, 2] })); else push(2, ["Lần lượt từng số", "Number by number"], ["Có trong đích thì một thao tác, không thì hai.", "One operation if wanted, two if not."], { S: [], o: 0, lines: [1, 2, 3] });
    end([vz ? `<b>${answer.join(", ")}</b>` : `<b>${num(A)}</b> thao tác.`, vz ? `<b>${answer.join(", ")}</b>` : `<b>${numE(A)}</b> operations.`], ["Mỗi số tới số đích cuối cùng một hai thao tác: <b>O(số đích lớn nhất)</b>.", "One or two operations per number up to the last target: <b>O(largest target)</b>."], ["Đề mô phỏng: hiểu đúng <b>luật nào không được phá</b> rồi làm y như vậy.", "In a simulation, find <b>the rule you cannot break</b> and then simply follow it."], { S: G, o: A, x: last, all: 1, lines: [4] });
    return { answer, steps, G: vz ? G : [], ops: vz ? answer : [], n, vz, out: num(A), outE: numE(A), answer };
  },

  draw(st, g, { G, ops, n, vz, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!vz) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const sw = 74, u = Math.min(42, (W - sw - 12) / n), x0 = sw + 4 + Math.max(0, (W - sw - 12 - n * u) / 2) - (W > 500 ? 30 : 0), X = (i) => x0 + (i + 0.5) * u, y0 = y + 22, y1 = y0 + 50, B = Math.max(n, 1); g.text("l0", x0 - 10, y0, ["số tới", "coming"], { size: 13.5, c: "soft", a: "end" }); g.text("l1", x0 - 10, y1, ["ngăn xếp", "stack"], { size: 13.5, c: "soft", a: "end" }); const on = new Set(st.S); for (let v = 1; v <= n; v++) { const tg = G.includes(v), gone = st.x != null && v <= st.x && !on.has(v); g.box("q" + v, X(v - 1), y0, u - 6, 32, { t: "", r: 7, c: tg ? "g2" : "line", fill: "none", dash: true, layer: 0 }); const p = st.S.indexOf(v); g.box("v" + v, X(p >= 0 ? p : v - 1), p >= 0 ? y1 : y0, u - 6, 32, { t: String(v), size: 16.5, bold: true, r: 7, c: p >= 0 ? (st.bad && v === st.x ? "red" : "g2") : gone ? "line" : st.sk && !tg && v < G[G.length - 1] ? "red" : tg ? "g0" : "line", fill: p >= 0 || (tg && !gone) || (st.sk && !tg && v < G[G.length - 1]) ? "tint" : "pane", dim: gone, on: st.x === v && !st.all }); } g.line("base", x0, y1 + 21, x0 + n * u, y1 + 21, { c: "soft", w: 2.4 }); y = y1 + 28; const tu = Math.min(48, (W - 10) / Math.min(ops.length, 7)), per = Math.min(ops.length, 7), rows = Math.ceil(ops.length / 7), xo = W / 2 - (per * tu) / 2; ops.forEach((o, i) => { const sh = i < st.o; g.box("o" + i, xo + ((i % 7) + 0.5) * tu, y + 15 + Math.floor(i / 7) * 30, tu - 5, 25, { t: sh ? o : "", size: 13, bold: true, r: 6, c: !sh ? "line" : o === "Pop" ? "red" : "g2", fill: sh ? "tint" : "pane", dash: !sh, on: i === st.o - 1 && !st.all }); }); y += rows * 30 + 6; }
    if (st.done) ans([`${out} thao tác`, outE]);
    g.text("floor", 0, y, "");
  },
};
