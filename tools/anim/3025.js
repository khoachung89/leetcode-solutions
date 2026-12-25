const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3025, Find the Number of Ways to Place People I. Fix the upper left point and walk right. A point below it works only if it is higher than every partner taken before, because a higher one already taken would lie inside the box. Viewers play, pause, step or scrub, switch language, change speed and try random a few points on a plane.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 6], [2, 2], [3, 4], [5, 5], [4, 1], [6, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[6, 2], [4, 4], [2, 6]]] },
    ex1: { name: ["Đường dốc lên, không cặp nào", "Rising line, no pair"], input: [[[1, 1], [2, 2], [3, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), n = r(3, 7); while (S.size < n) S.add(r(0, 6) + "," + r(0, 6)); return [[...S].map((p) => p.split(",").map(Number))];
  },
  code: [
    ["xếp các điểm theo x tăng,     cùng x thì y giảm", "sort points by x up,     for equal x by y down"],
    ["với mỗi điểm A:", "for each point A:"],
    ["    cao = chưa có", "    high = none"],
    ["    với mỗi điểm B đứng sau A,     B không cao hơn A:", "    for each point B after A,     B not above A:"],
    ["        B cao hơn \"cao\":   đếm += 1,   cao = y của B", "        B is above \"high\":   count += 1,   high = y of B"],
    ["        ngược lại:   điểm ở độ cao \"cao\" nằm trong hộp, bỏ", "        otherwise:   the point at \"high\" lies inside the box, skip"],
    ["trả về đếm", "return count"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [...Q].sort((a, b) => a[0] - b[0] || b[1] - a[1]), n = P.length, sm = n <= 9 && P.flat().every((v) => v <= 12), nm = (i) => (n <= 26 ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i] : String(i + 1)), T = [], AL = []; let answer = 0; for (let i = 0; i < n; i++) { let hi = -1; const ok = [], no = [], up = []; for (let j = i + 1; j < n; j++) { if (P[j][1] > P[i][1]) { up.push(j); continue; } if (P[j][1] > hi) { hi = P[j][1]; ok.push(j); answer++; AL.push([i, j]); } else no.push(j); } if (sm) T.push({ i, ok, no, up, c: answer }); }
    const li = (L) => L.map(nm).join(", ");
    push(0, ["Cặp điểm tạo thành hộp trống", "Pairs of points with an empty box"], ["A ở <b>trên bên trái</b> B. Hộp có hai góc A và B, kể cả biên, <b>không chứa điểm khác</b>.", "A is <b>up and left</b> of B. The box with corners A and B, border included, <b>holds no other point</b>."], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], sm && answer ? [`Đó là <b>${AL.map(([a, b]) => nm(a) + nm(b)).join(", ")}</b>.`, `Namely <b>${AL.map(([a, b]) => nm(a) + nm(b)).join(", ")}</b>.`] : answer ? ["Mỗi cặp có một hộp trống.", "Each has an empty box."] : ["Đáp án là <b>0</b>.", "The answer is <b>0</b>."], { AL: sm ? AL : null });
    push(1, ["Với mỗi cặp, xem lại mọi điểm?", "Recheck all points for each pair?"], ["Tốn <b>O(n³)</b>. Có cách không cần xem lại.", "That is <b>O(n³)</b>. There is a way without rechecking."], {});
    push(2, ["Xếp từ trái sang phải", "Sort from left to right"], ["Điểm chen giữa A và B theo chiều ngang giờ là điểm <b>đứng giữa</b> trong thứ tự.", "A point between A and B sideways now simply <b>stands between</b> them in order."], { c: 0, lines: [0] });
    T.forEach((t) => { const v = [], e = []; if (t.ok.length) { v.push(`Nhận <b>${li(t.ok)}</b>${t.ok.length > 1 ? ", mỗi điểm cao hơn điểm trước" : ""}.`); e.push(`Take <b>${li(t.ok)}</b>${t.ok.length > 1 ? ", each above the one before" : ""}.`); } if (t.no.length) { v.push(`${li(t.no)} bị một điểm đã nhận <b>chắn</b>.`); e.push(`${li(t.no)} ${t.no.length > 1 ? "are" : "is"} <b>blocked</b> by one taken.`); } if (!v.length) { v.push("Bên phải không có điểm nào thấp hơn hoặc bằng nó."); e.push("Nothing to the right is level with it or lower."); } push(2, [`${nm(t.i)} làm góc trên trái`, `${nm(t.i)} as the upper left corner`], [v.join(" "), e.join(" ")], { ...t, lines: t.no.length ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); }); if (!sm) push(2, ["Cố định A, đi sang phải", "Fix A and walk right"], ["Chỉ nhớ độ cao lớn nhất đã nhận.", "Only the highest one taken is kept."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], ["Mỗi A đi một lượt: <b>O(n²)</b>.", "One walk per A: <b>O(n²)</b>."], ["<b>Xếp một chiều</b> xong thì chiều còn lại chỉ cần nhớ một số.", "Once one direction is <b>sorted</b>, a single number handles the other."], { AL: sm ? AL : null, lines: [6] });
    return { answer, steps, P, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { P, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều điểm để vẽ)", "(too many points to draw)"]); else { const mx = Math.max(...P.map((p) => p[0]), 3), my = Math.max(...P.map((p) => p[1]), 3), u = Math.min(44, (W - 60) / mx), v = Math.min(34, 210 / my), x0 = W / 2 - mx * u / 2, yb = y + my * v + 16, X = (q) => x0 + q * u, Y = (q) => yb - q * v, on = st.i != null, L = "ABCDEFGHI"; g.line("ax", X(0) - 14, yb + 14, X(mx) + 14, yb + 14, { c: "soft", w: 1.2 }); g.line("ay", X(0) - 14, yb + 14, X(0) - 14, Y(my) - 12, { c: "soft", w: 1.2 }); const rc = (k, a, b, c) => { const x1 = X(P[a][0]), x2 = X(P[b][0]), y1 = Y(P[a][1]), y2 = Y(P[b][1]); [[x1, y1, x2, y1], [x2, y1, x2, y2], [x2, y2, x1, y2], [x1, y2, x1, y1]].forEach((q, z) => { if (q[0] !== q[2] || q[1] !== q[3]) g.line(k + "_" + z, ...q, { c, w: 2.4 }); }); }; if (on) st.ok.forEach((j) => rc("r" + j, st.i, j, "g2")); if (st.AL) st.AL.forEach(([a, b], q) => g.line("l" + q, X(P[a][0]), Y(P[a][1]), X(P[b][0]), Y(P[b][1]), { c: "g2", w: 2.2 })); P.forEach((p, i) => g.box("p" + i, X(p[0]), Y(p[1]), 22, 22, { t: L[i], size: 14, bold: true, r: 11, layer: 2, ...look(on ? (i === st.i ? "g1#" : st.ok.includes(i) ? "g2!" : st.no.includes(i) ? "red!" : "") : st.AL ? "g2" : "g0") })); y = yb + 24; if (st.c != null) chips("z", [[`đếm: ${st.c}`, `count: ${st.c}`]], () => "g4", { size: 13 }); }
    if (st.done) ans([`${out} cặp`, `${outE} ${one ? "pair" : "pairs"}`]);
    g.text("floor", 0, y, "");
  },
};
