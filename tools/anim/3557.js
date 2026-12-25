const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3557, Find Maximum Number of Non Intersecting Substrings. Always take the piece that ends earliest, since it leaves the most room. To spot it, remember only where each letter first appeared since the last cut. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcbdaefgegf"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcdeafdef"] },
    ex1: { name: ["Chỉ một chữ", "One letter only"], input: ["aaaaaaaa"] },
    ex2: { name: ["Không có đoạn nào", "No piece at all"], input: ["abcdef"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(6, 12), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    ["đầu = bảng rỗng      (chữ → vị trí đầu tiên từ lần cắt trước),   đếm = 0", "first = empty map      (letter → first position since the last cut),   count = 0"],
    ["với mỗi vị trí i, chữ c:", "for each position i, letter c:"],
    ["    nếu c chưa có trong bảng:   đầu[c] = i", "    if c is not in the map:   first[c] = i"],
    ["    ngược lại nếu i − đầu[c] + 1 ≥ 4:   đếm += 1,   xóa sạch bảng", "    else if i − first[c] + 1 ≥ 4:   count += 1,   clear the map"],
    ["return đếm", "return count"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, F = new Map(), T = [], P = []; let cu = 0; for (let i = 0; i < n; i++) { const c = s[i], f = F.get(c); let k = 0; if (f === undefined) { F.set(c, i); } else if (i - f + 1 >= 4) { k = 2; P.push([f, i]); F.clear(); } else k = 1; if (T.length < 18) T.push({ i, c, f: f === undefined ? null : f, k, cu, F: k === 2 ? [] : [...F], P: P.slice(0, 20).map((q) => [...q]) }); if (k === 2) cu = i + 1; } const answer = P.length;
    push(0, ["Chọn các đoạn không chồng nhau", "Pick pieces that do not overlap"], ["Mỗi đoạn dài <b>ít nhất 4</b>, chữ đầu và chữ cuối <b>giống nhau</b>.", "Each piece has <b>at least 4</b> letters, with the first and last <b>equal</b>."], { P: P.slice(0, 1) });
    push(0, [`Nhiều nhất ${num(answer)} đoạn`, `At most ${numE(answer)} piece${es(answer)}`], ["Chữ không thuộc đoạn nào thì bỏ qua.", "Letters outside every piece are simply skipped."], { P });
    push(1, ["Liệt kê mọi đoạn hợp lệ?", "List every valid piece?"], ["Có tới <b>n²</b> đoạn. Với n = 200.000 thì quá nhiều.", "There can be <b>n²</b> of them, far too many for n = 200,000."], {});
    push(1, ["Lấy đoạn dài nhất trước?", "Take the longest piece first?"], ["Đoạn dài <b>chiếm chỗ</b> của nhiều đoạn ngắn.", "A long piece <b>uses up room</b> for several short ones."], {});
    push(2, ["Lấy đoạn kết thúc sớm nhất", "Take the piece that ends earliest"], ["Nó để lại nhiều chỗ nhất. Chỉ cần nhớ mỗi chữ <b>xuất hiện lần đầu</b> ở đâu từ lần cắt trước.", "It leaves the most room. Just remember where each letter <b>first appeared</b> since the last cut."], { i: -1, cu: 0, F: [], P: [], lines: [0] });
    T.forEach((t) => push(2, t.k === 2 ? [`${t.c}: được đoạn thứ ${t.P.length}`, `${t.c}: piece number ${t.P.length}`] : t.k ? [`${t.c}: còn quá gần`, `${t.c}: too close`] : [`${t.c}: mới gặp`, `${t.c}: new`], t.k === 2 ? [`Từ ${t.f} tới ${t.i} dài <b>${t.i - t.f + 1}</b>. Cắt ở đây và xóa bảng.`, `From ${t.f} to ${t.i} is <b>${t.i - t.f + 1}</b> long. Cut here and clear the map.`] : t.k ? [`Từ ${t.f} tới ${t.i} chỉ dài ${t.i - t.f + 1}. <b>Giữ vị trí đầu</b>, không ghi đè.`, `From ${t.f} to ${t.i} is only ${t.i - t.f + 1} long. <b>Keep the first position</b>.`] : [`Ghi vị trí ${t.i}.`, `Note position ${t.i}.`], { i: t.i, f: t.k ? t.f : null, k: t.k, cu: t.cu, F: t.F, P: t.P, lines: t.k === 2 ? [1, 3] : t.k ? [1] : [1, 2] }));
    end([`Nhiều nhất <b>${num(answer)}</b> đoạn.`, `At most <b>${numE(answer)}</b> piece${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Chọn nhiều đoạn rời nhau nhất? Lấy đoạn <b>kết thúc sớm nhất</b>.", "Most disjoint intervals? Take the one <b>ending earliest</b>."], { P, lines: [4] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 16) note("b", ["(chuỗi quá dài để vẽ)", "(too long to draw)"]); else { const mc = Math.min(48, (W - 10) / n), co = ["g0", "g2", "g3", "g4"]; y += 36; const at = y + 2, Z = st.P || [], of = (i) => Z.findIndex(([a, b]) => i >= a && i <= b), q = cells("s", [...s], (v, i) => { const k = of(i); return k >= 0 ? co[k % 4] + (i === Z[k][0] || i === Z[k][1] ? "!" : "") : i === st.i ? (st.k === 1 ? "red!" : "g1!") : i === st.f ? "red" : st.i != null && i >= st.cu && i < st.i ? "g1" : st.i != null && i < st.cu ? "-" : st.done ? "-" : ""; }, { max: mc, h: 42, size: 19 }); Z.forEach(([a, b], k) => g.line("p" + k, q.X(a), at, q.X(b), at, { c: co[k % 4], w: 3.5, bend: 12 + 2 * (b - a) })); if (st.k === 1) { g.line("sh", q.X(st.f), at, q.X(st.i), at, { c: "red", w: 3, bend: 16, dash: true }); }
    if (st.F) { note("n", ["vị trí đầu tiên từ lần cắt trước", "first positions since the last cut"], { size: 13 }); chips("z", st.F.length ? st.F.map(([c, i]) => `${c}: ${i}`) : [["trống", "empty"]], (_, j) => (st.F.length ? "g1" + (st.F[j][1] === st.i ? "!" : "") : "-"), { size: 14 }); if (!st.done) chips("c", [[`đếm: ${Z.length}`, `count: ${Z.length}`]], () => "g4"); } }
    if (st.done) ans([`${answer} đoạn`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
