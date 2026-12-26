const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3688, Bitwise OR of Even Numbers in an Array. Keep only the even numbers and OR them together, starting from 0. In every bit column the result is 1 as soon as one even number has a 1 there. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers below 32.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 8, 10, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6]] },
    ex1: { name: ["Không có số chẵn nào", "No even numbers"], input: [[7, 9, 11]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 31))];
  },
  code: [
    "result = 0",
    "for x in nums:",
    "    if x % 2 == 0:",
    "        result |= x",
    "return result",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let o = 0; A.forEach((x, i) => { const b = o, ev = x % 2 === 0; if (ev) o |= x; S.push({ x, i, b, ev, o }); });
    const answer = o, E = A.filter((x) => x % 2 === 0); let brute = 0; for (let p = 1; p <= 128; p *= 2) if (E.some((x) => Math.floor(x / p) % 2)) brute += p; if (brute !== answer) throw new Error("recorded run differs from checking bit by bit");
    const all = A.reduce((a, x) => a | x, 0), add = E.reduce((a, x) => a + x, 0), m = Math.max(3, all.toString(2).length), bin = (x) => x.toString(2).padStart(m, "0"), ls = E.slice(0, 6).join(" | ") + (E.length > 6 ? " | …" : "");
    push(0, ["OR các số chẵn", "OR the even numbers"], ["Chỉ lấy các <b>số chẵn</b>, gộp lại bằng phép OR từng bit: cột nào có <b>ít nhất một số 1</b> thì ra 1. Không có số chẵn thì trả về 0.", "Take only the <b>even numbers</b> and combine them with bitwise OR: a column gives 1 if it holds <b>at least one 1</b>. With no even number, return 0."]);
    push(0, [`Đáp án của ví dụ này là ${answer}`, `The answer here is ${answer}`], E.length ? [`${ls} = <b>${answer}</b>.`, `${ls} = <b>${answer}</b>.`] : ["Mọi số đều lẻ, nên kết quả là 0.", "Every number is odd, so the result is 0."], { mark: 1 });
    push(1, all !== answer ? [`OR hết cả mảng: ${all}, sai`, `OR of the whole array: ${all}, wrong`] : add !== answer ? [`Cộng các số chẵn: ${add}, sai`, `Adding the even numbers: ${add}, wrong`] : ["OR không phải là phép cộng", "OR is not addition"], all !== answer ? [`Số lẻ góp bit của nó vào, nhất là <b>bit cuối</b>. ${add !== answer ? `Còn cộng các số chẵn thì ra ${add}, cũng sai: OR <b>không nhớ</b>.` : "Phải bỏ số lẻ trước."}`, `Odd numbers add bits of their own, the <b>last bit</b> above all. ${add !== answer ? `Adding the even numbers gives ${add}, also wrong: OR <b>never carries</b>.` : "Drop the odd ones first."}`] : ["Hai số 1 cùng cột vẫn chỉ cho 1, <b>không nhớ</b> sang cột bên.", "Two 1s in a column still give 1, with <b>no carry</b> to the next column."], all !== answer ? { tb: 1, r: n, bad: 1, o: all } : {});
    push(1, ["Nhìn theo từng cột bit", "Look at each bit column"], ["Số chẵn là số có <b>bit cuối bằng 0</b>. Bắt đầu từ 0 vì OR với 0 không đổi gì; một khi cột đã lên 1 thì <b>ở mãi là 1</b>.", "An even number has <b>last bit 0</b>. Start from 0, since OR with 0 changes nothing; once a column turns 1 it <b>stays 1</b>."], { tb: 1, r: 0, last: 1 });
    push(2, ["Kết quả bắt đầu là 0", "The result starts at 0"], ["Xét từng số từ trái sang phải.", "Take the numbers from left to right."], { tb: 1, r: 0, o: 0, lines: [0] });
    if (n <= 16) S.forEach((q) => push(2, q.ev ? [`${q.x} chẵn: ${q.b} | ${q.x} = ${q.o}`, `${q.x} is even: ${q.b} | ${q.x} = ${q.o}`] : [`${q.x} lẻ: bỏ qua`, `${q.x} is odd: skip`], q.ev ? [q.o === q.b ? "Không có cột nào mới lên 1." : `Bit mới lên 1: cột <b>${bin(q.o ^ q.b).split("").map((c, j) => (c === "1" ? 2 ** (m - 1 - j) : 0)).filter(Boolean).join(", ")}</b>.`, q.o === q.b ? "No new column turns 1." : `Newly 1: column${(q.o ^ q.b).toString(2).split("1").length > 2 ? "s" : ""} <b>${bin(q.o ^ q.b).split("").map((c, j) => (c === "1" ? 2 ** (m - 1 - j) : 0)).filter(Boolean).join(", ")}</b>.`] : [`Kết quả vẫn là ${q.o}.`, `The result stays ${q.o}.`], { tb: 1, r: q.i + 1, i: q.i, o: q.o, was: q.b, lines: q.ev ? [1, 2, 3] : [1, 2] })); else push(2, ["Đi hết mảng", "Go through the array"], [`${n} số, kết quả <b>${answer}</b>.`, `${n} numbers, result <b>${answer}</b>.`], { tb: 1, r: n, o: answer, lines: [1, 2, 3] });
    end([`Kết quả: <b>${answer}</b>.`, `The result: <b>${answer}</b>.`], ["Mỗi số xét một lần: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One look per number: <b>O(n)</b> time, O(1) memory."], ["OR bắt đầu từ <b>0</b>, AND bắt đầu từ <b>toàn bit 1</b>. OR các số chẵn thì luôn ra số chẵn. Họ hàng: 2980.", "OR starts from <b>0</b>, AND from <b>all ones</b>. The OR of even numbers is always even. Relative: 2980."], { tb: 1, r: n, o: answer, lines: [4] });
    return { answer, steps, A, m, n };
  },

  draw(st, g, { A, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bits = (x) => x.toString(2).padStart(m, "0").split(""), odd = (i) => A[i] % 2 === 1; y += 4;
    if (!st.tb) cells("a", A, (v) => (st.mark ? (v % 2 ? "line-" : "g2") : "g0"), { idx: false, max: 50 }); else {
    const top = bits(0).map((_, j) => String(2 ** (m - 1 - j))), T = table("t", A.map(bits), (v, i, j) => (st.bad ? (v === "1" ? (odd(i) ? "red" : "g0") : "line") : st.last ? (j === m - 1 ? (odd(i) ? "red" : "g2") : "line") : i === st.i ? (odd(i) ? (v === "1" ? "red" : "line") : v === "1" ? "g1#" : "g1") : i < st.r ? (odd(i) ? "line-" : v === "1" ? "g0" : "line") : v === "1" ? "g0" : "line"), { side: A.map(String), sw: 40, top, max: 46, h: 32 });
    if (st.o !== undefined) { const yy = y + 20, ob = bits(st.o), wb = bits(st.was ?? st.o); g.line("ln", T.X(0) - T.c / 2, y, T.X(m - 1) + T.c / 2, y, { c: "soft", w: 2 }); g.text("os", T.X(0) - T.c / 2 - 6, yy, st.o, { size: 15, bold: true, a: "end", c: st.bad ? "red" : "g2" }); ob.forEach((v, j) => g.box("o" + j, T.X(j), yy, T.c - 3, 29, { t: v, size: 17, bold: true, r: 5, on: wb[j] !== v, c: v === "1" ? (st.bad ? "red" : "g2") : "line", fill: v === "1" ? "solid" : "pane", ink: v === "1" ? undefined : "ink" })); y = yy + 22; } }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
