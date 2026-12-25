const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2766, Relocate Marbles. All marbles of a place move together, so counting them is needless: a set of occupied places is enough. Each move removes the source, then adds the target, in this order. Viewers play, pause, step or scrub, switch language, change speed and try random marbles on places 1 to 9 with a few moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 3, 6, 8], [3, 6, 1, 5], [5, 5, 1, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 6, 7, 8], [1, 7, 2], [2, 9, 5]] },
    ex1: { name: ["Dồn hết vào một chỗ", "All in one place"], input: [[1, 1, 3, 3], [1, 3], [2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(2, 6), () => r(1, 9)), S = new Set(a), F = [], G = []; for (let i = r(2, 5); i; i--) { const q = [...S], f = q[r(0, q.length - 1)], t = r(1, 9); F.push(f); G.push(t); S.delete(f); S.add(t); } return [a, F, G];
  },
  code: [
    ["tập = các vị trí đang có bi", "set = the places holding marbles"],
    ["với mỗi lượt (từ, đến):", "for each move (from, to):"],
    ["    xóa \"từ\" khỏi tập          (mọi bi ở đó đi cùng nhau)", "    remove \"from\" from the set          (all its marbles leave together)"],
    ["    thêm \"đến\" vào tập          (xóa trước, thêm sau)", "    add \"to\" to the set          (remove first, then add)"],
    ["trả về tập đã sắp tăng dần", "return the set, sorted"],
  ],

  record([A, F, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const top = Math.max(...A, ...G), sm = top <= 12 && F.length <= 7 && A.length <= 10, S = new Set(A), C = Array(sm ? top + 1 : 0).fill(0), T = []; if (sm) A.forEach((v) => C[v]++); const C0 = [...C], s0 = S.size; F.forEach((f, i) => { const t = G[i], had = S.has(t) && t !== f; S.delete(f); S.add(t); if (sm) { const q = C[f]; C[f] = 0; C[t] += q; T.push({ f, t, had, q, C: [...C], S: [...S].sort((a, b) => a - b) }); } }); const answer = [...S].sort((a, b) => a - b);
    push(0, ["Dời bi qua từng lượt", "Move marbles turn by turn"], ["Mỗi lượt lấy <b>toàn bộ</b> bi ở một vị trí chuyển sang vị trí khác. Cuối cùng những chỗ nào còn bi?", "Each move takes <b>all</b> marbles of one place to another. Which places hold marbles at the end?"], { C: C0 });
    push(0, [`Còn ${num(answer.length)} vị trí có bi`, `${numE(answer.length)} place${es(answer.length)} hold${answer.length === 1 ? "s" : ""} marbles`], sm ? [`Đó là <b>${answer.join(", ")}</b>.`, `They are <b>${answer.join(", ")}</b>.`] : ["Liệt kê theo thứ tự tăng dần.", "Listed in increasing order."], { C: [...C], S: sm ? answer : null });
    push(1, ["Theo dõi từng viên bi?", "Track every single marble?"], ["Thừa: mỗi lượt có thể phải sửa <b>rất nhiều viên</b>.", "Needless: one move may update <b>very many marbles</b>."], { C: C0 });
    push(2, ["Chỉ cần tập các vị trí", "A set of places is enough"], ["Đề không hỏi có bao nhiêu bi. Sau mỗi lượt, chỗ cũ chắc chắn <b>trống</b>, chỗ mới chắc chắn <b>có bi</b>.", "We are not asked how many. After a move the old place is surely <b>empty</b>, the new one surely <b>occupied</b>."], { C: C0, S: sm ? [...new Set(A)].sort((a, b) => a - b) : null, lines: [0] });
    T.forEach((t) => push(2, [`Từ ${t.f} sang ${t.t}`, `From ${t.f} to ${t.t}`], t.f === t.t ? ["Nguồn trùng đích: xóa rồi <b>thêm lại</b>, không mất gì.", "Source equals target: removed, then <b>added back</b>, nothing is lost."] : t.had ? [`Chỗ ${t.t} đã có bi: tập <b>bớt một</b> vị trí.`, `Place ${t.t} already had marbles: the set <b>loses one</b> place.`] : [`Xóa ${t.f}, thêm <b>${t.t}</b>.`, `Remove ${t.f}, add <b>${t.t}</b>.`], { ...t, on: true, lines: [1, 2, 3] })); if (!sm) push(2, ["Xóa nguồn, thêm đích", "Remove source, add target"], ["Làm cho từng lượt.", "Do it for every move."], { lines: [1, 2, 3] });
    end([`Còn <b>${num(answer.length)}</b> vị trí có bi.`, `<b>${numE(answer.length)}</b> place${es(answer.length)} hold${answer.length === 1 ? "s" : ""} marbles.`], ["Mỗi lượt O(1), cuối cùng sắp xếp: <b>O(n + m + k log k)</b>.", "O(1) per move, one sort at the end: <b>O(n + m + k log k)</b>."], ["Giữ đúng thứ đề hỏi: <b>có hay không</b>, không phải bao nhiêu.", "Keep only what is asked: <b>whether</b>, not how many."], { C: [...C], S: sm ? answer : null, lines: [4] });
    return { answer, steps, sm, top, out: sm ? answer.join(", ") : num(answer.length), outE: sm ? answer.join(", ") : numE(answer.length) };
  },

  draw(st, g, { sm, top, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vị trí quá lớn để vẽ)", "(places too large to draw)"]); else { y += 34; const c = Math.min(40, (W - 12) / top), X = (i) => W / 2 + (i - 0.5 - top / 2) * c, hot = (i) => st.on && i === st.t, Y = y + 58; for (let i = 1; i <= top; i++) { g.box("p" + i, X(i), Y + 14, c - 4, 26, { t: String(i), size: 14, bold: true, ...look(hot(i) ? "g2!" : st.on && i === st.f ? "red~" : st.C[i] ? "g0" : "-") }); const q = st.C[i], cols = 2, d = Math.min(14, (c - 6) / 2); for (let m = 0; m < q; m++) g.box(`m${i}_${m}`, X(i) + (q === 1 ? 0 : (m % cols - 0.5) * d), Y - 8 - Math.floor(m / cols) * d, d - 2, d - 2, { r: d, ...look(hot(i) ? "g2#" : "g0#") }); } if (st.on && st.f !== st.t) g.line("mv", X(st.f), Y - 6, X(st.t), Y - (Math.ceil(st.C[st.t] / 2) + 0.6) * Math.min(14, (c - 6) / 2) - 4, { c: "g1", w: 2.8, arrow: true, bend: (st.t > st.f ? 1 : -1) * Math.min(40, 14 + Math.abs(X(st.t) - X(st.f)) * 0.16) }); y = Y + 36; if (st.S) { note("sn", ["tập vị trí có bi:", "set of occupied places:"], { size: 13 }); chips("s", st.S.map(String), (_, i) => (st.on && st.S[i] === st.t ? "g2!" : "g0"), { size: 14, h: 28, min: 32 }); } }
    if (st.done) ans(sm ? out : [`${out} vị trí`, `${outE} places`]);
    g.text("floor", 0, y, "");
  },
};
