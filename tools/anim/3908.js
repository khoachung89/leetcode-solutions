const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3908, Valid Digit Number. Write the number as a string, look for the digit in it, and make sure the first character is a different digit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 3 to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2302, 2] },
    ex1: { name: ["Có mà không đứng đầu", "Present, not first"], input: [31475, 7] },
    ex2: { name: ["Số 0", "The number zero"], input: [0, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(100, 99999); return [n, r(0, 3) ? +String(n)[r(0, String(n).length - 1)] : r(0, 9)];
  },
  code: [
    "s = str(n)",
    "d = str(x)",
    "return d in s and s[0] != d",
  ],

  record([N, X]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = String(N), d = String(X), D = s.split(""), n = D.length, has = s.includes(d), first = s[0] === d, answer = has && !first, at = s.indexOf(d);
    { let m = N, any = false, last = m % 10; do { last = m % 10; if (last === X) any = true; m = Math.floor(m / 10); } while (m > 0); if ((any && last !== X) !== answer) throw new Error("string check differs from arithmetic"); }
    push(0, [`${s} có hợp lệ với chữ số ${d}?`, `Is ${s} valid for the digit ${d}?`], [`Phải <b>có chứa</b> ${d}, nhưng <b>không bắt đầu</b> bằng ${d}.`, `It must <b>contain</b> ${d} but must <b>not start</b> with ${d}.`]);
    push(0, answer ? ["Hợp lệ", "Valid"] : ["Không hợp lệ", "Not valid"], !has ? [`Không có chữ số ${d} nào.`, `There is no digit ${d} at all.`] : first ? [`Có chữ số ${d}, nhưng nó đứng ngay đầu.`, `The digit ${d} is there, but it comes first.`] : [`Có chữ số ${d}, và chữ số đầu là ${s[0]}.`, `The digit ${d} is there, and the first digit is ${s[0]}.`], { a: has ? 1 : 0, b: first ? 0 : 1, all: 1 });
    push(1, ["Chỉ tìm xem có chữ số đó không?", "Just look for the digit?"], has && first ? [`Tìm thấy ${d} nên sẽ trả lời <b>đúng</b>, nhưng đáp án là <b>sai</b>: chữ số đầu cũng là ${d}.`, `It finds ${d} and says <b>true</b>, but the answer is <b>false</b>: the first digit is ${d} too.`] : [`Chưa đủ: một số như ${d === "0" ? "0" : d + "1"} có chứa ${d} mà vẫn <b>không</b> hợp lệ.`, `Not enough: a number such as ${d === "0" ? "0" : d + "1"} contains ${d} and is still <b>not</b> valid.`], { bad: has && first ? 1 : 0 });
    push(1, ["Ý chính: coi số là một chuỗi", "Key idea: treat the number as a string"], ["Cả hai điều kiện đều nói về <b>các chữ số</b>. Tách bằng phép chia 10 cũng được, nhưng vòng lặp <b>while n > 0</b> bỏ sót n = 0.", "Both rules are about <b>digits</b>. Dividing by 10 works too, but a loop <b>while n > 0</b> misses n = 0."]);
    push(2, [`Chuỗi có ${n} ký tự`, `The string has ${n} character${es(n)}`], [`Đổi cả n và x thành chuỗi: "${s}" và "${d}".`, `Turn both n and x into strings: "${s}" and "${d}".`], { i: -1, lines: [0, 1] });
    for (let i = 0; i <= (has ? at : n - 1); i++) push(2, D[i] === d ? [`Ký tự ${i} là ${d}: tìm thấy`, `Character ${i} is ${d}: found`] : [`Ký tự ${i} là ${D[i]}, không phải ${d}`, `Character ${i} is ${D[i]}, not ${d}`], D[i] === d ? ["Điều kiện thứ nhất <b>đạt</b>. Không cần tìm thêm.", "The first rule <b>holds</b>. No need to look further."] : [i === n - 1 ? "Hết chuỗi mà không thấy, nên điều kiện thứ nhất <b>hỏng</b>." : "Tìm tiếp sang phải.", i === n - 1 ? "The string ends without it, so the first rule <b>fails</b>." : "Keep looking to the right."], { i, now: i, a: D[i] === d ? 1 : i === n - 1 ? 0 : undefined, lines: [2] });
    if (has) push(2, first ? [`Ký tự đầu cũng là ${d}`, `The first character is ${d} too`] : [`Ký tự đầu là ${s[0]}, khác ${d}`, `The first character is ${s[0]}, not ${d}`], first ? ["Điều kiện thứ hai <b>hỏng</b>.", "The second rule <b>fails</b>."] : ["Điều kiện thứ hai cũng <b>đạt</b>.", "The second rule <b>holds</b> too."], { i: at, now: 0, a: 1, b: first ? 0 : 1, lines: [2] });
    else push(2, ["Khỏi xem ký tự đầu", "No need to check the first character"], ["Vế đầu của <b>and</b> đã sai thì cả câu sai.", "Once the left side of <b>and</b> is false, the whole thing is false."], { i: n, a: 0, lines: [2] });
    end([answer ? "Cả hai điều kiện đều đạt: <b>đúng</b>." : "Có một điều kiện hỏng: <b>sai</b>.", answer ? "Both rules hold: <b>true</b>." : "One rule fails: <b>false</b>."], ["Đọc mỗi chữ số nhiều nhất một lần: <b>O(số chữ số)</b>.", "Each digit is read at most once: <b>O(number of digits)</b>."], ["Câu hỏi về <b>chữ số</b>? Đổi sang chuỗi là gọn nhất. Nhớ thử n = 0: chuỗi \"0\" có chứa 0 nhưng cũng bắt đầu bằng 0.", "A question about <b>digits</b>? A string is the simplest view. Test n = 0: \"0\" contains 0 but also starts with 0."], { i: n, a: has ? 1 : 0, b: has ? (first ? 0 : 1) : undefined, all: 1, lines: [2] });
    return { answer, steps, D, d };
  },

  draw(st, g, { D, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    note("l1", [`x = ${d}`, `x = ${d}`], { size: 16, bold: true, c: "g3" });
    cells("d", D, (v, i) => (st.bad ? (i === 0 ? "red#" : v === d ? "g2" : "g0") : st.now === i ? (st.b === 0 ? "red#" : v === d || st.b === 1 ? "g2#" : "g1#") : st.all && v === d ? (i ? "g2#" : "red#") : st.i !== undefined && i <= st.i && !st.done ? (v === d ? "g2" : "line") : "g0"), { h: 44, size: 22 });
    y += 4;
    const mark = (v) => (v === 1 ? "✓ " : v === 0 ? "✗ " : "? "), lk = (v) => (v === 1 ? "g2" : v === 0 ? "red" : "line");
    chips("k", [[mark(st.a) + `có chứa ${d}`, mark(st.a) + `contains ${d}`], [mark(st.b) + `không bắt đầu bằng ${d}`, mark(st.b) + `does not start with ${d}`]], (v, i) => lk(i ? st.b : st.a), { min: 246, h: 34 });
    if (st.done) ans(answer ? ["Đúng (true)", "True"] : ["Sai (false)", "False"]);
    g.text("floor", 0, y, "");
  },
};
