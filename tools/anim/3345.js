const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3345, Smallest Divisible Digit Product I. Try n, n + 1, n + 2 and so on. Among ten numbers in a row one ends in 0, its digit product is 0, and 0 is divisible by everything, so the search always stops quickly. Viewers play, pause, step or scrub, switch language, change speed and try random n from 10 to 100 and t from 2 to 10.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [23, 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [15, 3] },
    ex1: { name: ["Số 0 cứu", "Zero comes to the rescue"], input: [33, 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(10, 100), r(2, 10)];
  },
  code: [
    "x = n",
    "while True:",
    "    prod, y = 1, x",
    "    while y:",
    "        prod *= y % 10",
    "        y //= 10",
    "    if prod % t == 0:",
    "        return x",
    "    x += 1",
  ],

  record([n, t]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pd = (x) => String(x).split("").reduce((a, d) => a * +d, 1), ex = (x) => String(x).split("").join(" × ") + (x > 9 ? ` = ${pd(x)}` : ""); let answer = n; while (pd(answer) % t) answer++;
    const wrong = Math.ceil(n / t) * t; { let z = n; while ((String(z).split("").includes("0") ? 0 : [...String(z)].reduce((a, d) => a * d, 1)) % t !== 0) z++; if (z !== answer || answer > n + 9) throw new Error("wrong"); }
    push(0, [`Từ ${n} trở lên, tích chữ số chia hết cho ${t}`, `From ${n} up, digit product divisible by ${t}`], [`Tìm số nhỏ nhất <b>không bé hơn ${n}</b> mà <b>tích các chữ số</b> chia hết cho ${t}.`, `Find the smallest number <b>not below ${n}</b> whose <b>digit product</b> is divisible by ${t}.`], { k: 0 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`${ex(answer)}, chia hết cho ${t}.`, `${ex(answer)}, divisible by ${t}.`], { k: 0, hit: answer });
    push(1, [`Lấy bội số gần nhất của ${t}: ${wrong}?`, `Take the next multiple of ${t}: ${wrong}?`], wrong === answer ? [`Lần này trùng đáp án, nhưng chỉ là <b>tình cờ</b>: đề hỏi tích các chữ số, không hỏi chính con số.`, `It matches this time, but only <b>by luck</b>: the question is about the digit product, not the number itself.`] : pd(wrong) % t ? [`Không được: ${wrong} chia hết cho ${t}, nhưng <b>${ex(wrong)}</b> thì không. Đề hỏi tích các chữ số.`, `No: ${wrong} is divisible by ${t}, but <b>${ex(wrong)}</b> is not. The question is about the digit product.`] : [`${wrong} hợp lệ nhưng <b>không nhỏ nhất</b>. Đề hỏi tích các chữ số, không hỏi chính con số.`, `${wrong} is valid but <b>not the smallest</b>. The question is about the digit product, not the number.`], { k: 0, bad: wrong });
    push(1, ["Nhiều nhất 10 lần thử", "Ten tries at most"], [`Trong 10 số liên tiếp luôn có một số <b>tận cùng bằng 0</b>. Tích của nó là 0, mà 0 chia hết cho mọi số. Vậy cứ thử lần lượt.`, `Any 10 numbers in a row include one <b>ending in 0</b>. Its product is 0, and 0 is divisible by everything. So just try them in order.`], { k: 0, zero: Math.ceil(n / 10) * 10 });
    for (let x = n; x <= answer; x++) { const p = pd(x), ok = p % t === 0; push(2, [`${x}: tích ${p}, ${ok ? "được" : `dư ${p % t}`}`, `${x}: product ${p}, ${ok ? "a match" : `remainder ${p % t}`}`], ok ? [p ? `${p} chia hết cho ${t}. Số đầu tiên thỏa nên cũng là <b>nhỏ nhất</b>.` : `Có chữ số 0 nên tích bằng 0, <b>chia hết cho ${t}</b>. Dừng ở đây.`, p ? `${p} is divisible by ${t}. The first match is also <b>the smallest</b>.` : `A digit 0 makes the product 0, <b>divisible by ${t}</b>. Stop here.`] : [`${p} không chia hết cho ${t}. Thử số kế tiếp.`, `${p} is not divisible by ${t}. Try the next number.`], { k: x - n + 1, x, hit: ok ? x : 0, lines: ok ? [2, 3, 4, 5, 6, 7] : [2, 3, 4, 5, 8] }); }
    end([`Số nhỏ nhất là <b>${answer}</b>.`, `The smallest number is <b>${answer}</b>.`], ["Nhiều nhất 10 số, mỗi số vài chữ số: <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "At most 10 numbers of a few digits each: <b>O(log n)</b> time, <b>O(1)</b> memory."], ["Trước khi tìm mẹo, hãy hỏi: <b>thử nhiều nhất bao nhiêu lần</b> thì chắc chắn gặp? Bài 3348 cấm chữ số 0 nên khó hơn hẳn.", "Before hunting for a trick, ask <b>how many tries</b> guarantee a hit. Problem 3348 bans the digit 0 and is much harder."], { k: answer - n + 1, hit: answer, lines: [7] });
    return { answer, steps, n, t, pd: Array.from({ length: 10 }, (_, i) => pd(n + i)) };
  },

  draw(st, g, { n, t, pd, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const C = Array.from({ length: 10 }, (_, i) => n + i), on = (j) => j < st.k;
    table("t", [C.map(String), C.map((x, j) => (on(j) ? String(pd[j]) : "")), C.map((x, j) => (on(j) ? String(pd[j] % t) : ""))].slice(0, st.k ? 3 : 1), (v, i, j) => { const x = C[j]; if (x === st.hit) return i ? (on(j) ? "g2" : "line") : "g2#"; if (x === st.bad) return i ? "line" : "red#"; if (x === st.zero) return i ? "line" : "g1#"; if (on(j)) return i === 2 ? "red" : i ? "soft" : "red-"; return i ? "line" : "g0"; }, { side: [["số", "number"], ["tích", "product"], ["dư", "mod"]], sw: 56, max: 50, h: 34 });
    if (st.x) { y += 6; const D = String(st.x).split(""), L = []; D.forEach((d, i) => { if (i) L.push("×"); L.push(d); }); L.push("=", String(pd[st.x - n])); chips("d", L, (v, i) => (i === L.length - 1 ? (st.hit ? "g2#" : "red#") : i % 2 ? "" : "g0"), { size: 20, h: 38, min: 36 }); note("m", st.hit ? [`chia hết cho ${t}`, `divisible by ${t}`] : [`chia ${t} dư ${pd[st.x - n] % t}`, `divided by ${t} leaves ${pd[st.x - n] % t}`], { size: 15, bold: true, c: st.hit ? "g2" : "red" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
