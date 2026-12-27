const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2357, Make Array Zero by Subtracting Equal Amounts. Subtracting the same amount keeps equal numbers equal and different numbers different, so each operation can remove exactly one distinct value. Count the distinct positive values. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 0, 3, 5]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
    ex2: { name: ["Các số bằng nhau", "All equal"], input: [[7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 6), () => r(0, 9))];
  },
  code: [
    "seen = set()",
    "for x in nums:",
    "    if x > 0:",
    "        seen.add(x)",
    "return len(seen)",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, big = n > 12, pos = A.filter((x) => x > 0), D = [...new Set(pos)].sort((a, b) => a - b), mx = Math.max(...A); let cur = [...A], plain = 0; const sim = []; while (cur.some((x) => x > 0)) { const m = Math.min(...cur.filter((x) => x > 0)); cur = cur.map((x) => (x > 0 ? x - m : 0)); plain++; sim.push([m, cur]); }
    const dup = D.find((v) => A.filter((x) => x === v).length > 1), op = (k) => `${k} operation${es(k)}`;
    push(0, ["Đưa mọi số về 0", "Bring every number to 0"], ["Mỗi lần chọn một lượng x, <b>không lớn hơn số dương nhỏ nhất</b>, rồi trừ x khỏi <b>mọi</b> số dương. Cần ít nhất mấy lần?", "Each time pick an amount x, <b>no larger than the smallest positive number</b>, and subtract it from <b>every</b> positive number. How few times are enough?"], { B: [...A] });
    push(0, plain ? [`Ít nhất ${plain} lần`, `At least ${op(plain)}`] : ["Đã bằng 0 hết: 0 lần", "All are 0 already: 0"], plain ? [`Các lượng cần trừ: ${sim.slice(0, 8).map((s) => s[0]).join(", ")}${sim.length > 8 ? ", …" : ""}.`, `Subtract, in turn: ${sim.slice(0, 8).map((s) => s[0]).join(", ")}${sim.length > 8 ? ", …" : ""}.`] : ["Không phải làm gì.", "There is nothing to do."], { B: [...A] });
    push(1, ["Mỗi số khác 0 tốn một lần?", "One operation for each non-zero number?"], pos.length > plain ? [`Có ${pos.length} số khác 0, đếm vậy ra <b>${pos.length}</b> là thừa: các số ${dup} <b>bằng nhau</b> nên về 0 cùng một lúc.`, `There are ${pos.length} non-zero numbers, but <b>${pos.length}</b> is too many: the ${dup}'s are <b>equal</b>, so they reach 0 together.`] : [`Ở ví dụ này cũng ra ${pos.length}, nhưng khi có hai số <b>bằng nhau</b> thì đếm thừa: chúng về 0 cùng một lúc.`, `It gives ${pos.length} here as well, but with two <b>equal</b> numbers it counts too many: they reach 0 together.`], { B: [...A], dup: pos.length > plain ? dup : 0 });
    push(1, ["Trừ đều thì khoảng cách không đổi", "Equal cuts keep the gaps"], ["Số bằng nhau vẫn bằng nhau, số khác nhau vẫn khác nhau. Trừ đúng số nhỏ nhất thì mỗi lần xóa được <b>một giá trị</b>, không thể hơn.", "Equal numbers stay equal and different ones stay different. Cutting exactly the smallest removes <b>one value</b> each time, never more."], { B: [...A] });
    if (big) push(2, ["Mỗi lần xóa một giá trị", "Each time removes one value"], [`${plain} lần.`, `${op(plain)}.`], { B: [...A] });
    else sim.forEach(([m, B], i) => { const v = D[i], c = A.filter((x) => x === v).length; push(2, [`Lần ${i + 1}: trừ ${m} khỏi mọi số dương`, `Operation ${i + 1}: subtract ${m}`], [c > 1 ? `${c} số ban đầu bằng <b>${v}</b> cùng về 0.` : `Số ban đầu là <b>${v}</b> về 0.`, c > 1 ? `The ${c} numbers that started as <b>${v}</b> reach 0 together.` : `The number that started as <b>${v}</b> reaches 0.`], { B, gone: v }); });
    push(2, ["Vậy chỉ cần đếm giá trị khác nhau", "So just count the different values"], ["Không cần trừ thật. Dùng một tập hợp, <b>bỏ qua số 0</b>.", "No real subtraction is needed. Use a set and <b>ignore 0</b>."], { B: [...A], i: -1, seen: [], lines: [0] });
    const seen = new Set(); A.forEach((x, i) => { const had = seen.has(x); if (x > 0) seen.add(x); if (!big) push(2, x === 0 ? ["0: bỏ qua", "0: skip it"] : had ? [`${x} đã có trong tập hợp`, `${x} is already in the set`] : [`${x} là giá trị mới`, `${x} is a new value`], x === 0 ? ["Số 0 không tốn lần nào.", "A 0 costs no operation."] : had ? ["Số bằng nhau về 0 cùng lúc, không tính thêm.", "Equal numbers reach 0 together, so nothing is added."] : [`Tập hợp có ${seen.size} giá trị.`, `The set now holds ${seen.size} value${es(seen.size)}.`], { B: [...A], i, seen: [...seen], lines: x > 0 ? [1, 2, 3] : [1, 2] }); });
    const answer = seen.size; if (answer !== plain) throw new Error("recorded run differs from really subtracting");
    end([`Có <b>${answer}</b> giá trị dương khác nhau, nên cần <b>${answer}</b> lần.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> different positive value${es(answer)}, so <b>${op(answer)}</b>.`], ["Đi một lượt: <b>O(n)</b> thời gian, <b>O(n)</b> bộ nhớ. Trừ thật thì O(n²).", "One pass: <b>O(n)</b> time, <b>O(n)</b> memory. Really subtracting takes O(n²)."], ["Tìm thứ <b>không đổi</b> qua mỗi thao tác. Ở đây là sự khác nhau giữa các số, nên mô phỏng rút gọn thành phép đếm.", "Look for what an operation <b>does not change</b>. Here it is which numbers differ, so the simulation shrinks to a count."], { B: [...A], i: n, seen: [...seen] });
    return { answer, steps, A, n, mx, D };
  },

  draw(st, g, { A, n, mx, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    bars("a", st.B, 120, (v, i) => (st.i === i ? "g1#" : v === 0 ? "line" : st.dup === A[i] ? "red" : st.done ? "g2" : "g0"), { top: mx, max: 56 });
    y += 4; if (st.seen) { note("sl", ["tập hợp các giá trị dương", "set of positive values"], { size: 13.5 }); if (st.seen.length) chips("s", st.seen.map(String), (v) => (st.i >= 0 && +v === A[st.i] ? "g1#" : "g2"), { min: 36 }); else { g.text("mt", W / 2, y + 18, ["trống", "empty"], { size: 14 }); y += 40; } }
    else if (st.part === 2 && D.length) { note("dl", ["các giá trị ban đầu, đã xóa thì mờ đi", "starting values; removed ones fade"], { size: 13.5 }); chips("d", D.map(String), (v) => (+v === st.gone ? "g2#" : +v < st.gone ? "line-" : "g0"), { min: 36 }); }
    else y += 59;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
