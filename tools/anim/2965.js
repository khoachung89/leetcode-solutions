const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2965, Find Missing and Repeated Values. Treat the grid as a flat list and count each value from 1 to n². The value counted twice is repeated, the one counted zero times is missing. Viewers play, pause, step or scrub, switch language, change speed and try random grids of size 2 or 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[9, 1, 7], [8, 9, 2], [3, 4, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3], [2, 2]]] },
    ex1: { name: ["Lưới 4 × 4", "A 4 × 4 grid"], input: [[[2, 3, 4, 5], [6, 7, 8, 9], [10, 11, 12, 13], [14, 15, 16, 16]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 3), P = arr(n * n, (i) => i + 1); for (let i = P.length - 1; i > 0; i--) { const j = r(0, i); [P[i], P[j]] = [P[j], P[i]]; } P[0] = P[1]; const k = r(0, P.length - 1); [P[0], P[k]] = [P[k], P[0]]; return [arr(n, (i) => P.slice(i * n, i * n + n))];
  },
  code: [
    "seen = [0] * (n2 + 1)",
    "for row in grid:",
    "    for v in row:",
    "        seen[v] += 1",
    "for v in range(1, n2 + 1):",
    "    if seen[v] == 2: repeated = v",
    "    elif seen[v] == 0: missing = v",
    "return [repeated, missing]",
  ],

  record([G]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, m = n * n, F = G.flat(), S = [...F].sort((a, b) => a - b), rep = S.find((v, i) => i && S[i - 1] === v), mis = m * (m + 1) / 2 - (F.reduce((a, v) => a + v, 0) - rep), d = rep - mis, ps = []; for (let b = 1; b <= m; b++) if (b + d >= 1 && b + d <= m) ps.push([b + d, b]);
    const D = d < 0 ? "−" + -d : String(d);
    push(0, ["Một số lặp, một số thiếu", "One number twice, one missing"], [`Lưới ${n} × ${n} đáng lẽ có mỗi số từ 1 đến ${m} <b>đúng một lần</b>. Tìm số bị lặp và số bị thiếu.`, `The ${n} × ${n} grid should hold each number from 1 to ${m} <b>exactly once</b>. Find the repeated one and the missing one.`], {});
    push(0, [`Đáp án: [${rep}, ${mis}]`, `The answer: [${rep}, ${mis}]`], [`Số <b>${rep}</b> có hai lần, số <b>${mis}</b> không có.`, `<b>${rep}</b> appears twice and <b>${mis}</b> is not there.`], { show: true });
    push(1, ["Lấy tổng thật trừ tổng đúng?", "Subtract the expected sum?"], [`Được ${D}, tức là số lặp trừ số thiếu. Nhưng ` + (ps.length > 1 ? `<b>nhiều cặp</b> cùng hiệu đó: ${ps.slice(0, 3).map((p) => p.join(" và ")).join("; ")}${ps.length > 3 ? "…" : "."}` : "thường có <b>nhiều cặp</b> cùng hiệu."), `That gives ${D}, the repeated number minus the missing one. But ` + (ps.length > 1 ? `<b>several pairs</b> differ by that: ${ps.slice(0, 3).map((p) => p.join(" and ")).join("; ")}${ps.length > 3 ? "…" : "."}` : "usually <b>several pairs</b> share a difference.")], {});
    push(1, ["Mỗi số một ô đếm", "One counter for each number"], [`Tìm từng số trong cả lưới thì mất O(n⁴). Các số chỉ từ 1 đến ${m}, nên <b>dùng chính số đó làm chỉ số</b>.`, `Searching the grid for every number is O(n⁴). The values only run from 1 to ${m}, so <b>use each value as an index</b>.`], {});
    const C = Array(m + 1).fill(0); push(2, [`${m} ô đếm, đều bằng 0`, `${m} counters, all 0`], ["Thứ tự trong lưới không quan trọng, cứ đi hết từng ô.", "The order in the grid does not matter; just visit every cell."], { C: [...C], k: 0, lines: [0] });
    if (n <= 3) F.forEach((v, i) => { C[v]++; push(2, C[v] === 2 ? [`${v} lần thứ hai!`, `${v} for the second time!`] : [`Gặp ${v}: đếm 1`, `${v}: count 1`], C[v] === 2 ? ["Ô đếm lên <b>2</b>: đây là số lặp.", "Its counter reaches <b>2</b>: this is the repeated number."] : ["Lần đầu gặp.", "The first time we see it."], { C: [...C], k: i + 1, now: [v], at: i, lines: [1, 2, 3] }); });
    else G.forEach((R, i) => { R.forEach((v) => C[v]++); const two = R.find((v) => C[v] === 2); push(2, [`Hàng ${i + 1}`, `Row ${i + 1}`], two ? [`Có số ${two} được đếm <b>2</b> lần.`, `The number ${two} is counted <b>twice</b>.`] : ["Mỗi số thêm 1 vào ô của nó.", "Each number adds 1 to its own counter."], { C: [...C], k: (i + 1) * n, now: [...new Set(R)], at: i * n, len: n, lines: [1, 2, 3] }); });
    const a = C.indexOf(2), b = C.indexOf(0, 1); push(2, [`Xem lại bảng: ${a} có 2, ${b} có 0`, `Read the counters: ${a} has 2, ${b} has 0`], ["Mọi ô khác đều bằng 1.", "Every other counter is 1."], { C: [...C], k: m, fin: true, lines: [4, 5, 6] });
    const answer = [a, b]; if (a !== rep || b !== mis) throw new Error("wrong pair");
    end([`Lặp <b>${a}</b>, thiếu <b>${b}</b>.`, `<b>${a}</b> is repeated, <b>${b}</b> is missing.`], ["Đi qua n² ô một lần: <b>O(n²)</b> thời gian và bộ nhớ.", "The n² cells are visited once: <b>O(n²)</b> time and memory."], ["Giá trị nằm gọn trong 1…m? <b>Mảng đếm</b> thay cho bảng băm. Bài 645 là bản một chiều.", "Values packed into 1…m? A <b>counting array</b> replaces the hash table. Problem 645 is the flat version."], { C: [...C], k: m, fin: true, lines: [7] });
    return { answer, steps, G, n, m };
  },

  draw(st, g, { G, n, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const [a, b] = answer, len = st.len || 1;
    table("t", G, (v, i, j) => { const q = i * n + j; return (st.show || st.fin) && v === a ? "red#" : st.at !== undefined && q >= st.at && q < st.at + len ? (st.C[v] === 2 ? "red#" : "g1#") : q < st.k ? "soft" : "g0"; }, { max: 46, h: 38 });
    if (st.C) { y += 4; const per = m > 9 ? 8 : m; for (let s = 1; s <= m; s += per) { const V = Array.from({ length: Math.min(per, m - s + 1) }, (_, i) => s + i); table("c" + s, [V, V.map((v) => st.C[v])], (_, i, j) => { const v = s + j, c = st.C[v], on = st.now && st.now.includes(v); return !i ? "line" : c === 2 ? "red#" : st.fin && !c ? "g3#" : on ? "g1#" : c ? "g2" : "line"; }, { side: [["số", "value"], ["đếm", "count"]], sw: 48, max: 40, h: 30, size: 16 }); } }
    if (st.fin) note("k", ["đỏ: lặp hai lần, tím: thiếu", "red: repeated, purple: missing"], { size: 13.5 });
    if (st.done) ans(`[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
