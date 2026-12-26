const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1700, Number of Students Unable to Eat Lunch. The queue keeps turning, so its order never matters, only how many students want each kind. Stop at the first sandwich nobody wants. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 7 students.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 0, 1, 1], [1, 0, 0, 0, 1]] },
    ex1: { name: ["Hàng dài hơn", "A longer queue"], input: [[1, 1, 1, 0, 0, 1], [1, 0, 0, 0, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 0, 0], [0, 1, 0, 1]] },
    ex2: { name: ["Kẹt ngay từ đầu", "Stuck at once"], input: [[0, 0, 0], [1, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7); return [arr(n, () => r(0, 1)), arr(n, () => r(0, 1))];
  },
  code: [
    "count = [students.count(0), students.count(1)]",
    "for i, kind in enumerate(sandwiches):",
    "    if count[kind] == 0:",
    "        return len(sandwiches) - i",
    "    count[kind] -= 1",
    "return 0",
  ],

  record([T, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, C0 = [T.filter((x) => !x).length, T.filter((x) => x).length], C = [...C0], S = []; let answer = 0; for (let i = 0; i < n; i++) { const k = B[i]; if (!C[k]) { answer = n - i; S.push({ i, k, stop: true, C: [...C] }); break; } C[k]--; S.push({ i, k, C: [...C] }); }
    { const q = [...T]; let i = 0, turn = 0, mv = 0; while (q.length && turn < q.length) { if (q[0] === B[i]) { q.shift(); i++; turn = 0; } else { q.push(q.shift()); turn++; } mv++; } if (q.length !== answer) throw new Error("differs from turning the queue"); var moves = mv; }
    const direct = T.filter((x, i) => x !== B[i]).length, bad = direct !== answer, toy = n <= 9, nm = [["tròn", "round"], ["vuông", "square"]];
    push(0, ["Mấy em không lấy được bánh?", "How many students cannot eat?"], ["Bánh <b>tròn (0)</b> hoặc <b>vuông (1)</b>. Em đầu hàng lấy bánh trên cùng nếu đúng loại, nếu không thì <b>xuống cuối hàng</b>.", "Sandwiches are <b>round (0)</b> or <b>square (1)</b>. The first student takes the top one if it fits, otherwise <b>goes to the back</b>."], { C: C0, i: 0 });
    push(0, answer ? [`${num(answer)} em không có bánh`, `${numE(answer)} student${es(answer)} go${answer === 1 ? "es" : ""} without`] : ["Em nào cũng có bánh", "Everyone eats"], answer ? [`Bánh trên cùng là loại ${nm[S[S.length - 1].k][0]}, mà không còn ai thích.`, `The top sandwich is ${nm[S[S.length - 1].k][1]}, and nobody left wants it.`] : ["Chồng bánh hết sạch.", "The pile is finished."], { C: [...C], i: n - answer, stuck: answer > 0 });
    push(1, ["So em thứ i với bánh thứ i?", "Match student i with sandwich i?"], bad ? [`Có <b>${num(direct)}</b> cặp lệch, nhưng các em được <b>xoay vòng</b> nên đáp án là ${num(answer)}.`, `<b>${numE(direct)}</b> pair${es(direct)} differ${direct === 1 ? "s" : ""}, but students may <b>go round again</b>, so the answer is ${numE(answer)}.`] : [`Ở đây tình cờ đúng. Các em được <b>xoay vòng</b>; mô phỏng thật mất ${num(moves)} lượt.`, `It happens to work here. Students <b>go round again</b>; a real simulation takes ${numE(moves)} moves.`], bad ? { C: C0, i: 0, pair: true } : { C: C0, i: 0 });
    push(1, ["Thứ tự trong hàng không quan trọng", "The order of the queue does not matter"], ["Hàng cứ xoay, nên ai thích bánh trên cùng <b>rồi cũng lên đầu</b>. Chỉ cần đếm <b>mỗi loại còn mấy em</b>.", "The queue keeps turning, so anyone who wants the top one <b>gets to the front</b>. Just count <b>how many want each kind</b>."], { C: C0, i: 0, group: true });
    if (toy) { push(2, [`${num(C0[0])} em thích tròn, ${num(C0[1])} thích vuông`, `${numE(C0[0])} want${C0[0] === 1 ? "s" : ""} round, ${numE(C0[1])} square`], ["Đếm một lần.", "Count once."], { C: C0, i: 0, group: true, lines: [0] });
      S.forEach((e) => push(2, e.stop ? [`Bánh ${nm[e.k][0]}: không còn ai thích`, `A ${nm[e.k][1]} one: nobody wants it`] : [`Bánh ${nm[e.k][0]}: có người lấy`, `A ${nm[e.k][1]} one: taken`], e.stop ? [`Kẹt. Còn ${num(n - e.i)} bánh, cũng là <b>${num(n - e.i)}</b> em.`, `Stuck. ${numE(n - e.i)} sandwich${n - e.i === 1 ? "" : "es"} left, so <b>${numE(n - e.i)}</b> student${es(n - e.i)}.`] : [`Còn ${num(e.C[e.k])} em thích loại này.`, `${numE(e.C[e.k])} more want${e.C[e.k] === 1 ? "s" : ""} this kind.`], { C: e.C, i: e.stop ? e.i : e.i + 1, now: e.i, kind: e.k, stuck: e.stop, group: true, lines: e.stop ? [1, 2, 3] : [1, 2, 4] })); if (!answer) push(2, ["Hết bánh", "No sandwiches left"], ["Trả về 0.", "Return 0."], { C: [...C], i: n, group: true, lines: [5] }); }
    else push(2, ["Đi dọc chồng bánh", "Go down the pile"], [`${num(n)} chiếc.`, `${numE(n)} sandwiches.`], { C: C0, i: 0, lines: [0, 1, 2, 3, 4] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Đếm một lượt, đi chồng bánh một lượt: <b>O(n)</b>. Mô phỏng hàng có thể tới O(n²).", "One pass to count, one down the pile: <b>O(n)</b>. Simulating the queue can take O(n²)."], ["Trước khi mô phỏng, hãy hỏi: <b>thứ tự có ảnh hưởng không</b>? Nếu không thì chỉ cần đếm.", "Before simulating, ask <b>whether the order matters</b>. If not, counting is enough."], { C: [...C], i: n - answer, stuck: answer > 0, group: true });
    return { answer, steps, T, B, n, toy, C0 };
  },

  draw(st, g, { T, B, n, toy, C0, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(hàng dài, không vẽ)", "(queue too long to draw)"]); else {
      const c = Math.min(44, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, d = Math.min(32, c - 8), R = (k) => (k ? 6 : d / 2), K = ["g3", "g4"];
      note("h", ["chồng bánh, chiếc trên cùng bên trái", "the pile, top one on the left"], { size: 13 }); const Y0 = y + 20;
      B.forEach((k, i) => { const top = st.stuck && i === st.i; g.box("b" + i, X(i), Y0, d, d, { t: k, size: 16, bold: true, r: R(k), ...look(st.pair ? K[k] : top ? "red#" : i < st.i ? (i === st.now ? "g2#" : "line") : K[k]) }); }); y += 46;
      note("h2", st.group ? ["học sinh, gom theo loại bánh thích", "students, grouped by what they want"] : ["hàng học sinh", "the queue"], { size: 13 }); const Y1 = y + 20, ord = st.group ? T.map((_, i) => i).sort((a, b) => T[a] - T[b] || a - b) : T.map((_, i) => i), used = [C0[0] - st.C[0], C0[1] - st.C[1]], seen = [0, 0];
      ord.forEach((i, q) => { const k = T[i], ate = seen[k]++ < used[k]; g.box("s" + i, X(q), Y1, d, d, { t: k, size: 16, bold: true, r: R(k), ...look(st.pair ? (k !== B[i] ? "red#" : K[k]) : ate ? (k === st.kind && !st.stuck && seen[k] === used[k] ? "g2#" : "line") : st.stuck ? "red" : K[k]) }); }); y += 46;
      if (st.group) note("c", [`còn thích tròn: ${st.C[0]}    vuông: ${st.C[1]}`, `still want round: ${st.C[0]}    square: ${st.C[1]}`], { size: 15, bold: true }); else y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
