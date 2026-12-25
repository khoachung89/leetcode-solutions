const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2058, Find the Minimum and Maximum Number of Nodes Between Critical Points. The farthest pair is the first and the last critical point, and the closest pair is always two consecutive ones. So one walk remembering the first and the previous point is enough. Viewers play, pause, step or scrub, switch language, change speed and try random short lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 6, 6, 3, 7, 1, 1, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 1, 2, 5, 1, 2]] },
    ex1: { name: ["Đoạn bằng phẳng không tính", "Flat stretches do not count"], input: [[1, 3, 2, 2, 3, 2, 2, 2, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 11), () => r(1, 7))];
  },
  code: [
    ["đầu = chưa có,     trước = chưa có,     gần = vô cùng", "first = none,     last = none,     closest = infinity"],
    ["đi qua danh sách,     với mỗi nút có đủ hai bên:", "walk the list,     for each node with both neighbours:"],
    ["    lớn hơn hẳn hai bên,   hoặc nhỏ hơn hẳn hai bên   thì là điểm tới hạn:", "    strictly above both,   or strictly below both,   is a critical point:"],
    ["        đã có trước:   gần = min(gần,   i − trước);     chưa có đầu:   đầu = i", "        if last exists:   closest = min(closest,   i − last);     if no first:   first = i"],
    ["        trước = i", "        last = i"],
    ["trả về [gần,   trước − đầu],     ít hơn hai điểm thì [−1, −1]", "return [closest,   last − first],     or [−1, −1] with fewer than two"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, kd = A.map((v, i) => i && i < n - 1 ? (v > A[i - 1] && v > A[i + 1] ? 1 : v < A[i - 1] && v < A[i + 1] ? -1 : 0) : 0), C = kd.map((v, i) => (v ? i : -1)).filter((i) => i >= 0), m = C.length; let bi = -1, g0 = Infinity; for (let z = 1; z < m; z++) if (C[z] - C[z - 1] < g0) { g0 = C[z] - C[z - 1]; bi = z; } const answer = m < 2 ? [-1, -1] : [g0, C[m - 1] - C[0]], sm = n <= 13 && Math.max(...A) <= 999, fin = m < 2 ? {} : { mn: [C[bi - 1], C[bi]], mx: [C[0], C[m - 1]] };
    push(0, ["Đỉnh và đáy trong danh sách", "Peaks and valleys in a list"], ["Nút <b>lớn hơn hẳn</b> hoặc <b>nhỏ hơn hẳn</b> cả hai bên là điểm tới hạn. Hai điểm gần nhau nhất và xa nhau nhất cách bao nhiêu?", "A node <b>strictly above</b> or <b>strictly below</b> both neighbours is critical. How far apart are the closest two and the farthest two?"], {});
    push(0, m < 2 ? ["Không đủ hai điểm: [−1, −1]", "Fewer than two: [−1, −1]"] : [`Gần nhất ${num(answer[0])}, xa nhất ${num(answer[1])}`, `Closest ${numE(answer[0])}, farthest ${numE(answer[1])}`], [m ? `Có ${num(m)} điểm tới hạn.` : "Không có điểm tới hạn nào.", m ? `There ${m === 1 ? "is 1 critical point" : `are ${numE(m)} critical points`}.` : "There is no critical point."], { k: n, ...fin });
    push(1, ["Gom lại rồi so mọi cặp?", "Collect them and compare all pairs?"], ["Có k điểm thì k² cặp. Mà chỉ hai loại cặp là đáng xem.", "With k points there are k² pairs, and only two kinds of pair matter."], { k: 0 });
    push(2, ["Chỉ nhớ điểm đầu và điểm vừa gặp", "Remember the first and the latest"], ["<b>Xa nhất</b>: điểm đầu với điểm cuối. <b>Gần nhất</b>: luôn là hai điểm <b>liền nhau</b>.", "<b>Farthest</b>: the first with the last. <b>Closest</b>: always two <b>consecutive</b> ones."], { k: 0, lines: [0] });
    if (sm) { let f = -1, l = -1, b = null; for (let i = 1; i < n - 1; i++) { const pk = kd[i], was = l; if (!pk) { push(2, [`Nút ${i}: không phải`, `Node ${i}: no`], [A[i] === A[i - 1] || A[i] === A[i + 1] ? "Bằng một bên thì không tính." : "Đang trên đà lên hoặc xuống.", A[i] === A[i - 1] || A[i] === A[i + 1] ? "Equal to a neighbour does not count." : "Still going up or down."], { k: i + 1, i, c: [f, l, b], lines: [1] }); continue; } if (f < 0) f = i; else { const q = i - l; if (b === null || q < b) b = q; } l = i; push(2, pk > 0 ? [`Nút ${i}: đỉnh`, `Node ${i}: a peak`] : [`Nút ${i}: đáy`, `Node ${i}: a valley`], was < 0 ? ["Điểm đầu tiên.", "The first one."] : [`Cách điểm trước ${i - was}, cách điểm đầu ${i - f}.`, `${i - was} from the previous one, ${i - f} from the first.`], { k: i + 1, i, mn: was >= 0 ? [was, i] : null, mx: was >= 0 ? [f, i] : null, c: [f, l, b], lines: [1, 2, 3, 4] }); } if (n < 3) push(2, ["Không nút nào có đủ hai bên", "No node has two neighbours"], ["Danh sách quá ngắn.", "The list is too short."], { k: n, c: [f, l, b], lines: [1] }); } else push(2, ["Trượt ba nút liền nhau", "Slide over three nodes"], ["Danh sách chỉ đi tới được, nên vừa đi vừa đếm vị trí.", "A list only goes forward, so count places on the way."], { lines: [1, 2, 3, 4] });
    end(m < 2 ? ["Đáp án <b>[−1, −1]</b>.", "The answer is <b>[−1, −1]</b>."] : [`Đáp án <b>[${num(answer[0])}, ${num(answer[1])}]</b>.`, `The answer is <b>[${numE(answer[0])}, ${numE(answer[1])}]</b>.`], ["Một lượt, vài biến: <b>O(n)</b>, bộ nhớ O(1).", "One pass, a few variables: <b>O(n)</b>, O(1) memory."], ["Cặp gần nhất trong dãy đã sắp? Luôn là <b>hai cái liền nhau</b>.", "Closest pair in sorted order? Always <b>two neighbours</b>."], { k: n, ...fin, lines: [5] });
    return { answer, steps, A: sm ? A : [], kd, n, sm, out: m < 2 ? "[−1, −1]" : `[${num(answer[0])}, ${num(answer[1])}]`, outE: m < 2 ? "[−1, −1]" : `[${numE(answer[0])}, ${numE(answer[1])}]`, answer };
  },

  draw(st, g, { A, kd, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const s = Math.min(44, (W - 32) / Math.max(1, n - 1)), X = (i) => W / 2 + (i - (n - 1) / 2) * s, hi = Math.max(...A), lo = Math.min(...A), Y = (v) => y0 + ((hi - v) / Math.max(1, hi - lo)) * 104, y0 = y + 18, r = Math.min(13, s / 2 - 1); A.forEach((v, i) => { if (i + 1 < n) g.line("e" + i, X(i), Y(v), X(i + 1), Y(A[i + 1]), { c: st.i === i || st.i === i + 1 ? "g0" : "soft", w: st.i === i || st.i === i + 1 ? 3.4 : 2 }); }); A.forEach((v, i) => { const on = st.k != null && i < st.k && kd[i], cur = st.i === i, c = on ? (kd[i] > 0 ? "g1" : "g3") : cur ? "g0" : "line"; g.box("n" + i, X(i), Y(v), 2 * r, 2 * r, { t: String(v), size: v > 99 ? 11 : Math.min(14, r + 2), bold: true, r, c, fill: on ? "solid" : cur ? "tint" : "pane", on: cur }); g.text("i" + i, X(i), y0 + 130, String(i), { size: 11.5, c: on ? c : "soft", bold: !!on }); }); y = y0 + 144; const br = (key, p, c, t, yy) => { g.line(key, X(p[0]), yy, X(p[1]), yy, { c, w: 4 }); [0, 1].forEach((z) => g.line(key + z, X(p[z]), yy - 5, X(p[z]), yy + 5, { c, w: 3 })); g.text(key + "t", X(p[1]) + 13 > W - 6 ? X(p[0]) - 12 : X(p[1]) + 13, yy, t, { size: 14, bold: true, c }); }; if (st.mn) br("mn", st.mn, "g2", String(st.mn[1] - st.mn[0]), y + 6); if (st.mx) br("mx", st.mx, "red", String(st.mx[1] - st.mx[0]), y + 26); y += 42; if (st.c) { const [f, l, b] = st.c; chips("c", [[`đầu: ${f < 0 ? "–" : f}`, `first: ${f < 0 ? "–" : f}`], [`trước: ${l < 0 ? "–" : l}`, `last: ${l < 0 ? "–" : l}`], [`gần: ${b === null ? "∞" : b}`, `closest: ${b === null ? "∞" : b}`]], (v, i) => ["red", "g0", "g2"][i], { size: 13.5, h: 27 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
