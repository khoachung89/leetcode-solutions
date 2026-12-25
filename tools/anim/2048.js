const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2048, Next Greater Numerically Balanced Number. First bound the answer. For n up to a million it never passes 1224444, so simply trying n + 1, n + 2 and so on and counting digits is fast enough. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3000] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1] },
    ex1: { name: ["Giới hạn trên cùng", "The largest allowed n"], input: [1000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 3) === 0 ? r(0, 1000000) : r(0, 9999)];
  },
  code: [
    ["x = n + 1", "x = n + 1"],
    ["lặp:", "repeat:"],
    ["    đếm[d] = số lần chữ số d có trong x", "    count[d] = how often digit d appears in x"],
    ["    mọi d đều có   đếm[d] = 0   hoặc   đếm[d] = d:     trả về x", "    if every d has   count[d] = 0   or   count[d] = d:     return x"],
    ["    x += 1", "    x += 1"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ct = (x) => { const c = Array(10).fill(0); for (const d of String(x)) c[+d]++; return c; }, ok = (x) => ct(x).every((c, d) => c === 0 || c === d), er = (x) => ct(x).reduce((a, c, d) => a + (c ? Math.abs(c - d) : 0), 0); let x = N + 1; const near = []; while (!ok(x)) { const e = er(x); if (x > N + 2) { near.push([e, x]); if (near.length > 400) { near.sort((a, b) => a[0] - b[0] || a[1] - b[1]); near.length = 3; } } x++; } near.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const answer = x, tries = [...new Set([N + 1, N + 2].filter((v) => v < answer).concat(near.slice(0, 3).map((e) => e[1])))].sort((a, b) => a - b), cnt = answer - N;
    const why = (v) => { const c = ct(v), b = c.findIndex((k, d) => k && k !== d); return b; };
    const bn = why(N + 1);
    push(0, ["Số cân bằng kế tiếp", "The next balanced number"], [`Số <b>cân bằng</b>: mỗi chữ số d có mặt phải xuất hiện <b>đúng d lần</b>. Tìm số nhỏ nhất lớn hơn ${num(N)}.`, `A number is <b>balanced</b> if every digit d in it appears <b>exactly d times</b>. Find the smallest one above ${numE(N)}.`], { x: N });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], ["Không chữ số nào thừa hay thiếu.", "No digit appears too often or too rarely."], { x: answer, t: true });
    push(1, ["Phải sinh sẵn mọi số cân bằng?", "Generate all balanced numbers first?"], [`Chưa cần. Đáp án không bao giờ quá <b>${num(1224444)}</b>, số cân bằng 7 chữ số nhỏ nhất, nên cứ thử từng số là đủ nhanh.`, `No need. The answer never passes <b>${numE(1224444)}</b>, the smallest balanced number with 7 digits, so trying one by one is fast enough.`], { x: 1224444, t: true });
    push(2, ["Thử từng số từ n + 1", "Try each number from n + 1"], ["Đếm chữ số rồi so với chính chữ số đó. Chữ số 0 không bao giờ hợp lệ.", "Count the digits and compare with the digits themselves. A 0 is never allowed."], { x: N + 1, lines: [0] });
    let pv = N; tries.forEach((v) => { const b = why(v), c = ct(v)[b], sk = v - pv - 1; push(2, [`${num(v)}: không được`, `${numE(v)}: no`], [(sk > 0 ? `Bỏ qua ${num(sk)} số cũng hỏng. ` : "") + `Chữ số ${b} có ${c} lần, cần ${b}.`, (sk > 0 ? `${numE(sk)} other number${es(sk)} failed too. ` : "") + `Digit ${b} appears ${c === 1 ? "once" : c + " times"}, needs ${b}.`], { x: v, t: true, tr: v - N, lines: [1, 2, 4] }); pv = v; });
    push(2, [`${num(answer)}: cân bằng`, `${numE(answer)}: balanced`], [`Thử tới số thứ ${num(cnt)}.`, `Found at try ${numE(cnt)}.`], { x: answer, t: true, tr: cnt, lines: [2, 3] });
    end([`Số cần tìm là <b>${num(answer)}</b>.`, `The number is <b>${numE(answer)}</b>.`], ["Khoảng trống lớn nhất chừng <b>560 nghìn số</b>, mỗi số đếm 7 chữ số.", "The widest gap is about <b>560 thousand</b> numbers, 7 digits each."], ["Trước khi nghĩ cách hay, <b>ước lượng xem cách đơn giản tốn bao nhiêu</b>.", "Before seeking something clever, <b>estimate what the simple way costs</b>."], { x: answer, t: true, lines: [3] });
    return { answer, steps, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const D = String(st.x).split("").map(Number), c = Array(10).fill(0); D.forEach((d) => c[d]++); const cl = ["soft", "g0", "g1", "g3", "g4", "g2", "g0", "g1", "g3", "g4"], ok = (d) => c[d] === d, n = D.length, s = Math.min(46, (W - 20) / n); D.forEach((d, i) => { const good = ok(d); g.box("d" + i, W / 2 + (i - (n - 1) / 2) * s, y + 28, s - 6, 46, { t: String(d), size: 22, bold: true, r: 7, c: st.t ? (good ? "g2" : "red") : cl[d], fill: "tint" }); }); y += 64; const ds = [...new Set(D)].sort((a, b) => a - b), m = ds.length, rh = 28; if (st.t) ds.forEach((d, z) => { const Yr = y + 14 + z * rh, u = 17, k = Math.max(c[d], d), x0 = W / 2 - 88; g.text("l" + z, x0, Yr, `${d}:`, { size: 15, bold: true, c: ok(d) ? "g2" : "red" }); for (let i = 0; i < k; i++) { const has = i < c[d], need = i < d; g.box(`t${z}_${i}`, x0 + 24 + i * u, Yr, 13, 13, { t: "", r: 6.5, c: has && need ? "g2" : "red", fill: has ? "solid" : "none", dash: !has }); } g.text("n" + z, x0 + 34 + 9 * u, Yr, `${c[d]} / ${d}`, { size: 13.5, bold: true, c: ok(d) ? "g2" : "red" }); }); if (st.t) y += m * rh + 8; else y += 8; if (st.tr != null) chips("c", [[`số thứ ${g.t([st.tr.toLocaleString("vi-VN"), ""])}`, `try ${st.tr.toLocaleString("en-US")}`]], () => "g0", { size: 14, h: 27 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
