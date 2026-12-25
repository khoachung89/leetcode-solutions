const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1276, Number of Burgers with No Waste of Ingredients. Each burger takes one cheese slice, so the number of burgers is known. Make them all small first, then every 2 tomato slices left over turn one small burger into a jumbo. Viewers play, pause, step or scrub, switch language, change speed and try random small amounts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [18, 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [16, 7] },
    ex1: { name: ["Cà chua lẻ", "Odd tomatoes"], input: [17, 4] },
    ex2: { name: ["Thiếu cà chua", "Too few tomatoes"], input: [4, 17] },
    ex3: { name: ["Thừa cà chua", "Too many tomatoes"], input: [22, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const c = r(0, 8); return [r(0, 3) ? 2 * c + 2 * r(0, c) : r(0, 4 * c + 4), c];
  },
  code: [
    ["mỗi bánh cần đúng 1 lát phô mai:     số bánh = phô mai", "every burger takes exactly 1 cheese slice:     burgers = cheese"],
    ["làm tất cả là bánh nhỏ:     dư = cà chua − 2 × phô mai", "make them all small:     left = tomatoes − 2 × cheese"],
    ["dư < 0 hoặc dư lẻ:     trả về []", "left < 0 or left is odd:     return []"],
    ["bánh lớn = dư / 2          (đổi nhỏ thành lớn tốn thêm 2 lát)", "jumbo = left / 2          (turning small into jumbo takes 2 more)"],
    ["bánh lớn > phô mai:     trả về []", "jumbo > cheese:     return []"],
    ["trả về [bánh lớn, phô mai − bánh lớn]", "return [jumbo, cheese − jumbo]"],
  ],

  record([T, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const d = T - 2 * C, bad = d < 0 ? 1 : d % 2 ? 2 : d / 2 > C ? 3 : 0, J = d / 2, answer = bad ? [] : [J, C - J], sm = C <= 18, up = bad === 0 ? J : bad === 3 ? C : 0;
    push(0, [`${num(T)} lát cà chua, ${num(C)} lát phô mai`, `${numE(T)} tomato, ${numE(C)} cheese slice${es(C)}`], ["Bánh <b>lớn</b>: 4 cà chua + 1 phô mai. Bánh <b>nhỏ</b>: 2 cà chua + 1 phô mai. Làm sao để <b>hết sạch</b> cả hai?", "A <b>jumbo</b>: 4 tomato + 1 cheese. A <b>small</b>: 2 tomato + 1 cheese. Can both be <b>used up</b>?"], { m: 0 });
    push(0, bad ? ["Không có cách nào", "It cannot be done"] : [`${num(J)} bánh lớn, ${num(C - J)} bánh nhỏ`, `${numE(J)} jumbo, ${numE(C - J)} small`], bad ? ["Trả về danh sách rỗng.", "Return an empty list."] : [`4 × ${num(J)} + 2 × ${num(C - J)} = ${num(T)} và ${num(J)} + ${num(C - J)} = ${num(C)}.`, `4 × ${numE(J)} + 2 × ${numE(C - J)} = ${numE(T)} and ${numE(J)} + ${numE(C - J)} = ${numE(C)}.`], { m: bad ? 0 : 2, up: J });
    push(1, ["Thử mọi số bánh lớn?", "Try every number of jumbos?"], ["Thử 0, 1, 2, … tới số lát phô mai cũng ra, nhưng có thể tới <b>10 triệu</b> lần. Không cần thử lần nào cả.", "Trying 0, 1, 2, … up to the cheese count works, but may take <b>10 million</b> tries. None is needed."], { m: 0 });
    push(2, [`Phô mai cho biết có ${num(C)} bánh`, `The cheese says ${numE(C)} burger${es(C)}`], ["Bánh nào cũng cần đúng 1 lát phô mai, và phải dùng hết.", "Every burger takes exactly 1 slice, and all must be used."], { m: 1, lines: [0] });
    push(2, d < 0 ? ["Làm toàn bánh nhỏ cũng thiếu cà chua", "Even all small burgers need more"] : [`Làm toàn bánh nhỏ: dư ${num(d)} lát cà chua`, `All small: ${numE(d)} tomato slice${es(d)} left`], d < 0 ? [`Cần ${num(2 * C)} lát mà chỉ có ${num(T)}. Trả về [].`, `They need ${numE(2 * C)} but there are ${numE(T)}. Return [].`] : [`${num(T)} − 2 × ${num(C)} = <b>${num(d)}</b>.`, `${numE(T)} − 2 × ${numE(C)} = <b>${numE(d)}</b>.`], { m: 2, up: 0, lines: d < 0 ? [1, 2] : [1] });
    if (bad === 2) push(2, ["Số lát dư là số lẻ", "The left-over count is odd"], ["Bánh nào cũng dùng số lát cà chua chẵn, nên luôn thừa 1. Trả về [].", "Every burger uses an even number, so 1 always stays over. Return []."], { m: 2, up: 0, lines: [2] });
    if (bad === 0 || bad === 3) { if (up > 0) push(2, ["Đổi một bánh nhỏ thành lớn: thêm 2 lát", "Small into jumbo: 2 more slices"], [`Phô mai không đổi, cà chua dư giảm 2: còn ${num(d - 2)}.`, `The cheese stays the same, the left-over drops by 2 to ${numE(d - 2)}.`], { m: 2, up: 1, lines: [3] }); if (sm && up > 2 && up <= 8) for (let q = 2; q < up; q++) push(2, [`Đổi tiếp bánh thứ ${q}`, `Turn burger number ${q}`], [`Còn dư ${num(d - 2 * q)} lát.`, `${numE(d - 2 * q)} left.`], { m: 2, up: q, lines: [3] }); if (bad) push(2, ["Bánh nào cũng lớn rồi mà vẫn dư", "All are jumbo, yet some are left"], [`Cần ${num(J)} bánh lớn nhưng chỉ có ${num(C)} lát phô mai. Trả về [].`, `It takes ${numE(J)} jumbos but there are only ${numE(C)} cheese slices. Return [].`], { m: 2, up, lines: [4] }); else push(2, [`${num(d)} / 2 = ${num(J)} bánh lớn`, `${numE(d)} / 2 = ${numE(J)} jumbo${es(J)}`], [`Hết sạch cà chua. Còn lại ${num(C - J)} bánh nhỏ.`, `No tomato is left. The other ${numE(C - J)} stay small.`], { m: 2, up: J, lines: [3, 5] }); }
    end(bad ? ["Không có cách nào: <b>[]</b>.", "Impossible: <b>[]</b>."] : [`<b>${num(J)}</b> bánh lớn, <b>${num(C - J)}</b> bánh nhỏ.`, `<b>${numE(J)}</b> jumbo, <b>${numE(C - J)}</b> small.`], ["Vài phép tính: <b>O(1)</b>.", "A few sums: <b>O(1)</b>."], ["Hai ẩn, hai điều kiện thì <b>chỉ có một nghiệm</b>: giải thẳng, rồi kiểm tra nghiệm có hợp lý không.", "Two unknowns and two conditions give <b>just one solution</b>: solve it, then check it makes sense."], { m: bad ? 2 : 2, up, lines: bad ? [bad === 3 ? 4 : 2] : [5] });
    return { answer, steps, T, C, d, sm, bad, tx: bad ? "[]" : `[${num(J)}, ${num(C - J)}]`, answer };
  },

  draw(st, g, { T, C, d, sm, bad, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lf = st.m === 2 ? d - 2 * st.up : null; if (!sm) { chips("i", [g.t(["cà chua ", "tomato "]) + T, g.t(["phô mai ", "cheese "]) + C], (v, i) => (i ? "g1" : "red"), { size: 14.5, h: 28 }); } else { const w = 46, per = Math.max(1, Math.min(9, Math.floor((W - 8) / w))), rows = Math.max(1, Math.ceil(C / per)), y0 = y; for (let i = 0; i < C; i++) { const rw = Math.floor(i / per), inR = Math.min(per, C - rw * per), cx = W / 2 + (i % per - (inR - 1) / 2) * w, cy = y0 + 32 + rw * 68, big = st.m === 2 && i < st.up, on = st.m === 2 && !(d < 0 && 2 * (i + 1) > T); if (st.m) { g.box("b" + i, cx, cy, w - 6, 60, { t: "", r: 10, c: big ? "g1" : "line", fill: big ? "tint" : "pane", on: big && i === st.up - 1 && !st.done, dash: st.m === 1 }); } g.box("ph" + i, st.m ? cx : cx, st.m ? cy + 20 : cy, 28, 9, { t: "", r: 2, c: "g4", fill: "solid" }); for (let a = 0; a < 4; a++) if (on && (a < 2 || big)) g.box("t" + i + "_" + a, cx + (a % 2 ? 9 : -9), cy + 5 - Math.floor(a / 2) * 18, 13, 13, { t: "", r: 6.5, c: "red", fill: "solid" }); } y = y0 + rows * 68 + 4; if (!C) y = y0 + 4; if (st.m === 2 && d >= 0) { const sh = Math.min(lf, 24); if (sh > 0) { const pr = Math.min(12, Math.floor((W - 20) / 18)), rr = Math.ceil(sh / pr); for (let q = 0; q < sh; q++) { const rw = Math.floor(q / pr), inR = Math.min(pr, sh - rw * pr); g.box("x" + q, W / 2 + (q % pr - (inR - 1) / 2) * 18, y + 10 + rw * 18, 13, 13, { t: "", r: 6.5, c: "red", fill: "solid" }); } y += rr * 18 + 6; } } } if (st.m === 2) chips("lf", [d < 0 ? g.t(["thiếu ", "short of "]) + -d + g.t([" lát cà chua", " tomato slices"]) : g.t(["cà chua dư ", "tomato left "]) + lf], () => (lf === 0 ? "g2" : "red"), { size: 14, h: 27 }); else if (sm) chips("i", [g.t(["cà chua ", "tomato "]) + T, g.t(["phô mai ", "cheese "]) + C], (v, i) => (i ? "g4" : "red"), { size: 14.5, h: 28 });
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
