const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2746, Decremental String Concatenation. A new word touches only the first or the last letter of what is built. So strings with the same two end letters are equal for the future, and only the shortest of them is kept. The table holds one row per pair of ends. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of two-letter words over a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ab", "ca", "bc", "ad"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["aa", "ab", "bc"]] },
    ex1: { name: ["Toàn một chữ", "A single letter only"], input: [["a", "a", "a", "a"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => arr(r(1, 3), () => "abc"[r(0, 2)]).join(""))];
  },
  code: [
    ["ngắn[đầu, cuối của từ thứ nhất] = độ dài của nó", "short[first, last letter of the first word] = its length"],
    ["với mỗi từ w tiếp theo (đầu f, cuối l, dài n),     với mỗi trạng thái (a, b):", "for each next word w (first f, last l, length n),     for each state (a, b):"],
    ["    đặt sau:   mới[a, l] = min(…,   ngắn[a, b] + n,   bớt 1 nếu b = f)", "    put after:   new[a, l] = min(…,   short[a, b] + n,   minus 1 if b = f)"],
    ["    đặt trước:   mới[f, b] = min(…,   ngắn[a, b] + n,   bớt 1 nếu l = a)", "    put before:   new[f, b] = min(…,   short[a, b] + n,   minus 1 if l = a)"],
    ["trả về giá trị nhỏ nhất trong bảng", "return the smallest value in the table"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = A.length <= 6 && A.every((w) => w.length <= 4), jn = (s, w) => (s.at(-1) === w[0] ? s + w.slice(1) : s + w), tot = A.reduce((a, w) => a + w.length, 0); let M = new Map([[A[0][0] + A[0].at(-1), { n: A[0].length, s: A[0], t: 0 }]]), g0 = A[0]; const T = [], ls = (Q) => [...Q].sort((a, b) => a[1].n - b[1].n || (a[0] < b[0] ? -1 : 1)).map(([k, v]) => ({ k, ...v })), first = ls(M); for (let i = 1; i < A.length; i++) { const w = A[i], N = new Map(), put = (k, n, s, t) => { const o = N.get(k); if (!o || n < o.n) N.set(k, { n, s, t }); }; for (const [k, v] of M) { put(k[0] + w.at(-1), v.n + w.length - (k[1] === w[0] ? 1 : 0), sm ? jn(v.s, w) : "", 1); put(w[0] + k[1], v.n + w.length - (w.at(-1) === k[0] ? 1 : 0), sm ? jn(w, v.s) : "", 2); } const was = M.size; M = N; if (sm) { const x = jn(g0, w), z = jn(w, g0); g0 = x.length <= z.length ? x : z; T.push({ i, L: ls(M), c: was * 2 }); } } const fin = ls(M), answer = fin[0].n;
    push(0, ["Ghép từng từ vào trước hoặc sau", "Attach each word before or after"], ["Theo đúng thứ tự các từ. Hai đầu chạm nhau <b>cùng chữ</b> thì gộp làm một. Tìm độ dài ngắn nhất.", "Words come in order. If touching ends are <b>the same letter</b> they merge. Find the shortest length."], {});
    push(0, [`Ngắn nhất là ${num(answer)}`, `The shortest is ${numE(answer)}`], sm ? [`Ví dụ <b>${fin[0].s}</b>, thay vì ${tot} chữ.`, `For example <b>${fin[0].s}</b>, instead of ${tot} letters.`] : ["Mỗi lần ghép bớt được nhiều nhất một chữ.", "Each joining saves at most one letter."], {});
    push(1, ["Mỗi lần cứ chọn bên ngắn hơn?", "Always take the shorter side?"], sm && g0.length > answer ? [`Được <b>${g0}</b> dài ${g0.length}, tệ hơn ${answer}: bớt ngay một chữ có thể làm mất dịp sau.`, `That gives <b>${g0}</b> of length ${g0.length}, worse than ${answer}: saving now can cost later.`] : ["Bớt ngay một chữ có thể làm <b>mất dịp sau</b>. Thử hết thì có 2ⁿ⁻¹ cách.", "Saving one letter now can <b>cost later</b>. Trying all means 2ⁿ⁻¹ ways."], {});
    push(2, ["Chỉ hai chữ ở hai đầu đáng kể", "Only the two end letters matter"], ["Từ mới không bao giờ chạm phần giữa. Cùng chữ đầu và chữ cuối thì <b>giữ chuỗi ngắn hơn</b>.", "New words never touch the middle. With the same first and last letters, <b>keep the shorter</b>."], sm ? { L: first, i: 0, lines: [0] } : { lines: [0] });
    T.forEach((t) => push(2, [`Thêm "${A[t.i]}"`, `Add "${A[t.i]}"`], [`${t.c / 2} trạng thái × 2 bên = ${t.c} chuỗi, còn lại <b>${t.L.length}</b> cặp đầu, cuối.`, `${t.c / 2} state${es(t.c / 2)} × 2 sides = ${t.c} strings, leaving <b>${t.L.length}</b> pair${es(t.L.length)} of ends.`], { L: t.L, i: t.i, on: true, lines: [1, 2, 3] })); if (!sm) push(2, ["Cập nhật bảng cho từng từ", "Update the table word by word"], ["Nhiều nhất 26 × 26 trạng thái.", "At most 26 × 26 states."], { lines: [1, 2, 3] });
    end([`Độ dài ngắn nhất: <b>${num(answer)}</b>.`, `The shortest length: <b>${numE(answer)}</b>.`], ["Mỗi từ duyệt 26 × 26 trạng thái: <b>O(676 × n)</b>.", "26 × 26 states per word: <b>O(676 × n)</b>."], ["Hỏi: tương lai <b>nhìn thấy gì</b> ở quá khứ? Đó chính là trạng thái.", "Ask what the future can <b>see</b> of the past. That is the state."], { L: sm ? fin : null, fin: true, lines: [4] });
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { chips("w", A, (_, i) => (st.i == null ? "g0" : i === st.i ? "g1!" : i < st.i ? "g0" : "-"), { size: 15, h: 30 }); if (st.L) { const h = 27, u = 26, x0 = W / 2 - 104, y0 = y + 20; g.text("h1", x0 + 13, y + 6, ["đầu", "first"], { size: 12, c: "soft" }); g.text("h2", x0 + 49, y + 6, ["cuối", "last"], { size: 12, c: "soft" }); g.text("h3", x0 + 88, y + 6, ["dài", "length"], { size: 12, c: "soft" }); g.text("h4", x0 + 118, y + 6, ["chuỗi ngắn nhất", "shortest string"], { size: 12, c: "soft", a: "start" }); st.L.forEach((e, r) => { const yy = y0 + r * h + 10, b = st.fin && r === 0; g.box("a" + e.k, x0 + 13, yy, u, h - 5, { t: e.k[0], size: 14, bold: true, ...look(b ? "g2!" : "g0") }); g.box("z" + e.k, x0 + 49, yy, u, h - 5, { t: e.k[1], size: 14, bold: true, ...look(b ? "g2!" : "g3") }); g.box("n" + e.k, x0 + 88, yy, u + 6, h - 5, { t: String(e.n), size: 14, bold: true, ...look(b ? "g2#" : e.n === st.L[0].n ? "g2!" : "") }); g.text("s" + e.k, x0 + 118, yy, e.s, { size: 14, a: "start", bold: b, c: b ? "g2" : "ink" }); }); y = y0 + st.L.length * h + 6; } }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
