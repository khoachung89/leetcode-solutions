const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 937, Reorder Data in Log Files. Split first, sort second. Lines of digits leave the game in their old order; lines of words are compared by the pair (words, name). Viewers play, pause, step or scrub, switch language, change speed and try random a few short log lines.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["k2 9 3 1", "m5 red fox", "c8 own kit", "a1 4 4", "b3 red fox", "z0 art"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["dig1 8 1 5 1", "let1 art can", "dig2 3 6", "let2 own kit dig", "let3 art zero"]] },
    ex1: { name: ["Toàn dòng số", "Digits only"], input: [["d3 9", "d1 1", "d2 5"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["art", "own", "kit", "red", "fox", "a", "ab"]; return [arr(r(1, 7), () => "abxyz"[r(0, 4)] + r(0, 9) + " " + (r(0, 2) ? arr(r(1, 2), () => w[r(0, 6)]) : arr(r(1, 3), () => r(0, 9))).join(" "))];
  },
  code: [
    ["với mỗi dòng:", "for each line:"],
    ["    tách ở dấu cách đầu tiên:     mã     và nội dung", "    split at the first space:     name     and content"],
    ["    nội dung bắt đầu bằng chữ số:     thêm vào nhóm số", "    content starts with a digit:     add to the digit group"],
    ["    không thì thêm vào nhóm chữ", "    otherwise add to the word group"],
    ["xếp nhóm chữ theo cặp (nội dung, mã)", "sort the word group by the pair (content, name)"],
    ["trả về nhóm chữ + nhóm số", "return word group + digit group"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, T = L.map((s) => { const i = s.indexOf(" "); return [s.slice(0, i), s.slice(i + 1)]; }), dg = T.map((t) => /\d/.test(t[1][0])), D = T.map((_, i) => i).filter((i) => dg[i]), W0 = T.map((_, i) => i).filter((i) => !dg[i]), lt = (a, b) => (a < b ? -1 : a > b ? 1 : 0), Z = [...W0].sort((a, b) => lt(T[a][1], T[b][1]) || lt(T[a][0], T[b][0]) || a - b), O = [...Z, ...D], answer = O.map((i) => L[i]), id = T.map((_, i) => i), sm = n <= 9 && T.every((t) => t[0].length <= 6 && t[1].length <= 18), na = [...id].sort((a, b) => lt(L[a], L[b]) || a - b), bad = na.some((i, k) => L[i] !== answer[k]);
    push(0, ["Xếp lại các dòng nhật ký", "Reorder the log lines"], ["Mỗi dòng có <b>mã</b> rồi tới nội dung, toàn chữ hoặc toàn số. Dòng chữ đứng trước, xếp theo nội dung, trùng thì theo mã. Dòng số đứng sau, <b>giữ nguyên thứ tự</b>.", "Each line has a <b>name</b>, then content of only words or only digits. Word lines come first, by content, ties by name. Digit lines follow <b>in their old order</b>."], { o: id });
    push(0, [`${num(W0.length)} dòng chữ, ${num(D.length)} dòng số`, `${numE(W0.length)} word line${es(W0.length)}, ${numE(D.length)} digit line${es(D.length)}`], ["Đây là thứ tự cần có.", "This is the order we want."], { o: O, c: 1, ok: 1 });
    push(1, ["Sắp xếp cả dòng như chuỗi?", "Just sort the lines as text?"], bad ? ["<b>Sai</b>: máy so mã trước chứ không so nội dung, dòng số lẫn vào giữa và mất thứ tự cũ.", "<b>Wrong</b>: names are compared before content, and digit lines get mixed in and lose their order."] : ["Lần này trùng đáp án, nhưng so như vậy là so mã trước, và dòng số có thể mất thứ tự cũ.", "It matches this time, but it compares names first, and digit lines may lose their order."], { o: na, c: 1, bad: bad ? 1 : 0 });
    push(2, ["Tách hai nhóm trước", "Split into two groups first"], [D.length && W0.length ? "Ký tự đầu của nội dung cho biết loại. Dòng số xuống dưới và <b>không động tới nữa</b>." : D.length ? "Toàn dòng số: <b>không động tới gì cả</b>." : "Toàn dòng chữ, không có dòng số nào.", D.length && W0.length ? "The first character of the content tells the kind. Digit lines go below and are <b>never touched again</b>." : D.length ? "Only digit lines: <b>nothing is touched</b>." : "Only word lines, no digit lines."], { o: [...W0, ...D], c: 1, lines: [0, 1, 2, 3] });
    if (sm && W0.length > 1) { const cur = [...W0]; Z.forEach((x, k) => { const i = cur.indexOf(x); cur.splice(i, 1); cur.splice(k, 0, x); if (k === Z.length - 1) return; const ti = Z.slice(k + 1).filter((j) => T[j][1] === T[x][1]); push(2, [`Vị trí ${k + 1}: ${L[x]}`, `Place ${k + 1}: ${L[x]}`], ti.length && T[ti[0]][0] !== T[x][0] ? [`Trùng nội dung với dòng ${T[ti[0]][0]}: so mã, <b>${T[x][0]}</b> đứng trước ${T[ti[0]][0]}.`, `Same content as line ${T[ti[0]][0]}: compare names, <b>${T[x][0]}</b> is before ${T[ti[0]][0]}.`] : ti.length ? ["Trùng cả nội dung lẫn mã với một dòng khác, đứng trước hay sau cũng vậy.", "Content and name equal another line, so either order is fine."] : [`Nội dung <b>${T[x][1]}</b> nhỏ nhất trong các dòng chữ còn lại.`, `The content <b>${T[x][1]}</b> is the smallest of the word lines left.`], { o: [...cur, ...D], c: 1, k: k + 1, u: x, v: ti[0], lines: [4] }); }); } else push(2, ["Xếp nhóm chữ", "Sort the word group"], [W0.length < 2 ? "Không có gì để so." : `${num(W0.length)} dòng.`, W0.length < 2 ? "Nothing to compare." : `${numE(W0.length)} lines.`], { o: O, c: 1, lines: [4] });
    end(["Nhóm chữ đã xếp, rồi tới nhóm số nguyên thứ tự.", "The sorted word lines, then the digit lines as they were."], ["Sắp xếp, mỗi lần so tối đa m ký tự: <b>O(n log n · m)</b>.", "Sorting, up to m characters per comparison: <b>O(n log n · m)</b>."], ["Luật sắp xếp nhiều tầng? <b>Tách nhóm</b>, rồi dùng <b>khóa ghép</b> (điều kiện 1, điều kiện 2).", "Layered sorting rules? <b>Split into groups</b>, then use a <b>combined key</b> (first rule, second rule)."], { o: O, c: 1, ok: 1 });
    return { answer, steps, T: sm ? T : [], dg, n, nw: W0.length, sm, answer };
  },

  draw(st, g, { T, dg, n, nw, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều dòng để vẽ)", "(too many lines to draw)"]); else { const h = 30, a = Math.max(...T.map((t) => t[0].length)) * 8.4 + 20, b = Math.min(W - 20 - a, Math.max(...T.map((t) => t[1].length)) * 8 + 24), x0 = W / 2 - (a + b) / 2, sp = st.c && !st.bad && nw && nw < n ? 10 : 0; st.o.forEach((i, k) => { const cy = y + 16 + k * h + (k >= nw ? sp : 0), c = !st.c ? "soft" : dg[i] ? "g1" : "g0", dn = !st.bad && !dg[i] && (st.ok || k < (st.k || 0)); g.box("n" + i, x0 + a / 2, cy, a - 4, h - 5, { t: T[i][0], size: 14, bold: true, r: 6, c: dn ? "g2" : c, fill: "tint", on: st.u === i || st.v === i }); g.box("c" + i, x0 + a + b / 2, cy, b - 4, h - 5, { t: T[i][1], size: 14, r: 6, c: dn ? "g2" : c, fill: "tint", on: st.u === i || st.v === i }); }); if (sp) g.line("sp", x0, y + 16 + nw * h - h / 2 + 5, x0 + a + b, y + 16 + nw * h - h / 2 + 5, { c: "soft", w: 1.5, dash: true, layer: 0 }); y += 16 + n * h + (nw < n && nw ? 10 : 0) - 8; if (st.c) note("lg", ["cam: dòng số", "orange: digit lines"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`xếp xong ${n} dòng`, `${n} line${n === 1 ? "" : "s"} in order`]);
    g.text("floor", 0, y, "");
  },
};
