const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2401, Longest Nice Subarray. Write the numbers as columns of bits. A window is nice when every row holds at most one 1, so one number, the set of used bits, tells whether the next number fits; if not, drop from the left. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 8, 3, 4, 16, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 8, 48, 10]] },
    ex1: { name: ["Số nào cũng vướng nhau", "All of them clash"], input: [[1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => [1, 2, 4, 8, 16, 3, 5, 6, 12, 9, 10][r(0, 10)])];
  },
  code: [
    ["đã dùng = 0,     trái = 0,     dài nhất = 0", "used = 0,     left = 0,     best = 0"],
    ["với mỗi phải,   x = A[phải]:", "for each right,   x = A[right]:"],
    ["    chừng nào đã dùng AND x ≠ 0:   đã dùng XOR= A[trái],     trái += 1", "    while used AND x ≠ 0:   used XOR= A[left],     left += 1"],
    ["    đã dùng OR= x", "    used OR= x"],
    ["    dài nhất = max(dài nhất,   phải − trái + 1)", "    best = max(best,   right − left + 1)"],
    ["trả về dài nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = Math.max(1, A.reduce((a, b) => Math.max(a, b), 0).toString(2).length), sm = n <= 10 && B <= 7, T = []; let us = 0, l = 0, answer = 0, W1 = [0, 0]; for (let i = 0; i < n; i++) { const l0 = l, cl = us & A[i]; while (us & A[i]) { us ^= A[l]; l++; } us |= A[i]; const up = i - l + 1 > answer; if (up) { answer = i - l + 1; W1 = [l, i]; } if (sm) T.push({ i, l, l0, cl, us, up, a: answer }); }
    push(0, ["Đoạn mà mọi cặp AND đều bằng 0", "Every pair in the stretch has AND 0"], ["Tức là không có bit nào bật ở <b>hai số khác nhau</b> trong đoạn. Tìm đoạn dài nhất.", "That is, no bit is on in <b>two different numbers</b>. Find the longest stretch."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], sm ? [`Đoạn <b>${A.slice(W1[0], W1[1] + 1).join(", ")}</b>.`, `The stretch <b>${A.slice(W1[0], W1[1] + 1).join(", ")}</b>.`] : ["Mỗi bit chỉ được thuộc về một số.", "Each bit may belong to one number only."], { w: W1 });
    push(1, ["Kiểm tra mọi cặp trong mọi đoạn?", "Check every pair in every stretch?"], ["Mất tới <b>O(n³)</b>. Quá chậm.", "That takes up to <b>O(n³)</b>. Far too slow."], {});
    push(2, ["Mỗi hàng nhiều nhất một số 1", "At most one 1 per row"], ["Các số trong đoạn chiếm những bit <b>rời nhau</b>. Nhớ một số là đủ: <b>tập các bit đã dùng</b>.", "Numbers in the window hold <b>separate</b> bits. One number is enough to remember: the <b>set of used bits</b>."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, t.cl ? [`${A[t.i]} bị trùng bit: bỏ ${t.l - t.l0} số`, `${A[t.i]} clashes: drop ${t.l - t.l0}`] : [`Thêm ${A[t.i]}: không trùng`, `Add ${A[t.i]}: no clash`], [`Đoạn dài ${t.i - t.l + 1}. ${t.up ? `Dài nhất mới: <b>${t.a}</b>.` : `Dài nhất vẫn là <b>${t.a}</b>.`}`, `Length ${t.i - t.l + 1}. ${t.up ? `New longest: <b>${t.a}</b>.` : `The longest is still <b>${t.a}</b>.`}`], { w: [t.l, t.i], l0: t.l0, cl: t.cl, us: t.us, i: t.i, a: t.a, up: t.up, lines: t.cl ? [1, 2, 3, 4] : [1, 3, 4] })); else push(2, ["Trượt cửa sổ", "Slide the window"], ["Trùng bit thì bỏ bớt bên trái.", "On a clash, drop from the left."], { lines: [1, 2, 3, 4] });
    end([`Độ dài: <b>${num(answer)}</b>.`, `Length: <b>${numE(answer)}</b>.`], ["Mỗi số vào, ra một lần: <b>O(n)</b>.", "Each number enters and leaves once: <b>O(n)</b>."], ["Điều kiện trên mọi cặp? Thử gom thành <b>một tập bit</b>.", "A condition on all pairs? Try folding it into <b>one set of bits</b>."], { w: W1, lines: [5] });
    return { answer, steps, A, n, B, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, B, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng hay số quá lớn để vẽ)", "(array or numbers too large to draw)"]); else { const w = st.w, inn = (j) => !w || (j >= w[0] && j <= w[1]), us = st.us != null, rows = Array.from({ length: B }, (_, k) => [...A.map((v) => String((v >> (B - 1 - k)) & 1)), us ? String((st.us >> (B - 1 - k)) & 1) : null]), C = table("t", rows, (v, i, j) => { const b = B - 1 - i; if (j === n) return v === "1" ? "g3!" : ""; if (st.cl && (st.cl >> b) & 1 && v === "1" && j >= st.l0 && j <= st.i) return j === st.i ? "g1!" : "red!"; if (!inn(j)) return "-"; return v === "1" ? (w && st.i == null ? "g2" : j === st.i ? "g1" : "g0") : ""; }, { top: [...A.map(String), us ? ["dùng", "used"] : ""], side: rows.map((_, k) => "bit " + (B - 1 - k)), sw: 40, max: 36, h: 28, size: 14 }); if (w) g.line("w", C.X(w[0]) - C.c / 2 + 3, y + 2, C.X(w[1]) + C.c / 2 - 3, y + 2, { c: st.i == null ? "g2" : "g0", w: 3.6 }); y += 10; if (us) { note("lg", st.cl ? ["viền đỏ: bit bị trùng, phải bỏ số đó", "red edge: the clashing bits, drop those"] : ["tím: các bit đã dùng trong đoạn", "purple: bits used by the window"], { size: 12.5 }); chips("z", [[`dài nhất: ${st.a}`, `longest: ${st.a}`]], () => "g2" + (st.up ? "!" : ""), { size: 13 }); } }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
