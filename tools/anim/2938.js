const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2938, Separate Black and White Balls. One swap of neighbors fixes exactly one black-before-white pair. So each white ball costs as many steps as there are black balls to its left, and a single pass adds that up. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of balls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1101001"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["100"] },
    ex1: { name: ["Đã tách sẵn", "Already separated"], input: ["0111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => r(0, 1)).join("")];
  },
  code: [
    ["đen = 0,     bước = 0", "black = 0,     steps = 0"],
    ["với mỗi bi từ trái sang phải:", "for each ball from left to right:"],
    ["    bi đen (1):   đen += 1", "    black (1):   black += 1"],
    ["    bi trắng (0):   bước += đen          (nó phải vượt qua mọi bi đen đứng trước)", "    white (0):   steps += black          (it must pass every black ball before it)"],
    ["trả về bước", "return steps"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 13, T = []; let d = 0, answer = 0, w = 0; const cur = [...s]; for (let i = 0; i < n; i++) { if (s[i] === "1") { d++; continue; } const b = [...cur]; answer += d; if (sm) { cur.splice(i, 1); cur.splice(w, 0, "0"); T.push({ i, to: w, d, b, a: [...cur], t: answer }); } w++; }
    const so = sm ? [...s].sort() : null;
    push(0, ["Dồn bi trắng sang trái, bi đen sang phải", "White balls left, black balls right"], ["Mỗi bước đổi chỗ <b>hai bi kề nhau</b>. Ít nhất mấy bước?", "Each step swaps <b>two neighbors</b>. How few steps?"], {});
    push(0, [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`], ["Hàng dưới là kết quả.", "The lower row is the result."], { a: so });
    push(1, ["Mô phỏng từng lần đổi chỗ?", "Simulate every swap?"], ["Có thể tới <b>2,5 tỉ</b> bước với 100.000 bi.", "With 100,000 balls there can be <b>2.5 billion</b> steps."], {});
    push(2, ["Mỗi bước chỉ sửa một cặp sai", "Each step fixes one wrong pair"], ["Cặp sai là <b>đen đứng trước trắng</b>. Vậy số bước bằng số cặp sai.", "A wrong pair is <b>black before white</b>. So the steps equal the wrong pairs."], { t: 0, lines: [0] });
    T.forEach((t) => push(2, [`Bi trắng ở ${t.i}: vượt ${t.d} bi đen`, `White ball at ${t.i}: passes ${t.d} black`], t.d ? [`Cần <b>${t.d}</b> bước. Tổng ${t.t}.`, `That takes <b>${t.d}</b> step${es(t.d)}. Total ${t.t}.`] : ["Trước nó không có bi đen nào.", "No black ball stands before it."], { ...t, lines: [1, 2, 3] })); if (!sm) push(2, ["Đếm bi đen khi đi qua", "Count the black balls on the way"], ["Gặp bi trắng thì cộng số đen đã gặp.", "At a white ball add the blacks seen so far."], { lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đổi chỗ kề nhau để sắp xếp: số bước là <b>số cặp ngược</b>.", "Sorting by neighbor swaps: the steps equal the <b>number of inversions</b>."], { a: so, lines: [4] });
    return { answer, steps, s, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { s, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { const n = s.length, c = Math.min(44, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, rad = Math.min(30, c - 4), row = (k, L, f) => { const at = y + rad / 2 + 2; L.forEach((v, i) => g.box(k + i, X(i), at, rad, rad, { t: v, size: 14, bold: true, r: rad / 2, ...look(f(v, i)) })); y = at + rad / 2 + 8; return at; }, base = (v) => (v === "1" ? "ink#" : ""); if (st.b) { const up = 24 + 5 * (st.i - st.to); note("bn", ["trước:", "before:"], { size: 13 }); y += up; const at = row("p", st.b, (v, i) => (i === st.i ? "g1!" : base(v))); if (st.d) g.line("ar", X(st.i), at - rad / 2 - 3, X(st.to), at - rad / 2 - 3, { c: "g1", w: 2.6, arrow: true, bend: -(up - 6) }); note("an", ["sau:", "after:"], { size: 13 }); row("q", st.a, (v, i) => (i === st.to ? "g2#" : i < st.to ? "g2" : base(v))); } else { row("p", [...s], base); if (st.a) { note("an", ["sau khi dồn:", "after moving:"], { size: 13 }); row("q", st.a, (v) => (v === "1" ? "ink#" : "g2")); } } if (st.t != null) chips("z", [[`bước: ${st.t}`, `steps: ${st.t}`]], () => "g4", { size: 13 }); }
    if (st.done) ans([`${out} bước`, `${outE} ${one ? "step" : "steps"}`]);
    g.text("floor", 0, y, "");
  },
};
