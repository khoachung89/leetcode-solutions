const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2094, Finding 3-Digit Even Numbers. There are only 450 even numbers with three digits, so each one is tested against the digits in stock instead of building every arrangement. Viewers play, pause, step or scrub, switch language, change speed and try random sets of 4 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 8, 8, 2]] },
    ex1: { name: ["Không có chữ số chẵn", "No even digit"], input: [[3, 7, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = [r(0, 4) * 2, r(1, 9), r(0, 9)]; return [[...p, p[r(0, 2)]]];
  },
  code: [
    "have = Counter(digits)",
    "result = []",
    "for num in range(100, 1000, 2):",
    "    need = Counter([num // 100, num // 10 % 10, num % 10])",
    "    if all(need[d] <= have[d] for d in need):",
    "        result.append(num)",
    "return result",
  ],

  record([D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const have = Array(10).fill(0); for (const d of D) have[d]++;
    const answer = [], near = [];
    for (let x = 100; x < 1000; x += 2) {
      const need = Array(10).fill(0), ds = [Math.floor(x / 100), Math.floor(x / 10) % 10, x % 10]; ds.forEach((d) => need[d]++);
      const bad = need.findIndex((v, d) => v > have[d]), ok = bad < 0; if (ok) answer.push(x);
      if (ds.every((d) => have[d])) near.push({ x, need, bad, ok, out: [...answer] });
    }
    const E = []; have.forEach((v, d) => { for (let t = 0; t < Math.min(3, v); t++) E.push(d); });
    const seen = new Set(); let raw = 0;
    for (let a = 0; a < E.length; a++) for (let b = 0; b < E.length; b++) for (let c = 0; c < E.length; c++) if (a !== b && b !== c && a !== c && E[a] && E[c] % 2 === 0) { seen.add(E[a] * 100 + E[b] * 10 + E[c]); raw++; }
    if (String([...seen].sort((a, b) => a - b)) !== String(answer)) throw new Error("recorded run differs from all arrangements");
    const n = D.length, k = answer.length, none = { out: [] };
    push(0, ["Ghép số chẵn có ba chữ số", "Build even numbers of three digits"], ["Mỗi chữ số dùng nhiều nhất bằng <b>số lần nó có</b>. Số không được bắt đầu bằng 0, danh sách tăng dần và không trùng.", "Use each digit at most <b>as often as it appears</b>. No leading 0; the list must be rising, without repeats."], none);
    push(0, k ? [`Ghép được ${k} số`, `${k} number${es(k)} can be built`] : ["Không ghép được số nào", "No number can be built"], k ? ["Đều chẵn, đều có đúng ba chữ số.", k === 1 ? "It is even and has exactly three digits." : "All are even and have exactly three digits."] : ["Danh sách trả về là rỗng.", "The returned list is empty."], { out: answer });
    push(1, ["Thử mọi bộ ba vị trí?", "Try every triple of positions?"], [`${n} × ${n - 1} × ${n - 2} = <b>${num(n * (n - 1) * (n - 2))}</b> cách xếp. ${raw > k ? `Số hợp lệ ra ${num(raw)} lần mà chỉ có ${k} số khác nhau: phải <b>lọc trùng</b> rồi sắp xếp.` : "Còn phải lọc trùng rồi sắp xếp."}`, `${n} × ${n - 1} × ${n - 2} = <b>${numE(n * (n - 1) * (n - 2))}</b> arrangements. ${raw > k ? `Valid numbers come up ${numE(raw)} times, yet only ${k} differ${k === 1 ? "s" : ""}: <b>remove repeats</b>, then sort.` : "Then repeats must go and the rest be sorted."}`], none);
    push(1, ["Hỏi ngược: số nào ghép được?", "Turn it around: which numbers can be built?"], ["Chỉ có <b>450 số chẵn</b> từ 100 đến 998. Thử từng số theo thứ tự tăng thì kết quả tự <b>tăng dần và không trùng</b>.", "Only <b>450 even numbers</b> lie between 100 and 998. Testing them in order gives a list that is <b>sorted, with no repeats</b>."], none);
    push(2, ["Đếm các chữ số đang có", "Count the digits in stock"], ["Số nào cần một chữ số <b>không hề có</b> thì trượt ngay. Dưới đây chỉ dừng ở các số còn lại.", "A number that needs a digit we <b>do not have</b> fails at once. Below we stop only at the others."], { ...none, stock: true, lines: [0, 1] });
    const show = near.length > 13 ? near.slice(0, 8) : near;
    show.forEach((q) => push(2, [q.ok ? `${q.x}: ghép được` : `${q.x}: không đủ số ${q.bad}`, q.ok ? `${q.x}: can be built` : `${q.x}: not enough of digit ${q.bad}`], q.ok ? ["Chữ số nào cũng đủ, ghi vào kết quả.", "Every digit is in stock, so add it to the result."] : [`Cần <b>${q.need[q.bad]}</b> chữ số ${q.bad} mà chỉ có ${have[q.bad]}.`, `It needs the digit ${q.bad} <b>${q.need[q.bad]} times</b>, but we have only ${have[q.bad]}.`], { x: q.x, need: q.need, bad: q.bad, ok: q.ok, out: q.out, stock: true, lines: q.ok ? [2, 3, 4, 5] : [2, 3, 4] }));
    if (near.length > show.length) push(2, [`Xét nốt ${near.length - show.length} số còn lại`, `Test the other ${near.length - show.length} in the same way`], [`Tới 998 thì có tất cả <b>${k}</b> số.`, `By 998 there are <b>${k}</b> number${es(k)} in all.`], { out: answer, stock: true, lines: [2, 3, 4, 5] });
    if (!near.length) push(2, ["Cả 450 số đều trượt", "All 450 numbers fail"], [D.every((d) => d % 2) ? "Số chẵn phải tận cùng bằng chữ số chẵn, mà ở đây <b>không có chữ số chẵn</b> nào." : "Số nào cũng cần một chữ số không có.", D.every((d) => d % 2) ? "An even number must end in an even digit, and <b>there is none</b> here." : "Each of them needs a digit we do not have."], { ...none, stock: true, lines: [2, 3, 4] });
    end(k ? [`Có <b>${k}</b> số, từ ${answer[0]} đến ${answer[k - 1]}.`, k === 1 ? `Just <b>1</b> number: ${answer[0]}.` : `<b>${k}</b> numbers, from ${answer[0]} to ${answer[k - 1]}.`] : ["Danh sách <b>rỗng</b>.", "An <b>empty</b> list."], ["Đếm n chữ số rồi luôn thử đúng 450 số: <b>O(n)</b>, bộ nhớ O(1).", "Count n digits, then always test exactly 450 numbers: <b>O(n)</b>, with O(1) memory."], ["Khi số <b>đáp án có thể có</b> ít hơn số cách ghép, hãy liệt kê đáp án rồi kiểm tra từng cái.", "When there are fewer <b>possible answers</b> than arrangements, list the answers and test each one."], { out: answer, lines: [6] });
    return { answer, steps, D, have };
  },

  draw(st, g, { D, have, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    if (!st.stock) { note("l0", ["các chữ số", "the digits"], { size: 13 }); cells("d", D, () => "g0", { idx: false, max: 44, h: 38, size: 20 }); }
    else {
      y += 6;
      table("t", st.need ? [have, st.need.map((v) => v || "")] : [have], (v, i, d) => (i === 0 ? (have[d] ? "g0" : "line~") : d === st.bad ? "red#" : v ? "g1" : "line~"), { top: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], side: [["có", "have"], ["cần", "need"]], sw: 44, max: 40, h: 34 });
      if (st.x) { y += 6; cells("x", [...String(st.x)], () => (st.ok ? "g2#" : "red"), { idx: false, max: 46, h: 42, size: 22 }); }
    }
    y += 6;
    if (st.out.length) { note("l2", ["các số ghép được", "numbers that can be built"], { size: 13 }); chips("o", st.out, (v) => (st.done || v === st.x ? "g2#" : "g2"), { size: 14.5, h: 27, min: 44 }); }
    else if (st.done || st.stock) note("l3", ["kết quả: rỗng", "result: empty"], { size: 14, bold: true, c: st.done ? "g2" : "ink" });
    g.text("floor", 0, y, "");
  },
};
