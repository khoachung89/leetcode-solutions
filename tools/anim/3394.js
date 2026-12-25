const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3394, Check if Grid can be Cut into Sections. Vertical cuts see only the x ranges and horizontal cuts only the y ranges, so each axis is a plain interval problem. Sweep the ranges, remember the farthest end, and a start beyond it is a place to cut. Viewers play, pause, step or scrub, switch language, change speed and try random rectangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[0, 0, 2, 3], [2, 0, 6, 2], [3, 2, 5, 3], [0, 3, 4, 5], [1, 5, 6, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 0, 1, 1], [2, 0, 3, 4], [0, 2, 2, 3], [3, 0, 4, 3]]] },
    ex1: { name: ["Không cắt được", "No valid cuts"], input: [4, [[0, 2, 2, 4], [1, 0, 3, 2], [2, 2, 3, 4], [3, 0, 4, 2], [3, 2, 4, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), R = []; for (let q = 40; q-- && R.length < 5;) { const x = r(0, n - 1), z = r(0, n - 1), a = r(x + 1, Math.min(n, x + 3)), b = r(z + 1, Math.min(n, z + 2)); if (R.every((o) => a <= o[0] || x >= o[2] || b <= o[1] || z >= o[3])) R.push([x, z, a, b]); } while (R.length < 3) return [3, [[0, 0, 1, 1], [1, 0, 2, 1], [2, 0, 3, 1]]]; return [n, R];
  },
  code: [
    ["kiểm tra(các đoạn):", "check(ranges):"],
    ["    sắp xếp theo điểm đầu,   xa = cuối của đoạn đầu tiên,   khe = 0", "    sort by start,   reach = end of the first,   gaps = 0"],
    ["    với mỗi đoạn kế tiếp:", "    for each next range:"],
    ["        đầu ≥ xa:   cắt được ở đó,   khe += 1,   đủ 2 thì trả về đúng", "        start ≥ reach:   a cut fits there,   gaps += 1,   2 is enough → true"],
    ["        xa = max(xa, cuối)", "        reach = max(reach, end)"],
    ["trả về kiểm tra(đoạn x)   hoặc   kiểm tra(đoạn y)", "return check(x ranges)   or   check(y ranges)"],
  ],

  record([n, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 8 && R.length <= 7, T = [], run = (ax) => { const O = R.map((_, i) => i).sort((a, b) => R[a][ax] - R[b][ax] || R[a][ax + 2] - R[b][ax + 2]); let rc = R[O[0]][ax + 2]; const ct = []; if (sm) T.push({ ax, i: O[0], dn: [O[0]], rc, ct: [], first: true, s: R[O[0]][ax], e: rc }); for (let q = 1; q < O.length; q++) { const s = R[O[q]][ax], e = R[O[q]][ax + 2], o = rc, cut = s >= rc; if (cut) ct.push(s); rc = Math.max(rc, e); if (sm) T.push({ ax, i: O[q], dn: O.slice(0, q + 1), rc, o, s, e, cut, ct: [...ct] }); if (ct.length === 2) return ct; } return null; }; const cx = run(0), cy = cx ? null : run(1), answer = !!(cx || cy), fc = cx ? { ax: 0, ct: cx } : cy ? { ax: 1, ct: cy } : {}, lt = ["x", "y"];
    push(0, ["Hai đường cắt song song chia làm ba dải", "Two parallel cuts make three strips"], ["Cùng dọc hoặc cùng ngang, <b>không xuyên qua hình nào</b>, và dải nào cũng phải có hình.", "Both vertical or both horizontal, <b>through no rectangle</b>, with a rectangle in every strip."], {});
    push(0, answer ? ["Cắt được", "It can be done"] : ["Không cắt được", "It cannot be done"], answer ? [`Hai đường ${fc.ax ? "ngang" : "dọc"} ở ${lt[fc.ax]} = ${num(fc.ct[0])} và ${num(fc.ct[1])}.`, `Two ${fc.ax ? "horizontal" : "vertical"} cuts at ${lt[fc.ax]} = ${numE(fc.ct[0])} and ${numE(fc.ct[1])}.`] : ["Cả hai chiều đều không đủ hai chỗ cắt.", "Neither direction offers two places to cut."], { ...fc });
    push(1, ["Thử mọi cặp vị trí cắt?", "Try every pair of positions?"], ["Lưới rộng tới <b>một tỉ</b>, không thử hết được.", "The grid is up to <b>a billion</b> wide; too many."], {});
    push(2, ["Mỗi chiều là một bài riêng", "Each direction on its own"], ["Cắt dọc chỉ nhìn <b>x</b>, cắt ngang chỉ nhìn <b>y</b>. Mỗi hình co lại thành một đoạn.", "Vertical cuts see only <b>x</b>, horizontal ones only <b>y</b>. Each rectangle shrinks to a range."], { lines: [0, 5] });
    T.forEach((t) => push(2, t.first ? [t.ax ? "Chiều ngang: xét y" : "Chiều dọc: xét x", t.ax ? "Horizontal cuts: look at y" : "Vertical cuts: look at x"] : t.cut ? [`Đoạn ${num(t.s)}–${num(t.e)}: cắt được ở ${num(t.s)}`, `Range ${numE(t.s)}–${numE(t.e)}: cut at ${numE(t.s)}`] : [`Đoạn ${num(t.s)}–${num(t.e)}: không có khe`, `Range ${numE(t.s)}–${numE(t.e)}: no gap`], t.first ? [`Đoạn đầu tiên ${num(t.s)}–${num(t.e)}. Xa nhất hiện là <b>${num(t.rc)}</b>.`, `The first range is ${numE(t.s)}–${numE(t.e)}. The reach is <b>${numE(t.rc)}</b>.`] : t.cut ? [`${num(t.s)} ≥ ${num(t.o)}: mọi hình trước đã kết thúc. Có <b>${num(t.ct.length)}</b> chỗ cắt${t.ct.length === 2 ? ", đủ rồi!" : "."}`, `${numE(t.s)} ≥ ${numE(t.o)}: everything before has ended. <b>${numE(t.ct.length)}</b> cut${es(t.ct.length)}${t.ct.length === 2 ? ", enough!" : "."}`] : [`${num(t.s)} < ${num(t.o)}: vẫn còn hình vắt qua. Xa nhất là <b>${num(t.rc)}</b>.`, `${numE(t.s)} < ${numE(t.o)}: something still crosses. The reach is <b>${numE(t.rc)}</b>.`], { ...t, lines: t.first ? [1] : t.cut ? [2, 3, 4] : [2, 4] })); if (!sm) push(2, ["Quét từng chiều", "Sweep each direction"], ["Đếm số chỗ cắt được.", "Count the places to cut."], { lines: [1, 2, 3, 4] });
    end(answer ? ["Có đủ hai chỗ cắt: <b>được</b>.", "Two cuts are found: <b>yes</b>."] : ["Không chiều nào đủ hai chỗ cắt: <b>không được</b>.", "No direction has two cuts: <b>no</b>."], ["Sắp xếp hai lần: <b>O(r log r)</b>, không phụ thuộc cỡ lưới.", "Two sorts: <b>O(r log r)</b>, whatever the grid size."], ["Đường cắt thẳng trên mặt phẳng? <b>Chiếu xuống một trục</b> là thành bài về đoạn.", "Straight cuts across a plane? <b>Project onto one axis</b> and it is about intervals."], { ...fc, lines: [5] });
    return { answer, steps, n, R, sm };
  },

  draw(st, g, { n, R, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(42, (W - 60) / n), x0 = W / 2 - n * u / 2 + 6, y0 = y + 14, X = (v) => x0 + v * u, Y = (v) => y0 + (n - v) * u, co = ["g0", "g1", "g3", "g4", "g2"], dn = st.dn ? new Set(st.dn) : null; for (let i = 0; i <= n; i++) { g.line("gx" + i, X(i), Y(0), X(i), Y(n), { c: "line", w: 1 }); g.line("gy" + i, X(0), Y(i), X(n), Y(i), { c: "line", w: 1 }); g.text("tx" + i, X(i), Y(0) + 13, i, { size: 12.5, bold: st.ax === 0 && st.rc === i }); g.text("ty" + i, X(0) - 12, Y(i), i, { size: 12.5, bold: st.ax === 1 && st.rc === i }); }
    R.forEach(([a, b, c, d], i) => g.box("r" + i, (X(a) + X(c)) / 2, (Y(b) + Y(d)) / 2, (c - a) * u - 4, (d - b) * u - 4, { t: "", r: 6, ...look(st.i === i ? co[i % 5] + "!" : dn && !dn.has(i) ? co[i % 5] + "-" : co[i % 5]) }));
    const cut = (k, v, c, dash) => (st.ax ? g.line(k, X(0) - 5, Y(v), X(n) + 8, Y(v), { c, w: 4, dash, layer: 2 }) : g.line(k, X(v), Y(0) + 4, X(v), Y(n) - 9, { c, w: 4, dash, layer: 2 })); (st.ct || []).forEach((v, q) => cut("c" + q, v, "g2")); if (st.rc != null) cut("rc", st.rc, "red", true); y = Y(0) + 24;
    note("n", st.rc != null ? ["đỏ: xa nhất tới giờ; xanh lá: chỗ cắt", "red: reach so far; green: a cut"] : ["mỗi màu là một hình", "each color is one rectangle"], { size: 13 }); if (st.rc != null) chips("z", [[`xa nhất: ${st.rc}`, `reach: ${st.rc}`], [`chỗ cắt: ${st.ct.length}`, `cuts: ${st.ct.length}`]], (_, i) => (i ? "g2" : "red"), { size: 14 }); }
    if (st.done) ans(answer ? ["được", "yes"] : ["không được", "no"]);
    g.text("floor", 0, y, "");
  },
};
