const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 816, Ambiguous Coordinates. First choose where the comma goes, then ask of each side alone which numbers its digits can form. The first and last digit answer that; then pair up both lists. Viewers play, pause, step or scrub, switch language, change speed and try random two to five digits in brackets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(10230)"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(123)"] },
    ex1: { name: ["Nhiều số 0", "Many zeros"], input: ["(00011)"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [`(${arr(r(2, 5), () => [0, 0, 1, 2, 3, 5][r(0, 5)]).join("")})`];
  },
  code: [
    ["số(p): mọi cách đọc chuỗi p thành số", "numbers(p): all ways to read p as a number"],
    ["    một chữ số: chính nó", "    one digit: itself"],
    ["    đầu là 0, cuối là 0: không có cách nào", "    starts and ends with 0: none"],
    ["    đầu là 0: chỉ có 0.xyz", "    starts with 0: only 0.xyz"],
    ["    cuối là 0: chỉ có số nguyên", "    ends with 0: only the whole number"],
    ["    còn lại: số nguyên, và dấu chấm ở mọi chỗ", "    otherwise: whole, or a point in any place"],
    ["với mỗi chỗ đặt dấu phẩy:     ghép từng số bên trái với từng số bên phải", "for each place of the comma:     pair every left number with every right one"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const d = s.slice(1, -1), m = d.length, nums = (p) => { if (p.length === 1) return [[p], 1]; const a = p[0] === "0", z = p.at(-1) === "0"; if (a && z) return [[], 2]; if (a) return [["0." + p.slice(1)], 3]; if (z) return [[p], 4]; return [[p, ...Array.from({ length: p.length - 1 }, (_, i) => p.slice(0, i + 1) + "." + p.slice(i + 1))], 5]; }, answer = [], S = []; let nv = 0; for (let c = 1; c < m; c++) { const [A, ra] = nums(d.slice(0, c)), [B, rb] = nums(d.slice(c)), from = answer.length; nv += c * (m - c); A.forEach((x) => B.forEach((y) => answer.push(`(${x}, ${y})`))); S.push({ c, A, B, ra, rb, l: d.slice(0, c), r: d.slice(c), from, to: answer.length }); } const n = answer.length, sm = m <= 5 && n <= 18, why = (p, r) => [[], [`${p}: một chữ số, để nguyên`, `${p}: one digit, itself`], [`${p}: số 0 ở cả hai đầu, không có cách nào`, `${p}: 0 at both ends, no way`], [`${p}: bắt đầu bằng 0, chỉ có 0.${p.slice(1)}`, `${p}: starts with 0, only 0.${p.slice(1)}`], [`${p}: kết thúc bằng 0, chỉ có số nguyên`, `${p}: ends with 0, only the whole number`], [`${p}: đặt dấu chấm ở đâu cũng được, ${p.length} cách`, `${p}: a point anywhere, ${p.length} ways`]][r];
    push(0, ["Khôi phục tọa độ bị mất dấu", "Restore coordinates that lost their marks"], [`Dấu phẩy, dấu cách và dấu thập phân đã bị xóa, chỉ còn <b>${s}</b>. Ban đầu có thể là những tọa độ nào? Số gốc <b>không có số 0 thừa</b>: không 01, không 1.0, không .5.`, `The comma, spaces and decimal points were removed, leaving <b>${s}</b>. Which coordinates could it have been? The numbers had <b>no extra zeros</b>: no 01, no 1.0, no .5.`], { c: 0, k: 0 });
    push(0, n ? [`Có ${num(n)} cách`, `${numE(n)} way${es(n)}`] : ["Không có cách nào", "There is no way"], n ? [sm ? "Tất cả ở dưới." : `Chẳng hạn ${answer[0]}.`, sm ? "All of them are below." : `For example ${answer[0]}.`] : ["Chỗ cắt nào cũng có một bên không đọc được.", "Every cut leaves a side that cannot be read."], { c: 0, k: n });
    push(1, ["Đặt dấu ở mọi chỗ rồi kiểm tra?", "Put the marks anywhere, then check?"], [`Có ${num(nv)} cách đặt, chỉ ${num(n)} cách hợp lệ. Kiểm tra số 0 thừa trên từng chuỗi vừa dài dòng vừa <b>dễ sót</b>: 00, 0.0, 1.0, 01…`, `There are ${numE(nv)} placements and only ${numE(n)} ${n === 1 ? "is" : "are"} valid. Checking each string for extra zeros is long and <b>easy to get wrong</b>: 00, 0.0, 1.0, 01…`], { c: 0, k: 0 });
    push(2, ["Hai bên độc lập với nhau", "The two sides are independent"], ["Đặt dấu phẩy xong, hỏi riêng từng bên: <b>chuỗi này đọc được thành những số nào?</b> Chỉ cần nhìn <b>chữ số đầu và chữ số cuối</b> là biết.", "Once the comma is placed, ask each side alone: <b>which numbers can these digits be?</b> Just look at the <b>first and the last digit</b>."], { c: 0, k: 0, lines: [0] });
    if (sm) S.forEach((t) => { const a = why(t.l, t.ra), b = why(t.r, t.rb); push(2, [`Cắt ${t.l} | ${t.r}: ${t.A.length} × ${t.B.length} = ${t.to - t.from}`, `Cut ${t.l} | ${t.r}: ${t.A.length} × ${t.B.length} = ${t.to - t.from}`], [`${a[0]}. ${b[0]}.`, `${a[1]}. ${b[1]}.`], { c: t.c, A: t.A, B: t.B, k: t.to, from: t.from, lines: [6, ...new Set([t.ra, t.rb])].sort((x, y) => x - y) }); }); else push(2, ["Thử từng chỗ đặt dấu phẩy", "Try each place of the comma"], [`${num(m - 1)} chỗ.`, `${numE(m - 1)} place${es(m - 1)}.`], { c: 0, k: 0, lines: [1, 2, 3, 4, 5, 6] });
    end([`<b>${num(n)}</b> tọa độ có thể.`, `<b>${numE(n)}</b> possible coordinate${es(n)}.`], ["Công việc bằng đúng cỡ của kết quả: <b>O(n⁴)</b>, với n tối đa 10 chữ số.", "The work matches the size of the output: <b>O(n⁴)</b>, with at most 10 digits."], ["Tách thành các quyết định <b>độc lập</b>, liệt kê riêng từng phần rồi <b>ghép từng cặp</b>.", "Split into <b>independent</b> decisions, list each part alone, then <b>pair them up</b>."], { c: 0, k: n });
    return { answer, steps, d, S: S.map((t) => [t.A, t.B]), R: sm ? answer : [], m, n, sm, answer };
  },

  draw(st, g, { d, S, R, m, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều cách để vẽ)", "(too many ways to draw)"]); else { const u = 38, gp = 26, X = (i) => W / 2 + (i - (m - 1) / 2) * u + (st.c ? (i < st.c ? -gp / 2 : gp / 2) : 0), y1 = y + 20; [...d].forEach((c, i) => g.box("d" + i, X(i), y1, u - 5, 36, { t: c, size: 18, bold: true, r: 7, c: !st.c ? "soft" : i < st.c ? "g0" : "g3", fill: st.c ? "tint" : "pane" })); if (st.c) g.text("cm", (X(st.c - 1) + X(st.c)) / 2, y1 + 8, ",", { size: 22, bold: true, c: "g1" }); y = y1 + 34; const mx = Math.max(1, ...S.flat().map((q) => q.length)), y2 = y + 10; [["l", st.A, W / 2 - 72, "g0"], ["r", st.B, W / 2 + 72, "g3"]].forEach(([k, q, cx, c]) => { if (!q) return; if (!q.length) g.text(k + "no", cx, y2, ["không có", "none"], { size: 13, c: "red", bold: true }); q.forEach((t, i) => g.box(k + i, cx, y2 + i * 27, 74, 24, { t, size: 14, bold: true, r: 6, c, fill: "tint" })); }); if (st.A) g.text("x", W / 2, y2, "×", { size: 17, bold: true, c: "soft" }); y = y2 + (mx - 1) * 27 + 22; note("rl", [`kết quả: ${st.k}`, `results: ${st.k}`], { size: 13, c: "soft" }); if (n) chips("q", R.map((v, i) => (i < st.k ? v : v.replace(/[0-9]/g, "·"))), (v, i) => (i >= st.k ? "~" : st.from != null && i >= st.from ? "g1" : "g2"), { size: 12, h: 24 }); }
    if (st.done) ans([`${n} cách`, `${n} way${n === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
