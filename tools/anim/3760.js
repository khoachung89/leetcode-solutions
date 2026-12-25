const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3760, Maximum Substrings With Distinct Start. Every piece is named by its first letter, so there can be no more pieces than different letters. Cutting at each letter's first appearance reaches exactly that number. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ccabacdab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abab"] },
    ex1: { name: ["Một chữ lặp mãi", "One letter again and again"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    ["đã gặp = tập rỗng", "seen = empty set"],
    ["với mỗi chữ c của s:", "for each letter c of s:"],
    ["    thêm c vào đã gặp   (chữ mới thì cắt ngay trước nó)", "    add c to seen   (a new letter means: cut right before it)"],
    ["return số chữ trong đã gặp", "return the size of seen"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, F = [], S = new Set(), L = []; for (let i = 0; i < n; i++) { const nw = !S.has(s[i]); if (nw) { S.add(s[i]); F.push(i); } L.push({ i, nw, F: [...F] }); } const answer = S.size, P = F.map((a, i) => s.slice(a, F[i + 1])), sh = P.slice(0, 7).join(" | ") + (P.length > 7 ? " | …" : "");
    push(0, ["Cắt thành nhiều đoạn nhất", "Cut into the most pieces"], ["Không có hai đoạn nào được <b>bắt đầu bằng cùng một chữ</b>.", "No two pieces may <b>start with the same letter</b>."], { t: 0 });
    push(0, [`Nhiều nhất ${answer} đoạn`, `At most ${answer} piece${es(answer)}`], [`Ví dụ: <b>${sh}</b>.`, `For example: <b>${sh}</b>.`], { t: n, F });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Có <b>2^(n−1)</b> cách đặt nhát cắt.", "There are <b>2^(n−1)</b> ways to place the cuts."], { t: 0 });
    push(1, ["Mỗi chữ khác nhau một đoạn, liệu có hơn được?", "One piece per letter; could there be more?"], ["Không. Mỗi đoạn dùng hết <b>một chữ làm chữ đầu</b>, dùng lại là phạm luật.", "No. Each piece uses up <b>one letter as its start</b>; reusing it breaks the rule."], { t: 0 });
    push(2, [`Chặn trên: ${answer} chữ khác nhau`, `Upper bound: ${answer} different letter${es(answer)}`], ["Vậy số đoạn <b>không vượt quá</b> số này. Giờ thử xem có đạt được không.", "So the number of pieces <b>cannot exceed</b> it. Now see if it can be reached."], { t: 0, F: [], lines: [0] });
    L.slice(0, 14).forEach((q) => push(2, q.nw ? [`Chữ ${s[q.i]} mới gặp: cắt`, `Letter ${s[q.i]} is new: cut`] : [`Chữ ${s[q.i]} đã gặp`, `Letter ${s[q.i]} was seen`], q.nw ? [q.i ? `Bắt đầu đoạn mới ở vị trí ${q.i}. Đã có <b>${q.F.length}</b> đoạn.` : "Đoạn đầu tiên luôn bắt đầu ở <b>vị trí 0</b>.", q.i ? `A new piece starts at place ${q.i}. That makes <b>${q.F.length}</b>.` : "The first piece always starts at <b>place 0</b>."] : ["Không thể mở đoạn mới bằng chữ này: <b>nối vào đoạn đang có</b>.", "It cannot open a new piece: <b>join the current one</b>."], { t: q.i + 1, at: q.i, F: q.F, lines: [1, 2] }));
    push(2, ["Đạt đúng chặn trên", "The bound is reached"], [`Cắt được <b>${answer}</b> đoạn, bằng số chữ khác nhau. Không thể hơn.`, `We got <b>${answer}</b> piece${es(answer)}, as many as different letters. No better is possible.`], { t: n, F, lines: [3] });
    end([`Nhiều nhất <b>${answer}</b> đoạn.`, `At most <b>${answer}</b> piece${es(answer)}.`], ["Chỉ cần đếm chữ khác nhau: <b>một lượt duyệt</b>.", "Just count different letters: <b>one pass</b>."], ["Tìm <b>chặn trên</b>, rồi chỉ ra một cách <b>đạt đúng nó</b>.", "Find an <b>upper bound</b>, then show a way that <b>reaches it</b>."], { t: n, F, lines: [3] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const F = st.F || [], cuts = F.length - 1, c = Math.min(42, (W - 10 - 9 * 10) / n + 4, (W - 10 - Math.max(0, answer - 1) * 10) / n), tot = n * c + (st.F ? Math.max(0, answer - 1) * 10 : 0), pc = (i) => F.filter((f) => f <= i).length - 1, X = (i) => W / 2 - tot / 2 + (i + 0.5) * c + (st.F ? Math.max(0, pc(i)) * 10 : 0), y0 = y + 22, col = ["g0", "g1", "g3", "g4"];
    [...s].forEach((h, i) => { const p = pc(i), st0 = F.includes(i); g.box("c" + i, X(i), y0, c - 4, 38, { t: h, size: Math.min(18, c * 0.62), bold: true, r: 6, ...look(!st.F ? "" : i < st.t ? col[p % 4] + (st0 || i === st.at ? "!" : "") : "-") }); g.text("i" + i, X(i), y0 + 30, i, { size: Math.min(12.5, c * 0.5) }); }); y = y0 + 44;
    if (st.F) { note("n", F.length ? ["chữ đầu của các đoạn (viền đậm ở trên)", "starts of the pieces (thick border above)"] : ["chưa có đoạn nào", "no pieces yet"], { size: 13 }); if (F.length) chips("f", F.map((i) => s[i]), (v, i) => col[i % 4] + (F[i] === st.at ? "!" : ""), { size: 16, min: 34 }); } if (st.done) ans([`${answer} đoạn`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
