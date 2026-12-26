const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2928, Distribute Candies Among Children I. Count every split with no limit, subtract those where a child gets too many, then add back what was subtracted twice. Viewers play, pause, step or scrub, switch language, change speed and try random cases of 3 to 8 candies.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 2] },
    ex1: { name: ["Giới hạn không cản gì", "The limit never bites"], input: [3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 8); return [n, r(Math.max(1, Math.floor(n / 3)), Math.min(n, 5))];
  },
  code: [
    "def ways(m):",
    "    return (m + 2) * (m + 1) // 2 if m >= 0 else 0",
    "over = limit + 1",
    "total = ways(n)",
    "total -= 3 * ways(n - over)",
    "total += 3 * ways(n - 2 * over)",
    "total -= ways(n - 3 * over)",
    "return total",
  ],

  record([n, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = (m) => (m >= 0 ? (m + 2) * (m + 1) / 2 : 0), o = L + 1, a0 = w(n), a1 = w(n - o), a2 = w(n - 2 * o), a3 = w(n - 3 * o), answer = a0 - 3 * a1 + 3 * a2 - a3; let plain = 0, ex = null; for (let a = 0; a <= Math.min(n, L); a++) for (let b = 0; b <= L; b++) { const c = n - a - b; if (c >= 0 && c <= L) { plain++; ex = ex || [a, b, c]; } } if (plain !== answer) throw new Error("formula differs from counting");
    const f = (x) => num(x), F = (x) => numE(x), rough = a0 - 3 * a1, cd = (x) => (x === 1 ? "candy" : "candies"), wy = (x) => (x === 1 ? "way" : "ways");
    push(0, [`Chia ${f(n)} viên cho 3 bé, mỗi bé tối đa ${f(L)}`, `Give ${F(n)} ${cd(n)} to 3 children, ${F(L)} each at most`], ["Mỗi ô là một cách chia: <b>hàng</b> là số kẹo của bé A, <b>cột</b> là của bé B, <b>số trong ô</b> là phần còn lại cho bé C.", "Each cell is one split: the <b>row</b> is child A's share, the <b>column</b> is child B's, and the <b>number inside</b> is what is left for child C."], { s: -1 });
    push(0, [`Có ${f(answer)} cách hợp lệ`, `There ${answer === 1 ? "is" : "are"} ${F(answer)} valid ${wy(answer)}`], ex ? [`Các ô xanh không có bé nào quá ${f(L)}. Ví dụ A = ${ex[0]}, B = ${ex[1]}, C = ${ex[2]}.`, `In the green cells nobody has more than ${F(L)}. For example A = ${ex[0]}, B = ${ex[1]}, C = ${ex[2]}.`] : ["Ba bé cùng nhận tối đa vẫn còn thừa kẹo.", "Even with full shares some candies are left over."], { s: 9 });
    push(1, ["Đi qua từng ô mà đếm?", "Count the cells one by one?"], [`Ở đây có ${f(a0)} ô, đếm được. Nhưng số ô tăng theo <b>n²</b>: một triệu viên kẹo là khoảng 500 tỷ ô.`, `Here there are ${F(a0)} cells, easy enough. But they grow as <b>n²</b>: a million candies make about 500 billion cells.`], { s: -1 });
    push(1, a2 ? [`Trừ thẳng 3 lần: ra ${f(rough)}, sai`, `Just subtracting 3 times gives ${F(rough)}, wrong`] : ["Trừ những cách có bé nhận quá", "Subtract the splits with too many"], a2 ? [`${f(a0)} − 3 × ${f(a1)} = <b>${f(rough)}</b>. Cách chia có <b>hai bé cùng quá</b> đã bị trừ hai lần (ô đỏ), phải cộng bù lại.`, `${F(a0)} − 3 × ${F(a1)} = <b>${F(rough)}</b>. A split where <b>two children</b> have too many was subtracted twice (red cells), so it must be added back.`] : [`Muốn A nhận quá ${f(L)}: đưa trước cho A ${f(o)} viên rồi chia phần còn lại tự do. Trùng nhau thì cộng bù.`, `To force A above ${F(L)}, give A ${F(o)} first and split the rest freely. Add back any overlap.`], a2 ? { s: 4 } : { s: -1 });
    let t = a0; push(2, [`Chưa tính giới hạn: ${f(a0)} cách`, `Ignoring the limit: ${F(a0)} ${wy(a0)}`], [`Xếp ${f(n)} viên và 2 vạch ngăn thành hàng: ${f(n + 2)} × ${f(n + 1)} / 2 = <b>${f(a0)}</b>.`, `Line up ${F(n)} ${cd(n)} and 2 dividers: ${F(n + 2)} × ${F(n + 1)} / 2 = <b>${F(a0)}</b>.`], { s: 1, t, lines: [0, 1, 2, 3] });
    ["A", "B", "C"].forEach((x, i) => { t -= a1; push(2, [a1 ? `Bé ${x} nhận quá ${f(L)}: trừ ${f(a1)}` : `Bé ${x} không thể nhận quá ${f(L)}`, a1 ? `Child ${x} above ${F(L)}: subtract ${F(a1)}` : `Child ${x} cannot go above ${F(L)}`], a1 ? [`Đưa trước cho ${x} ${f(o)} viên, chia tự do ${f(n - o)} viên còn lại: ${f(a1)} cách. Còn <b>${f(t)}</b>.`, `Give ${x} ${F(o)} first and split the other ${F(n - o)} freely: ${F(a1)} ${wy(a1)}. That leaves <b>${F(t)}</b>.`] : [`Chỉ có ${f(n)} viên, không đủ để đưa trước ${f(o)} viên. Trừ 0.`, `There are only ${F(n)} ${cd(n)}, not enough to give ${F(o)} first. Subtract 0.`], { s: 2 + i, t, lines: [4] }); });
    t += 3 * a2; push(2, [a2 ? `Hai bé cùng quá: cộng lại 3 × ${f(a2)}` : "Không có hai bé nào cùng quá", a2 ? `Two children above: add back 3 × ${F(a2)}` : "No two children can both go above"], a2 ? [`Mỗi cặp bé có ${f(a2)} cách bị trừ hai lần. ${f(t - 3 * a2)} + ${f(3 * a2)} = <b>${f(t)}</b>.`, `For each pair, ${F(a2)} ${wy(a2)} had been subtracted twice. ${F(t - 3 * a2)} + ${F(3 * a2)} = <b>${F(t)}</b>.`] : [`Cần 2 × ${f(o)} = ${f(2 * o)} viên mà chỉ có ${f(n)}. Không phải cộng bù.`, `That takes 2 × ${F(o)} = ${F(2 * o)} candies and there ${n === 1 ? "is" : "are"} only ${F(n)}. Nothing to add back.`], { s: 5, t, lines: [5] });
    t -= a3; push(2, [a3 ? `Cả ba cùng quá: trừ ${f(a3)}` : "Cả ba cùng quá: không thể", a3 ? `All three above: subtract ${F(a3)}` : "All three above: impossible"], [a3 ? `Các cách này vừa được cộng lại dư một lần. Còn <b>${f(t)}</b>.` : `Cần tới ${f(3 * o)} viên. Kết quả giữ nguyên: <b>${f(t)}</b>.`, a3 ? `These had just been added back once too often. That leaves <b>${F(t)}</b>.` : `That takes ${F(3 * o)} candies. The count stays at <b>${F(t)}</b>.`], { s: 6, t, lines: [6] });
    end([`${f(a0)} − 3 × ${f(a1)} + 3 × ${f(a2)} − ${f(a3)} = <b>${f(answer)}</b>.`, `${F(a0)} − 3 × ${F(a1)} + 3 × ${F(a2)} − ${F(a3)} = <b>${F(answer)}</b>.`], ["Chỉ vài phép tính, n lớn bao nhiêu cũng vậy: <b>O(1)</b>. Giải được luôn bài 2929.", "Just a few calculations, whatever n is: <b>O(1)</b>. It also solves problem 2929."], ["Đếm có giới hạn trên? <b>Bỏ giới hạn</b>, trừ phần vượt, rồi cộng bù phần trừ trùng. Đó là <b>bao hàm – loại trừ</b>.", "Counting with an upper limit? <b>Drop the limit</b>, subtract what breaks it, then add back the overlap. That is <b>inclusion–exclusion</b>."], { s: 9, lines: [7] });
    return { answer, steps, n, L };
  },

  draw(st, g, { n, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 10) note("big", ["(quá nhiều cách chia để vẽ)", "(too many splits to draw)"]);
    else { note("h", ["hàng: A, cột: B, trong ô: C", "row: A, column: B, inside: C"], { size: 13.5, c: "soft" }); y += 4;
    const N = Array.from({ length: n + 1 }, (_, i) => i), s = st.s, net = (a, b) => { const v = [a > L, b > L, n - a - b > L], q = v.filter(Boolean).length; return s === 9 ? (q ? 0 : 1) : 1 - v.slice(0, Math.max(0, Math.min(3, s - 1))).filter(Boolean).length + (s >= 5 ? q * (q - 1) / 2 : 0) - (s >= 6 && q === 3 ? 1 : 0); };
    table("t", N.map((a) => N.map((b) => (a + b <= n ? n - a - b : null))), (v, a, b) => { if (s < 0) return "g0"; const k = net(a, b); return k > 0 ? (s === 9 ? "g2#" : "g2") : k < 0 ? "red#" : "line-"; }, { top: N, side: N, sw: 24, max: 34, h: 30, size: 15 }); 
    if (s >= 1 && s < 9) { y += 2; note("lg", s >= 3 && N.some((a) => N.some((b) => a + b <= n && net(a, b) < 0)) ? ["xanh: đang tính, mờ: đã trừ, đỏ: trừ quá tay", "green: counted, faint: removed, red: removed too often"] : ["xanh: đang tính, mờ: đã trừ", "green: counted, faint: removed"], { size: 13, c: "soft" }); } }
    if (st.t !== undefined) note("n", [`đang có: ${String(st.t).replace("-", "−")}`, `count so far: ${String(st.t).replace("-", "−")}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
