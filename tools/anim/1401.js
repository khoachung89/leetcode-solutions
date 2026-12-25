const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1401, Circle and Rectangle Overlapping. Find the point of the rectangle nearest to the center by clamping each coordinate on its own. If even that point lies outside the circle, all the others are farther still. Viewers play, pause, step or scrub, switch language, change speed and try random small circles and rectangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 3, 3, 7, 7, 13, 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 0, 0, 1, -1, 3, 1] },
    ex1: { name: ["Tâm nằm ngang bên cạnh", "Center beside the rectangle"], input: [4, 2, 5, 5, 1, 11, 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const x = r(-6, 6), y = r(-4, 4); return [r(1, 6), r(-6, 8), r(-5, 6), x, y, x + r(1, 8), y + r(1, 6)];
  },
  code: [
    ["px = xTâm kẹp vào đoạn [x1, x2]", "px = xCenter clamped into [x1, x2]"],
    ["py = yTâm kẹp vào đoạn [y1, y2]          (p là điểm gần tâm nhất)", "py = yCenter clamped into [y1, y2]          (p is the nearest point)"],
    ["dx = px − xTâm,     dy = py − yTâm", "dx = px − xCenter,     dy = py − yCenter"],
    ["trả về dx² + dy² ≤ r²", "return dx² + dy² ≤ r²"],
  ],

  record([R, a, b, x1, y1, x2, y2]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const px = Math.min(Math.max(a, x1), x2), py = Math.min(Math.max(b, y1), y2), dx = px - a, dy = py - b, d = dx * dx + dy * dy, answer = d <= R * R, box = Math.abs(dx) <= R && Math.abs(dy) <= R, V = (v, l, h) => (v < l ? 0 : v > h ? 2 : 1), sx = V(a, x1, x2), sy = V(b, y1, y2);
    const cl = (nm, v, l, h, p, s) => [s === 1 ? `${num(v)} đã nằm trong đoạn ${num(l)}…${num(h)}, giữ nguyên.` : `${num(v)} nằm ngoài đoạn ${num(l)}…${num(h)}, nên lấy đầu gần nhất: <b>${num(p)}</b>.`, s === 1 ? `${numE(v)} is already within ${numE(l)}…${numE(h)}, so keep it.` : `${numE(v)} is outside ${numE(l)}…${numE(h)}, so take the nearer end: <b>${numE(p)}</b>.`];
    push(0, ["Hình tròn và hình chữ nhật có chạm nhau?", "Do the circle and the rectangle touch?"], [`Hình tròn tâm (${num(a)}; ${num(b)}), bán kính ${num(R)}. Chỉ cần <b>chung một điểm</b> là tính.`, `The circle has center (${numE(a)}, ${numE(b)}) and radius ${numE(R)}. Sharing <b>a single point</b> is enough.`], {});
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], answer ? ["Có ít nhất một điểm của hình chữ nhật nằm trong hình tròn.", "At least one point of the rectangle lies in the circle."] : ["Mọi điểm của hình chữ nhật đều nằm ngoài hình tròn.", "Every point of the rectangle lies outside the circle."], {});
    push(1, ["Xét hình vuông bao quanh hình tròn?", "Test the square around the circle?"], box && !answer ? ["Hình vuông thì <b>có chạm</b>, nhưng hình tròn <b>không tới góc đó</b>. Chia từng trường hợp cạnh, góc thì rất dễ sót.", "The square <b>does overlap</b>, yet the circle <b>never reaches that corner</b>. Splitting into side and corner cases is easy to get wrong."] : ["Lần này thì đúng, nhưng ở <b>góc</b> hình vuông chạm mà hình tròn chưa chắc chạm. Chia từng trường hợp thì rất dễ sót.", "It is right here, but near a <b>corner</b> the square may touch while the circle does not. Splitting into cases is easy to get wrong."], { sq: 1 });
    push(2, ["Chỉ cần xét điểm gần tâm nhất", "Only the nearest point matters"], ["Nếu điểm gần nhất của hình chữ nhật còn nằm ngoài hình tròn thì <b>mọi điểm khác càng xa hơn</b>.", "If even the nearest point of the rectangle is outside the circle, <b>all the others are farther</b>."], { lines: [0, 1] });
    push(2, [`Theo chiều ngang: ${num(px)}`, `Across: ${numE(px)}`], cl("x", a, x1, x2, px, sx), { s: 1, lines: [0] });
    push(2, [`Theo chiều dọc: ${num(py)}`, `Up and down: ${numE(py)}`], cl("y", b, y1, y2, py, sy), { s: 2, lines: [1] });
    push(2, [`Khoảng cách bình phương: ${num(d)}`, `Squared distance: ${numE(d)}`], [`${num(Math.abs(dx))}² + ${num(Math.abs(dy))}² = <b>${num(d)}</b>, còn bán kính bình phương là <b>${num(R * R)}</b>. So bình phương để khỏi lấy căn.`, `${numE(Math.abs(dx))}² + ${numE(Math.abs(dy))}² = <b>${numE(d)}</b>, and the radius squared is <b>${numE(R * R)}</b>. Comparing squares avoids the root.`], { s: 3, lines: [2, 3] });
    end(answer ? [`<b>Có</b>: ${num(d)} ≤ ${num(R * R)}.`, `<b>Yes</b>: ${numE(d)} ≤ ${numE(R * R)}.`] : [`<b>Không</b>: ${num(d)} &gt; ${num(R * R)}.`, `<b>No</b>: ${numE(d)} &gt; ${numE(R * R)}.`], ["Vài phép so sánh và nhân: <b>O(1)</b>.", "A few comparisons and products: <b>O(1)</b>."], ["Hình chữ nhật song song với trục thì hai chiều <b>độc lập</b>: kẹp riêng từng tọa độ.", "For an axis-parallel rectangle the two directions are <b>independent</b>: clamp each coordinate alone."], { s: 3, lines: [3] });
    return { answer, steps, R, a, b, x1, y1, x2, y2, px, py, d, answer };
  },

  draw(st, g, { R, a, b, x1, y1, x2, y2, px, py, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lx = Math.min(a - R, x1), hx = Math.max(a + R, x2), ly = Math.min(b - R, y1), hy = Math.max(b + R, y2), k = Math.min((W - 40) / (hx - lx), 210 / (hy - ly), 34), ox = W / 2 - ((hx - lx) * k) / 2, oy = y + 6, X = (v) => ox + (v - lx) * k, Y = (v) => oy + (hy - v) * k; if (hx - lx <= 40 && hy - ly <= 40) { for (let v = lx; v <= hx; v++) g.line("vx" + v, X(v), Y(hy), X(v), Y(ly), { c: "line", w: 0.7 }); for (let v = ly; v <= hy; v++) g.line("hy" + v, X(lx), Y(v), X(hx), Y(v), { c: "line", w: 0.7 }); } if (st.sq) g.box("sq", X(a), Y(b), 2 * R * k, 2 * R * k, { t: "", r: 2, c: "red", fill: "none", dash: true }); g.box("ci", X(a), Y(b), 2 * R * k, 2 * R * k, { t: "", r: R * k, c: "g0", fill: "tint" }); g.box("re", X((x1 + x2) / 2), Y((y1 + y2) / 2), (x2 - x1) * k, (y2 - y1) * k, { t: "", r: 2, c: "g1", fill: "none", on: true }); const P = (key, vx, vy, c) => g.box(key, X(vx), Y(vy), 10, 10, { t: "", r: 5, c, fill: "solid", layer: 2 }); if (st.s === 1) { g.line("cx", X(a), Y(b), X(px), Y(b), { c: "g3", w: 3, layer: 2 }); P("pp", px, b, "g3"); } if (st.s === 2) { g.line("cx", X(a), Y(b), X(px), Y(b), { c: "g3", w: 3, layer: 2 }); g.line("cy", X(px), Y(b), X(px), Y(py), { c: "g3", w: 3, layer: 2 }); P("pp", px, py, "g3"); } if (st.s === 3) { g.line("dd", X(a), Y(b), X(px), Y(py), { c: answer ? "g2" : "red", w: 3, layer: 2 }); P("pp", px, py, answer ? "g2" : "red"); } P("o", a, b, "g0"); y = Y(ly) + 12; if (st.s >= 1) chips("t", [g.t(["gần nhất: ", "nearest: "]) + (st.s >= 2 ? `(${px}, ${py})` : `(${px}, ?)`).replace(/-/g, "−")].concat(st.s === 3 ? [`${d} ${answer ? "≤" : ">"} ${R * R}`] : []), (v, i) => (i ? (answer ? "g2" : "red") : "g3"), { size: 14.5, h: 28 });
    if (st.done) ans(answer ? ["có chạm", "true"] : ["không chạm", "false"]);
    g.text("floor", 0, y, "");
  },
};
