const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 898, Bitwise ORs of Subarrays. Look at the pieces that end here. Reaching further left can only switch bits on, never off, so there are at most about 30 different results however many pieces there are. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 1, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(0, 15))];
  },
  code: [
    ["thấy = tập rỗng,     nay = tập rỗng", "seen = empty set,     now = empty set"],
    ["với mỗi số x:", "for each number x:"],
    ["    nay = {y OR x với mọi y trong nay},     thêm cả x", "now = {y OR x for every y in now},     plus x itself"],
    ["    thêm mọi số của nay vào thấy", "    add all of now to seen"],
    ["trả về số phần tử của thấy", "return the size of seen"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, seen = new Set(), S = []; let now = []; A.forEach((x, i) => { const p = now, o = [x]; for (const y of now) if (!o.includes(y | x)) o.push(y | x); const nw = o.filter((v) => !seen.has(v)); o.forEach((v) => seen.add(v)); now = o; if (n <= 10) S.push({ i, x, p, o, nw, s: [...seen] }); }); const answer = seen.size, mx = Math.max(...seen), b = Math.max(1, mx ? Math.floor(Math.log2(mx)) + 1 : 1), sm = n <= 9 && b <= 7 && answer <= 24, np = n * (n + 1) / 2;
    push(0, ["Có bao nhiêu kết quả OR khác nhau?", "How many different OR results?"], [`OR gộp các bit 1 lại. Dãy ${num(n)} số có <b>${num(np)}</b> đoạn liền nhau, mỗi đoạn cho một kết quả. Đếm các giá trị <b>khác nhau</b>.`, `OR collects the 1 bits. A row of ${numE(n)} has <b>${numE(np)}</b> piece${es(np)}, each with one result. Count the <b>different</b> values.`], {});
    push(0, [`Có ${num(answer)} giá trị`, `There ${answer === 1 ? "is 1 value" : `are ${numE(answer)} values`}`], [answer <= 14 ? `${[...seen].sort((x, y) => x - y).map(num).join(", ")}.` : "Xem các bước sau.", answer <= 14 ? `${[...seen].sort((x, y) => x - y).map(numE).join(", ")}.` : "See the next steps."], { s: [...seen] });
    push(1, ["Tính OR của từng đoạn?", "OR every piece?"], ["Với 50.000 số là hơn <b>1,2 tỉ</b> đoạn. Mà phần lớn cho kết quả <b>trùng nhau</b>.", "With 50,000 numbers there are over <b>1.2 billion</b> pieces. And most results <b>are the same</b>."], {});
    push(2, ["Gom các đoạn cùng kết thúc ở một chỗ", "Group pieces by where they end"], ["Kéo đầu trái lùi thêm thì <b>bit chỉ bật thêm, không bao giờ tắt</b>. Số có 30 bit thì chỉ đổi được khoảng 30 lần. Vậy tập kết quả ở mỗi chỗ luôn rất nhỏ.", "Pulling the left end further back <b>only switches bits on, never off</b>. With 30 bits it can change about 30 times. So the results ending at one place are always few."], { o: [], s: [], lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Tới số ${t.x}: ${t.o.length} kết quả, ${t.nw.length} mới`, `At ${t.x}: ${t.o.length} result${es(t.o.length)}, ${t.nw.length} new`], [t.p.length ? `OR ${t.x} vào từng số của tập trước (${t.p.join(", ")}), thêm chính ${t.x}.${t.p.length + 1 > t.o.length ? " Trùng thì gộp lại." : ""}` : `Mới chỉ có đoạn gồm mình ${t.x}.`, t.p.length ? `OR ${t.x} into each of the previous results (${t.p.join(", ")}), plus ${t.x} itself.${t.p.length + 1 > t.o.length ? " Equal ones merge." : ""}` : `Only the piece made of ${t.x} alone.`], { u: t.i, o: t.o, nw: t.nw, s: t.s, lines: [1, 2, 3] })); else push(2, ["Đi qua dãy một lần", "One walk over the row"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> giá trị khác nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> different value${es(answer)}.`], ["Mỗi chỗ tối đa khoảng 31 giá trị: <b>O(30 · n)</b>.", "At most about 31 values per place: <b>O(30 · n)</b>."], ["OR và AND chỉ đi <b>một chiều</b>, nên số giá trị khác nhau luôn ít. Cứ giữ cả tập.", "OR and AND move <b>one way only</b>, so distinct values stay few. Just keep the set."], { s: [...seen] });
    return { answer, steps, A: sm ? A : [], b, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, b, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(các số quá lớn để vẽ)", "(numbers too large to draw)"]); else { cells("a", A, (v, i) => (st.u === i ? "g1!" : st.u != null && i < st.u ? "soft" : ""), { max: 46, h: 34, idx: false }); if (st.o && st.o.length) { y += 2; table("t", st.o.map((v) => [...v.toString(2).padStart(b, "0")]), (v) => (v === "1" ? "g0" : ""), { side: st.o.map((v) => String(v)), sw: 40, max: 34, h: 25, size: 14 }); note("lt", ["các đoạn kết thúc ở đây, viết theo bit", "pieces ending here, as bits"], { size: 12.5, c: "soft" }); } if (st.s) { chips("s", st.s.length ? st.s.map(String) : [g.t(["chưa có", "none yet"])], (v, i) => (st.s.length ? "g2" + (st.nw && st.nw.includes(st.s[i]) ? "!" : "") : ""), { size: 13.5, h: 25 }); note("ls", [`đã thấy: ${st.s.length}`, `seen: ${st.s.length}`], { size: 13.5, bold: true, c: "g2" }); } }
    if (st.done) ans([`${out} giá trị`, `${outE} value${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
