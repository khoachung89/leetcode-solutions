const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2195, Append K Integers With Minimal Sum. Start with the sum of 1 to k in one formula. Every used number inside that window is swapped for the next number after it, so the window grows by one each time. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 9, 2, 7], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 25, 10, 25], 2] },
    ex1: { name: ["Mọi số nhỏ đã bị dùng", "All small numbers are used"], input: [[1, 2, 3], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(1, 14)), r(1, 8)];
  },
  code: [
    ["tổng = k × (k + 1) / 2,     đỉnh = k          (tạm lấy 1, 2, …, k)", "total = k × (k + 1) / 2,     top = k          (take 1, 2, …, k for now)"],
    ["với mỗi giá trị khác nhau x của nums, tăng dần:", "for each distinct value x of nums, ascending:"],
    ["    x > đỉnh:   dừng", "    x > top:   stop"],
    ["    tổng += (đỉnh + 1) − x,     đỉnh += 1          (bỏ x, lấy số kế tiếp)", "    total += (top + 1) − x,     top += 1          (drop x, take the next number)"],
    ["trả về tổng", "return total"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const U = [...new Set(A)].sort((a, b) => a - b), t0 = k % 2 ? k * ((k + 1) / 2) : (k / 2) * (k + 1); let tot = t0, top = k, stp = null; const T = [], out0 = []; const sm = k <= 12 && A.length <= 12; for (const x of U) { if (x > top) { stp = x; break; } tot += top + 1 - x; top++; if (T.length < 14) { out0.push(x); T.push({ x, top, tot, O: [...out0] }); } } const answer = tot, dup = A.length - U.length, hi = top, F = { top: hi, O: out0 }; const bl = U.filter((x) => x <= k).length;
    push(0, [`Chọn ${num(k)} số mới, tổng nhỏ nhất`, `Pick ${numE(k)} new number${es(k)}, smallest sum`], ["Các số nguyên dương <b>khác nhau</b>, không số nào có sẵn trong nums.", "<b>Different</b> positive integers, none of them already in nums."], { top: 0, O: [] });
    push(0, [`Tổng nhỏ nhất: ${num(answer)}`, `Smallest sum: ${numE(answer)}`], [`Lấy ${num(k)} số còn trống nhỏ nhất.`, `Take the ${numE(k)} smallest free number${es(k)}.`], F);
    push(1, ["Đếm từ 1 lên, gặp số trống thì lấy?", "Count up from 1, taking free ones?"], ["Đúng, nhưng k tới <b>100 triệu</b>. Đi từng số quá chậm.", "Correct, but k can be <b>100 million</b>. Going number by number is too slow."], { top: 0, O: [] });
    push(2, [`Tạm lấy từ 1 tới ${num(k)}`, `Take 1 to ${numE(k)} for now`], [`Tổng tính bằng công thức: ${num(k)} × ${num(k + 1)} / 2 = <b>${num(t0)}</b>. Rồi mới sửa những số bị trùng.`, `One formula gives the sum: ${numE(k)} × ${numE(k + 1)} / 2 = <b>${numE(t0)}</b>. Then repair the clashes.`], { top: k, O: [], tot: [num(t0), numE(t0)], cl: true, lines: [0] });
    if (sm) T.forEach((t, z) => push(2, [`${num(t.x)} đã có: đổi lấy ${num(t.top)}`, `${numE(t.x)} is used: swap for ${numE(t.top)}`], [`Tổng tăng ${num(t.top)} − ${num(t.x)} = ${num(t.top - t.x)}, thành <b>${num(t.tot)}</b>.${U.includes(t.top) ? ` Số ${num(t.top)} cũng đã có, lát nữa đổi tiếp.` : ""}`, `The sum grows by ${numE(t.top)} − ${numE(t.x)} = ${numE(t.top - t.x)}, to <b>${numE(t.tot)}</b>.${U.includes(t.top) ? ` ${numE(t.top)} is used too, it goes next.` : ""}`], { top: t.top, O: t.O, x: t.x, nw: t.top, tot: [num(t.tot), numE(t.tot)], cl: true, lines: [1, 3] })); else push(2, ["Đổi từng số bị trùng", "Swap every clash"], [`Có ${num(hi - k)} lần đổi.`, `${numE(hi - k)} swap${es(hi - k)}.`], { lines: [1, 3] });
    push(2, stp !== null ? [`${num(stp)} nằm ngoài: dừng`, `${numE(stp)} is outside: stop`] : ["Hết số để xét", "No more numbers"], [`Cửa sổ 1…${num(hi)} giờ chỉ còn các số trống.${dup ? " Nhớ <b>bỏ trùng</b> trước, nếu không một số bị đổi hai lần." : ""}`, `The window 1…${numE(hi)} now holds only free numbers.${dup ? " Remove <b>duplicates</b> first, or a number is swapped twice." : ""}`], { ...F, tot: [num(tot), numE(tot)], lines: [2] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest sum: <b>${numE(answer)}</b>.`], ["Sắp xếp là chính: <b>O(n log n)</b>, không phụ thuộc k.", "Mostly sorting: <b>O(n log n)</b>, regardless of k."], ["k quá lớn? <b>Tính cả khối bằng công thức</b> rồi sửa chỗ sai.", "k too large? <b>Compute the block by formula</b>, then repair it."], { ...F, lines: [4] });
    return { answer, steps, U: sm ? U : [], mt: hi + 2, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { U, mt, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { chips("u", ["nums:"].concat(U.map(String)), (_, i) => (i ? (U[i - 1] === st.x ? "red!" : st.O.includes(U[i - 1]) ? "red" : "g1") : "-"), { size: 14, h: 27, min: 30 }); const pr = Math.min(mt, Math.floor((W - 10) / 34)), s = 34, ys = y + 24; for (let v = 1; v <= mt; v++) { const row = Math.floor((v - 1) / pr), c0 = (v - 1) % pr, X = W / 2 + (c0 - (Math.min(pr, mt) - 1) / 2) * s, Y = ys + row * 42, inw = v <= st.top, us = U.includes(v), tk = inw && !st.O.includes(v), bad = tk && us; g.box("v" + v, X, Y, s - 5, 32, { t: String(v), size: 15, bold: true, r: 6, c: st.nw === v && !us ? "g2" : st.O.includes(v) ? "red" : bad ? "g1" : tk ? "g2" : us ? "g1" : "line", ink: tk || st.O.includes(v) || us ? undefined : "soft", fill: st.O.includes(v) ? "none" : tk ? "tint" : "pane", dash: st.O.includes(v), on: v === st.nw || v === st.x || (tk && !st.cl && !us) }); if (st.O.includes(v)) g.line("x" + v, X - 11, Y + 11, X + 11, Y - 11, { c: "red", w: 2.4, layer: 2 }); } y = ys + Math.floor((mt - 1) / pr) * 42 + 24; note("lg", ["xanh lá: được chọn, cam: có sẵn trong nums", "green: chosen, orange: already in nums"], { size: 12.5, c: "soft" }); if (st.tot && !st.done) chips("t", [[`tổng: ${st.tot[0]}`, `total: ${st.tot[1]}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
