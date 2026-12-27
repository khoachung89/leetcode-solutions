const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2235, Add Two Integers. Adding is walking on the number line: start at the first number and move right for a positive second number, left for a negative one. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from −20 to 20.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [-10, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12, 5] },
    ex1: { name: ["Triệt tiêu nhau", "They cancel out"], input: [-7, 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(-20, 20), r(-20, 20)];
  },
  code: [
    "return num1 + num2",
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = a + b; { let x = a, y = b; while (y) { const c = (x & y) << 1; x ^= y; y = c; } if (x !== answer) throw new Error("differs from adding bit by bit"); }
    const p = (x) => (x < 0 ? `(${num(x)})` : num(x)), eq = `${num(a)} + ${p(b)} = ${num(answer)}`, wrong = Math.abs(a) + Math.abs(b), opp = a * b < 0, st1 = Math.abs(b), cross = a * answer < 0;
    push(0, [`${num(a)} cộng ${num(b)} bằng mấy?`, `What is ${num(a)} plus ${num(b)}?`], ["Cho hai số nguyên, có thể âm. Trả về <b>tổng</b> của chúng.", "Two whole numbers are given, possibly negative. Return their <b>sum</b>."], { s: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${num(answer)}`], [`${eq}.`, `${eq}.`], { s: 3 });
    push(1, opp || (a < 0 && b < 0) ? ["Cứ cộng hai số, quên dấu trừ?", "Add the digits and forget the minus sign?"] : ["Chỗ dễ vấp: dấu trừ", "Easy to trip on: the minus sign"], opp || (a < 0 && b < 0) ? [`${num(Math.abs(a))} + ${num(Math.abs(b))} = <b>${num(wrong)}</b> là sai. Số âm nghĩa là đi về <b>bên trái</b>.`, `${num(Math.abs(a))} + ${num(Math.abs(b))} = <b>${num(wrong)}</b> is wrong. A negative number means going <b>left</b>.`] : ["Ở đây không có số âm nên cộng thẳng là đúng. Với −10 và 4 mà quên dấu thì ra 14 thay vì −6.", "Neither number is negative here, so plain adding works. With −10 and 4, forgetting the sign gives 14 instead of −6."], { s: 0, wrong: opp || (a < 0 && b < 0) ? wrong : undefined });
    push(1, ["Cộng là đi trên trục số", "Adding is walking on the number line"], ["Số dương đi sang <b>phải</b>, số âm đi sang <b>trái</b>. Máy đã làm sẵn việc này bằng một phép cộng.", "A positive number goes <b>right</b>, a negative one goes <b>left</b>. The computer already does this with a single addition."], { s: 0 });
    push(2, a === 0 ? ["Số đầu là 0: đứng yên", "The first number is 0: stay"] : [`Từ 0 đi tới ${num(a)}`, `Walk from 0 to ${num(a)}`], a === 0 ? ["Vẫn đứng ở 0.", "We are still at 0."] : [`${num(Math.abs(a))} bước sang ${a > 0 ? "phải" : "trái"}.`, `${num(Math.abs(a))} step${es(Math.abs(a))} to the ${a > 0 ? "right" : "left"}.`], { s: 1, lines: [0] });
    push(2, b === 0 ? ["Cộng 0: đứng yên", "Add 0: stay"] : [`Đi tiếp ${num(st1)} bước sang ${b > 0 ? "phải" : "trái"}`, `Walk ${num(st1)} more step${es(st1)} to the ${b > 0 ? "right" : "left"}`], [`Dừng ở <b>${num(answer)}</b>.${cross ? " Trên đường có đi qua số 0." : answer === 0 && a ? " Hai đoạn dài bằng nhau nên về đúng số 0." : ""}`, `We stop at <b>${num(answer)}</b>.${cross ? " The walk passes 0 on the way." : answer === 0 && a ? " Both walks are equally long, so we are back at 0." : ""}`], { s: 2, lines: [0] });
    push(2, ["Kết quả có vừa kiểu số nguyên không?", "Does the result fit in an integer?"], ["Mỗi số nằm trong −100 đến 100, nên tổng chỉ trong <b>−200 đến 200</b>. Kiểu int 32 bit thừa chỗ.", "Each number is between −100 and 100, so the sum stays within <b>−200 to 200</b>. A 32-bit int has plenty of room."], { s: 3, lines: [0] });
    end([`${eq.replace(/= (.*)$/, "= <b>$1</b>")}.`, `${eq.replace(/= (.*)$/, "= <b>$1</b>")}.`], ["Một phép cộng: <b>O(1)</b> thời gian và bộ nhớ.", "One addition: <b>O(1)</b> time and memory."], ["Bài làm quen với khung hàm. Nhưng với mọi bài số học, hãy hỏi: <b>kết quả có tràn kiểu dữ liệu không?</b>", "A warm-up for the function frame. Still, in every arithmetic problem ask: <b>can the result overflow its type?</b>"], { s: 3, lines: [0] });
    return { answer, steps, a, b, na: num(a), nb: (b < 0 ? "−" : "+") + Math.abs(b), ns: num(answer) };
  },

  draw(st, g, { a, b, na, nb, ns, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const wr = st.wrong, lo = Math.min(-3, a, answer), hi = Math.max(3, a, answer, wr ?? 0), X = (v) => 22 + (v - lo) / (hi - lo) * (W - 44), pt = (k, v, Y, c) => g.box(k, X(v), Y, 16, 16, { t: "", r: 8, c, fill: "solid" });
    g.box("A", W / 2 - 62, y + 20, 72, 38, { t: na, size: 19, bold: true, r: 8, ...look(st.s === 1 ? "g0#" : "g0") }); g.text("plus", W / 2, y + 20, "+", { size: 22, bold: true, c: "ink" }); g.box("B", W / 2 + 62, y + 20, 72, 38, { t: String(b).replace("-", "−"), size: 19, bold: true, r: 8, ...look(st.s === 2 ? "g1#" : "g1") }); y += 58;
    const Y = y + 92, up = (v) => Math.min(46, 14 + Math.abs(v) * .12 * (W - 44) / (hi - lo)), hop = (k, f, t, c, side) => { const d = X(t) - X(f), h = Math.min(44, 16 + Math.abs(d) * .16); g.line(k, X(f), Y + (side > 0 ? 14 : -14), X(t), Y + (side > 0 ? 14 : -14), { bend: (d > 0 ? h : -h) * (side > 0 ? -1 : 1), arrow: true, c, w: 3 }); return h; };
    g.line("ax", 8, Y, W - 8, Y, { c: "soft", w: 2 });
    const step = [1, 2, 5, 10, 20, 50, 100].find((s) => (hi - lo) / s <= (W - 44) / 34) || 100, used = [0]; if (st.s >= 1) used.push(a); if (st.s >= 2) used.push(answer); if (wr !== undefined) used.push(wr);
    for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) g.line("k" + v, X(v), Y - 4, X(v), Y + 4, { c: "soft", w: 1.5 });
    g.text("t0", X(0), Y + 72, "0", { size: 15, bold: true, c: "ink" }); g.line("z", X(0), Y - 12, X(0), Y + 62, { c: "line", w: 1.5, dash: true });
    if (st.s >= 1 && a) { const h = hop("h1", 0, a, "g0", -1); g.text("n1", (X(0) + X(a)) / 2, Y - 14 - h - 14, (a > 0 ? "+" : "−") + Math.abs(a), { size: 15, bold: true, c: "g0" }); pt("p1", a, Y, "g0"); }
    if (st.s >= 2) { if (b) { const h = hop("h2", a, answer, "g1", 1), far = Math.abs((X(a) + X(answer)) / 2 - X(0)) < 22; g.text("n2", (X(a) + X(answer)) / 2 + (far ? 24 : 0), Y + 14 + h + 12, nb, { size: 15, bold: true, c: "g1" }); } pt("p2", answer, Y, "g2"); if (answer) g.text("ts", X(answer), Y - 21, ns, { size: 16, bold: true, c: "g2" }); }
    if (wr !== undefined) { pt("pw", wr, Y, "red"); g.text("tw", Math.min(W - 40, X(wr)), Y - 22, g.t(["sai: ", "wrong: "]) + wr, { size: 15, bold: true, c: "red" }); }
    y = Y + 90;
    if (st.done) ans(ns);
    g.text("floor", 0, y, "");
  },
};
