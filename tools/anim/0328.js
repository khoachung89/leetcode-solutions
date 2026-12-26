const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 328, Odd Even Linked List. The list is two chains woven together. Let two pointers hop over each other to unweave them, remember where the even chain began, and tie it on at the end. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 1 to 9 nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 7, 1, 8, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5]] },
    ex1: { name: ["Ví dụ thứ hai", "The second example"], input: [[2, 1, 3, 5, 6, 4, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 30))];
  },
  code: [
    ["lẻ = nút 1,     chẵn = nút 2,     nhớ đầu_chẵn = nút 2", "odd = node 1,     even = node 2,     keep even_head = node 2"],
    ["khi chẵn và chẵn.sau đều còn:", "while even and even.next exist:"],
    ["    lẻ.sau = chẵn.sau;     lẻ = lẻ.sau", "    odd.next = even.next;     odd = odd.next"],
    ["    chẵn.sau = lẻ.sau;     chẵn = chẵn.sau", "    even.next = odd.next;     even = even.next"],
    ["lẻ.sau = đầu_chẵn", "odd.next = even_head"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, X = A.map((_, i) => (i + 1 < n ? i + 1 : -1)), x0 = [...X], S = [], od = A.map((_, i) => i).filter((i) => i % 2 === 0), ev = A.map((_, i) => i).filter((i) => i % 2 === 1), O = [...od, ...ev], answer = []; let o = n ? 0 : -1, e = n > 1 ? 1 : -1; while (e >= 0 && X[e] >= 0) { X[o] = X[e]; o = X[o]; S.push({ X: [...X], o, e, t: 0 }); X[e] = X[o]; e = X[e]; S.push({ X: [...X], o, e, t: 1 }); } if (n > 1) X[o] = 1; for (let v = n ? 0 : -1; v >= 0; v = X[v]) answer.push(A[v]); const sm = n > 0 && n <= 9 && A.every((v) => String(v).length < 4), bv = [...O].sort((a, b) => Math.abs(A[b] % 2) - Math.abs(A[a] % 2) || a - b), byv = A.some((v) => v % 2 === 0) && A.some((v) => v % 2 !== 0) && String(bv) !== String(O), ls = (L, f) => (L.length ? L.slice(0, 10).map((i) => f(A[i])).join(", ") + (L.length > 10 ? ", …" : "") : "∅");
    push(0, ["Đưa các vị trí lẻ lên trước", "Odd positions first"], ["Các nút ở <b>vị trí</b> 1, 3, 5… đứng trước, rồi tới 2, 4, 6…, giữ thứ tự cũ trong mỗi nhóm. Chỉ đổi các mũi tên, <b>O(1)</b> bộ nhớ.", "Nodes at <b>positions</b> 1, 3, 5… come first, then 2, 4, 6…, each group in its old order. Only re-point arrows, <b>O(1)</b> memory."], { X: x0, l: 0 });
    push(0, [`Kết quả: ${ls(O, num)}`, `Result: ${ls(O, numE)}`], ["Xanh là vị trí lẻ, tím là vị trí chẵn.", "Blue marks odd positions, purple even ones."], { X, l: 2, col: 1 });
    push(1, ["Xếp theo giá trị lẻ hay chẵn?", "Go by odd or even values?"], byv ? [`Sẽ ra ${ls(bv, num)}: sai. Đề nói về <b>vị trí</b>, không phải giá trị. Còn chép ra hai mảng thì tốn <b>O(n)</b> bộ nhớ.`, `That gives ${ls(bv, numE)}: wrong. It is about <b>position</b>, not value. And copying to two arrays takes <b>O(n)</b> memory.`] : ["Đề nói về <b>vị trí</b>, không phải giá trị. Còn chép ra hai mảng thì tốn <b>O(n)</b> bộ nhớ.", "It is about <b>position</b>, not value. And copying to two arrays takes <b>O(n)</b> memory."], { X: x0, l: 0, vl: 1 });
    push(2, ["Hai chuỗi đang đan vào nhau", "Two chains woven together"], ["Nút lẻ kế tiếp luôn nằm <b>ngay sau nút chẵn</b>, và ngược lại. Phải <b>nhớ đầu chuỗi chẵn</b>, vì gỡ xong sẽ không còn ai trỏ tới nó.", "The next odd node sits <b>right after the even one</b>, and vice versa. <b>Keep the head of the even chain</b>: once unwoven, nothing points to it."], { X: x0, l: 1, col: 1, o: 0, e: n > 1 ? 1 : -1, h: 1, lines: [0] });
    if (sm) S.forEach((s) => push(2, s.t ? (s.e >= 0 ? [`Chẵn nhảy tới ${num(A[s.e])}`, `Even hops to ${numE(A[s.e])}`] : ["Chẵn đi hết danh sách", "Even runs off the end"]) : [`Lẻ nhảy tới ${num(A[s.o])}`, `Odd hops to ${numE(A[s.o])}`], s.t ? (s.e >= 0 ? ["Mũi tên của nút chẵn bỏ qua nút lẻ vừa rồi.", "The even node's arrow skips the odd node just passed."] : ["Sau nút lẻ này không còn nút nào nữa.", "Nothing comes after this odd node."]) : ["Mũi tên của nút lẻ bỏ qua nút chẵn đứng giữa.", "The odd node's arrow skips the even node in between."], { X: s.X, l: 1, col: 1, o: s.o, e: s.e, h: 1, mv: s.t ? "e" : "o", lines: [1, 2 + s.t] })); else push(2, ["Hai con trỏ nhảy cóc tới cuối", "The two pointers hop to the end"], [`${num(n)} nút.`, `${numE(n)} node${es(n)}.`], { X, l: 1, lines: [1, 2, 3] });
    push(2, ["Nối đầu chuỗi chẵn vào đuôi chuỗi lẻ", "Tie the even chain to the odd tail"], n > 1 ? [`${num(A[o])} trỏ tới ${num(A[1])}, đầu chuỗi chẵn đã nhớ từ đầu.`, `${numE(A[o])} points to ${numE(A[1])}, the even head kept from the start.`] : ["Không có nút chẵn nào để nối.", "There is no even node to tie on."], { X, l: 1, col: 1, o, e, h: 1, jn: n > 1 ? o : -1, lines: [4] });
    end([`<b>${ls(O, num)}</b>`, `<b>${ls(O, numE)}</b>`], ["Đi qua mỗi nút một lần: <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each node is passed once: <b>O(n)</b>, memory <b>O(1)</b>."], ["Trước khi cắt một mũi tên, <b>nhớ lại phần sẽ không còn ai trỏ tới</b>.", "Before cutting an arrow, <b>keep hold of what nothing else points to</b>."], { X, l: 2, col: 1 });
    return { answer, steps, A: sm ? A : [], O: sm ? O : [], n, sm, answer };
  },

  draw(st, g, { A, O, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách không tiện vẽ)", "(list not practical to draw)"]); else { const u = Math.min(56, (W - 8) / n), bw = u * 0.62, bh = 32, gap = u - bw, xx = (k) => W / 2 + (k - (n - 1) / 2) * u, y0 = y + 46, dh = 86, P = A.map((_, i) => (st.l === 0 ? [xx(i), y0 + dh / 2] : st.l === 1 ? [xx(i), y0 + (i % 2) * dh] : [xx(O.indexOf(i)), y0 + dh / 2])); st.X.forEach((j, i) => { if (j < 0) return; const [ax, ay] = P[i], [bx, by] = P[j], c = st.jn === i ? "g2" : st.col ? (i % 2 ? "g3" : "g0") : "ink", hot = st.jn === i, w = hot ? 2.8 : 1.9; if (ay === by) g.line("a" + i, ax + bw / 2 + 1, ay, bx - bw / 2 - 2, by, { c, w, arrow: true }); else { const s = by > ay ? 1 : -1, q = Math.sign(bx - ax); g.line("a" + i, ax + q * bw * 0.25, ay + s * (bh / 2 + 1), bx - q * bw * 0.25, by - s * (bh / 2 + 2), { c, w, arrow: true }); } }); A.forEach((v, i) => { const [x, yy] = P[i], s = String(v).replace("-", "−"), hot = st.o === i || st.e === i, vo = Math.abs(v % 2) === 1; g.box("n" + i, x, yy, bw, bh, { t: s, size: Math.max(12, Math.min(17, bw / (s.length * 0.62))), bold: true, r: 6, c: st.vl ? (vo ? "red" : "soft") : st.col ? (i % 2 ? "g3" : "g0") : "ink", fill: hot && !st.done ? "solid" : "tint" }); if (st.l !== 1) g.text("p" + i, x, yy + bh / 2 + 13, String(i + 1), { size: 12, c: "soft" }); }); if (st.l === 1) { if (st.o >= 0) g.text("lo", Math.max(18, Math.min(W - 18, P[st.o][0])), y0 - bh / 2 - 14, g.t(["lẻ", "odd"]), { size: 13.5, bold: true, c: "g0" }); if (st.e >= 0) g.text("le", Math.max(18, Math.min(W - 18, P[st.e][0])), y0 + dh + bh / 2 + 14, g.t(["chẵn", "even"]), { size: 13.5, bold: true, c: "g3" }); if (n > 1 && st.h) g.text("lh", Math.max(42, P[1][0]), y0 + dh + bh / 2 + 32, g.t(["đầu chẵn", "even head"]), { size: 12.5, c: "g2", bold: true }); } y = y0 + dh + bh / 2 + 44; }
    if (st.done) ans(!n ? ["rỗng", "empty"] : n <= 10 ? "[" + answer.map((v) => String(v).replace("-", "−")).join(", ") + "]" : [`${n} nút`, `${n} nodes`]);
    g.text("floor", 0, y, "");
  },
};
