const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4092, Binary Digit Score. Count the 1 bits of both numbers, then multiply the counts or divide them, depending on which count is larger. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of numbers from 1 to 100.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [17, 14] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [14, 6] },
    ex1: { name: ["Chia hết", "An exact division"], input: [5, 15] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 100), r(1, 100)];
  },
  code: [
    "s1 = bin(a).count(\"1\")",
    "s2 = bin(b).count(\"1\")",
    "if s1 >= s2:",
    "    return s1 * s2",
    "return s2 // s1",
  ],

  record([a, b]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const k = Math.max(a, b).toString(2).length, B = [a, b].map((v) => [...v.toString(2).padStart(k, "0")]), ones = (v) => { let c = 0; while (v) { v &= v - 1; c++; } return c; }, p = ones(a), q = ones(b), answer = p >= q ? p * q : Math.floor(q / p);
    { const s = B.map((r) => r.filter((x) => x === "1").length); if ((s[0] >= s[1] ? s[0] * s[1] : (s[1] - s[1] % s[0]) / s[0]) !== answer) throw new Error("recorded run differs from the counted string"); }
    const byV = a >= b ? p * q : Math.floor(q / p), parts = (v) => { const o = []; for (let i = k - 1; i >= 0; i--) if (v >> i & 1) o.push(2 ** i); return o.join(" + "); }, fr = String(Math.round(q / p * 100) / 100), exact = q % p === 0;
    push(0, ["Điểm tính từ số bit 1", "The score comes from the 1 bits"], ["Đếm số <b>bit 1</b> của a và b. Nếu a có <b>không ít hơn</b> b thì điểm là <b>tích</b> hai số đếm. Ngược lại là số đếm của b <b>chia</b> cho của a, bỏ phần lẻ.", "Count the <b>1 bits</b> of a and of b. If a has <b>at least as many</b>, the score is the <b>product</b> of the counts. Otherwise it is b’s count <b>divided</b> by a’s, rounded down."], {});
    push(0, [`${a} và ${b} được ${answer} điểm`, `${a} and ${b} score ${answer}`], [`${a} có ${p} bit 1, ${b} có ${q} bit 1.`, `${a} has ${p} one bit${es(p)}, ${b} has ${q}.`], { c: 2 });
    push(1, byV !== answer ? [`So chính hai số thì ra ${byV}, sai`, `Comparing the numbers themselves gives ${byV}, wrong`] : ["So số bit 1, không so hai số", "Compare the bit counts, not the numbers"], byV !== answer ? [`${a} ${a >= b ? ">" : "<"} ${b}, nhưng ${a} lại có <b>${p < q ? "ít" : p > q ? "nhiều" : "đúng bằng số"}</b> bit 1 ${p === q ? "của" : "hơn"} ${b}. Luật so <b>hai số đếm</b>.`.replace(" > ", " lớn hơn ").replace(" < ", " nhỏ hơn "), `${a} is ${a >= b ? "larger" : "smaller"} than ${b}, yet it has <b>${p < q ? "fewer" : p > q ? "more" : "just as many"}</b> 1 bits. The rule compares <b>the counts</b>.`] : ["Số lớn hơn chưa chắc nhiều bit 1 hơn: 16 chỉ có một bit 1, còn 7 có ba.", "A larger number need not have more 1 bits: 16 has just one, while 7 has three."], {});
    push(1, ["Có khi nào chia cho 0 không?", "Could we divide by 0?"], ["Không. Cả hai số đều từ 1 trở lên, nên mỗi số có <b>ít nhất một bit 1</b>.", "No. Both numbers are at least 1, so each has <b>at least one 1 bit</b>."], {});
    push(2, [`${a} có ${p} bit 1`, `${a} has ${p} one bit${es(p)}`], [`${a} = ${parts(a)}, mỗi số hạng là một bit 1.`, `${a} = ${parts(a)}, one bit for each term.`], { c: 1, now: 0, lines: [0] });
    push(2, [`${b} có ${q} bit 1`, `${b} has ${q} one bit${es(q)}`], [`${b} = ${parts(b)}.`, `${b} = ${parts(b)}.`], { c: 2, now: 1, lines: [1] });
    push(2, p >= q ? [`${p} ≥ ${q}: dùng phép nhân`, `${p} ≥ ${q}: multiply`] : [`${p} < ${q}: dùng phép chia`, `${p} < ${q}: divide`], p >= q ? ["Số đếm của a không nhỏ hơn số đếm của b.", "The count of a is not smaller than the count of b."] : ["Số đếm của a nhỏ hơn số đếm của b.", "The count of a is smaller than the count of b."], { c: 2, cmp: 1, lines: [2] });
    push(2, p >= q ? [`${p} × ${q} = ${answer}`, `${p} × ${q} = ${answer}`] : [`${q} ÷ ${p} → ${answer}`, `${q} ÷ ${p} → ${answer}`], p >= q ? ["Nhân hai số đếm.", "Multiply the two counts."] : exact ? ["Chia vừa hết.", "It divides exactly."] : [`${q} ÷ ${p} = ${fr.replace(".", ",")}, chỉ lấy <b>phần nguyên</b>.`, `${q} ÷ ${p} = ${fr}, and only the <b>whole part</b> is kept.`], { c: 2, cmp: 1, res: 1, lines: p >= q ? [3] : [4] });
    end([`Điểm là <b>${answer}</b>.`, `The score is <b>${answer}</b>.`], ["Mỗi số không quá 7 bit: gần như tức thời, <b>O(log)</b> của số lớn hơn.", "Neither number has more than 7 bits: practically instant, <b>O(log)</b> of the larger one."], ["Đếm bit 1: hàm có sẵn, hoặc lặp <b>x AND (x − 1)</b>, mỗi lần xóa đúng một bit 1. Xem bài 191.", "To count 1 bits use a built-in, or repeat <b>x AND (x − 1)</b>, which clears one 1 bit each time. See problem 191."], { c: 2, cmp: 1, res: 1, lines: p >= q ? [3] : [4] });
    return { answer, steps, a, b, k, B, p, q };
  },

  draw(st, g, { a, b, k, B, p, q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const R = table("t", B, (v, i) => (v === "1" ? "g1" + (i < (st.c || 0) ? "#" : "") : "line"), { top: Array.from({ length: k }, (_, j) => 2 ** (k - 1 - j)), side: ["a = " + a, "b = " + b], sw: 68, max: 42, h: 42, size: 18 });
    y += 12; const yy = y + 24, X = [W / 2 - 80, W / 2 + 80]; [p, q].forEach((v, i) => { const on = i < (st.c || 0); g.box("c" + i, X[i], yy, 60, 44, { t: on ? v : "", size: 22, bold: true, r: 8, c: on ? "g1" : "line", fill: on ? (st.now === i ? "solid" : "tint") : "pane" }); g.text("cl" + i, X[i], yy + 34, g.t(i ? ["bit 1 của b", "1 bits of b"] : ["bit 1 của a", "1 bits of a"]), { size: 13.5 }); });
    if (st.cmp) g.text("op", W / 2, yy, p >= q ? "≥" : "<", { size: 24, bold: true, c: "g1" }); y += 70;
    if (st.res && !st.done) { y += 2; note("rs", p >= q ? `${p} × ${q} = ${answer}` : `${q} ÷ ${p} → ${answer}`, { size: 20, bold: true, c: "g2" }); } else if (!st.done) y += 34;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
