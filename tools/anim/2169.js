const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2169, Count Operations to Obtain Zero. Subtracting the same number over and over is a division: the quotient counts the subtractions and the remainder is what is left. This is the Euclidean algorithm. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of numbers up to 40.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [17, 5] },
    ex1: { name: ["Hai số bằng nhau", "Two equal numbers"], input: [10, 10] },
    ex2: { name: ["Có sẵn một số 0", "One is already 0"], input: [0, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 40), r(1, 15)];
  },
  code: [
    "ops = 0",
    "while num1 and num2:",
    "    if num1 < num2:",
    "        num1, num2 = num2, num1",
    "    ops += num1 // num2",
    "    num1 %= num2",
    "return ops",
  ],

  record([P, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let answer = 0, a = P, b = Q; const S = [];
    while (a && b) { if (a < b) { [a, b] = [b, a]; S.push({ swap: true, a, b, ops: answer, was: S.length ? null : 1 }); } const q = Math.floor(a / b), d = a % b; answer += q; S.push({ a, b, q, d, ops: answer }); a = d; }
    let plain = 0, x = P, y0 = Q; while (x && y0) { if (x >= y0) x -= y0; else y0 -= x; plain++; }
    if (answer !== plain) throw new Error("recorded run differs from subtracting one at a time");
    const H = S.filter((s) => s.q), f = H[0], few = (s, m) => Array.from({ length: Math.min(s.q, 3) }, (_, i) => `${m(s.a - i * s.b)} − ${m(s.b)} = ${m(s.a - (i + 1) * s.b)}`).join(", ") + (s.q > 3 ? ", …" : "");
    push(0, ["Lấy số lớn trừ số nhỏ", "Subtract the smaller from the larger"], ["Lặp lại cho tới khi có một số bằng <b>0</b>. Hỏi phải trừ <b>bao nhiêu lần</b>?", "Repeat until one of the numbers is <b>0</b>. <b>How many</b> subtractions does it take?"], { a: P, b: Q });
    push(0, [`Đáp án: ${num(answer)} lần`, `The answer: ${numE(answer)} subtraction${es(answer)}`], f ? [`Bắt đầu là ${few(f, num)}` + (answer > Math.min(f.q, 3) && f.q <= 3 ? ", rồi trừ tiếp." : "."), `It starts with ${few(f, numE)}` + (answer > Math.min(f.q, 3) && f.q <= 3 ? ", and goes on." : ".")] : ["Đã có số 0 ngay từ đầu nên không phải trừ lần nào.", "One number is 0 from the start, so nothing is subtracted."], { a: P, b: Q });
    push(1, ["Trừ từng lần một?", "Subtract one step at a time?"], [(f && f.q > 1 ? `Ở đây đã phải trừ cùng số ${num(f.b)} tới <b>${num(f.q)} lần liền</b>. ` : "Ở đây thì nhanh. ") + "Gặp 100.000 và 1 là phải trừ <b>100.000 lần</b>.", (f && f.q > 1 ? `Here the same ${numE(f.b)} is subtracted <b>${numE(f.q)} times in a row</b>. ` : "It is quick here. ") + "With 100,000 and 1 it takes <b>100,000 steps</b>."], f ? { a: f.a, b: f.b, cut: f.q > 1, one: true } : { a: P, b: Q });
    push(1, ["Trừ nhiều lần chính là chia", "Repeated subtraction is division"], ["<b>Thương</b> là số lần trừ được, <b>số dư</b> là phần còn lại. Một phép chia thay cho cả loạt phép trừ.", "The <b>quotient</b> is how many times we can subtract, the <b>remainder</b> is what is left. One division replaces the whole run."], f ? { a: f.a, b: f.b, cut: true, rem: true } : { a: P, b: Q });
    push(2, ["Bộ đếm bằng 0", "The count starts at 0"], f ? ["Cả hai số đều khác 0 nên vòng lặp chạy.", "Neither number is 0, so the loop runs."] : ["Có một số bằng 0 nên vòng lặp <b>không chạy</b> lần nào.", "One number is 0, so the loop <b>never runs</b>."], { a: P, b: Q, ops: 0, h: 0, lines: [0, 1] });
    let h = 0;
    S.forEach((s) => { if (s.swap) push(2, [`Đổi chỗ: ${num(s.a)} là số lớn`, `Swap: ${numE(s.a)} is the larger`], ["Số lớn luôn đặt ở trên để đem chia.", "The larger number always goes on top, ready to be divided."], { a: s.a, b: s.b, ops: s.ops, h, lines: [1, 2, 3] }); else { h++; push(2, [`${num(s.a)} ÷ ${num(s.b)} = ${num(s.q)}, dư ${num(s.d)}`, `${numE(s.a)} ÷ ${numE(s.b)} = ${numE(s.q)}, remainder ${numE(s.d)}`], [`Gộp <b>${num(s.q)}</b> lần trừ, tổng cộng ${num(s.ops)}. ` + (s.d ? `Số lớn chỉ còn ${num(s.d)}.` : "Còn lại 0 nên dừng."), `That is <b>${numE(s.q)}</b> subtraction${es(s.q)} at once, ${numE(s.ops)} in total. ` + (s.d ? `Only ${numE(s.d)} is left of the larger number.` : "Nothing is left, so we stop.")], { a: s.a, b: s.b, cut: true, rem: true, ops: s.ops, h, lines: [1, 4, 5] }); } });
    const L = S.at(-1), fin = L ? { a: L.d, b: L.b } : { a: P, b: Q };
    end(H.length ? [`Tất cả <b>${num(answer)}</b> lần trừ, làm bằng ${H.length} phép chia.`, `<b>${numE(answer)}</b> subtraction${es(answer)}, done with ${H.length} division${es(H.length)}.`] : ["<b>0</b> lần trừ: có sẵn một số bằng 0.", "<b>0</b> subtractions: one number was already 0."], ["Hai số nhỏ đi rất nhanh: <b>O(log(min))</b>. Trừ từng lần có thể mất tới 100.000 bước.", "The numbers shrink very fast: <b>O(log(min))</b>. One at a time could take 100,000 steps."], ["Thấy <b>lặp lại cùng một phép trừ</b>, hãy thay bằng phép chia. Đây chính là thuật toán Euclid tìm ước chung lớn nhất.", "When <b>the same subtraction repeats</b>, use a division. This is Euclid's algorithm for the greatest common divisor."], { ...fin, h: H.length, lines: [6] });
    return { answer, steps, P, Q, H };
  },

  draw(st, g, { P, Q, H, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mx = Math.max(P, Q, 1), x0 = 44, sc = (W - x0 - 10) / mx, bar = (k, v, yy, col, lab) => { g.text(k + "n", x0 - 10, yy, lab, { size: 19, bold: true, a: "end", c: "ink" }); if (!v) { g.text(k + "z", x0 + 4, yy, g.t(["hết", "nothing left"]), { size: 14, a: "start", c: "g2", bold: true }); return; } g.box(k, x0 + v * sc / 2, yy, Math.max(4, v * sc), 34, { t: "", r: 5, ...look(col) }); };
    const ya = 24, yb = 88;
    if (st.cut) { const q = Math.floor(st.a / st.b), d = st.a % st.b, w = st.b * sc; g.text("an", x0 - 10, ya, st.a, { size: 19, bold: true, a: "end", c: "ink" }); for (let i = 0; i < Math.min(q, 40); i++) g.box("c" + i, x0 + (i + .5) * w, ya, Math.max(3, w - 3), 34, { t: w > 15 ? st.b : "", size: Math.min(16, w * .55), bold: true, r: 4, ...look("g1#") }); if (d) g.box("d", x0 + q * w + d * sc / 2, ya, Math.max(4, d * sc - 2), 34, { t: d * sc > 12 ? d : "", size: Math.min(16, d * sc * .8), bold: true, r: 4, ...look(st.rem ? "g3#" : "g0") }); const cap = g.t(st.rem ? [`${q} lần ${st.b}` + (d ? `, dư ${d}` : ", vừa hết"), `${q} × ${st.b}` + (d ? `, ${d} left over` : ", nothing left")] : [`trừ ${st.b}, làm ${q} lần liền`, `subtract ${st.b}, ${q} times in a row`]); g.text("cap", x0, ya + 32, cap, { size: 14.5, bold: true, a: "start", c: "g1" }); }
    else bar("a", st.a, ya, "g0", st.a);
    bar("b", st.b, yb, "g1", st.b);
    y = yb + 30;
    if (st.h !== undefined) { H.slice(0, st.h).forEach((s, i) => { const yy = y + 11 + i * 25; g.text("h" + i, W / 2 - 8, yy, g.t([`${s.a} ÷ ${s.b} dư ${s.d}`, `${s.a} ÷ ${s.b}, rest ${s.d}`]), { size: 15, a: "end", c: "ink" }); g.text("q" + i, W / 2 + 14, yy, "+" + s.q + g.t([" lần", s.q === 1 ? " step" : " steps"]), { size: 15, a: "start", bold: true, c: "g2" }); }); y += st.h * 25 + 4; }
    if (st.ops !== undefined) note("ops", [`đã trừ: ${st.ops} lần`, `subtractions: ${st.ops}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
