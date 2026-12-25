const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4117, Minimum Range After Sum Operations. Three numbers, and any one may be replaced by the sum of the other two. The replaced number is always the largest, so after a move the range equals the larger of the two that stayed. Viewers play, pause, step or scrub, switch language, change speed and try random triples.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, 2, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 7, 6] },
    ex1: { name: ["Hai số lớn", "Two large ones"], input: [1, 20, 20] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 15), r(1, 15), r(1, 15)];
  },
  code: [
    ["x ≤ y ≤ z là ba số đã sắp xếp", "x ≤ y ≤ z are the three numbers, sorted"],
    ["không làm gì: khoảng = z − x", "do nothing: range = z − x"],
    ["thay z bằng x + y: khoảng = (x + y) − x = y", "replace z by x + y: range = (x + y) − x = y"],
    ["return min(z − x, y)", "return min(z − x, y)"],
  ],

  record([a, b, c]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [x, y, z] = [a, b, c].sort((p, q) => p - q), answer = Math.min(z - x, y), A = [x, y, z], two = [x, y, x + y];
    push(0, ["Thay một số bằng tổng hai số kia", "Replace one by the sum of the others"], [`Ba số ${a}, ${b}, ${c}. Mỗi lần được chọn một số và thay nó bằng <b>tổng hai số còn lại</b>.`, `Three numbers ${a}, ${b}, ${c}. Each move picks one and replaces it by <b>the sum of the other two</b>.`], { v: [a, b, c] });
    push(0, ["Khoảng nhỏ nhất là bao nhiêu?", "How small can the range get?"], [`Khoảng là số lớn nhất trừ số nhỏ nhất, lúc đầu là ${z} − ${x} = ${z - x}. Nhỏ nhất đạt được: <b>${answer}</b>.`, `The range is largest minus smallest, at first ${z} − ${x} = ${z - x}. The smallest reachable: <b>${answer}</b>.`], { v: [a, b, c], span: true });
    push(1, ["Thử mọi dãy thao tác?", "Try every sequence of moves?"], [`Các số cứ <b>lớn mãi</b>: ${x}, ${y}, ${z} → ${y + z}, ${y}, ${z} → ${y + z}, ${y + 2 * z}, ${z}… Không bao giờ thử hết được.`, `The numbers <b>keep growing</b>: ${x}, ${y}, ${z} → ${y + z}, ${y}, ${z} → ${y + z}, ${y + 2 * z}, ${z}… There is no end to try.`], { v: [y + z, y + 2 * z, z], span: true, bad: true });
    push(2, ["Sắp xếp ba số", "Sort the three"], [`Thứ tự không quan trọng: x = <b>${x}</b>, y = <b>${y}</b>, z = <b>${z}</b>.`, `Order does not matter: x = <b>${x}</b>, y = <b>${y}</b>, z = <b>${z}</b>.`], { v: A, xyz: true, lines: [0] });
    push(2, ["Số vừa thay luôn là lớn nhất", "The replaced one is always the largest"], ["Mọi số đều dương, nên tổng hai số lớn hơn từng số. Khoảng mới = (p + q) − số bé = <b>số lớn hơn trong hai số giữ lại</b>.", "All numbers are positive, so a sum beats both parts. New range = (p + q) − the smaller = <b>the larger of the two we kept</b>."], { v: two, now: 2, span: true, lines: [2] });
    push(2, ["Thay x hoặc y?", "Replace x or y?"], [`Thì z = ${z} còn lại, khoảng mới ít nhất là <b>${z}</b>. Không tốt.`, `Then z = ${z} stays, and the new range is <b>${z}</b>. Not good.`], { v: [y + z, y, z], now: 0, span: true, bad: true, lines: [2] });
    push(2, ["Thay z, số lớn nhất", "Replace z, the largest"], [`Giữ ${x} và ${y}, số mới là ${x + y}. Khoảng = ${x + y} − ${x} = <b>${y}</b>, đúng bằng y.`, `Keep ${x} and ${y}; the new number is ${x + y}. Range = ${x + y} − ${x} = <b>${y}</b>, which is y.`], { v: two, now: 2, span: true, lines: [2] });
    push(2, ["Làm thêm có tốt hơn không?", "Would more moves help?"], [`Không. Thay tiếp ${x} hoặc ${y} thì phải giữ ${x + y}, khoảng càng lớn. Từ lần đầu trở đi khoảng <b>không bao giờ nhỏ hơn y</b>.`, `No. Replacing ${x} or ${y} next keeps ${x + y}, so the range grows. After the first move it is <b>never below y</b>.`], { v: [y + x + y, y, x + y], now: 0, span: true, bad: true, lines: [2] });
    push(2, ["Chỉ còn hai lựa chọn", "Only two choices remain"], [`Không làm gì: ${z} − ${x} = <b>${z - x}</b>. Thay z một lần: <b>${y}</b>.`, `Do nothing: ${z} − ${x} = <b>${z - x}</b>. Replace z once: <b>${y}</b>.`], { v: A, xyz: true, span: true, duo: true, lines: [1, 2] });
    end([`min(${z - x}, ${y}) = <b>${answer}</b>.`, `min(${z - x}, ${y}) = <b>${answer}</b>.`], ["Chỉ sắp xếp ba số và một phép so sánh: <b>O(1)</b>.", "Sort three numbers and compare once: <b>O(1)</b>."], ["Khi trạng thái lớn vô hạn, hãy tìm điều <b>luôn đúng sau mỗi thao tác</b>. Nó thường xóa sạch phần phải thử.", "When the states never end, look for what is <b>true after every move</b>. It often removes the search altogether."], { v: z - x <= y ? A : two, span: true, duo: true, lines: [3] });
    return { answer, steps, S: [x, y, z] };
  },

  draw(st, g, { S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const v = st.v, lo = Math.min(...v), hi = Math.max(...v); y += 8; const c = bars("a", v, 140, (q, i) => (i === st.now ? "g1!" : st.bad ? "red" : "g0"), { max: 78, top: Math.max(hi, S[0] + S[1]), x: W / 2 - 34 });
    if (st.xyz) ["x", "y", "z"].forEach((s, i) => g.text("n" + i, c.X(i), y + 6, s, { size: 15, bold: true, c: "g3" })); if (st.now !== undefined) g.text("nw", c.X(st.now), y + 6, ["số mới", "new"], { size: 13, bold: true, c: "g1" }); y += 20;
    if (st.span) { const X = c.X(2) + 62, a = c.Y(hi), b = c.Y(lo), col = st.bad ? "red" : "g2"; if (hi > lo) g.line("sp", X, a, X, b, { c: col, w: 4 }); g.line("s1", c.X(v.indexOf(hi)) + 36, a, X + 6, a, { c: col, dash: true }); g.line("s2", c.X(v.indexOf(lo)) + 36, b, X + 6, b, { c: col, dash: true }); g.text("sv", X + 14, (a + b) / 2, hi - lo, { size: 18, bold: true, c: col, a: "start" }); }
    if (st.duo) chips("d", [[`không làm gì: ${S[2] - S[0]}`, `do nothing: ${S[2] - S[0]}`], [`thay z: ${S[1]}`, `replace z: ${S[1]}`]], (w, i) => ((i ? S[1] : S[2] - S[0]) === answer ? "g2" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
