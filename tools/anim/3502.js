const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3502, Minimum Cost to Reach Every Position. Moving back is free, so to stand at position i you pay only once, for the cheapest person at i or in front of it. The answer is a running minimum. Viewers play, pause, step or scrub, switch language, change speed and try random queues of 4 to 7 people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 5, 4, 1, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 4, 1, 3, 2]] },
    ex1: { name: ["Giá tăng dần", "Rising prices"], input: [[1, 2, 4, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 9))];
  },
  code: [
    "best = cost[0]",
    "answer = []",
    "for c in cost:",
    "    best = min(best, c)",
    "    answer.append(best)",
    "return answer",
  ],

  record([C]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, answer = C.map((_, i) => Math.min(...C.slice(0, i + 1))), J = []; let j = 0; C.forEach((c, i) => { if (c < C[j]) j = i; J.push(j); }); if (J.some((q, i) => C[q] !== answer[i])) throw new Error("running minimum differs from the prefix minimum");
    const w = C.findIndex((c, i) => c !== answer[i]), sm = n <= 8, nw = C.filter((c, i) => c !== answer[i]).length;
    push(0, ["Bạn đứng cuối hàng", "You stand at the end of the line"], ["Đổi chỗ với người <b>phía trước</b> thì trả giá của họ. Đổi với người <b>phía sau</b> thì miễn phí. Tới mỗi vị trí tốn ít nhất bao nhiêu?", "Swapping with someone <b>in front</b> costs their price. Swapping with someone <b>behind</b> is free. What is the least cost for each position?"], { i: -1 });
    push(0, ["Giá rẻ nhất cho từng vị trí", "The cheapest cost for each position"], [w >= 0 ? `Ví dụ vị trí ${w} chỉ tốn <b>${answer[w]}</b>, dù người ở đó đòi ${C[w]}.` : "Ở đây mỗi vị trí tốn đúng giá của người đứng đó.", w >= 0 ? `Position ${w}, for example, costs only <b>${answer[w]}</b>, although the person there asks ${C[w]}.` : "Here every position costs exactly what the person there asks."], { i: n, all: 1 });
    push(1, ["Trả thẳng cho người ở vị trí đó?", "Pay the person at that position?"], w >= 0 ? [`Các ô đỏ bị đắt. Vị trí ${w}: trả ${C[J[w]]} để lên vị trí ${J[w]}, rồi lùi về <b>miễn phí</b>, rẻ hơn trả ${C[w]}.`, `The red cells are too expensive. Position ${w}: pay ${C[J[w]]} to reach position ${J[w]}, then step back <b>for free</b>, cheaper than paying ${C[w]}.`] : ["Ở đây thì đúng, vì giá không bao giờ tăng. Nếu phía trước có người rẻ hơn, nên lên đó rồi lùi về <b>miễn phí</b>.", "It works here, since the prices never rise. If someone in front were cheaper, go there and step back <b>for free</b>."], { i: -1, bad: 1 });
    push(1, ["Trả một lần, cho người rẻ nhất từ i trở lên trước", "Pay once: the cheapest person at i or in front"], ["Muốn đứng ở i, phải trả ít nhất một người ở vị trí <b>≤ i</b>. Chọn người rẻ nhất, rồi lùi về i.", "To stand at i you must pay at least one person at a position <b>≤ i</b>. Choose the cheapest one, then step back to i."], { i: -1 });
    push(2, ["Đi từ đầu hàng", "Start from the front"], ["Nhớ một con số: <b>giá rẻ nhất</b> đã gặp.", "Remember one number: the <b>cheapest price</b> so far."], { i: -1, m: 1, lines: [0, 1] });
    if (sm) C.forEach((c, i) => { const q = J[i], up = q === i; push(2, up ? [i ? `Giá ${c} rẻ hơn ${answer[i - 1]}: giá rẻ nhất mới` : `Vị trí 0: chỉ có giá ${c}`, i ? `Price ${c} beats ${answer[i - 1]}: the new cheapest` : `Position 0: the only price is ${c}`] : [`Giá ${c} không rẻ hơn ${answer[i]}`, `Price ${c} is not below ${answer[i]}`], up ? [`Trả thẳng <b>${c}</b> cho người ở vị trí ${i}.`, `Pay <b>${c}</b> straight to the person at position ${i}.`] : [`Trả <b>${answer[i]}</b> ở vị trí ${q}, rồi lùi ${i - q} chỗ miễn phí.`, `Pay <b>${answer[i]}</b> at position ${q}, then step back ${i - q} place${es(i - q)} for free.`], { i, m: 1, q, lines: [2, 3, 4] }); }); else push(2, ["Chạy hết hàng", "Go along the whole line"], [`${n} người.`, `${n} people.`], { i: n, lines: [2, 3, 4] });
    end(["Mỗi vị trí tốn giá rẻ nhất <b>từ đầu hàng tới đó</b>.", "Each position costs the cheapest price <b>from the front up to it</b>."], ["Một lượt, một biến nhớ: <b>O(n)</b>.", "One pass with one variable: <b>O(n)</b>."], ["Đi một chiều <b>miễn phí</b>? Khi đó chỉ cần trả một lần ở chỗ rẻ nhất: đó là <b>giá trị nhỏ nhất tính dồn từ đầu</b>.", "Is one direction <b>free</b>? Then pay once, at the cheapest spot: that is a <b>running minimum</b> from the front."], { i: n, all: 1 });
    return { answer, steps, C, sm, J };
  },

  draw(st, g, { C, sm, J, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng không tiện vẽ)", "(line not practical to draw)"]); else { y += 6; const n = C.length, sh = (j) => st.bad || j <= st.i;
    note("fr", ["vị trí 0 là đầu hàng", "position 0 is the front of the line"], { size: 13 }); y += 6;
    const T = table("t", [C, C.map((c, j) => (st.bad ? c : sh(j) ? answer[j] : ""))], (v, i, j) => (i ? (st.bad ? (C[j] !== answer[j] ? "red" : "g0") : j === st.i ? "g2!" : sh(j) ? "g2" : "line~") : j === st.q ? "g1#" : j === st.i ? "g1!" : "g0"), { top: C.map((_, j) => j), side: [["giá", "price"], st.bad ? ["trả thẳng", "pay there"] : ["ít nhất", "least"]], sw: 70, max: 50, h: 40, size: 19 });
    if (st.q !== undefined) { const a = T.X(st.q), b = T.X(st.i); y += 14; if (st.q !== st.i) { g.line("bk", a, y, b, y, { c: "g2", w: 3, arrow: true }); g.box("bd", a, y, 10, 10, { t: "", r: 5, c: "g1", fill: "solid" }); } y += 12; note("bt", st.q === st.i ? [`trả ${C[st.i]}, đứng luôn ở đây`, `pay ${C[st.i]} and stay here`] : [`trả ${C[st.q]}, rồi lùi về miễn phí`, `pay ${C[st.q]}, then step back for free`], { size: 14.5, bold: true, c: "g2" }); } }
    if (st.done) { y += 4; ans("[" + answer.slice(0, 12).join(", ") + (answer.length > 12 ? ", …" : "") + "]"); }
    g.text("floor", 0, y, "");
  },
};
