const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2181, Merge Nodes in Between Zeros. Zeros are only separators. Skip the first one, keep a running sum, and every later zero closes a stretch and becomes one new node. Viewers play, pause, step or scrub, switch language, change speed and try random short linked lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 5, 2, 0, 6, 0, 1, 4, 3, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 3, 1, 0, 4, 5, 2, 0]] },
    ex1: { name: ["Chỉ một đoạn", "Only one stretch"], input: [[0, 7, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const q = [0]; for (let z = r(1, 4); z--;) { for (let w = r(1, 3); w--;) q.push(r(1, 9)); q.push(0); } return [q];
  },
  code: [
    ["bỏ qua số 0 đầu tiên;     tổng = 0;     danh sách mới rỗng", "skip the first 0;     total = 0;     empty new list"],
    ["với mỗi nút tiếp theo:", "for every following node:"],
    ["    khác 0:     tổng += giá trị", "    not 0:     total += value"],
    ["    bằng 0:     nối nút mới mang tổng vào cuối,     tổng = 0", "    0:     append a new node with total,     total = 0"],
    ["trả về danh sách mới", "return the new list"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], T = [], n = A.length, sm = n <= 13 && Math.max(...A) < 1000; let t = 0, a = 1; for (let i = 1; i < n; i++) { if (A[i] === 0) { answer.push(t); if (sm) T.push({ i, z: true, t: 0, got: t, a, b: i - 1, R: answer.length }); t = 0; a = i + 1; } else { t += A[i]; if (sm) T.push({ i, t, a, b: i, R: answer.length }); } } const m = answer.length;
    push(0, ["Gộp các nút giữa hai số 0", "Merge the nodes between zeros"], ["Mỗi đoạn nằm giữa hai số 0 thành <b>một nút</b> mang tổng của đoạn. Bỏ hết số 0.", "Each stretch between two zeros becomes <b>one node</b> with its sum. All zeros go."], { R: 0 });
    push(0, [`Còn ${num(m)} nút`, `${numE(m)} node${es(m)} remain${m === 1 ? "s" : ""}`], ["Mỗi đoạn một màu.", "One colour per stretch."], { R: m, seg: true });
    push(1, ["Cứ gặp số 0 là thêm nút?", "Add a node at every 0?"], ["Số 0 <b>đầu tiên</b> chưa có gì phía trước, sẽ sinh ra một nút <b>0 thừa</b>.", "Nothing stands before the <b>first</b> 0, so it would create an <b>extra 0</b> node."], { R: 0, i: 0, bad: true });
    push(2, ["Bắt đầu sau số 0 đầu tiên", "Start after the first 0"], ["Giữ một <b>tổng đang chạy</b>. Các số 0 còn lại là dấu <b>kết thúc đoạn</b>.", "Keep a <b>running total</b>. Every other 0 <b>closes a stretch</b>."], { R: 0, t: 0, sk: true, lines: [0] });
    if (sm) T.forEach((q) => push(2, q.z ? [`Gặp 0: thêm nút ${q.got}`, `A 0: append node ${q.got}`] : [`Cộng ${A[q.i]}`, `Add ${A[q.i]}`], q.z ? ["Chốt đoạn, đặt tổng về 0.", "Close the stretch and reset the total to 0."] : [`Tổng đang chạy: <b>${q.t}</b>.`, `Running total: <b>${q.t}</b>.`], { i: q.i, t: q.t, a: q.a, b: q.b, R: q.R, z: q.z, sk: true, lines: [1, q.z ? 3 : 2] })); else push(2, ["Đi một lượt", "One pass"], ["Mỗi nút xét một lần.", "Every node once."], { lines: [1, 2, 3] });
    end([`Danh sách mới có <b>${num(m)}</b> nút.`, `The new list has <b>${numE(m)}</b> node${es(m)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Có dấu phân cách? <b>Cộng dồn</b>, gặp dấu thì chốt.", "Separators in the data? <b>Accumulate</b>, and close at each one."], { R: m, seg: true, lines: [4] });
    return { answer, steps, A: sm ? A : [], sm, answer };
  },

  draw(st, g, { A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const n = A.length, s = Math.min(46, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 30, bw = s * 0.7; let sg = -1; A.forEach((v, i) => { if (v === 0) sg++; if (i < n - 1) g.line("l" + i, X(i) + bw / 2, yc, X(i + 1) - bw / 2, yc, { c: "soft", w: 1.8, arrow: s > 34 }); const cur = st.i === i, inn = st.a != null && i >= st.a && i <= st.b, c = v === 0 ? "soft" : st.seg ? "g" + (sg % 5) : inn ? "g1" : "g0"; g.box("a" + i, X(i), yc, bw, 34, { t: String(v), size: v > 99 ? 11 : Math.min(17, bw * 0.62), bold: true, r: 7, c: cur && st.bad ? "red" : c, fill: v === 0 ? (cur ? "tint" : "pane") : cur ? "solid" : "tint", on: cur, dash: st.sk && i === 0 }); }); y = yc + 28; if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g1", { size: 14, h: 27 }); y += 6; const m = answer.length, q = Math.min(62, (W - 20) / m), yr = y + 34; g.text("rl", W / 2, y + 4, ["danh sách mới", "the new list"], { size: 12.5, c: "soft" }); for (let i = 0; i < m; i++) { const on = i < st.R, XX = W / 2 + (i - (m - 1) / 2) * q; if (i < m - 1) g.line("m" + i, XX + q * 0.36, yr, XX + q * 0.64, yr, { c: i + 1 < st.R ? "soft" : "line", w: 1.8, arrow: q > 40 }); g.box("r" + i, XX, yr, q * 0.7, 34, { t: on ? String(answer[i]) : "", size: answer[i] > 999 ? 12 : 17, bold: true, r: 7, c: on ? (st.seg ? "g" + (i % 5) : "g2") : "line", fill: on ? "tint" : "none", dash: !on, on: st.z && i === st.R - 1 }); } y = yr + 26; }
    if (st.done) ans(sm ? answer.join(" → ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
