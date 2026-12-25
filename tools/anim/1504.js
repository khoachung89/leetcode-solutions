const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1504, Count Submatrices With All Ones. Count each rectangle at its bottom-right corner. Columns back to the nearest shorter one share the current height; everything beyond that shorter column was already counted at that column. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 0], [1, 0, 1, 1], [1, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0, 1], [1, 1, 0], [1, 1, 0]]] },
    ex1: { name: ["Toàn số 1", "All ones"], input: [[[1, 1], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 4); return [arr(m, () => arr(n, () => (r(0, 3) ? 1 : 0)))];
  },
  code: [
    ["với mỗi hàng đáy:", "for each bottom row:"],
    ["    cao[j] = số ô 1 liền nhau từ hàng này trở lên ở cột j", "    high[j] = 1s in a row going up from this row in column j"],
    ["    với mỗi cột j:", "    for each column j:"],
    ["        p = cột gần nhất bên trái thấp hơn cột j          (dùng ngăn xếp)", "        p = the nearest column on the left lower than j          (with a stack)"],
    ["        đếm[j] = đếm[p] + cao[j] × (j − p)", "        count[j] = count[p] + high[j] × (j − p)"],
    ["        tổng + đếm[j]", "        total + count[j]"],
    ["trả về tổng", "return total"],
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, H = Array(n).fill(0), sm = m <= 5 && n <= 5, R = []; let answer = 0; M.forEach((w, i) => { const C = Array(n).fill(0), S = [], ps = []; let sum = 0; for (let j = 0; j < n; j++) { H[j] = w[j] ? H[j] + 1 : 0; while (S.length && H[S[S.length - 1]] >= H[j]) S.pop(); const p = S.length ? S[S.length - 1] : -1; C[j] = (p >= 0 ? C[p] : 0) + H[j] * (j - p); S.push(j); ps.push(p); sum += C[j]; } if (sm) R.push({ i, H: [...H], C: [...C], ps, sum, before: answer }); answer += sum; }); const ones = sm ? M.flat().reduce((a, b) => a + b, 0) : 0;
    push(0, ["Mọi hình chữ nhật toàn số 1", "Every rectangle of 1s"], ["Đếm các <b>hình chữ nhật</b> gồm hàng liền nhau, cột liền nhau, mà mọi ô bên trong đều là 1.", "Count the <b>rectangles</b> made of consecutive rows and columns in which every cell is 1."], {});
    push(0, [`Có ${num(answer)} hình`, `${numE(answer)} rectangle${es(answer)}`], answer ? [sm && answer > ones ? `Riêng hình 1 ô đã có ${ones}. Các hình có thể chồng lên nhau.` : "Tính cả hình chỉ có một ô.", sm && answer > ones ? `Single cells alone give ${ones}. Rectangles may overlap.` : "Single cells count too."] : ["Không có ô 1 nào.", "There is no 1 at all."], {});
    push(1, ["Thử từng hình một?", "Try every rectangle?"], ["Lưới 150 × 150 có hơn <b>128 triệu</b> hình chữ nhật, mỗi hình lại phải kiểm tra bên trong.", "A 150 × 150 grid has over <b>128 million</b> rectangles, and each one needs its inside checked."], {});
    push(2, ["Đếm theo góc dưới phải", "Count by the bottom-right corner"], ["Cố định <b>hàng đáy</b>. Mỗi cột có một chiều cao: số ô 1 liền nhau từ đáy lên. Rồi hỏi: có mấy hình có <b>góc dưới phải</b> ở ô này?", "Fix the <b>bottom row</b>. Each column has a height: the 1s in a row going up. Then ask: how many rectangles have their <b>bottom-right corner</b> here?"], { i: m - 1, H: R.length ? R[R.length - 1].H : [], lines: [0, 1] });
    if (sm) R.forEach((r, z) => { if (z < R.length - 1) { push(2, [`Hàng đáy ${z + 1}: thêm ${r.sum} hình`, `Bottom row ${z + 1}: ${r.sum} more`], [`Chiều cao các cột: ${r.H.join(", ")}. Cộng dồn: ${r.before + r.sum}.`, `Column heights: ${r.H.join(", ")}. Running total: ${r.before + r.sum}.`], { i: z, H: r.H, C: r.C, cn: n, tot: r.before + r.sum, lines: [0, 1, 2, 3, 4, 5] }); return; } let t = r.before; for (let j = 0; j < n; j++) { t += r.C[j]; const p = r.ps[j], h = r.H[j], w = j - p; push(2, h ? (p >= 0 && r.C[p] ? [`Cột ${j + 1}: ${r.C[p]} + ${h} × ${w} = ${r.C[j]}`, `Column ${j + 1}: ${r.C[p]} + ${h} × ${w} = ${r.C[j]}`] : [`Cột ${j + 1}: ${h} × ${w} = ${r.C[j]}`, `Column ${j + 1}: ${h} × ${w} = ${r.C[j]}`]) : [`Cột ${j + 1} cao 0: không có hình nào`, `Column ${j + 1} has height 0: none`], h ? [`Mép trái nằm trong ${w} cột tô cam: mỗi chỗ có ${h} chiều cao.${p >= 0 ? ` Mép trái từ cột ${p + 1} trở về trước: bị cột ${p + 1} chặn, đúng bằng <b>${r.C[p]}</b> đã đếm ở đó.` : ""}`, `Left edge within the ${w} orange column${es(w)}: ${h} height${es(h)} each.${p >= 0 ? ` Left edge at column ${p + 1} or before: capped by column ${p + 1}, the same <b>${r.C[p]}</b> counted there.` : ""}`] : ["Ô góc là 0.", "The corner cell is 0."], { i: z, H: r.H, C: r.C, cn: j + 1, j, p, h, tot: t, lines: [2, 3, 4, 5] }); } }); else push(2, ["Làm từng hàng đáy", "Go through the bottom rows"], ["Ngăn xếp cho ngay cột thấp hơn gần nhất.", "The stack gives the nearest lower column at once."], { lines: [0, 1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> hình.`, `<b>${numE(answer)}</b> rectangle${es(answer)}.`], ["Mỗi ô vào và ra ngăn xếp một lần: <b>O(m · n)</b>.", "Each cell enters and leaves the stack once: <b>O(m · n)</b>."], ["Tổng của <b>số nhỏ nhất trong mọi đoạn</b>? Tìm chỗ thấp hơn gần nhất rồi dùng lại kết quả ở đó.", "Summing the <b>minimum of every stretch</b>? Find the nearest smaller item and reuse its result."], { lines: [6] });
    return { answer, steps, M: sm ? M : [], m, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { M, m, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(42, (W - 150) / n), sw = 62, x0 = W / 2 - (n * u) / 2, X = (j) => x0 + (j + 0.5) * u, y0 = y + 6, Y = (i) => y0 + (i + 0.5) * u; M.forEach((w, i) => w.forEach((v, j) => { const inH = st.H && i <= st.i && i > st.i - st.H[j], cap = st.h && j > st.p && j <= st.j && i <= st.i && i > st.i - st.h, pp = st.h && st.p >= 0 && j <= st.p && st.C[st.p] && inH; g.box("a" + i + "_" + j, X(j), Y(i), u - 5, u - 5, { t: String(v), size: 16, bold: !!v, r: 6, c: cap ? "g1" : pp ? "g3" : inH ? "g0" : v && !st.H ? "g0" : "line", fill: cap || pp || inH || (v && !st.H) ? "tint" : "pane", dim: st.i != null && i > st.i, on: st.j === j && i === st.i }); })); y = y0 + m * u + 4; if (st.H) { const rw = (k, nm, L, f, h) => { g.text(k + "l", x0 - 32, y + h / 2, nm, { size: 13.5, c: "soft" }); L.forEach((v, j) => g.box(k + j, X(j), y + h / 2, u - 5, h - 4, { t: String(v), size: 14.5, bold: true, r: 6, ...look(f(j)) })); y += h + 2; }; rw("hh", ["cao", "height"], st.H, (j) => (st.j === j ? "g1!" : st.p === j ? "g3" : "g0"), 30); if (st.C) rw("cc", ["đếm", "count"], st.C.map((v, j) => (j < st.cn ? v : "")), (j) => (j >= st.cn ? "line~" : st.j === j ? "g1!" : st.p === j ? "g3!" : "g2"), 30); } if (st.tot != null) chips("sc", [g.t(["tổng: ", "total: "]) + st.tot], () => "g2", { size: 15.5, h: 32 }); }
    if (st.done) ans([`${out} hình`, outE]);
    g.text("floor", 0, y, "");
  },
};
