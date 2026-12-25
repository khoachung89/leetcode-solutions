const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2564, Substring XOR Queries. XOR undoes itself, so each query just asks for one exact value. Write down in advance where the shortest piece for every value lies (value: from–to); pieces starting with 0 are never the shortest. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings and a few queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["011010", [[3, 5], [7, 10], [2, 9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["101101", [[0, 5], [1, 2]]] },
    ex1: { name: ["Tìm giá trị 0", "Looking for the value 0"], input: ["00011", [[0, 3], [5, 5], [2, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => r(0, 1)).join(""), arr(r(1, 3), () => [r(0, 7), r(0, 7)])];
  },
  code: [
    ["chỗ = bảng rỗng          (giá trị → đoạn ngắn nhất, sớm nhất)", "where = empty map          (value → shortest, earliest piece)"],
    ["với mỗi vị trí đầu i:", "for each start i:"],
    ["    s[i] = 0:   chỉ ghi giá trị 0 ở [i, i]", "    s[i] = 0:   only record the value 0 at [i, i]"],
    ["    s[i] = 1:   kéo dài đến 30 ký tự,     v = v × 2 + s[j],     ghi [i, j] nếu ngắn hơn", "    s[i] = 1:   extend up to 30 characters,     v = v × 2 + s[j],     record [i, j] if shorter"],
    ["với mỗi câu hỏi (a, b):   tra chỗ[a XOR b],     không có thì [−1, −1]", "for each query (a, b):   look up where[a XOR b],     else [−1, −1]"],
  ],

  record([s, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, M0 = new Map(), T = [], sh = n <= 9; for (let i = 0; i < n; i++) { const nw = [], all = []; if (s[i] === "0") { if (!M0.has(0)) { M0.set(0, [i, i]); nw.push(0); } } else { let v = 0; for (let j = i; j < Math.min(n, i + 30); j++) { v = v * 2 + Number(s[j]); all.push(v); const c = M0.get(v); if (!c || c[1] - c[0] > j - i) { M0.set(v, [i, j]); nw.push(v); } } } if (sh) T.push({ i, z: s[i] === "0", nw, all, L: [...M0].map((e) => [e[0], ...e[1]]).sort((a, b) => a[0] - b[0]) }); } const X0 = Q.map(([a, b]) => a ^ b), answer = X0.map((v) => (M0.has(v) ? [...M0.get(v)] : [-1, -1])), sm = sh && M0.size <= 16 && Q.length <= 5, Lf = sm ? T[T.length - 1].L : null, nz = (v) => num(v);
    push(0, ["Tìm đoạn có giá trị cần thiết", "Find the piece with the right value"], ["Mỗi câu hỏi (a, b): tìm đoạn <b>ngắn nhất</b> của chuỗi mà giá trị nhị phân v thoả <b>v XOR a = b</b>.", "Each query (a, b): find the <b>shortest</b> piece whose binary value v gives <b>v XOR a = b</b>."], {});
    push(0, ["XOR tự đảo ngược", "XOR undoes itself"], [`v XOR a = b nghĩa là <b>v = a XOR b</b>. Ví dụ ${num(Q[0][0])} XOR ${num(Q[0][1])} = ${num(X0[0])}.`, `v XOR a = b means <b>v = a XOR b</b>. For example ${numE(Q[0][0])} XOR ${numE(Q[0][1])} = ${numE(X0[0])}.`], { q: 0 });
    push(1, ["Mỗi câu duyệt mọi đoạn?", "Scan all pieces per query?"], ["Có <b>O(n²)</b> đoạn, nhân với tới 100.000 câu hỏi.", "There are <b>O(n²)</b> pieces, times up to 100,000 queries."], {});
    push(2, ["Ghi trước chỗ của từng giá trị", "Record where each value is"], ["Giá trị dưới 2³⁰ nên đoạn dài nhiều nhất <b>30 ký tự</b>. Số 0 đứng đầu chỉ làm dài thêm, bỏ qua.", "Values are below 2³⁰, so pieces have at most <b>30 characters</b>. A leading 0 only adds length: skip."], { L: [], nw: [], lines: [0, 1] });
    if (sm) { T.forEach((t) => push(2, t.z ? [`Bắt đầu ở ${t.i}: là số 0`, `Start at ${t.i}: a 0`] : [`Bắt đầu ở ${t.i}: ${t.all.join(", ")}`, `Start at ${t.i}: ${t.all.join(", ")}`], t.z ? (t.nw.length ? ["Chỉ ghi giá trị <b>0</b> dài 1.", "Just record the value <b>0</b> of length 1."] : ["Giá trị 0 đã có rồi.", "The value 0 is already known."]) : t.nw.length ? [`Mới hoặc ngắn hơn: <b>${t.nw.join(", ")}</b>.`, `New or shorter: <b>${t.nw.join(", ")}</b>.`] : ["Giá trị nào cũng đã có đoạn không dài hơn.", "Each value already has a piece that is no longer."], { L: t.L, nw: t.nw, i: t.i, z: t.z, lines: t.z ? [1, 2] : [1, 3] })); Q.forEach(([a, b], q) => { const h = answer[q], ok = h[0] >= 0; push(2, [`${a} XOR ${b} = ${X0[q]}: ${ok ? `đoạn ${h[0]}–${h[1]}` : "không có"}`, `${a} XOR ${b} = ${X0[q]}: ${ok ? `piece ${h[0]}–${h[1]}` : "none"}`], ok ? [`Đoạn “${s.slice(h[0], h[1] + 1)}” có giá trị ${X0[q]}.`, `The piece “${s.slice(h[0], h[1] + 1)}” has value ${X0[q]}.`] : [`Không đoạn nào có giá trị ${X0[q]}: trả lời <b>[−1, −1]</b>.`, `No piece has value ${X0[q]}: answer <b>[−1, −1]</b>.`], { L: Lf, nw: ok ? [X0[q]] : [], q, h: ok ? h : null, lines: [4] }); }); } else push(2, ["Lập bảng rồi tra", "Build the map, then look up"], ["Khoảng 30n mục, mỗi câu hỏi tra một lần.", "About 30n entries, one lookup per query."], { lines: [1, 2, 3, 4] });
    end([`Đã trả lời <b>${num(Q.length)}</b> câu hỏi.`, `<b>${numE(Q.length)}</b> quer${Q.length === 1 ? "y" : "ies"} answered.`], ["Lập bảng một lần, mỗi câu O(1): <b>O(30n + q)</b>.", "One map, O(1) per query: <b>O(30n + q)</b>."], ["Nhiều câu hỏi trên cùng dữ liệu? <b>Tính sẵn mọi đáp án</b> có thể hỏi.", "Many queries, same data? <b>Prepare every answer</b> that can be asked."], { L: Lf, nw: [], q: 99 });
    return { answer, steps, s, Q, X0, sm, answer };
  },

  draw(st, g, { s, Q, X0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const h = st.h; cells("a", [...s], (_, i) => (h ? (i >= h[0] && i <= h[1] ? "g2!" : "-") : st.i != null ? (i === st.i ? "g1!" : i > st.i && !st.z ? "g1" : "-") : ""), { max: 40 }); chips("q", Q.map((q, i) => (st.q >= i || st.L ? `${q[0]}, ${q[1]} → ${X0[i]}` : `${q[0]}, ${q[1]}`)), (_, i) => (i === st.q ? (h || !st.L ? "g2!" : "red!") : ""), { size: 13, h: 27 }); if (st.L) { note("n", ["giá trị: từ–đến", "value: from–to"], { size: 12.5 }); if (st.L.length) chips("L", st.L.map((e) => `${e[0]}: ${e[1]}–${e[2]}`), (_, i) => (st.nw.includes(st.L[i][0]) ? (st.q != null ? "g2!" : "g1!") : "g3"), { size: 12.5, h: 25, min: 40 }); } }
    if (st.done) ans(sm ? answer.map((a) => `[${a.join(", ").replace(/-/g, "−")}]`).join(" ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
