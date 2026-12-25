const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2285, Maximum Total Importance of Roads. Count by city instead of by road. A city's value is added once for every road it has, so the total is value times number of roads. Give the largest value to the city with the most roads. Viewers play, pause, step or scrub, switch language, change speed and try random small road maps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[2, 0], [2, 1], [2, 3], [2, 5], [0, 1], [3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3], [2, 4]]] },
    ex1: { name: ["Hình ngôi sao", "A star"], input: [4, [[0, 1], [0, 2], [0, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 8), s = new Set(), e = []; for (let q = r(1, 10); q--;) { const a = r(0, n - 1), b = r(0, n - 1), k = Math.min(a, b) + "," + Math.max(a, b); if (a !== b && !s.has(k)) { s.add(k); e.push([a, b]); } } return [n, e.length ? e : [[0, 1]]];
  },
  code: [
    ["bậc[c] = số con đường của thành phố c", "degree[c] = number of roads of city c"],
    ["sắp xếp các bậc từ nhỏ tới lớn", "sort the degrees from small to large"],
    ["bậc nhỏ thứ k nhận giá trị k          (k = 1 … n)", "the k-th smallest degree gets value k          (k = 1 … n)"],
    ["trả về tổng của   bậc × giá trị", "return the sum of   degree × value"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = Array(n).fill(0); E.forEach(([a, b]) => { D[a]++; D[b]++; }); const o = D.map((_, i) => i).sort((a, b) => D[a] - D[b] || a - b), V = Array(n); let answer = 0; o.forEach((c, k) => { V[c] = k + 1; answer += D[c] * (k + 1); }); const nv = D.reduce((a, d, i) => a + d * (i + 1), 0), sm = n <= 9 && E.length <= 20; const T = []; let ac = 0; o.forEach((c, k) => { ac += D[c] * (k + 1); T.push([c, k + 1, ac]); });
    push(0, ["Gán giá trị cho các thành phố", "Give values to the cities"], [`Dùng mỗi số từ 1 tới ${num(n)} đúng một lần. Giá trị một con đường là <b>tổng hai đầu</b>. Làm cho tổng mọi con đường lớn nhất.`, `Use each number from 1 to ${numE(n)} once. A road is worth <b>the sum of its two ends</b>. Make the total of all roads as large as possible.`], {});
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], ["Số nhỏ cạnh mỗi thành phố là giá trị được gán.", "The small number at each city is its value."], { v: n });
    push(1, ["Gán theo thứ tự có sẵn?", "Assign in the given order?"], nv < answer ? [`Thành phố 0 nhận 1, thành phố 1 nhận 2… thì chỉ được <b>${num(nv)}</b>.`, `City 0 gets 1, city 1 gets 2… and the total is only <b>${numE(nv)}</b>.`] : ["Lần này trùng hợp đúng. Số cách gán là n giai thừa, <b>không thể</b> thử hết.", "Right by luck. There are n factorial ways, <b>impossible</b> to try."], {});
    push(2, ["Đếm theo thành phố", "Count by city"], ["Giá trị của một thành phố được cộng <b>một lần cho mỗi con đường</b> của nó. Vậy tổng = giá trị × số đường.", "A city's value is added <b>once per road</b> it has. So the total is value × number of roads."], { deg: true, lines: [0] });
    if (sm) { push(2, ["Xếp theo số đường", "Sort by number of roads"], ["Thành phố nhiều đường nhất phải nhận <b>giá trị lớn nhất</b>. Đổi chỗ hai giá trị bất kỳ chỉ làm tổng nhỏ đi hoặc bằng.", "The city with the most roads must get <b>the largest value</b>. Swapping any two values never helps."], { deg: true, tb: 0, lines: [1] }); T.forEach(([c, k, a], z) => push(2, [`Thành phố ${c}: ${D[c]} × ${k} = ${D[c] * k}`, `City ${c}: ${D[c]} × ${k} = ${D[c] * k}`], [`Có ${D[c]} con đường, nhận giá trị <b>${k}</b>. Tổng: <b>${num(a)}</b>.`, `It has ${D[c]} road${es(D[c])} and gets value <b>${k}</b>. Total: <b>${numE(a)}</b>.`], { deg: true, tb: z + 1, v: z + 1, cur: c, lines: [2, 3] })); }
    else push(2, ["Nhiều đường nhận giá trị lớn", "More roads, larger value"], ["Hình dạng bản đồ không quan trọng.", "The shape of the map does not matter."], { lines: [1, 2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Đếm rồi sắp xếp: <b>O(n log n + m)</b>.", "Count, then sort: <b>O(n log n + m)</b>."], ["Tổng của các tích? <b>Lớn ghép với lớn</b>, nhỏ ghép với nhỏ.", "A sum of products? <b>Pair large with large</b>, small with small."], { v: n, tb: sm ? n : undefined, lines: [3] });
    return { answer, steps, n, E: sm ? E : [], D: sm ? D : [], V: sm ? V : [], o: sm ? o : [], sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, E, D, V, o, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bản đồ quá lớn để vẽ)", "(map too large to draw)"]); else { const R = Math.min(70, 40 + n * 5), rx = Math.min(R * 1.35, W / 2 - 52), r = 14, cy = y + R + r + 26, at = (i, q = 1, e = 0) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / n + (n === 2 ? Math.PI / 2 : 0); return [W / 2 + (rx * q + e) * Math.cos(t), cy + (R * q + e) * Math.sin(t)]; }; E.forEach(([a, b], i) => { const p = at(a), q = at(b), on = st.cur === a || st.cur === b; g.line("e" + i, p[0], p[1], q[0], q[1], { c: on ? "g1" : "soft", w: on ? 3 : 1.8 }); }); for (let i = 0; i < n; i++) { const [px, py] = at(i), sh = st.v && V[i] <= st.v, cur = st.cur === i; g.box("n" + i, px, py, 2 * r, 2 * r, { t: String(i), size: 14.5, bold: true, r, c: cur ? "g1" : sh ? "g2" : "g0", fill: "tint", on: cur }); if (sh) { const [qx, qy] = at(i, 1, r + 12); g.box("v" + i, qx, qy, 23, 19, { t: String(V[i]), size: 13, bold: true, r: 5, c: "g3", fill: "solid", layer: 2 }); } } y = cy + R + r + 28; if (st.deg || st.tb != null) { const so = st.tb != null ? o : D.map((_, i) => i), k = st.tb || 0, rows = [so.map((c) => "c" + c).map((s) => s.slice(1)), so.map((c) => String(D[c]))]; if (st.tb != null) { rows.push(so.map((c, z) => (z < k ? String(V[c]) : "")), so.map((c, z) => (z < k ? String(V[c] * D[c]) : ""))); } table("t", rows, (v, i, j) => (v === "" ? "" : ["g0", "g1", "g3", "g2"][i] + (st.cur != null && so[j] === st.cur ? "!" : "")), { side: [["thành phố", "city"], ["số đường", "roads"], ["giá trị", "value"], ["tích", "product"]].slice(0, rows.length), sw: 66, max: 38, h: 26, size: 14 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
