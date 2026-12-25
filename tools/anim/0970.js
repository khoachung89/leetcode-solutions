const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 970, Powerful Integers. Powers grow so fast that only a handful stay under the limit. Put them on the two sides of a small table and add up every pair. Viewers play, pause, step or scrub, switch language, change speed and try random small bases and limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 3, 20] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 3, 10] },
    ex1: { name: ["Cơ số bằng 1", "A base of 1"], input: [1, 4, 30] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 6), r(1, 6), r(0, 60)];
  },
  code: [
    ["A = các lũy thừa của x không quá giới hạn,     x = 1 thì chỉ có số 1", "A = powers of x within the limit,     only 1 if x = 1"],
    ["B = các lũy thừa của y,     cũng vậy", "B = powers of y,     the same way"],
    ["với mỗi a trong A,     mỗi b trong B:", "for each a in A,     each b in B:"],
    ["    a + b không quá giới hạn:     thêm vào tập hợp", "    a + b within the limit:     add it to a set"],
    ["trả về tập hợp", "return the set"],
  ],

  record([x, y0, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pw = (b) => { const o = []; for (let p = 1; p <= B; p *= b) { o.push(p); if (b === 1) break; } return o; }, X = pw(x), Y1 = pw(y0), seen = new Set(), S = []; X.forEach((a, i) => { const nw = [], dp = []; let ov = 0; Y1.forEach((b) => { const s = a + b; if (s > B) ov++; else if (seen.has(s)) dp.push(s); else { seen.add(s); nw.push(s); } }); S.push({ i, a, nw, dp, ov, c: seen.size }); }); const answer = [...seen], sm = X.length <= 7 && Y1.length <= 7 && X.length > 0, so = [...answer].sort((p, q) => p - q), ls = (a, f) => a.map(f).join(", ");
    push(0, [`Số có dạng ${num(x)}ⁱ + ${num(y0)}ʲ`, `Numbers of the form ${numE(x)}ⁱ + ${numE(y0)}ʲ`], [`i và j là 0, 1, 2… Tìm mọi tổng <b>không quá ${num(B)}</b>, mỗi số ghi một lần.`, `i and j are 0, 1, 2… Find every sum <b>of at most ${numE(B)}</b>, each written once.`], { k: 0 });
    push(0, [`Có ${num(answer.length)} số`, `There ${answer.length === 1 ? "is 1 number" : `are ${numE(answer.length)} numbers`}`], [!answer.length ? "Tổng nhỏ nhất là 1 + 1 = 2, đã quá giới hạn." : answer.length <= 16 ? `${ls(so, num)}.` : "Xem các bước sau.", !answer.length ? "The least sum is 1 + 1 = 2, already over the limit." : answer.length <= 16 ? `${ls(so, numE)}.` : "See the next steps."], { k: X.length });
    push(1, ["Thử từng số, tìm cách tách?", "Take each number and try to split it?"], ["Giới hạn có thể tới <b>1.000.000</b>, mà hầu hết các số đều không tách được. Phí công.", "The limit may be <b>1,000,000</b>, and most numbers cannot be split. Wasted work."], { k: 0 });
    push(2, [`Lũy thừa rất ít: ${num(X.length)} và ${num(Y1.length)}`, `Few powers: ${numE(X.length)} and ${numE(Y1.length)}`], [x === 1 || y0 === 1 ? "Mọi lũy thừa của 1 đều là 1: chỉ lấy <b>một lần</b>, nếu không vòng lặp chạy mãi." : "Lũy thừa lớn rất nhanh: dưới một triệu chỉ có tối đa <b>20</b> số. Kẻ bảng rồi cộng hết.", x === 1 || y0 === 1 ? "Every power of 1 is 1: take it <b>once</b>, or the loop never ends." : "Powers grow fast: at most <b>20</b> of them stay under a million. Make a table and add all pairs."], { k: 0, lines: [0, 1] });
    if (sm) S.forEach((t, k) => push(2, [`Hàng ${num(t.a)}: thêm ${num(t.nw.length)} số mới`, `Row ${numE(t.a)}: ${numE(t.nw.length)} new number${es(t.nw.length)}`], [[t.nw.length ? `Mới: <b>${ls(t.nw, num)}</b>.` : "", t.dp.length ? `Đã có: ${ls(t.dp, num)}.` : "", t.ov ? `${t.ov} tổng quá ${num(B)}.` : ""].filter(Boolean).join(" "), [t.nw.length ? `New: <b>${ls(t.nw, numE)}</b>.` : "", t.dp.length ? `Seen already: ${ls(t.dp, numE)}.` : "", t.ov ? `${t.ov} sum${es(t.ov)} over ${numE(B)}.` : ""].filter(Boolean).join(" ")], { k: k + 1, u: k, c: t.c, lines: [2, 3] })); else push(2, X.length ? ["Cộng mọi cặp", "Add up every pair"] : ["Không có gì để cộng", "Nothing to add"], [`${num(X.length)} × ${num(Y1.length)} = ${num(X.length * Y1.length)} cặp.`, `${numE(X.length)} × ${numE(Y1.length)} = ${numE(X.length * Y1.length)} pair${es(X.length * Y1.length)}.`], { k: 0, lines: [2, 3] });
    end([!answer.length ? "Không có số nào: <b>[]</b>." : answer.length <= 16 ? `<b>${ls(so, num)}</b>` : `Có <b>${num(answer.length)}</b> số.`, !answer.length ? "No numbers: <b>[]</b>." : answer.length <= 16 ? `<b>${ls(so, numE)}</b>` : `There are <b>${numE(answer.length)}</b> numbers.`], ["Nhiều nhất khoảng 20 × 20 = <b>400</b> cặp.", "At most about 20 × 20 = <b>400</b> pairs."], ["Trước khi tìm cách khéo, <b>đếm xem có bao nhiêu khả năng</b>. Ít thì cứ thử hết.", "Before looking for a trick, <b>count the possibilities</b>. If few, just try them all."], { k: X.length });
    return { answer, steps, X: sm ? X : [], Y1: sm ? Y1 : [], B, sm, out: num(answer.length), outE: numE(answer.length), emp: !X.length, answer };
  },

  draw(st, g, { X, Y1, B, sm, out, outE, emp, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", emp ? ["(không có lũy thừa nào vừa giới hạn)", "(no power fits the limit)"] : ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const T = X.map((a) => Y1.map((b) => a + b)), sn = new Set(), K = T.map((w) => w.map((s) => { if (s > B) return 2; if (sn.has(s)) return 1; sn.add(s); return 0; })), sf = (v) => (v > 9999 ? Math.round(v / 1000) + "k" : String(v)); table("t", T.map((w, i) => w.map((s) => (i < st.k ? sf(s) : ""))), (v, i, j) => (i >= st.k ? "line" : ["g2", "soft", "red-"][K[i][j]] + (st.u === i ? "!" : "")), { side: X.map((a) => sf(a)), top: Y1.map((b) => sf(b)), sw: 44, max: 48, h: 32, size: 15 }); chips("lg", [g.t(["mới", "new"]), g.t(["đã có", "seen"]), g.t([`quá ${B}`, `over ${B}`])], (v, i) => ["g2", "soft", "red-"][i], { size: 12.5, h: 24 }); if (st.c != null) note("c", [`đã có ${st.c} số`, `${st.c} so far`], { size: 14, bold: true, c: "g2" }); }
    if (st.done) ans([`${out} số`, `${outE} number${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
