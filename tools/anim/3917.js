const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3917, Count Indices With Opposite Parity. Walk from the right carrying two counters, the even and the odd numbers already seen, and read the counter of the other parity. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 5, 2, 7]] },
    ex1: { name: ["Toàn số chẵn", "All even"], input: [[2, 4, 6]] },
    ex2: { name: ["Một số", "One number"], input: [[1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 40))];
  },
  code: [
    ["seen = [0, 0]   # số chẵn, số lẻ ở bên phải", "seen = [0, 0]   # evens, odds to the right"],
    "for i in range(len(nums) - 1, -1, -1):",
    "    p = nums[i] % 2",
    "    answer[i] = seen[1 - p]",
    "    seen[p] += 1",
    "return answer",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, cnt = [0, 0], answer = Array(n).fill(0), S = [], sh = (v) => "[" + (v.length > 16 ? v.slice(0, 16).join(", ") + ", …" : v.join(", ")) + "]";
    for (let i = n - 1; i >= 0; i--) { const p = A[i] % 2; answer[i] = cnt[1 - p]; const o = [...cnt]; cnt[p]++; S.push({ i, p, o, c: [...cnt] }); }
    const plain = A.map((v, i) => A.filter((x, j) => j > i && (x + v) % 2).length), both = A.map((v) => A.filter((x) => (x + v) % 2).length), pairs = n * (n - 1) / 2;
    if (String(plain) !== String(answer)) throw new Error("suffix counters differ from brute force");
    const ev = answer.reduce((b, v, i) => (v > answer[b] ? i : b), 0), par = (p) => (p ? "lẻ" : "chẵn"), parE = (p) => (p ? "odd" : "even");
    push(0, ["Phía sau có bao nhiêu số khác tính chẵn lẻ?", "How many later numbers have the other parity?"], ["Với số lẻ thì đếm các số chẵn đứng <b>bên phải</b> nó, với số chẵn thì đếm các số lẻ.", "For an odd number count the evens <b>to its right</b>; for an even number count the odds."]);
    push(0, [`Ô ${ev} đếm được ${answer[ev]}`, `Slot ${ev} counts ${answer[ev]}`], [`Số ${A[ev]} là số ${par(A[ev] % 2)}. Cả mảng cho <b>${sh(answer)}</b>.`, `${A[ev]} is ${parE(A[ev] % 2)}. The whole array gives <b>${sh(answer)}</b>.`], { from: 0, ex: ev });
    push(1, ["Với mỗi số, xem lại hết phía sau?", "Rescan everything behind each number?"], [`Ra đúng nhưng phải so <b>${num(pairs)} cặp</b>, và cùng một số bị xem đi xem lại. Còn nếu đếm cả hai phía thì ra ${sh(both)}` + (String(both) === String(answer) ? "." : ", <b>sai</b>."), `It works but compares <b>${numE(pairs)} pair${es(pairs)}</b>, looking at the same numbers again and again. Counting on both sides would give ${sh(both)}` + (String(both) === String(answer) ? "." : ", which is <b>wrong</b>.")]);
    push(1, ["Ý chính: đi từ phải sang trái", "Key idea: walk from right to left"], ["Chỉ cần nhớ <b>hai con số</b>: bên phải có bao nhiêu số chẵn và bao nhiêu số lẻ.", "Remember only <b>two numbers</b>: how many evens and how many odds lie to the right."]);
    push(2, ["Bên phải chưa có gì", "Nothing on the right yet"], ["Hai bộ đếm đều bằng 0.", "Both counters are 0."], { c: [0, 0], from: n, lines: [0] });
    if (n <= 12) S.forEach((q) => { const v = A[q.i], k = q.o[1 - q.p]; push(2, [`${v} là số ${par(q.p)}: có ${k} số ${par(1 - q.p)} phía sau`, `${v} is ${parE(q.p)}: ${k} ${parE(1 - q.p)} behind`], [`Ghi <b>${k}</b> vào ô ${q.i}. Rồi mới cộng ${v} vào bộ đếm số ${par(q.p)}: ${q.c[q.p]}.`, `Write <b>${k}</b> into slot ${q.i}. Then count ${v} among the ${parE(q.p)}s: ${q.c[q.p]}.`], { i: q.i, from: q.i, c: q.c, rd: 1 - q.p, lines: [1, 2, 3, 4] }); });
    else push(2, ["Quét ngược cả mảng", "Sweep the whole array backwards"], [`${n} số.`, `${n} numbers.`], { c: cnt, from: 0, lines: [1, 2, 3, 4] });
    end([`Trả về <b>${sh(answer)}</b>.`, `Return <b>${sh(answer)}</b>.`], ["Đi một lượt với hai bộ đếm: <b>O(n)</b> thay vì O(n²).", "One pass with two counters: <b>O(n)</b> instead of O(n²)."], ["Câu hỏi về <b>mọi thứ đứng sau</b>? Quét ngược và mang theo một <b>bản tóm tắt nhỏ</b> của phần đã qua.", "A question about <b>everything behind</b>? Sweep backwards and carry a <b>small summary</b> of what you passed."], { from: 0, c: cnt, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    note("l1", ["xanh dương: số chẵn; tím: số lẻ", "blue: even; purple: odd"], { size: 13 });
    cells("a", A, (v, i) => { const c = v % 2 ? "g3" : "g0"; return st.i === i ? c + "#!" : st.ex !== undefined ? (i === st.ex ? c + "#!" : i > st.ex && (v + A[st.ex]) % 2 ? c + "#" : c + "-") : st.c && !st.done && i < st.i ? c + "-" : c; });
    note("l2", ["đáp án", "answer"], { size: 13 });
    cells("r", A.map((_, i) => (st.from !== undefined && i >= st.from ? answer[i] : "")), (v, i) => (v === "" ? "line~" : i === st.i || i === st.ex ? "g2#" : "g2"), { idx: false });
    if (st.c && !st.done) { y += 4; note("l3", ["đã đếm ở bên phải (sau khi thêm số đang xét)", "counted on the right (after adding this number)"], { size: 13 }); chips("c", [[`chẵn: ${st.c[0]}`, `even: ${st.c[0]}`], [`lẻ: ${st.c[1]}`, `odd: ${st.c[1]}`]], (v, i) => (i ? "g3" : "g0") + (st.rd === i ? "!" : ""), { min: 92, h: 34 }); }
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
