const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1653, Minimum Deletions to Make String Balanced. When an a arrives after some b, somebody has to go: either this a, or every b before it. Keep the cheaper choice at each step. Viewers play, pause, step or scrub, switch language, change speed and try random strings of a and b.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abaaabbab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["bbaaaaabb"] },
    ex1: { name: ["Đã cân sẵn", "Already balanced"], input: ["aaabbb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => "ab"[r(0, 1)]).join("")];
  },
  code: [
    ["số b = 0,     xóa = 0", "count b = 0,     deletions = 0"],
    ["với từng ký tự c:", "for each character c:"],
    ["    c là b:     số b + 1          (đứng cuối, không hại ai)", "    c is b:     count b + 1          (at the end, harmless)"],
    ["    c là a:     xóa = min(xóa + 1, số b)          (bỏ a này, hoặc bỏ mọi b trước nó)", "    c is a:     deletions = min(deletions + 1, count b)          (drop this a, or every b before it)"],
    ["trả về xóa", "return deletions"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, T = []; let nb = 0, best = 0; for (let i = 0; i < n; i++) { const p = best; if (s[i] === "b") nb++; else best = Math.min(best + 1, nb); if (n <= 12) T.push({ i, c: s[i], nb, p, best }); } const answer = best, sm = n <= 12; const cutFor = (m) => { let a = 0; for (let i = 0; i < m; i++) if (s[i] === "a") a++; let bk = 0, bv = a, b = 0; for (let i = 0; i < m; i++) { if (s[i] === "a") a--; else b++; if (a + b < bv) { bv = a + b; bk = i + 1; } } const o = []; for (let i = 0; i < m; i++) if ((i < bk) === (s[i] === "b")) o.push(i); return o; }; const del = sm ? cutFor(n) : [], kp = sm ? [...s].filter((_, i) => !del.includes(i)).join("") : "", na = [...s].filter((c) => c === "a").length, fb = s.indexOf("b"), aa = fb < 0 ? 0 : [...s.slice(fb)].filter((c) => c === "a").length, lb = s.lastIndexOf("a"), bb = lb < 0 ? 0 : [...s.slice(0, lb)].filter((c) => c === "b").length, sim = Math.min(aa, bb);
    push(0, ["Mọi chữ a đứng trước mọi chữ b", "Every a before every b"], ["Xóa <b>ít ký tự nhất</b> để không còn chữ b nào đứng trước chữ a.", "Delete <b>as few characters as possible</b> so that no b stands before an a."], { D: [] });
    push(0, [`Xóa ít nhất ${num(answer)}`, `Delete at least ${numE(answer)}`], sm ? (answer ? [`Còn lại ${kp || "chuỗi rỗng"}.`, `What stays is ${kp || "an empty string"}.`] : ["Chuỗi đã cân sẵn.", "It is already balanced."]) : [`Chuỗi dài ${num(n)}.`, `The string has length ${numE(n)}.`], { D: del });
    push(1, ["Xóa hết b sớm, hoặc hết a muộn?", "Drop all early b, or all late a?"], sim > answer ? [`Bỏ mọi b trước chữ a cuối: ${num(bb)}. Bỏ mọi a sau chữ b đầu: ${num(aa)}. Đều hơn <b>${num(answer)}</b>. Tốt nhất là <b>trộn hai kiểu</b>.`, `All b before the last a: ${numE(bb)}. All a after the first b: ${numE(aa)}. Both exceed <b>${numE(answer)}</b>. The best is <b>a mix</b>.`] : ["Ở đây một trong hai kiểu là đủ, nhưng nói chung phải <b>trộn cả hai</b>.", "Here one of the two is enough, but in general you must <b>mix both</b>."], { D: sim > answer && sm ? [...s].map((_, i) => i).filter((i) => (aa <= bb ? s[i] === "a" && i > fb : s[i] === "b" && i < lb)) : [], bad: true });
    push(2, ["Ai phải đi?", "Who has to go?"], ["Gặp b: đứng cuối nên không hại ai. Gặp a mà trước có b: <b>bỏ chính a này</b>, hoặc giữ nó và <b>bỏ mọi b trước nó</b>. Chọn cách rẻ hơn.", "A b at the end harms nobody. An a after some b: <b>drop this a</b>, or keep it and <b>drop every b before it</b>. Take the cheaper."], { D: [], k: 0, nb: 0, best: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.c === "b" ? [`Gặp b: đã có ${t.nb} chữ b`, `A b: that makes ${t.nb}`] : [`Gặp a: min(${t.p} + 1, ${t.nb}) = ${t.best}`, `An a: min(${t.p} + 1, ${t.nb}) = ${t.best}`], t.c === "b" ? ["Không cần xóa thêm gì.", "Nothing more to delete."] : t.nb === 0 ? ["Trước nó không có b nào.", "There is no b before it."] : t.nb < t.p + 1 ? [`Bỏ cả ${t.nb} chữ b phía trước rẻ hơn.`, `Dropping the ${t.nb} b before it is cheaper.`] : t.nb === t.p + 1 ? [`Hai cách bằng nhau: ${t.best}.`, `Both ways cost ${t.best}.`] : [`Bỏ chữ a này: ${t.p} + 1 = <b>${t.best}</b>.`, `Drop this a: ${t.p} + 1 = <b>${t.best}</b>.`], { D: cutFor(t.i + 1), k: t.i + 1, i: t.i, nb: t.nb, best: t.best, lines: [1, t.c === "b" ? 2 : 3] })); else push(2, ["Một lượt, hai con số", "One pass, two numbers"], ["Chỉ cần nhớ số b đã gặp và số lần xóa ít nhất.", "Just remember how many b were seen and the fewest deletions."], { D: [], lines: [1, 2, 3] });
    end([`Xóa ít nhất <b>${num(answer)}</b> ký tự.`, `At least <b>${numE(answer)}</b> deletion${es(answer)}.`], ["Một lượt: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b>, memory <b>O(1)</b>."], ["Có xung đột thì hỏi: bỏ <b>người mới</b>, hay bỏ <b>mọi thứ đang cản</b> nó?", "On a conflict ask: drop the <b>newcomer</b>, or <b>everything in its way</b>?"], { D: del, lines: [4] });
    return { answer, steps, s: sm ? s : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(42, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 38; [...s].forEach((c, i) => { const cut = st.D.includes(i), wait = st.k != null && i >= st.k; g.box("c" + i, X(i), y0 + (cut ? -12 : 0), u - 4, 38, { t: c, size: 20, bold: true, r: 7, c: cut ? "red" : c === "a" ? "g0" : "g1", fill: wait ? "pane" : "tint", dash: cut, dim: wait, on: st.i === i }); if (cut) g.text("x" + i, X(i), y0 + 20, "✗", { size: 14, bold: true, c: "red" }); }); y = y0 + 36; if (st.best != null) chips("ch", [[`số b: ${st.nb}`, `b seen: ${st.nb}`], [`xóa: ${st.best}`, `deleted: ${st.best}`]], (v, i) => (i ? "red" : "g1"), { size: 15, h: 28 }); }
    if (st.done) ans([`${out} lần xóa`, `${outE} deleted`]);
    g.text("floor", 0, y, "");
  },
};
