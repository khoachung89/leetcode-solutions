const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3899, Angles of a Triangle. Sort the sides; one inequality decides whether the triangle exists, then the law of cosines gives each angle, already in order because a longer side faces a larger angle. Viewers play, pause, step or scrub, switch language, change speed and try random sides.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 5, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 4, 5]] },
    ex1: { name: ["Dẹt thành một đoạn thẳng", "Flattened into a line"], input: [[2, 4, 2]] },
  },
  expected: (c) => c.output.map((v) => +v.toFixed(4)),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(3, () => r(3, 12))];
  },
  code: [
    ["sắp ba cạnh:  a ≤ b ≤ c", "sort the sides:  a ≤ b ≤ c"],
    ["nếu a + b ≤ c:   return []                       (không có tam giác)", "if a + b ≤ c:   return []                       (no triangle)"],
    ["góc đối diện a = acos((b² + c² − a²) / 2bc)", "angle facing a = acos((b² + c² − a²) / 2bc)"],
    ["góc đối diện b = acos((a² + c² − b²) / 2ac)", "angle facing b = acos((a² + c² − b²) / 2ac)"],
    ["góc đối diện c = acos((a² + b² − c²) / 2ab)", "angle facing c = acos((a² + b² − c²) / 2ab)"],
    ["return ba góc theo đúng thứ tự đó", "return the three angles in that order"],
  ],

  record([S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [a, b, c] = [...S].sort((x, y) => x - y), ok = a + b > c, cs = (o, x, y) => Math.max(-1, Math.min(1, (x * x + y * y - o * o) / (2 * x * y))), an = (o, x, y) => +(Math.acos(cs(o, x, y)) * 180 / Math.PI).toFixed(4), answer = ok ? [an(a, b, c), an(b, a, c), an(c, a, b)] : [];
    const V = (v, k = 2) => (Number.isInteger(+v.toFixed(k)) ? String(+v.toFixed(k)) : v.toFixed(k).replace(".", ",")).replace("-", "−"), E = (v, k = 2) => (Number.isInteger(+v.toFixed(k)) ? String(+v.toFixed(k)) : v.toFixed(k)).replace("-", "−"), sv = answer.map((v) => V(v) + "°").join("; "), se = answer.map((v) => E(v) + "°").join("; ");
    push(0, ["Ba cạnh, ba góc", "Three sides, three angles"], [`Cho độ dài ${S.join(", ")}. Tính ba góc theo thứ tự <b>từ nhỏ tới lớn</b>, bằng độ.`, `Given lengths ${S.join(", ")}, find the three angles <b>from smallest to largest</b>, in degrees.`], { raw: true });
    push(0, ok ? ["Tam giác có thật", "The triangle exists"] : ["Không có tam giác", "There is no triangle"], ok ? [`Ba góc: <b>${sv}</b>.`, `The angles: <b>${se}</b>.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], ok ? { tri: true, k: 3 } : { bar: true });
    push(1, ["Ba số nào cũng thành tam giác?", "Do any three lengths work?"], ["Không. Hai cạnh ngắn nối lại phải <b>dài hơn hẳn</b> cạnh dài nhất, nếu không chúng không gặp nhau hoặc nằm bẹp.", "No. The two short sides together must be <b>strictly longer</b> than the longest, or they never meet or lie flat."], { bar: true });
    push(1, ["Số thực có thể lệch một chút", "Decimals can be slightly off"], ["Với tam giác rất dẹt, cos có thể tính ra 1,0000000001 và acos <b>báo lỗi</b>. Hãy ép về đoạn từ −1 tới 1.", "For a very thin triangle the cosine may come out as 1.0000000001 and acos <b>fails</b>. Clamp it to −1..1."], {});
    push(2, ["Sắp ba cạnh", "Sort the sides"], [`a = <b>${a}</b>, b = <b>${b}</b>, c = <b>${c}</b>.`, `a = <b>${a}</b>, b = <b>${b}</b>, c = <b>${c}</b>.`], { lines: [0] });
    push(2, ["Có thành tam giác không?", "Is it a triangle?"], ok ? [`${a} + ${b} = ${a + b} > ${c}: <b>có</b>. Hai điều kiện còn lại tự đúng.`, `${a} + ${b} = ${a + b} > ${c}: <b>yes</b>. The other two conditions hold by themselves.`] : [`${a} + ${b} = ${a + b}, không lớn hơn ${c}: <b>không</b>.`, `${a} + ${b} = ${a + b}, not more than ${c}: <b>no</b>.`], { bar: true, lines: [1] });
    if (ok) [[a, b, c, "a"], [b, a, c, "b"], [c, a, b, "c"]].forEach(([o, x, y, nm], i) => { const q = x * x + y * y - o * o, d = 2 * x * y; push(2, [`Góc đối diện ${nm}: ${V(answer[i])}°`, `Angle facing ${nm}: ${E(answer[i])}°`], [`cos = (${x * x} + ${y * y} − ${o * o}) / ${d} = ${V(q / d, 3)}, tức <b>${V(answer[i])}°</b>.`, `cos = (${x * x} + ${y * y} − ${o * o}) / ${d} = ${E(q / d, 3)}, that is <b>${E(answer[i])}°</b>.`], { tri: true, k: i + 1, hot: i, lines: [2 + i] }); });
    end(ok ? [`Ba góc: <b>${sv}</b>. Tổng đúng 180°.`, `The angles: <b>${se}</b>. They add up to 180°.`] : ["Không có tam giác: trả về <b>[ ]</b>.", "No triangle: return <b>[ ]</b>."], ["Vài phép tính, <b>thời gian không đổi</b>.", "A handful of operations: <b>constant time</b>."], ["Cạnh dài hơn đối diện <b>góc lớn hơn</b>, nên sắp cạnh xong là góc cũng đã theo thứ tự.", "A longer side faces <b>a larger angle</b>, so once the sides are sorted the angles are too."], ok ? { tri: true, k: 3, lines: [5] } : { bar: true, lines: [1] });
    return { answer, steps, S, a, b, c, ok, V: answer.map((v) => V(v)), E: answer.map((v) => E(v)) };
  },

  draw(st, g, { S, a, b, c, ok, V, E }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.raw) { note("rn", ["ba cạnh đã cho", "the given sides"], { size: 13 }); chips("r", S.map(String), () => ""); } else chips("s", [`a = ${a}`, `b = ${b}`, `c = ${c}`], (v, i) => ["g0", "g1", "g3"][i] + (st.hot === i ? "!" : ""));
    if (st.bar) { const u = Math.min(230, W - 40) / Math.max(a + b, c), x0 = W / 2 - u * Math.max(a + b, c) / 2, y1 = y + 20; g.box("ba", x0 + a * u / 2, y1, a * u - 2, 26, { t: "a", bold: true, c: "g0", ink: "ink", fill: "tint" }); g.box("bb", x0 + a * u + b * u / 2, y1, b * u - 2, 26, { t: "b", bold: true, c: "g1", ink: "ink", fill: "tint" }); g.box("bc", x0 + c * u / 2, y1 + 34, c * u - 2, 26, { t: "c", bold: true, c: "g3", ink: "ink", fill: "tint" }); y = y1 + 60; note("bn", ok ? ["a và b nối nhau dài hơn c", "a and b together are longer than c"] : ["a và b nối nhau không dài hơn c", "a and b together are not longer than c"], { size: 13.5, c: ok ? "g2" : "red", bold: true }); }
    if (st.tri) { const u = Math.min(170, W - 130) / c, px = (b * b + c * c - a * a) / (2 * c), h = Math.sqrt(Math.max(0, b * b - px * px)) * u, x0 = W / 2 - c * u / 2, yb = y + 34 + h, P = [x0, yb], Q = [x0 + c * u, yb], R = [x0 + px * u, yb - h], K = ["g0", "g1", "g3"], T = [P, Q, R], off = [[-22, 18], [22, 18], [0, -17]], side = [[Q, R, 16, -4], [P, R, -16, -4], [P, Q, 0, 17]];
     side.forEach(([s, e, dx, dy], i) => { const f = st.hot === i; g.line("e" + i, s[0], s[1], e[0], e[1], { c: K[i], w: f ? 5 : 3 }); g.text("l" + i, (s[0] + e[0]) / 2 + dx, (s[1] + e[1]) / 2 + dy, ["a", "b", "c"][i], { size: 16, bold: true, c: K[i] }); });
     T.forEach((p, i) => { if (i < st.k) { g.box("v" + i, p[0], p[1], 13, 13, { r: 7, c: K[i], fill: "solid", layer: 2 }); g.text("t" + i, p[0] + off[i][0], p[1] + off[i][1], [V[i] + "°", E[i] + "°"], { size: 15, bold: true, c: K[i] }); } }); y = yb + 34; note("tn", ["góc cùng màu với cạnh đối diện", "an angle has the colour of the side it faces"], { size: 13 }); }
    if (st.done) ans(ok ? [V.map((v) => v + "°").join("; "), E.map((v) => v + "°").join("; ")] : ["danh sách rỗng", "empty list"]);
    g.text("floor", 0, y, "");
  },
};
