const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2593, Find Score of an Array After Marking All Elements. Marking only removes candidates and never changes a value, so the order of picking is known in advance: sort the positions by value, then by index. Go down that list, skip the marked ones. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 3, 1, 5, 3, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 4, 5, 2]] },
    ex1: { name: ["Tất cả bằng nhau", "All equal"], input: [[4, 4, 4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => r(1, 7))];
  },
  code: [
    ["thứ tự = các vị trí sắp theo (giá trị,   vị trí)", "order = positions sorted by (value,   position)"],
    ["điểm = 0", "score = 0"],
    ["với mỗi i trong thứ tự:", "for each i in the order:"],
    ["    i đã bị đánh dấu:   bỏ qua", "    i is marked:   skip it"],
    ["    điểm += A[i]", "    score += A[i]"],
    ["    đánh dấu i − 1,   i   và   i + 1", "    mark i − 1,   i   and   i + 1"],
    ["trả về điểm", "return score"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => v < 1000), od = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), mk = Array(n).fill(0), T = [], ch = []; let answer = 0; for (const i of od) { const skip = !!mk[i], nw = []; if (!skip) { answer += A[i]; ch.push(i); for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < n && !mk[j]) { mk[j] = j === i ? 2 : 1; nw.push(j); } } if (sm) T.push({ i, skip, nw, mk: [...mk], tot: answer }); }
    let L2 = 0; for (let i = 0; i < n; i += 2) L2 += A[i];
    push(0, ["Lấy số nhỏ nhất, xoá hai bên", "Take the smallest, mark both sides"], ["Lặp lại: chọn số <b>nhỏ nhất chưa bị đánh dấu</b> (bằng nhau thì lấy bên trái), cộng điểm, rồi đánh dấu nó và <b>hai số kề</b>.", "Repeat: pick the <b>smallest unmarked</b> number (leftmost on ties), add it, then mark it and <b>its two neighbours</b>."], {});
    push(0, [`Điểm là ${num(answer)}`, `The score is ${numE(answer)}`], ["Ô xanh lá là các số được cộng.", "Green cells are the ones added."], { mk: sm ? [...mk] : null });
    push(1, ["Mỗi lượt tìm lại số nhỏ nhất?", "Search for the smallest each time?"], ["Mỗi lượt duyệt cả mảng, có tới n/2 lượt: <b>O(n²)</b>.", "Each round scans the array, up to n/2 rounds: <b>O(n²)</b>."], {});
    push(2, ["Thứ tự chọn đã biết trước", "The order is known beforehand"], ["Đánh dấu chỉ <b>loại bớt</b> số, không đổi giá trị nào. Sắp xếp <b>một lần</b> là đủ.", "Marking only <b>removes</b> numbers; no value changes. Sorting <b>once</b> is enough."], { mk: sm ? mk.map(() => 0) : null, q: -1, lines: [0, 1] });
    T.forEach((t, q) => push(2, t.skip ? [`Số ${A[t.i]} ở vị trí ${t.i}: đã đánh dấu`, `${A[t.i]} at position ${t.i}: marked`] : [`Lấy ${A[t.i]} ở vị trí ${t.i}: điểm ${t.tot}`, `Take ${A[t.i]} at position ${t.i}: score ${t.tot}`], t.skip ? ["Bỏ qua, sang số tiếp theo.", "Skip it and go on."] : t.nw.length > 1 ? [`Đánh dấu thêm vị trí ${t.nw.filter((j) => j !== t.i).join(" và ")}.`, `Also mark position${es(t.nw.length - 1)} ${t.nw.filter((j) => j !== t.i).join(" and ")}.`] : ["Hai bên không còn gì để đánh dấu.", "Nothing left to mark beside it."], { ...t, q, lines: t.skip ? [2, 3] : [2, 4, 5] })); if (!T.length) push(2, ["Đi theo thứ tự đã sắp", "Follow the sorted order"], ["Gặp số đã đánh dấu thì bỏ qua.", "Skip the marked ones."], { lines: [2, 3, 4, 5] });
    end([`Tổng điểm: <b>${num(answer)}</b>.`, `The score: <b>${numE(answer)}</b>.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting is the main cost: <b>O(n log n)</b>."], ["Thứ tự không đổi khi chạy? <b>Sắp xếp trước</b>, khỏi cần tìm lại.", "The order never changes? <b>Sort up front</b>, no more searching."], { mk: sm ? [...mk] : null, q: 99, lines: [6] });
    return { answer, steps, A, sm, od, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, sm, od, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { cells("a", A, (_, i) => (!st.mk ? "" : i === st.i ? (st.skip ? "red!" : "g2!") : (st.nw || []).includes(i) ? "g1!" : st.mk[i] === 2 ? "g2" : st.mk[i] ? "-" : ""), { max: 44 }); if (st.q != null) { note("n", ["các vị trí theo thứ tự chọn:", "positions in picking order:"], { size: 12.5 }); table("o", [od.map((i) => A[i]), od], (v, r0, j) => (j === st.q ? (st.skip ? "red!" : "g2!") : j < st.q ? (st.done && st.mk[od[j]] === 2 ? "g2" : "-") : r0 ? "" : "g0"), { side: [["số", "value"], ["vị trí", "position"]].map((q) => g.t(q)), sw: 54, max: 40, h: 28, size: 14 }); } if (st.tot != null) chips("z", [[`điểm: ${st.tot}`, `score: ${st.tot}`]], () => (st.skip ? "g2" : "g2!"), { size: 13 }); }
    if (st.done) ans([`${out} điểm`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
