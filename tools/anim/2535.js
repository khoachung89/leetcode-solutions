const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2535, Difference Between Element Sum and Digit Sum of an Array. Add the numbers, and add every digit of every number, peeling digits off with the remainder by 10. A number is never smaller than the sum of its digits, so the difference is never negative. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 5 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 15, 206, 34]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 15, 6, 3]] },
    ex1: { name: ["Toàn số một chữ số", "Only single digits"], input: [[7, 3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => r(1, [9, 99, 999][r(0, 2)]))];
  },
  code: [
    "element_sum = digit_sum = 0",
    "for x in nums:",
    "    element_sum += x",
    "    while x:",
    "        digit_sum += x % 10",
    "        x //= 10",
    "return element_sum - digit_sum",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ds = (x) => String(x).split("").reduce((a, c) => a + +c, 0), plain = Math.abs(A.reduce((a, v) => a + v, 0) - ds(A.join(""))), n = A.length;
    const S = []; let es1 = 0, dg = 0;
    for (const v of A) { es1 += v; let x = v; const p = []; while (x) { p.push(x % 10); dg += x % 10; x = Math.floor(x / 10); } S.push({ v, p, sum: p.reduce((a, c) => a + c, 0), es1, dg }); }
    const answer = es1 - dg; if (answer !== plain) throw new Error("recorded run differs from the joined digits");
    const bad = es1 - ds(es1), all = { k: n, tot: 1 }, how = (d) => (d.length > 1 ? d.join(" + ") + " = " : "");
    push(0, ["Tổng các số trừ tổng các chữ số", "Sum of the numbers minus sum of the digits"], ["Cộng mọi <b>số</b>, rồi cộng mọi <b>chữ số</b> có trong chúng. Hai tổng cách nhau bao nhiêu?", "Add all the <b>numbers</b>, then all the <b>digits</b> in them. How far apart are the two sums?"], { k: 0 });
    push(0, [`${num(es1)} − ${num(dg)} = ${num(answer)}`, `${numE(es1)} − ${numE(dg)} = ${numE(answer)}`], [`Các số cộng lại được ${num(es1)}, các chữ số cộng lại được ${num(dg)}.`, `The numbers add up to ${numE(es1)}, the digits to ${numE(dg)}.`], all);
    push(1, [`Chỉ tách chữ số của tổng ${num(es1)}?`, `Only split the total ${numE(es1)}?`], bad === answer ? [`Được ${num(ds(es1))}, lần này trùng với đáp án, nhưng nói chung thì <b>sai</b>.`, `That gives ${numE(ds(es1))}, which happens to match here, but it is <b>wrong</b> in general.`] : [`Được ${num(ds(es1))}, và ${num(es1)} − ${num(ds(es1))} = ${num(bad)}: <b>sai</b>. Các phép nhớ khi cộng đã làm mất chữ số.`, `That gives ${numE(ds(es1))}, and ${numE(es1)} − ${numE(ds(es1))} = ${numE(bad)}: <b>wrong</b>. Carrying while adding destroys digits.`], { k: 0, tot: 2, wrong: ds(es1) });
    { const big = A.reduce((a, v) => Math.max(a, v), 0), q = String(big).split("").map(Number), L = q.length; push(1, ["Tách từng số, và khỏi cần trị tuyệt đối", "Split each number, no absolute value needed"], L > 1 ? [`Chữ số ${q[0]} của ${num(big)} đáng giá ${num(q[0] * 10 ** (L - 1))} trong số, nhưng chỉ ${q[0]} trong tổng chữ số. Tổng các số <b>không bao giờ nhỏ hơn</b>.`, `The ${q[0]} in ${numE(big)} is worth ${numE(q[0] * 10 ** (L - 1))} in the number but only ${q[0]} in the digit sum. The first sum is <b>never smaller</b>.`] : ["Số có một chữ số thì bằng đúng tổng chữ số của nó. Tổng các số <b>không bao giờ nhỏ hơn</b>.", "A one-digit number equals its own digit sum. The sum of the numbers is <b>never smaller</b>."], { k: 0 }); }
    push(2, ["x % 10 lấy chữ số cuối, x // 10 bỏ nó đi", "x % 10 takes the last digit, x // 10 drops it"], ["Lặp lại tới khi x về 0. Hai tổng cùng bắt đầu từ 0.", "Repeat until x is 0. Both sums start at 0."], { k: 0, tot: 1, lines: [0] });
    S.slice(0, 40).forEach((q, i) => push(2, [`${num(q.v)}: các chữ số cộng lại được ${q.sum}`, `${numE(q.v)}: its digits add up to ${q.sum}`], [`Từ phải sang trái: ${how(q.p)}<b>${q.sum}</b>. ` + (q.v === q.sum ? "Số này không tạo chênh lệch." : `Số này góp ${num(q.v)} − ${q.sum} = ${num(q.v - q.sum)} vào chênh lệch.`), `From right to left: ${how(q.p)}<b>${q.sum}</b>. ` + (q.v === q.sum ? "This number adds no difference." : `This number adds ${numE(q.v)} − ${q.sum} = ${numE(q.v - q.sum)} to the difference.`)], { k: i + 1, now: i, tot: 1, lines: [1, 2, 3, 4, 5] }));
    push(2, [`Trừ hai tổng: ${num(es1)} − ${num(dg)}`, `Subtract the sums: ${numE(es1)} − ${numE(dg)}`], [`Còn <b>${num(answer)}</b>` + (answer ? ", đúng bằng các chênh lệch của từng số cộng lại." : ", vì mọi số chỉ có một chữ số."), `That leaves <b>${numE(answer)}</b>` + (answer ? ", exactly the differences of the numbers added together." : ", because every number has a single digit.")], { ...all, lines: [6] });
    end([`${num(es1)} − ${num(dg)} = <b>${num(answer)}</b>.`, `${numE(es1)} − ${numE(dg)} = <b>${numE(answer)}</b>.`], ["Mỗi chữ số được xem một lần: thời gian <b>O(tổng số chữ số)</b>, bộ nhớ O(1).", "Each digit is looked at once: <b>O(total digits)</b> time, O(1) memory."], ["Cặp <b>% 10</b> và <b>// 10</b> tách chữ số không cần chuỗi. Bài họ hàng: 258, 1281.", "The pair <b>% 10</b> and <b>// 10</b> splits digits without a string. Related: 258, 1281."], all);
    return { answer, steps, A, S, es1, dg, num: num(answer), n };
  },

  draw(st, g, { A, S, es1, n, dg, num: big }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const k = st.k, at = k ? S[k - 1] : { es1: 0, dg: 0 }, tot = (v) => (st.tot ? v : ""), T = st.tot === 2 ? { es1, dg: st.wrong } : at;
    const rows = [[...A, tot(T.es1)], [...S.map((q, i) => (i < k ? q.sum : "")), tot(T.dg)], [...S.map((q, i) => (i < k ? q.v - q.sum : "")), tot(T.es1 - T.dg)]];
    y += 6; table("t", rows, (v, i, j) => (j === n ? (st.tot === 2 ? (i ? "red#" : "g1") : st.done && i === 2 ? "g2#" : st.tot ? "g3" : "line-") : j === st.now ? "g1#" : i === 0 ? "g0" : i === 2 && j < k ? "g4" : j < k ? "g0" : "line-"), { side: [g.t(["số", "number"]), g.t(["chữ số", "digits"]), g.t(["chênh", "gap"])], sw: 60, max: 58, h: 42, top: [...A.map(() => ""), g.t(["tổng", "sum"])] });
    if (st.now >= 0) { const q = S[st.now]; note("ex", q.p.length > 1 ? `${q.p.join(" + ")} = ${q.sum}` : `${q.sum}`, { size: 18, bold: true, c: "g1" }); }
    if (st.done) ans([big, big.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
