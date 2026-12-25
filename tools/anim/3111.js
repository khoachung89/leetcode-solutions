const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3111, Minimum Rectangles to Cover Points. Height is free, so only the x values matter. The leftmost uncovered point needs a rectangle anyway, and starting it right there reaches furthest to the right. Viewers play, pause, step or scrub, switch language, change speed and try random a handful of points in a small plane.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 2], [1, 4], [7, 1], [4, 5], [9, 3], [2, 1], [11, 4]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 1], [1, 0], [1, 4], [1, 8], [3, 5], [4, 6]], 1] },
    ex1: { name: ["Bề rộng bằng 0", "Width zero"], input: [[[2, 3], [1, 2]], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), n = r(4, 8); while (S.size < n) S.add(r(0, 11) + "," + r(0, 7)); return [[...S].map((p) => p.split(",").map(Number)), r(0, 4)];
  },
  code: [
    ["sắp các hoành độ x tăng dần", "sort the x values"],
    ["số hình = 0,     với tới = −1", "rectangles = 0,     reach = −1"],
    ["với mỗi x theo thứ tự:", "for each x in order:"],
    ["    x > với tới:   số hình += 1,     với tới = x + w          (hình mới bắt đầu ngay tại x)", "    x > reach:   rectangles += 1,     reach = x + w          (a new one starts right at x)"],
    ["    nếu không:   điểm đã được phủ", "    otherwise:   already covered"],
    ["trả về số hình", "return rectangles"],
  ],

  record([P, w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const X = P.map((p) => p[0]).sort((a, b) => a - b), sm = P.length <= 10 && P.every(([x, y]) => x <= 12 && y <= 9), T = []; let answer = 0, rc = -1; const Rs = []; let last = null; for (const x of X) { const nw = x > rc, o = rc; if (nw) { answer++; rc = x + w; if (sm) Rs.push([x, rc]); } if (sm && x !== last) T.push({ x, nw, o, Rs: [...Rs] }); last = x; }
    push(0, [`Phủ mọi điểm bằng hình rộng tối đa ${num(w)}`, `Cover all points, width at most ${numE(w)}`], ["Mỗi hình đứng trên trục ngang, <b>cao bao nhiêu cũng được</b>. Dùng ít hình nhất.", "Each rectangle stands on the axis and <b>may be as tall as needed</b>. Use as few as possible."], {});
    push(0, [`Cần ít nhất ${num(answer)} hình`, `At least ${numE(answer)} rectangle${es(answer)}`], ["Điểm nằm trên cạnh vẫn được tính.", "Points on an edge count."], { Rs });
    push(1, ["Thử mọi chỗ đặt hình?", "Try every placement?"], ["Hoành độ tới <b>một tỉ</b>, có quá nhiều chỗ đặt.", "x goes up to <b>a billion</b>, too many places."], {});
    push(2, ["Chiều cao không quan trọng", "Height does not matter"], ["Chỉ còn hoành độ. Điểm <b>trái nhất chưa phủ</b> phải nằm trong một hình, hãy cho hình bắt đầu <b>ngay tại đó</b>.", "Only x is left. The <b>leftmost uncovered</b> point needs a rectangle; let it start <b>right there</b>."], { Rs: [], ln: true, lines: [0, 1] });
    T.forEach((t) => push(2, t.nw ? [`x = ${t.x}: đặt hình thứ ${t.Rs.length}`, `x = ${t.x}: rectangle number ${t.Rs.length}`] : [`x = ${t.x}: đã được phủ`, `x = ${t.x}: already covered`], t.nw ? [`Hình này phủ từ ${t.x} tới <b>${t.x + w}</b>.`, `It covers ${t.x} to <b>${t.x + w}</b>.`] : [`Hình trước với tới <b>${t.o}</b>.`, `The last one reaches <b>${t.o}</b>.`], { ...t, ln: true, lines: [2, t.nw ? 3 : 4] })); if (!sm) push(2, ["Đi từ trái sang phải", "Go from left to right"], ["Gặp điểm chưa phủ thì đặt hình mới.", "At an uncovered point place a new one."], { lines: [2, 3, 4] });
    end([`Cần <b>${num(answer)}</b> hình.`, `<b>${numE(answer)}</b> rectangle${es(answer)} needed.`.replace(answer === 1 ? "needed" : "\u0000", "is needed")], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Phủ ít đoạn nhất? Bắt đầu ở <b>điểm trái nhất còn sót</b>.", "Fewest covering segments? Start at the <b>leftmost point left over</b>."], { Rs, ln: true, lines: [5] });
    return { answer, steps, P, w, sm };
  },

  draw(st, g, { P, w, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tọa độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const mx = Math.max(4, ...P.map((p) => p[0] + w)), my = Math.max(3, ...P.map((p) => p[1])), u = Math.min(30, (W - 30) / (mx + 0.6)), v = Math.min(22, 170 / (my + 1)), x0 = W / 2 - (mx * u) / 2, yb = y + (my + 1) * v + 6, co = ["g0", "g1", "g3", "g4"], X = (x) => x0 + x * u, Y = (q) => yb - q * v, R = st.Rs || [], wh = (x) => R.findIndex(([a, b]) => x >= a && x <= b); R.forEach(([a, b], i) => { const T = Math.max(...P.filter((p) => p[0] >= a && p[0] <= b).map((p) => p[1])), h = T * v + 13, ww = (b - a) * u + 17; g.box("r" + i, (X(a) + X(b)) / 2, yb - h / 2 + 6, ww, h + 6, { t: "", r: 5, ...look(co[i % 4] + (st.nw && i === R.length - 1 ? "!" : "")) }); }); g.line("ax", X(0) - 10, yb + 12, X(mx) + 10, yb + 12, { c: "soft", w: 1.4 }); P.forEach(([a, b], i) => { const k = wh(a), me = st.x === a; g.box("p" + i, X(a), Y(b), 11, 11, { t: "", r: 5.5, layer: 2, ...look(me ? "red#" : k >= 0 ? co[k % 4] + "#" : "ink#") }); }); for (let x = 0; x <= mx; x++) g.text("t" + x, X(x), yb + 22, x, { size: 11.5, c: x === st.x ? "red" : "soft", bold: x === st.x }); y = yb + 34; if (st.ln) chips("z", [[`số hình: ${R.length}`, `rectangles: ${R.length}`], ...(R.length ? [[`với tới: ${R[R.length - 1][1]}`, `reach: ${R[R.length - 1][1]}`]] : [])], (_, i) => (i ? "g2" : "g4"), { size: 13 }); }
    if (st.done) ans([`${answer} hình`, `${answer} rectangle${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
