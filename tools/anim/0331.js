const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 331, Verify Preorder Serialization of a Binary Tree. Count the open places of the tree instead of building it. Every token fills one place and a real node opens two more, so the string is valid when the places run out exactly at the last token. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 1 to 13 tokens.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["4,2,#,#,#,6,#"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["9,3,4,#,#,1,#,#,2,#,6,#,#"] },
    ex1: { name: ["Thiếu một con", "One child is missing"], input: ["5,#,3,#"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let o = 1; const t = []; while (o > 0) { const nd = t.length < 5 && r(0, 9) < 6; t.push(nd ? String(r(1, 9)) : "#"); o += nd ? 1 : -1; } const m = r(0, 3); if (m === 1) t.push(r(0, 1) ? "#" : String(r(1, 9))); if (m === 2 && t.length > 1) t.pop(); return [t.join(",")];
  },
  code: [
    ["chỗ trống = 1          (chỗ cho gốc)", "open places = 1          (for the root)"],
    ["với mỗi ký hiệu,     từ trái sang phải:", "for each token,     left to right:"],
    ["    nếu không còn chỗ trống:     trả về false", "    if no place is open:     return false"],
    ["    chỗ trống −= 1          (ký hiệu lấp một chỗ)", "    open places −= 1          (the token fills one)"],
    ["    nếu là số:     chỗ trống += 2          (hai con)", "    if it is a number:     open places += 2          (two children)"],
    ["trả về chỗ trống = 0", "return open places = 0"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = Q.split(","), n = A.length, N = [{ p: -1, d: 0, k: -1, b: 0, c: [] }], op = [0], C = []; let bad = -1; for (let k = 0; k < n; k++) { if (!op.length) { bad = k; break; } const v = op.pop(); N[v].k = k; if (A[k] !== "#") { const l = N.length; N.push({ p: v, d: N[v].d + 1, k: -1, b: k + 1, c: [] }, { p: v, d: N[v].d + 1, k: -1, b: k + 1, c: [] }); N[v].c = [l, l + 1]; op.push(l + 1, l); } C.push(op.length); } const answer = bad < 0 && !op.length, m = N.length, sm = m <= 15 && n <= 15, rk = Array(m).fill(0); let z = 0; const io = [], q = []; { let v = 0; while (v >= 0 || q.length) { while (v >= 0) { q.push(v); v = N[v].c.length ? N[v].c[0] : -1; } v = q.pop(); rk[v] = z++; v = N[v].c.length ? N[v].c[1] : -1; } } const D = Math.max(...N.map((t) => t.d)) + 1, rl = A.filter((x) => x !== "#").length, hs = n - rl, F = bad < 0 ? n : bad;
    push(0, ["Chuỗi này có tả đúng một cây không?", "Does this string describe a tree?"], ["Cây nhị phân ghi theo thứ tự <b>gốc, trái, phải</b>; dấu <b>#</b> là chỗ không có nút. Kiểm tra mà <b>không dựng lại cây</b>.", "A binary tree is written as <b>root, left, right</b>; <b>#</b> marks an empty child. Check it <b>without rebuilding the tree</b>."], { k: 0 });
    push(0, answer ? ["Có, vừa khít", "Yes, it fits exactly"] : bad >= 0 ? ["Không: thừa ký hiệu", "No: too many tokens"] : ["Không: còn thiếu", "No: something is missing"], answer ? ["Dùng hết chuỗi thì cây cũng vừa đủ.", "The string ends exactly when the tree is complete."] : bad >= 0 ? [`Cây đã đủ sau ${num(bad)} ký hiệu, phần sau không có chỗ đặt.`, `The tree is complete after ${numE(bad)} token${es(bad)}; the rest has no place.`] : ["Hết chuỗi mà cây còn chỗ chưa điền.", "The string ends while the tree still has unfilled places."], { k: F, tr: 1, rd: 1 });
    push(1, ["Chỉ đếm số dấu #?", "Just count the # marks?"], hs === rl + 1 && !answer ? [`Có ${num(rl)} số và ${num(hs)} dấu #: đúng tỉ lệ “# nhiều hơn 1” mà chuỗi vẫn <b>sai</b>. Thứ tự cũng quan trọng.`, `${numE(rl)} number${es(rl)} and ${numE(hs)} #: “one more # than numbers” holds, yet the string is <b>invalid</b>. Order matters too.`] : ["Cây đúng luôn có số dấu # nhiều hơn số nút 1, nhưng ngược lại thì không: <b>4,#,#,6,#</b> cũng đủ tỉ lệ mà sai.", "A valid tree always has one more # than nodes, but not the other way round: <b>4,#,#,6,#</b> has the right counts and is invalid."], { k: 0 });
    push(2, ["Đếm số chỗ trống đang chờ", "Count the places still waiting"], ["Ban đầu có <b>1</b> chỗ cho gốc. Mỗi ký hiệu <b>lấp 1</b> chỗ; một số thì <b>mở thêm 2</b> chỗ cho hai con.", "At first <b>1</b> place waits for the root. Each token <b>fills 1</b>; a number <b>opens 2</b> more for its children."], { k: 0, tr: 1, sl: 1, lines: [0] });
    if (sm) for (let k = 0; k < F; k++) { const w = A[k] !== "#", b = k ? C[k - 1] : 1; push(2, w ? [`Số ${A[k]}: ${b} − 1 + 2 = ${C[k]} chỗ`, `${A[k]}: ${b} − 1 + 2 = ${C[k]} open`] : [`Dấu #: ${b} − 1 = ${C[k]} chỗ`, `#: ${b} − 1 = ${C[k]} open`], w ? ["Lấp một chỗ, rồi mở hai chỗ cho con trái và con phải.", "Fills one place, then opens two for its left and right child."] : C[k] ? ["Lấp một chỗ và không mở thêm gì.", "Fills one place and opens nothing."] : ["Hết chỗ trống: cây đã <b>đầy đủ</b>.", "No open places: the tree is <b>complete</b>."], { k: k + 1, at: k, tr: 1, sl: 1, lines: w ? [1, 3, 4] : [1, 3] }); } else push(2, ["Đếm qua cả chuỗi", "Count through the string"], [`${num(F)} ký hiệu đã được đặt vào cây.`, `${numE(F)} tokens found a place.`], { k: F, lines: [1, 2, 3, 4] });
    push(2, bad >= 0 ? [`“${A[bad]}” không còn chỗ để đặt`, `“${A[bad]}” has nowhere to go`] : answer ? ["Hết chuỗi, chỗ trống = 0", "End of string, 0 open places"] : [`Hết chuỗi mà còn ${num(op.length)} chỗ trống`, `End of string, ${numE(op.length)} place${es(op.length)} still open`], bad >= 0 ? ["Cây đã đủ mà chuỗi vẫn còn: <b>sai</b>.", "The tree is complete but the string goes on: <b>invalid</b>."] : answer ? ["Vừa khít: <b>đúng</b>.", "An exact fit: <b>valid</b>."] : ["Vẫn còn con chưa được ghi: <b>sai</b>.", "Some child was never written: <b>invalid</b>."], { k: F, tr: 1, sl: 1, rd: 1, lines: bad >= 0 ? [1, 2] : [5] });
    end(answer ? ["Chuỗi <b>hợp lệ</b>.", "The string is <b>valid</b>."] : ["Chuỗi <b>không hợp lệ</b>.", "The string is <b>invalid</b>."], ["Một lượt với một biến đếm: <b>O(n)</b>.", "One pass with one counter: <b>O(n)</b>."], ["Không cần dựng cấu trúc: đếm xem nó <b>đang chờ thêm bao nhiêu thứ</b>.", "No need to build the structure: count <b>how much it is still waiting for</b>."], { k: F, tr: 1, sl: 1, rd: 1 });
    return { answer, steps, A: sm ? A : [], N: sm ? N : [], rk, C, bad, D, n, m, sm, answer };
  },

  draw(st, g, { A, N, rk, C, bad, D, n, m, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 52, u = Math.min(38, (W - sw - 6) / n), x0 = (W - sw - n * u) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, fz = Math.max(12, Math.min(16, u * 0.6)), y1 = y + 16; A.forEach((t, i) => { const cur = st.at === i, xb = st.rd && bad >= 0 && i >= bad; g.box("a" + i, X(i), y1, u - 3, 30, { t, size: fz, bold: true, r: 5, c: xb ? "red" : t === "#" ? "soft" : "g0", fill: cur || xb ? "solid" : "tint", dash: !!st.tr && i >= st.k && !xb }); const on = st.sl && i < st.k; g.box("c" + i, X(i), y1 + 38, u - 3, 26, { t: on ? String(C[i]) : "", size: fz - 1, bold: true, r: 5, c: on ? (C[i] ? "g1" : "g2") : "line", fill: on ? (cur ? "solid" : "tint") : "none" }); }); g.text("sl", x0 - 8, y1 + 38, g.t(["chỗ", "open"]), { size: 13, c: "soft", a: "end" }); const cw = Math.min(40, (W - 8) / m), nx = (i) => W / 2 + (rk[i] - (m - 1) / 2) * cw, r = Math.max(11, Math.min(16, cw * 0.62)), t0 = y1 + 38 + 30 + r, dy = 46; if (st.tr) { N.forEach((t, i) => { if (t.p >= 0 && t.b <= st.k) g.line("e" + i, nx(t.p), t0 + (t.d - 1) * dy, nx(i), t0 + t.d * dy, { c: "soft", w: 1.6 }); }); N.forEach((t, i) => { if (t.b > st.k) return; const f = t.k >= 0 && t.k < st.k, s = f ? A[t.k] : "", cur = f && t.k === st.at; g.box("n" + i, nx(i), t0 + t.d * dy, 2 * r, 2 * r, { t: s, size: Math.max(12, Math.min(16, r)), bold: true, r, c: !f ? (st.rd ? "red" : "g1") : s === "#" ? "soft" : "g0", fill: f ? (cur ? "solid" : "tint") : "pane", dash: !f, on: !f && !!st.rd }); }); } y = t0 + (D - 1) * dy + r + 10; }
    if (st.done) ans(answer ? ["Hợp lệ", "Valid"] : ["Không hợp lệ", "Invalid"]);
    g.text("floor", 0, y, "");
  },
};
