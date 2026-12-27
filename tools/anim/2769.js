const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2769, Find the Maximum Achievable Number. One operation can move x down and num up at the same time, so the gap closes by 2 each time and x can start as high as num + 2t. Viewers play, pause, step or scrub, switch language, change speed and try random values of num and t.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 1] },
    ex1: { name: ["Số nhỏ, nhiều lượt", "A small number, many moves"], input: [1, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 12), r(1, 6)];
  },
  code: [
    "return num + 2 * t",
  ],

  record([N, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ok = (x) => { for (let k = 0; k <= T; k++) if (Math.abs(x - N) <= 2 * k && (x - N) % 2 === 0) return true; return false; };
    let answer = N; for (let x = N; x <= N + 2 * T + 5; x++) if (ok(x)) answer = x;
    if (answer !== N + 2 * T) throw new Error("search differs from the formula");
    push(0, ["x lớn nhất là bao nhiêu?", "How large can x be?"], [`Mỗi lượt đổi <b>cả hai</b> số x và num, mỗi số tăng hoặc giảm 1. Sau tối đa ${T} lượt, x phải bằng num. Ban đầu num = ${N}.`, `Each move changes <b>both</b> x and num by 1, up or down. After at most ${T} move${es(T)}, x must equal num. Here num = ${N}.`], { m: N });
    push(0, [`x lớn nhất là ${answer}`, `The largest x is ${answer}`], [`Từ ${answer} vẫn kịp gặp num sau ${T} lượt, còn từ ${answer + 1} trở lên thì không.`, `Starting at ${answer}, x can still meet num after ${T} move${es(T)}; from ${answer + 1} on, it cannot.`], { m: N, x: answer });
    push(1, ["Chỉ có x đi xuống?", "Only x walks down?"], [`Nếu coi num đứng yên thì ${T} lượt chỉ kéo được ${T}, tức x = ${N} + ${T} = <b>${N + T}</b>. <b>Quá thấp</b>.`, `If num stood still, ${T} move${es(T)} would cover only ${T}: x = ${N} + ${T} = <b>${N + T}</b>. <b>Too low</b>.`], { m: N, x: N + T, lazy: 1 });
    push(1, ["Hai số tiến về phía nhau", "They walk towards each other"], ["Một lượt tốt nhất: x <b>giảm 1</b> và num <b>tăng 1</b>. Khoảng cách ngắn lại <b>2</b>, không lượt nào hơn được.", "The best move: x goes <b>down 1</b> and num goes <b>up 1</b>. The gap shrinks by <b>2</b>, and no move does better."], { m: N, x: answer, two: 1 });
    push(2, [`Đặt x = ${N} + 2 × ${T} = ${answer}`, `Set x = ${N} + 2 × ${T} = ${answer}`], [`Khoảng cách ${2 * T}, có ${T} lượt. Thử đi xem có gặp nhau không.`, `The gap is ${2 * T} and there ${T === 1 ? "is 1 move" : `are ${T} moves`}. Let us check that they meet.`], { m: N, x: answer, k: 0, lines: [0] });
    for (let k = 1; k <= T; k++) push(2, k === T ? [`Lượt ${k}: gặp nhau ở ${N + k}`, `Move ${k}: they meet at ${N + k}`] : [`Lượt ${k}: còn cách ${2 * (T - k)}`, `Move ${k}: the gap is ${2 * (T - k)}`], [`x xuống ${answer - k}, num lên ${N + k}.`, `x drops to ${answer - k}, num rises to ${N + k}.`], { m: N + k, x: answer - k, k, lines: [0] });
    push(2, [`Còn ${answer + 1} thì sao?`, `What about ${answer + 1}?`], [`Khoảng cách ${2 * T + 1}, mà ${T} lượt chỉ rút được ${2 * T}. <b>Không kịp</b>.`, `The gap is ${2 * T + 1}, but ${T} move${es(T)} can close only ${2 * T}. <b>Out of reach</b>.`], { m: N, x: answer + 1, far: 1, k: 0, lines: [0] });
    end([`x lớn nhất: <b>${answer}</b>.`, `The largest x: <b>${answer}</b>.`], ["Một phép tính: <b>O(1)</b>.", "One calculation: <b>O(1)</b>."], ["Hai thứ cùng thay đổi thì theo dõi <b>khoảng cách</b> giữa chúng, đừng theo dõi từng cái.", "When two things change together, watch the <b>gap</b> between them instead of each one."], { m: N, x: answer, lines: [0] });
    return { answer, steps, N, T };
  },

  draw(st, g, { N, T, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lo = N, hi = N + 2 * T + 1, x0 = 40, sc = (W - 80) / (hi - lo), X = (v) => x0 + (v - lo) * sc, ay = 74, far = st.x !== undefined && st.x !== st.m;
    g.line("ax", x0 - 10, ay, W - 30, ay, { c: "line", w: 2 });
    for (let v = lo; v <= hi; v++) { g.line("t" + v, X(v), ay - 5, X(v), ay + 5, { c: "soft", w: 1.6 }); g.text("l" + v, X(v), ay + 17, v, { size: 13.5, c: "ink" }); }
    if (far) { g.line("gap", X(st.m), ay, X(st.x), ay, { c: st.far || st.lazy ? "red" : "g2", w: 6 }); }
    if (st.x !== undefined) { g.line("xs", X(st.x), 40, X(st.x), ay - 6, { c: st.far || st.lazy ? "red" : "g0", w: 2 }); g.box("x", X(st.x), 28, 62, 26, { t: "x = " + st.x, c: st.far || st.lazy ? "red" : "g0", fill: "solid", bold: true, size: 14, r: 7 }); }
    g.line("ms", X(st.m), ay + 26, X(st.m), ay + 38, { c: "g1", w: 2 });
    g.box("m", X(st.m), ay + 51, 74, 26, { t: "num = " + st.m, c: "g1", fill: "solid", bold: true, size: 14, r: 7 });
    if (st.two) { g.line("a1", X(st.x) - 34, 28, X(st.x) - 62, 28, { c: "g0", w: 3, arrow: true }); g.line("a2", X(st.m) + 41, ay + 51, X(st.m) + 69, ay + 51, { c: "g1", w: 3, arrow: true }); }
    if (st.lazy) g.line("a1", X(st.x) - 34, 28, X(st.x) - 58, 28, { c: "red", w: 3, arrow: true });
    y = ay + 74;
    note("gp", st.x === undefined ? [`tối đa ${T} lượt`, `at most ${T} move${T === 1 ? "" : "s"}`] : [`khoảng cách ${st.x - st.m}` + (st.k !== undefined ? `, đã đi ${st.k}/${T} lượt` : ""), `gap ${st.x - st.m}` + (st.k !== undefined ? `, moves used: ${st.k}/${T}` : "")], { size: 14.5, bold: true, c: st.far || st.lazy ? "red" : "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
