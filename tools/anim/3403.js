const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3403, Find the Lexicographically Largest String From the Box I. Do not list the ways to cut; ask which pieces can exist at all. Any piece short enough to leave one letter for every other friend works, and from a fixed start the longest one is always the largest. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cbdacdb", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["dbca", 2] },
    ex1: { name: ["Mỗi người một chữ", "One letter each"], input: ["gggg", 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => "abcd"[r(0, 3)]).join(""), r(1, Math.min(4, n))];
  },
  code: [
    ["số người = 1:   trả về cả từ", "friends = 1:   return the whole word"],
    ["dài = n − số người + 1          (mỗi người kia cần ít nhất 1 chữ)", "longest = n − friends + 1          (each other friend needs at least 1 letter)"],
    ["với mỗi điểm bắt đầu i:", "for each start i:"],
    ["    ứng viên = tối đa dài chữ kể từ i", "    candidate = up to longest letters from i"],
    ["    tốt nhất = lớn hơn trong hai chuỗi theo thứ tự từ điển", "    best = the larger of the two in dictionary order"],
    ["trả về tốt nhất", "return best"],
  ],

  record([s, f]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, L = n - f + 1, T = [], sm = n <= 12; let answer = f === 1 ? s : "", bi = 0; if (f > 1) for (let i = 0; i < n; i++) { const c = s.slice(i, i + L), o = answer; if (c > answer) { answer = c; bi = i; } if (sm) { let d = 0; while (d < c.length && d < o.length && c[d] === o[d]) d++; T.push({ i, c, o, w: c > o, d, b: answer, bi }); } } const cut = []; if (sm) { const e = bi + answer.length, rs = f - 1; let l = Math.min(bi, rs); if (bi && !l) l = 1; let rt = rs - l; if (n - e < rt) { l += rt - (n - e); rt = n - e; } if (n > e && !rt && f > 1) { rt = 1; l--; } for (let q = 0; q < l; q++) cut.push([q, q === l - 1 ? bi : q + 1]); cut.push([bi, e]); for (let q = 0; q < rt; q++) cut.push([e + q, q === rt - 1 ? n : e + q + 1]); } const sh = (t) => (t.length > 14 ? t.slice(0, 13) + "…" : t);
    push(0, [`Cắt từ thành ${num(f)} mảnh, theo mọi cách`, `Cut the word into ${numE(f)} piece${es(f)}, every way`], ["Mảnh nào cũng khác rỗng. Tìm <b>mảnh lớn nhất</b> theo thứ tự từ điển trong tất cả các cách.", "No piece is empty. Over all the ways, find <b>the largest piece</b> in dictionary order."], {});
    push(0, [`Mảnh lớn nhất: “${sh(answer)}”`, `The largest piece: “${sh(answer)}”`], ["Đây là một cách cắt có chứa mảnh đó.", "Here is one way of cutting that contains it."], { cut, bi });
    push(1, ["Liệt kê mọi cách cắt?", "List every way of cutting?"], ["Số cách là <b>tổ hợp</b>, quá lớn khi từ dài.", "The number of ways is <b>a binomial</b>, far too large for long words."], {});
    push(1, ["Lấy cả đuôi từ chữ lớn nhất?", "Take the whole tail from the largest letter?"], ["Có thể <b>quá dài</b>: những người còn lại phải có ít nhất một chữ.", "It may be <b>too long</b>: everyone else needs at least one letter."], {});
    if (f === 1) push(2, ["Chỉ có một người", "Just one friend"], ["Không cắt gì cả, mảnh duy nhất là cả từ.", "No cutting; the only piece is the whole word."], { cut, bi, lines: [0] });
    else { push(2, [`Một mảnh dài nhiều nhất ${num(L)} chữ`, `A piece has at most ${numE(L)} letter${es(L)}`], [`${num(n)} − ${num(f - 1)} = <b>${num(L)}</b>. Cùng chỗ bắt đầu thì <b>càng dài càng lớn</b>, nên cứ lấy dài nhất.`, `${numE(n)} − ${numE(f - 1)} = <b>${numE(L)}</b>. From one start, <b>longer is larger</b>, so take the longest.`], { lines: [1] }); T.forEach((t) => push(2, [`Từ ${t.i}: “${t.c}”`, `From ${t.i}: “${t.c}”`], !t.o ? ["Ứng viên đầu tiên.", "The first candidate."] : t.c === t.o ? ["Giống hệt chuỗi đang giữ.", "Identical to the one we hold."] : t.w ? (t.d < t.o.length ? [`Ở chữ thứ ${num(t.d + 1)}: ${t.c[t.d]} > ${t.o[t.d]}. <b>Lớn hơn</b>, giữ chuỗi này.`, `At letter ${numE(t.d + 1)}: ${t.c[t.d]} > ${t.o[t.d]}. <b>Larger</b>, so keep it.`] : ["Giống phần đầu nhưng <b>dài hơn</b>, giữ chuỗi này.", "Same beginning but <b>longer</b>, so keep it."]) : t.d < t.c.length ? [`Ở chữ thứ ${num(t.d + 1)}: ${t.c[t.d]} < ${t.o[t.d]}. Bỏ qua.`, `At letter ${numE(t.d + 1)}: ${t.c[t.d]} < ${t.o[t.d]}. Skip.`] : ["Chỉ là phần đầu của chuỗi đang giữ, nên nhỏ hơn.", "Just a prefix of the one we hold, so smaller."], { ...t, cd: true, lines: [2, 3, 4] })); if (!sm) push(2, ["So các ứng viên với nhau", "Compare the candidates"], ["Mỗi điểm bắt đầu cho một ứng viên.", "Each start gives one candidate."], { lines: [2, 3, 4] }); }
    end([`Mảnh lớn nhất: <b>${sh(answer)}</b>.`, `The largest piece: <b>${sh(answer)}</b>.`], ["n ứng viên, mỗi lần so tối đa n chữ: <b>O(n²)</b>.", "n candidates, each comparison up to n letters: <b>O(n²)</b>."], ["Quá nhiều cách chia? Hỏi <b>mảnh nào có thể xuất hiện</b> thay vì liệt kê cách.", "Too many ways to split? Ask <b>which pieces can appear</b> instead."], { cut, bi, lines: [f === 1 ? 0 : 5] });
    return { answer, steps, s, sm };
  },

  draw(st, g, { s, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(word too long to draw)"]); else { const S = [...s], pc = (i) => st.cut ? st.cut.findIndex(([a, b]) => i >= a && i < b) : -1, main = st.cut ? st.cut.findIndex(([a]) => a === st.bi) : -1, co = ["g0", "g3", "g4"]; note("sn", st.cut ? ["mỗi màu là một mảnh:", "each color is one piece:"] : ["từ ban đầu:", "the word:"], { size: 13 }); const X = cells("s", S, (_, i) => { if (st.cut) { const p = pc(i); return p === main ? "g2!" : co[p % 3]; } if (st.cd) return i >= st.i && i < st.i + st.c.length ? "g1!" : "-"; return ""; }, { max: 42, h: 36 }); if (st.cut) st.cut.slice(1).forEach(([a], q) => { const x = (X.X(a - 1) + X.X(a)) / 2; g.line("c" + q, x, X.y - 24, x, X.y + 24, { c: "ink", w: 2.5, dash: true, layer: 2 }); });
    if (st.cd) { note("cn", ["ứng viên:", "candidate:"], { size: 13 }); cells("c", [...st.c], (_, i) => (st.o && i === st.d ? (st.w ? "g2!" : "red!") : "g1"), { idx: false, max: 36, h: 32 }); note("on", ["đang giữ trước đó:", "held before:"], { size: 13 }); if (st.o) cells("o", [...st.o], (_, i) => (i === st.d ? (st.w ? "red!" : "g2!") : "g4"), { idx: false, max: 36, h: 32 }); else chips("oe", [["chưa có", "none"]], () => "-"); } }
    if (st.done) ans(answer.length > 14 ? ["xong", "done"] : [answer, answer]);
    g.text("floor", 0, y, "");
  },
};
