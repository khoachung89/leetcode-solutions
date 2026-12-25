const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3551, Minimum Swaps to Sort by Digit Sum. The values differ, so every number has one exact place. Following who sits in whose place gives separate cycles, and a cycle of length L takes L − 1 swaps. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of distinct numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[43, 12, 30, 7, 21, 50, 11]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[18, 43, 34, 16]] },
    ex1: { name: ["Đã đúng thứ tự", "Already in order"], input: [[22, 14, 33, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 8), S = new Set(); while (S.size < n) S.add(r(1, 99)); return [[...S]];
  },
  code: [
    ["đích = các vị trí sắp theo (tổng chữ số, giá trị)", "order = positions sorted by (digit sum, value)"],
    ["đáp án = 0", "answer = 0"],
    ["với mỗi vị trí chưa thăm:   đi theo j → đích[j] tới khi quay về", "for each unvisited position:   follow j → order[j] until it returns"],
    ["    đáp án += (độ dài chu trình) − 1", "    answer += (length of the cycle) − 1"],
    ["return đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ds = (x) => { let s = 0; for (; x; x = Math.floor(x / 10)) s += x % 10; return s; }, sd = A.map(ds), od = [...A.keys()].sort((a, b) => sd[a] - sd[b] || A[a] - A[b]), cy = Array(n).fill(-1), C = []; for (let s = 0; s < n; s++) { if (cy[s] >= 0) continue; const c = []; let j = s; while (cy[j] < 0) { cy[j] = C.length; c.push(j); j = od[j]; } C.push(c); } const answer = n - C.length, tg = od.map((i) => A[i]), bad = A.filter((v, i) => v !== tg[i]).length, k = C.filter((c) => c.length > 1).length;
    push(0, ["Sắp theo tổng chữ số", "Sort by digit sum"], ["Tổng bằng nhau thì so chính giá trị. Mỗi lần được <b>đổi chỗ hai số bất kỳ</b>.", "Ties compare the values. Each move <b>swaps any two</b> numbers."], { a: A });
    push(0, answer ? [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} swap${es(answer)}`] : ["Mảng đã đúng thứ tự", "Already in order"], [`Có ${num(bad)} số đang đứng sai chỗ.`, `${numE(bad)} number${es(bad)} ${bad === 1 ? "is" : "are"} out of place.`], { a: A, tg: true });
    push(1, ["Số sai chỗ chia hai?", "Half of the misplaced ones?"], [bad && Math.ceil(bad / 2) !== answer ? `${bad} / 2 làm tròn lên là ${Math.ceil(bad / 2)}, <b>không phải ${answer}</b>. Không phải lần đổi nào cũng đưa cả hai về đúng chỗ.` : "Không phải lần đổi nào cũng đưa <b>cả hai</b> số về đúng chỗ.", bad && Math.ceil(bad / 2) !== answer ? `${bad} / 2 rounded up is ${Math.ceil(bad / 2)}, <b>not ${answer}</b>. Not every swap puts both numbers in place.` : "Not every swap puts <b>both</b> numbers in place."], { a: A, tg: true });
    push(1, ["Tìm qua mọi trạng thái?", "Search all arrangements?"], ["Có <b>n!</b> cách sắp xếp.", "There are <b>n!</b> arrangements."], { a: A });
    push(2, ["Mỗi số có đúng một chỗ", "Every number has one place"], ["Các giá trị khác nhau nên thứ tự đích là <b>duy nhất</b>. Nối mỗi số tới chỗ của nó.", "The values differ, so the target is <b>unique</b>. Connect each number to its place."], { a: A, tg: true, ln: -1, lines: [0] });
    let sw = 0; const a = [...A]; if (n <= 12) C.forEach((c, i) => { if (c.length === 1) return; push(2, [`Chu trình ${c.length} số`, `A cycle of ${c.length}`], [`${c.map((j) => A[j]).join(", ")} chiếm chỗ của nhau. Cần ${c.length} − 1 = <b>${c.length - 1}</b> lần đổi.`, `${c.map((j) => A[j]).join(", ")} sit in each other's places. It takes ${c.length} − 1 = <b>${c.length - 1}</b>.`], { a: [...a], tg: true, ln: i, sw, lines: [2, 3] }); for (let h = 0; h < c.length - 1 && c.length <= 5; h++) { const x = c[h], z = c[h + 1]; [a[x], a[z]] = [a[z], a[x]]; sw++; push(2, [`Đổi ${a[z]} với ${a[x]}`, `Swap ${a[z]} and ${a[x]}`], h === c.length - 2 ? ["Lần cuối đưa <b>cả hai</b> về đúng chỗ.", "The last one puts <b>both</b> in place."] : [`<b>${a[x]}</b> về đúng chỗ.`, `<b>${a[x]}</b> is in place.`], { a: [...a], tg: true, s: [x, z], sw, lines: [3] }); } if (c.length > 5) { c.forEach((j) => { a[j] = tg[j]; }); sw += c.length - 1; } });
    if (!answer) push(2, ["Không có chu trình nào dài hơn 1", "No cycle longer than 1"], ["Mọi số đã đứng đúng chỗ.", "Every number is already in place."], { a: A, tg: true, sw: 0, lines: [2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> lần đổi.`, `At least <b>${numE(answer)}</b> swap${es(answer)}.`], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Đổi chỗ bất kỳ ít nhất? Đếm <b>chu trình</b>: n trừ số chu trình.", "Fewest arbitrary swaps? Count <b>cycles</b>: n minus the number of cycles."], { a: n <= 12 ? tg : A, tg: true, lines: [4] });
    return { answer, steps, n, sd, tg, cy, C, A };
  },

  draw(st, g, { n, sd, tg, cy, C, A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const mc = Math.min(52, (W - 10) / n), sm = (v) => sd[A.indexOf(v)], co = ["g0", "g1", "g3", "g4"], mv = C.map((c, i) => (c.length > 1 ? i : -1)).filter((i) => i >= 0), cc = (i) => co[mv.indexOf(cy[i]) % 4], big = Math.max(...A) > 999; if (st.s) y += 24; const at = y + 2, q = cells("a", st.a, (v, i) => (!st.tg ? "" : v === tg[i] ? "g2" + (st.s && st.s.includes(i) ? "!" : "") : st.ln != null ? cc(i) + (st.ln === cy[i] ? "!" : st.ln >= 0 ? "-" : "") : "g1" + (st.s && st.s.includes(i) ? "!" : "")), { max: mc, h: 42, size: big ? 7 : 17, idx: false }); if (st.s) { const [x, z] = [...st.s].sort((a, b) => a - b); g.line("sw", q.X(x), at, q.X(z), at, { c: "g2", w: 3, arrow: true, bend: 16, layer: 2 }); } st.a.forEach((v, i) => g.text("d" + i, q.X(i), y + 2, sm(v), { size: 13 })); y += 12; note("dn", ["bên dưới: tổng chữ số", "below: digit sum"], { size: 13 });
    if (st.tg) { const top = y + 2; if (st.ln != null) { y += 54; } const b = cells("t", tg, (v, i) => (st.a[i] === v ? "g2" : "") + "-", { max: mc, h: 36, size: big ? 7 : 16, idx: false }); note("tn", ["thứ tự cần có", "the target order"], { size: 13 }); if (st.ln != null) st.a.forEach((v, i) => { const j = tg.indexOf(v); g.line("l" + i, q.X(i), top, b.X(j), b.y - 20, { c: i === j ? "g2" : cc(i), w: st.ln === cy[i] ? 4 : 2, arrow: true, dim: st.ln >= 0 && st.ln !== cy[i] }); }); }
    if (st.sw != null && !st.done) chips("z", [[`đã đổi: ${st.sw}`, `swaps: ${st.sw}`]], () => "g4"); }
    if (st.done) ans([`${answer} lần đổi`, `${answer} swap${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
