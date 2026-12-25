const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2079, Watering Plants. Nothing to decide, only to count well. Standing at plant i − 1 with too little water costs 2i extra steps to the river and back, then one step to plant i. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of plants.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 4, 2, 3], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3, 3], 5] },
    ex1: { name: ["Cây nào cũng phải đổ lại", "A refill for every plant"], input: [[3, 3, 3], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = arr(r(1, 8), () => r(1, 7)); return [p, Math.max(...p) + r(0, 6)];
  },
  code: [
    ["số bước = 0,     nước = capacity", "steps = 0,     water = capacity"],
    ["với cây i = 0, 1, …:", "for plant i = 0, 1, …:"],
    ["    nếu nước < plants[i]:     số bước += 2i          (về sông rồi quay lại),     nước = capacity", "    if water < plants[i]:     steps += 2i          (to the river and back),     water = capacity"],
    ["    số bước += 1,     nước −= plants[i]", "    steps += 1,     water −= plants[i]"],
    ["trả về số bước", "return steps"],
  ],

  record([P, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, T = []; let w = K, s = 0; P.forEach((p, i) => { const rf = w < p, b = w; if (rf) { s += 2 * i; w = K; } s++; w -= p; T.push({ i, rf, b, w, s }); }); const answer = s, sm = n <= 8 && Math.max(...P, K) <= 99, rc = T.filter((t) => t.rf).length, trips = []; T.forEach((t) => { if (t.rf || !trips.length) trips.push([t.i, t.i]); else trips[trips.length - 1][1] = t.i; });
    push(0, ["Tưới cây theo thứ tự", "Water the plants in order"], [`Xuất phát từ sông ở vị trí −1, bình chứa ${num(K)}. Không đủ nước cho cây kế thì <b>về sông đổ đầy</b> rồi quay lại. Đếm số bước.`, `Start at the river, place −1, with a can of ${numE(K)}. Not enough for the next plant? <b>Go back to the river</b>, fill up, return. Count the steps.`], { at: -1, w: K, k: 0 });
    push(0, [`Tổng ${num(answer)} bước`, `${numE(answer)} steps in all`], [`Phải quay về sông ${num(rc)} lần. Mỗi hàng là một chuyến đi từ sông.`, `${numE(rc)} return${es(rc)} to the river. Each row is one trip from it.`], { at: n - 1, w: T[n - 1].w, k: n });
    push(1, ["Đi từng bước một?", "Walk step by step?"], ["Đếm từng bước đi và về cũng đúng, nhưng dài dòng: tới cỡ <b>n²</b> bước. Một lần quay về tốn bao nhiêu thì <b>tính được ngay</b>.", "Counting single steps works but is long-winded, up to about <b>n²</b>. The cost of a return <b>can be computed at once</b>."], { at: -1, w: K, k: 0 });
    push(2, ["Một lần quay về tốn 2i bước", "A return costs 2i steps"], ["Từ cây i − 1 về sông là i bước, quay lại chỗ cũ là i bước nữa.", "From plant i − 1 to the river is i steps, and back again another i."], { at: -1, w: K, k: 0, c: 0, lines: [0, 2] });
    if (sm) T.forEach((t) => push(2, t.rf ? [`Cây ${t.i}: + 2 × ${t.i} + 1`, `Plant ${t.i}: + 2 × ${t.i} + 1`] : [`Cây ${t.i}: + 1`, `Plant ${t.i}: + 1`], t.rf ? [`Còn ${t.b} &lt; ${P[t.i]}: phải về sông đổ đầy. Tưới xong còn ${t.w}.`, `${t.b} left &lt; ${P[t.i]}: back to the river. After watering, ${t.w} left.`] : [`Còn ${t.b} ≥ ${P[t.i]}: đủ nước. Tưới xong còn ${t.w}.`, `${t.b} left ≥ ${P[t.i]}: enough. After watering, ${t.w} left.`], { at: t.i, w: t.w, k: t.i + 1, c: t.s, add: t.rf ? 2 * t.i + 1 : 1, lines: t.rf ? [2, 3] : [3] })); else push(2, ["Cứ thế cho từng cây", "The same for each plant"], ["Mỗi cây chỉ một phép tính.", "One calculation per plant."], { at: n - 1, w, k: n, lines: [1, 2, 3] });
    end([`Tổng cộng <b>${num(answer)}</b> bước.`, `<b>${numE(answer)}</b> step${es(answer)} in all.`], ["Một phép tính mỗi cây: <b>O(n)</b>.", "One calculation per plant: <b>O(n)</b>."], ["Mô phỏng? <b>Gộp cả đoạn đường</b> thành một phép cộng. Vừa đủ nước thì vẫn tưới được.", "Simulating? <b>Add a whole walk at once</b>. Exactly enough water is still enough."], { at: n - 1, w, k: n, lines: [4] });
    return { answer, steps, P: sm ? P : [], K, n, sm, trips: sm ? trips : [], out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, K, n, sm, trips, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều cây để vẽ)", "(too many plants to draw)"]); else { const s = Math.min(44, (W - 16) / (n + 1)), X = (i) => W / 2 + (i + 1 - n / 2) * s, yp = y + 42; g.box("rv", X(-1), yp, s - 6, 34, { t: "", r: 4, c: "g0", fill: "solid" }); g.text("rvt", Math.max(26, X(-1)), yp - 27, ["sông", "river"], { size: 12, bold: true, c: "g0" }); P.forEach((v, i) => { const d = i < st.k; g.box("p" + i, X(i), yp, Math.min(32, s - 6), Math.min(32, s - 6), { t: String(v), size: 15, bold: true, r: 16, c: d ? "g2" : "line", fill: d ? "tint" : "pane", on: st.at === i && !st.done }); }); for (let i = -1; i < n; i++) g.text("i" + i, X(i), yp + 27, String(i).replace("-", "−"), { size: 11.5, c: "soft" }); y = yp + 38; const v = trips.filter((t) => t[0] < st.k); trips.forEach(([a, b], z) => { if (a >= st.k) return; const e = Math.min(b, st.k - 1), Yr = y + 10 + z * 22, more = z + 1 < v.length; const cur = z === v.length - 1 && !st.done; g.line("go" + z, X(-1), Yr, X(e), Yr, { c: cur ? "g1" : "g0", w: 3, arrow: !more }); if (more) { g.line("dn" + z, X(e), Yr, X(e), Yr + 8, { c: "g0", w: 3 }); g.line("bk" + z, X(e), Yr + 8, X(-1), Yr + 8, { c: "red", w: 3, arrow: true }); } for (let i = a; i <= e; i++) g.box(`d${z}_${i}`, X(i), Yr, 9, 9, { t: "", r: 4.5, c: "g2", fill: "solid", layer: 2 }); }); y += trips.length * 22 + 8; const bw = Math.min(180, W - 90); g.box("cn", W / 2, y + 12, bw, 20, { t: "", r: 5, c: "g0", fill: "none", layer: 0 }); if (st.w > 0) g.box("cw", W / 2 - bw / 2 + (bw * st.w) / K / 2, y + 12, (bw * st.w) / K, 16, { t: "", r: 4, c: "g0", fill: "solid" }); g.text("ct", W / 2, y + 33, [`nước còn ${st.w} / ${K}`, `water left ${st.w} / ${K}`], { size: 12.5, c: "g0", bold: true }); y += 46; if (st.c != null) chips("c", [[`số bước: ${st.c}`, `steps: ${st.c}`], ...(st.add ? ["+ " + st.add] : [])], (q, i) => (i ? "g1!" : "g1"), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} bước`, `${outE} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
