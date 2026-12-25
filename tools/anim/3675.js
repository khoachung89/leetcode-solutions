const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3675, Minimum Operations to Transform String. Letters only move forward, so the smallest letter other than a has the longest trip. On its way it catches every larger letter and carries it along, so its distance is the whole answer. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["yaxux"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["yz"] },
    ex1: { name: ["Phải đi gần hết vòng", "Almost a full lap"], input: ["zbk"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => "aabhmqtuvwxyz"[r(0, 12)]).join("")];
  },
  code: [
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi chữ c khác 'a':", "for each letter c other than 'a':"],
    ["    tốt nhất = max(tốt nhất, 26 − (c − 'a'))", "    best = max(best, 26 − (c − 'a'))"],
    ["return tốt nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = [...s].map((c) => c.charCodeAt(0) - 97), D = [...new Set(V)].filter((v) => v).sort((a, b) => a - b), lo = D[0], answer = D.length ? 26 - lo : 0, ch = (v) => String.fromCharCode(97 + (v % 26)), E = [], cut = s.length > 14 ? s.slice(0, 14) + "…" : s; let last = lo; for (let k = 1; k <= answer; k++) { const p = lo + k, mg = D.includes(p); if (answer <= 9 || mg || k === answer) { E.push({ k, p, from: last, mg }); last = p; } }
    push(0, ["Đẩy cả một loại chữ lên một bước", "Push one letter type a step forward"], ["Chọn một chữ, <b>mọi lần xuất hiện</b> của nó thành chữ kế tiếp, z quay về a. Muốn tất cả thành a.", "Pick a letter and <b>all its copies</b> become the next one, z going back to a. Make everything a."], { m: 0 });
    push(0, [`Cần ${answer} thao tác`, `It takes ${answer} operation${es(answer)}`], D.length ? [`Chuỗi là <b>${cut}</b>.`, `The string is <b>${cut}</b>.`] : ["Đã <b>toàn chữ a</b>.", "It is <b>all a's</b> already."], { m: 0 });
    const sum = D.reduce((x, v) => x + 26 - v, 0);
    push(1, ["Đẩy riêng từng loại rồi cộng lại?", "Push each type alone and add up?"], sum > answer ? [`Tốn ${sum} thao tác. Phí, vì hai loại <b>gặp nhau thì nhập làm một</b>.`, `That takes ${sum}. Wasteful, since two types <b>merge when they meet</b>.`] : ["Phí khi có nhiều loại: hai loại <b>gặp nhau thì nhập làm một</b>.", "Wasteful with several types: two types <b>merge when they meet</b>."], { m: 0 });
    push(1, ["Đi lùi về a cho gần?", "Step back to a instead?"], ["Không được, chữ chỉ <b>tiến lên</b>. Muốn về a phải đi qua z.", "Not allowed: letters only <b>move forward</b>. The way to a passes z."], { m: 0 });
    if (D.length) { push(2, [`Chữ nhỏ nhất khác a: ${ch(lo)}`, `Smallest letter other than a: ${ch(lo)}`], [`Nó cần ít nhất 26 − ${lo} = <b>${answer}</b> bước, vì mỗi thao tác chỉ đi một bước.`, `It needs at least 26 − ${lo} = <b>${answer}</b> step${es(answer)}, one per operation.`], { m: 0, hl: lo, lines: [0, 1, 2] });
    E.slice(0, 12).forEach((e) => push(2, e.k === answer ? [`Thao tác ${e.k}: về tới a`, `Operation ${e.k}: back to a`] : e.mg ? [`Thao tác ${e.k}: gặp chữ ${ch(e.p)}`, `Operation ${e.k}: it meets ${ch(e.p)}`] : [`Thao tác ${e.k}: thành ${ch(e.p)}`, `Operation ${e.k}: now ${ch(e.p)}`], e.k === answer ? ["Mọi chữ đều thành a <b>cùng lúc</b>.", "All of them become a <b>together</b>."] : e.mg ? ["Hai nhóm <b>nhập làm một</b>, từ nay đẩy một lần là đi cả hai.", "The groups <b>merge</b>; one push now moves both."] : ["Tiến thêm một bước.", "One step further."], { m: e.k, hl: e.p % 26, op: e.k, lines: [1, 2] }));
    push(2, ["Các chữ lớn hơn được đi nhờ", "Larger letters ride along"], ["Không chữ nào tốn thêm thao tác riêng, nên chặn dưới <b>đạt được</b>.", "None needs an operation of its own, so the lower bound <b>is reached</b>."], { m: answer, op: answer, lines: [3] }); }
    else push(2, ["Không có chữ nào khác a", "No letter other than a"], ["Không cần làm gì: <b>0</b>.", "Nothing to do: <b>0</b>."], { m: 0, lines: [0, 1] });
    end([`Cần <b>${answer}</b> thao tác.`, `<b>${answer}</b> operation${es(answer)}.`], ["Một lượt tìm chữ nhỏ nhất khác a: <b>thời gian tuyến tính</b>.", "One pass for the smallest letter other than a: <b>linear time</b>."], ["Chỉ ra <b>chặn dưới</b>, rồi tìm cách làm đạt đúng nó.", "Show a <b>lower bound</b>, then a way that meets it."], { m: answer, lines: [3] });
    return { answer, steps, s, V, lo, n: s.length };
  },

  draw(st, g, { s, V, lo, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const now = (v) => (!v || lo == null ? v : Math.min(26, Math.max(v, lo + st.m)) % 26), cur = V.map(now), ch = (v) => String.fromCharCode(97 + v), S = new Set(cur), cnt = (v) => cur.filter((x) => x === v).length; note("sn", ["chuỗi hiện tại", "the string now"], { size: 13 }); cells("s", cur.slice(0, 14).map(ch), (v, i) => (cur[i] === 0 ? "g2" : cur[i] === st.hl ? "g1!" : "g0"), { max: 42, h: 38, size: 18, idx: false });
    note("an", ["bảng chữ cái (z → a)", "the alphabet (z → a)"], { size: 13 }); const c = Math.min(36, (W - 6) / 13), y0 = y + 16; for (let v = 0; v < 26; v++) { const row = v >= 13 ? 1 : 0, q = v % 13, k = cnt(v), tr = lo != null && v >= lo && v < lo + st.m; g.box("l" + v, W / 2 + (q - 6) * c, y0 + row * 46, c - 4, 28, { t: ch(v), size: Math.min(16, c * 0.62), bold: k > 0, r: 5, ...look(k ? (v === 0 ? "g2" : v === st.hl ? "g1!" : "g0") : tr ? "g4-" : "-") }); if (k) g.text("k" + v, W / 2 + (q - 6) * c, y0 + row * 46 + 22, "×" + k, { size: 12, bold: true }); } y = y0 + 78;
    if (st.op) chips("o", [[`thao tác: ${st.op}`, `operations: ${st.op}`]], () => "g3"); if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
