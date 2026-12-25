const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2598, Smallest Missing Non-negative Integer After Operations. Adding or subtracting the fixed value never changes the remainder, so a number is just a ticket for its remainder column. Build 0, 1, 2, … and use up one ticket from column m mod value each time, until a column is empty. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a value up to 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, -3, 7, 5, 6, 8, 10], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -10, 7, 13, 6, 8], 5] },
    ex1: { name: ["Không có số nào thành 0", "Nothing can become 0"], input: [[2, 2, 2], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(-9, 15)), r(1, 5)];
  },
  code: [
    ["đếm[r] = có bao nhiêu số chia cho v dư r          (số âm cũng quy về 0 … v − 1)", "count[r] = how many numbers leave remainder r          (negatives too, in 0 … v − 1)"],
    ["m = 0", "m = 0"],
    ["chừng nào đếm[m mod v] > 0:", "while count[m mod v] > 0:"],
    ["    dùng một số để tạo ra m:     đếm[m mod v] −= 1", "    spend one number to make m:     count[m mod v] −= 1"],
    ["    m += 1", "    m += 1"],
    ["trả về m", "return m"],
  ],

  record([A, v]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, rm = (x) => ((x % v) + v) % v, C = Array(v).fill(0), sm = n <= 11 && v <= 7 && A.every((x) => Math.abs(x) < 100), L = sm ? Array.from({ length: v }, () => []) : null; A.forEach((x) => { C[rm(x)]++; if (sm) L[rm(x)].push(x); }); const u = Array(v).fill(0), T = []; let m = 0; while (u[m % v] < C[m % v]) { u[m % v]++; if (sm) T.push({ m, r: m % v, u: [...u], x: L[m % v][u[m % v] - 1] }); m++; } const answer = m, z = m % v;
    push(0, ["Số nhỏ nhất bị thiếu, càng lớn càng tốt", "Make the first missing number large"], [`Được cộng hoặc trừ <b>${num(v)}</b> vào mỗi số bao nhiêu lần tuỳ ý. Muốn có đủ 0, 1, 2, … càng xa càng tốt.`, `Any number may gain or lose <b>${numE(v)}</b> as often as we like. Cover 0, 1, 2, … as far as possible.`], {});
    push(0, [`Thiếu sớm nhất là ${num(answer)}`, `The first missing one is ${numE(answer)}`], answer ? [`Có thể tạo đủ <b>0 … ${num(answer - 1)}</b>.`, `<b>0 … ${numE(answer - 1)}</b> can all be made.`] : ["Không số nào biến thành 0 được.", "Nothing can be turned into 0."], { u: sm ? [...u] : null, mm: m, fin: true });
    push(1, ["Thử mọi cách biến đổi?", "Try all the changes?"], ["Mỗi số có <b>vô số</b> giá trị có thể thành. Cần tìm thứ không đổi.", "Each number has <b>endless</b> possible values. Look for what never changes."], {});
    push(2, ["Số dư không bao giờ đổi", "The remainder never changes"], [`Cộng trừ ${num(v)} thì số dư khi chia cho ${num(v)} giữ nguyên. Xếp các số vào <b>cột theo số dư</b>.`, `Adding or subtracting ${numE(v)} keeps the remainder mod ${numE(v)}. Put numbers in <b>columns by remainder</b>.`], { u: C.map(() => 0).slice(0, 7), mm: 0, lines: [0, 1] });
    T.forEach((t) => push(2, [`Tạo ${t.m}: lấy từ cột ${t.r}`, `Make ${t.m}: from column ${t.r}`], t.x === t.m ? [`${num(t.x)} đã là ${t.m}, không cần đổi.`, `${numE(t.x)} is already ${t.m}.`] : [`${num(t.x)} ${t.x < t.m ? "+" : "−"} ${v} × ${Math.abs(t.m - t.x) / v} = <b>${t.m}</b>.`, `${numE(t.x)} ${t.x < t.m ? "+" : "−"} ${v} × ${Math.abs(t.m - t.x) / v} = <b>${t.m}</b>.`], { u: t.u, mm: t.m + 1, cur: t.r, now: t.m, lines: [2, 3, 4] })); if (sm) push(2, [`Cần ${m}: cột ${z} đã hết`, `Need ${m}: column ${z} is empty`], ["Các cột khác còn số cũng <b>không thay được</b>.", "Leftovers in other columns <b>cannot help</b>."], { u: [...u], mm: m, stop: z, lines: [2, 5] }); else push(2, ["Lấy lần lượt từng cột", "Take from each column in turn"], ["Dừng khi cột cần dùng đã hết.", "Stop when the needed column is empty."], { lines: [2, 3, 4, 5] });
    end([`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], ["Đếm rồi dùng mỗi số nhiều nhất một lần: <b>O(n + v)</b>.", "Count, then use each number at most once: <b>O(n + v)</b>."], ["Biến đổi tuỳ ý? Tìm <b>thứ không đổi</b>, ở đây là số dư.", "Free moves? Find <b>what stays fixed</b>, here the remainder."], { u: sm ? [...u] : null, mm: m, fin: true, lines: [5] });
    return { answer, steps, A, v, L, sm, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, v, L, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const f = (x) => String(x).replace("-", "−"); if (!st.u) { chips("a", A.map(f), () => "g0", { size: 15, h: 30, min: 34 }); } else { const hh = Math.max(1, ...L.map((q) => q.length)), rows = Array.from({ length: hh }, (_, i) => L.map((q) => (q[i] == null ? null : f(q[i])))); note("h", ["số dư của mỗi cột:", "remainder of each column:"], { size: 12.5 }); table("t", rows, (x, i, j) => (i < st.u[j] ? (j === st.cur && i === st.u[j] - 1 ? "g1!" : "-") : "g0"), { top: L.map((_, j) => String(j)), max: 48, h: 29, size: 14.5 }); const m = Math.max(answer + 1, 1), Z = Array.from({ length: m }, (_, i) => i); note("mn", ["các số đã tạo được:", "numbers made so far:"], { size: 12.5 }); chips("m", Z, (i) => (i < st.mm ? (i === st.now ? "g2!" : "g2") : (st.stop != null || st.fin) && i === answer ? "red!" : "~"), { size: 14, h: 27, min: 28 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
