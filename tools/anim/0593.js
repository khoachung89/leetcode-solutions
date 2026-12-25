const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 593, Valid Square. The order of the points is unknown, but the six distances between them do not depend on any order. A square shows four equal small ones and two equal large ones, exactly twice as big when squared. Viewers play, pause, step or scrub, switch language, change speed and try random squares, rhombi and other sets of four points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1], [2, 5], [3, 2], [-1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 0], [1, 1], [1, 0], [0, 1]] },
    ex1: { name: ["Hình thoi", "A rhombus"], input: [[0, 0], [2, 1], [3, 3], [1, 2]] },
    ex2: { name: ["Hình chữ nhật", "A rectangle"], input: [[0, 0], [3, 0], [3, 2], [0, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let P; const x = r(0, 3), z = r(0, 3); if (r(0, 1)) { const a = r(0, 2), b = r(a ? 0 : 1, 2); P = [[x, z], [x + a, z + b], [x + a - b, z + b + a], [x - b, z + a]]; if (r(0, 3) === 0) P[r(0, 3)][r(0, 1)] += 1; } else P = arr(4, () => [r(0, 4), r(0, 4)]); for (let i = 3; i > 0; i--) { const j = r(0, i); [P[i], P[j]] = [P[j], P[i]]; } return P;
  },
  code: [
    ["d = bình phương khoảng cách của cả 6 cặp điểm,     sắp tăng dần", "d = squared distances of all 6 pairs,     sorted"],
    ["d[0] > 0 (không điểm nào trùng)", "d[0] > 0 (no two points coincide)"],
    ["và 4 số đầu bằng nhau (bốn cạnh)", "and the first 4 are equal (the sides)"],
    ["và 2 số cuối bằng nhau,     gấp đôi số đầu (hai đường chéo)", "and the last 2 are equal,     twice the first (the diagonals)"],
  ],

  record([p1, p2, p3, p4]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [p1, p2, p3, p4], L = "ABCD", E = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const x = P[i][0] - P[j][0], z = P[i][1] - P[j][1]; E.push({ i, j, x: Math.abs(x), z: Math.abs(z), d: x * x + z * z }); } const O = E.map((_, k) => k).sort((a, b) => E[a].d - E[b].d || a - b), d = O.map((k) => E[k].d), c0 = d[0] > 0, c1 = d[0] === d[3], c2 = d[4] === d[5] && d[4] === 2 * d[0], answer = c0 && c1 && c2, xs = P.map((p) => p[0]), zs = P.map((p) => p[1]), rg = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)), sm = rg <= 13, nm = (e) => L[e.i] + L[e.j], why = !c0 ? 0 : !c1 ? 1 : 2;
    push(0, ["Bốn điểm này là hình vuông?", "Are these four points a square?"], [`${sm ? P.map((p, i) => `${L[i]} (${p.map((v) => num(v)).join(", ")})`).join(", ") + ". " : ""}Không biết điểm nào nằm cạnh điểm nào, và hình vuông có thể <b>nằm nghiêng</b>.`, `${sm ? P.map((p, i) => `${L[i]} (${p.map((v) => numE(v)).join(", ")})`).join(", ") + ". " : ""}We do not know which points are neighbours, and the square may be <b>tilted</b>.`], { k: -1 });
    push(0, answer ? ["Đúng là hình vuông", "Yes, a square"] : ["Không phải hình vuông", "Not a square"], answer ? [`Cạnh bình phương là ${num(d[0])}.`, `The side squared is ${numE(d[0])}.`] : c0 && c1 ? ["Bốn cạnh bằng nhau nhưng hai đường chéo khác nhau: hình thoi.", "Four equal sides but different diagonals: a rhombus."] : c0 ? ["Bốn cạnh không bằng nhau.", "The four sides are not equal."] : ["Có hai điểm trùng nhau.", "Two points coincide."], { k: 5, fi: 1 });
    push(1, ["Đoán thứ tự các đỉnh rồi đo góc?", "Guess the order and measure angles?"], ["Có <b>ba cách</b> nối bốn điểm thành một vòng, mỗi cách lại phải kiểm tra cạnh và góc. Rất dễ <b>sót trường hợp</b>.", "There are <b>three ways</b> to join four points into a loop, each with sides and angles to check. Cases are <b>easily missed</b>."], { k: -1 });
    push(2, ["Sáu khoảng cách không cần thứ tự", "Six distances need no order"], ["Bốn điểm có <b>6 cặp</b>. Hình vuông cho đúng <b>4 số nhỏ bằng nhau</b> (cạnh) và <b>2 số lớn bằng nhau</b> (đường chéo). Dùng bình phương nên toàn số nguyên.", "Four points make <b>6 pairs</b>. A square gives <b>4 equal small numbers</b> (sides) and <b>2 equal large ones</b> (diagonals). Squares keep everything whole."], { k: -1, lines: [0] });
    if (sm) E.forEach((e, k) => push(2, [`${nm(e)}: ${e.x}² + ${e.z}² = ${e.d}`, `${nm(e)}: ${e.x}² + ${e.z}² = ${e.d}`], [`Lệch ngang ${e.x}, lệch dọc ${e.z}.`, `${e.x} across, ${e.z} up or down.`], { k, cur: 1, lines: [0] })); else push(2, ["Tính sáu khoảng cách", "Compute six distances"], [d.map((v) => num(v)).join(", ") + ".", d.map((v) => numE(v)).join(", ") + "."], { k: -1, lines: [0] });
    push(2, ["Sắp xếp rồi so", "Sort and compare"], [`${c0 ? "Không điểm nào trùng." : "Số đầu là 0: <b>hai điểm trùng nhau</b>."} ${c1 ? `Bốn số đầu đều là ${num(d[0])}.` : `Bốn số đầu <b>không bằng nhau</b>.`} ${c2 && c0 ? `Hai số cuối đều là 2 × ${num(d[0])} = ${num(d[4])}.` : c0 && c1 ? `Hai số cuối là ${num(d[4])} và ${num(d[5])}, <b>không phải</b> đều là ${num(2 * d[0])}.` : ""}`, `${c0 ? "No points coincide." : "The first is 0: <b>two points coincide</b>."} ${c1 ? `The first four are all ${numE(d[0])}.` : `The first four are <b>not equal</b>.`} ${c2 && c0 ? `The last two are both 2 × ${numE(d[0])} = ${numE(d[4])}.` : c0 && c1 ? `The last two are ${numE(d[4])} and ${numE(d[5])}, <b>not</b> both ${numE(2 * d[0])}.` : ""}`], { k: 5, so: 1, lines: answer ? [1, 2, 3] : [why + 1] });
    end(answer ? ["Là hình vuông: <b>true</b>.", "A square: <b>true</b>."] : ["Không phải: <b>false</b>.", "Not a square: <b>false</b>."], ["Luôn chỉ sáu khoảng cách: <b>O(1)</b>.", "Always just six distances: <b>O(1)</b>."], ["Không biết thứ tự thì tìm đại lượng <b>không phụ thuộc thứ tự</b>.", "If the order is unknown, look for quantities that <b>do not depend on it</b>."], { k: 5, so: 1, fi: 1 });
    return { answer, steps, P: sm ? P : [], E: sm ? E.map((e) => ({ i: e.i, j: e.j, d: e.d, t: nm(e) })) : [], O, s0: d[0], sm, c1: c0 && c1, answer };
  },

  draw(st, g, { P, E, O, s0, sm, c1, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(tọa độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const xs = P.map((p) => p[0]), zs = P.map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...zs), e = Math.max(...zs), u = Math.min(46, (W - 70) / Math.max(1, b - a), 176 / Math.max(1, e - c)), hh = (e - c) * u, x0 = W / 2 - ((a + b) / 2) * u, y0 = y + 22 + hh, X = (v) => x0 + v * u, Y = (v) => y0 - (v - c) * u; for (let i = a; i <= b; i++) for (let j = c; j <= e; j++) if (!P.some((p) => p[0] === i && p[1] === j)) g.box("o" + i + "_" + j, X(i), Y(j), 4, 4, { t: "", r: 2, c: "line", fill: "tint", layer: 0 }); const side = (k) => E[k].d === s0, col = (k) => (st.so || st.fi ? (answer ? (side(k) ? "g2" : "g3") : c1 ? (side(k) ? "g2" : "red") : "g1") : "g0"); E.forEach((q, k) => { if (k > st.k || !q.d) return; const cur = st.cur && k === st.k; g.line("l" + k, X(P[q.i][0]), Y(P[q.i][1]), X(P[q.j][0]), Y(P[q.j][1]), { c: cur ? "g1" : col(k), w: cur ? 4.5 : 2.4, dash: (st.so || st.fi) && c1 && !side(k), layer: 0 }); }); const seen = {}; P.forEach((p, i) => { (seen[p] ??= []).push("ABCD"[i]); }); Object.values(seen).forEach((l) => { const p = P["ABCD".indexOf(l[0])], q = st.cur && (l.includes("ABCD"[E[st.k].i]) || l.includes("ABCD"[E[st.k].j])); g.box("p" + l[0], X(p[0]), Y(p[1]), 18 + l.length * 8, 26, { t: l.join(""), size: 14, bold: true, r: 13, c: q ? "g1" : "g0", fill: q ? "solid" : "tint", layer: 1 }); }); y = y0 + 30; const cw = Math.min(56, (W - 10) / 6), xl = W / 2 - 3 * cw; E.forEach((q, k) => { const s = st.so ? O.indexOf(k) : k, on = k <= st.k, cur = st.cur && k === st.k; g.text("t" + k, xl + (s + 0.5) * cw, y + 4, q.t, { size: 12.5, c: "soft", bold: cur }); g.box("d" + k, xl + (s + 0.5) * cw, y + 28, cw - 5, 30, { t: on ? String(q.d) : "", size: 15, bold: true, r: 6, c: cur ? "g1" : on ? col(k) : "line", fill: on ? "tint" : "pane", on: cur }); }); y += 50; }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
