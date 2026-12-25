const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1169, Invalid Transactions. The second rule compares just one person's transactions, so group by name first. Then each transaction looks 60 minutes both ways for a different city. Viewers play, pause, step or scrub, switch language, change speed and try random small transaction lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["an,20,800,hue", "bo,30,1200,hue", "an,70,100,hanoi", "an,140,500,hue", "bo,95,50,hanoi"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["alice,20,800,mtv", "alice,50,100,beijing"]] },
    ex1: { name: ["Trùng hoàn toàn", "Exact copies"], input: [["bob,100,5,paris", "bob,100,5,paris", "bob,130,7,rome", "ann,110,9,oslo"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => `${["an", "bo"][r(0, 1)]},${r(0, 180)},${r(0, 5) ? r(1, 1000) : r(1001, 2000)},${["hue", "hanoi"][r(0, 1)]}`)];
  },
  code: [
    ["tách mỗi giao dịch,     gom vị trí theo tên", "split each transaction,     group positions by name"],
    ["với mỗi giao dịch t:", "for each transaction t:"],
    ["    số tiền > 1000:     đáng ngờ", "    amount > 1000:     suspicious"],
    ["    có giao dịch khác cùng tên,     khác thành phố,     cách không quá 60 phút:     đáng ngờ", "    another one with the same name,     a different city,     at most 60 minutes apart:     suspicious"],
    ["trả về các giao dịch đáng ngờ", "return the suspicious ones"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, R = L.map((x) => { const [a, t, m, c] = x.split(","); return [a, +t, +m, c]; }), T = R.map(([a, t, m, c], i) => { if (m > 1000) return { i, w: 1 }; const o = R.findIndex((q) => q[0] === a && q[3] !== c && Math.abs(q[1] - t) <= 60); return { i, w: o >= 0 ? 2 : 0, o }; }), bad = T.map((t) => t.w > 0), answer = L.filter((_, i) => bad[i]), nm = [...new Set(R.map((x) => x[0]))], ct = [...new Set(R.map((x) => x[3]))], sm = n <= 8 && n > 0 && nm.length <= 3 && ct.length <= 5 && R.every((x) => x[0].length <= 6 && x[3].length <= 8), B = answer.length;
    push(0, ["Tìm các giao dịch đáng ngờ", "Find the suspicious transactions"], ["Đáng ngờ khi số tiền <b>trên 1.000</b>, hoặc cùng người đó có giao dịch ở <b>thành phố khác</b> cách <b>không quá 60 phút</b>.", "Suspicious if the amount is <b>over 1,000</b>, or if the same person has one in <b>another city</b> within <b>60 minutes</b>."], { k: 0 });
    push(0, [`${num(B)} trong ${num(n)} giao dịch`, `${numE(B)} of ${numE(n)} transaction${es(n)}`], ["Trả về theo thứ tự nào cũng được.", "They may be returned in any order."], { k: 0 });
    push(1, ["Chỉ so với giao dịch ngay trước?", "Compare just with the one before?"], ["Sẽ sót: khi hai giao dịch xung đột thì <b>cả hai</b> đều đáng ngờ, kể cả cái xảy ra trước. Danh sách cũng <b>không xếp theo giờ</b>.", "That misses some: when two clash, <b>both</b> are suspicious, the earlier one too. And the list is <b>not sorted by time</b>."], { k: 0 });
    push(2, ["Gom theo tên trước", "Group by name first"], [`Người khác nhau không ảnh hưởng nhau. Có ${num(nm.length)} người.`, `Different people never affect each other. There ${nm.length === 1 ? "is" : "are"} ${numE(nm.length)} here.`], { k: 0, g: 1, lines: [0] });
    if (sm) T.forEach((t) => { const [a, tm, m, c] = R[t.i], o = t.o >= 0 && t.w === 2 ? R[t.o] : null; push(2, [`${a}, phút ${tm}, ${num(m)}, ${c}: ${t.w ? "đáng ngờ" : "ổn"}`, `${a}, minute ${tm}, ${numE(m)}, ${c}: ${t.w ? "suspicious" : "fine"}`], t.w === 1 ? [`${num(m)} > 1.000, khỏi cần xét gì thêm.`, `${numE(m)} > 1,000, nothing more to check.`] : t.w === 2 ? [`Cũng ${a}, ở <b>${o[3]}</b> lúc ${o[1]}, cách ${Math.abs(o[1] - tm)} phút.`, `Also ${a}, in <b>${o[3]}</b> at ${o[1]}, ${Math.abs(o[1] - tm)} minute${es(Math.abs(o[1] - tm))} apart.`] : ["Trong 60 phút trước và sau, không có thành phố nào khác.", "No other city within 60 minutes before or after."], { k: t.i + 1, g: 1, i: t.i, o: o ? t.o : -1, lines: t.w === 1 ? [1, 2] : [1, 3] }); }); else push(2, ["Xét từng giao dịch trong nhóm của nó", "Check each within its group"], [`Tìm được ${num(B)}.`, `${numE(B)} found.`], { k: 0, g: 1, lines: [1, 2, 3] });
    end([`<b>${num(B)}</b> giao dịch đáng ngờ.`, `<b>${numE(B)}</b> suspicious transaction${es(B)}.`], ["Chỉ so trong từng nhóm: <b>O(n · cỡ nhóm)</b>.", "Comparing within groups only: <b>O(n · group size)</b>."], ["Luật chỉ so những thứ <b>cùng một khoá</b>? Gom theo khoá trước, rồi mới so.", "A rule comparing only things with the <b>same key</b>? Group by the key first."], { k: n, g: 1, lines: [4] });
    return { answer, steps, R: sm ? R : [], bad, nm, ct, n, sm, out: num(B), outE: numE(B), answer };
  },

  draw(st, g, { R, bad, nm, ct, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(the list is too long to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "g2"], h = 31, sc = Math.min(1, (W - 40) / 300), ws = [58, 46, 56, 74].map((v) => v * sc), tw = ws.reduce((a, b) => a + b, 0) + 12, x0 = W / 2 - tw / 2 - 10, y0 = y + 4; R.forEach((r, i) => { const cy = y0 + (i + 0.5) * h, on = st.i === i, ot = st.o === i, dn = i < st.k; let x = x0; r.forEach((v, j) => { const big = j === 2 && v > 1000 && dn; g.box("r" + i + "_" + j, x + ws[j] / 2, cy, ws[j], h - 5, { t: String(v), size: 13.5, bold: on || big || !j, r: 6, c: j === 3 ? C[ct.indexOf(v)] : big ? "red" : j ? "soft" : "ink", fill: j === 3 || big ? "tint" : "pane", on: on || ot }); x += ws[j] + 4; }); if (dn) g.text("m" + i, x0 + tw + 14, cy, bad[i] ? "✗" : "✓", { size: 16, bold: true, c: bad[i] ? "red" : "g2" }); }); y = y0 + n * h + 8; if (st.g) { const sw = 58, ts = R.map((r) => r[1]), lo = Math.min(...ts), hi = Math.max(...ts, lo + 60), X = (t) => sw + 16 + ((t - lo) / (hi - lo)) * (W - sw - 36), clp = (v) => Math.max(sw, Math.min(W - 6, v)); nm.forEach((a, q) => { const cy = y + 22 + q * 44; g.text("nm" + q, sw - 6, cy, a, { size: 13.5, bold: true, c: "ink", a: "end" }); g.line("ax" + q, sw, cy, W - 6, cy, { c: "line", w: 2 }); if (st.i != null && R[st.i][0] === a && R[st.i][2] <= 1000) { const l = clp(X(R[st.i][1] - 60)), rr = clp(X(R[st.i][1] + 60)); g.box("wd", (l + rr) / 2, cy, rr - l, 30, { t: "", r: 6, c: st.o >= 0 ? "red" : "g2", fill: "tint", dash: true, layer: 0 }); } R.forEach((r, i) => { if (r[0] !== a) return; g.box("d" + i, X(r[1]), cy, 15, 15, { t: "", r: 7.5, c: C[ct.indexOf(r[3])], fill: "solid", on: st.i === i || st.o === i, layer: 2 }); }); }); y += nm.length * 44 + 2; note("cp", ["trục thời gian, màu là thành phố, vùng nét đứt là ± 60 phút", "time line; colour is the city; the dashed area is ± 60 minutes"], { size: 12.5, c: "soft" }); } }
    if (st.done) ans([`${out} giao dịch`, `${outE} transaction${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
