const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2095, Delete the Middle Node of a Linked List. To remove a node from a singly linked list we need the one before it. So the fast pointer starts two nodes ahead, and when it runs out the slow one stands just before the middle. Viewers play, pause, step or scrub, switch language, change speed and try random short lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 8, 6, 3, 9, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Chỉ một nút", "A single node"], input: [[1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9))];
  },
  code: [
    ["chỉ có một nút:   trả về danh sách rỗng", "only one node:   return an empty list"],
    ["chậm = nút đầu,     nhanh = nút thứ ba          (đi trước hai nút)", "slow = first node,     fast = third node          (two nodes ahead)"],
    ["khi nhanh và nhanh.sau còn tồn tại:     chậm đi 1 nút,     nhanh đi 2 nút", "while fast and fast.next exist:     slow moves 1,     fast moves 2"],
    ["chậm.sau = chậm.sau.sau          (bỏ qua nút giữa)", "slow.next = slow.next.next          (skip the middle node)"],
    ["trả về nút đầu", "return the first node"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, md = Math.floor(n / 2), answer = A.filter((_, i) => i !== md), sm = n <= 9 && Math.max(...A) <= 999;
    push(0, ["Xoá nút ở giữa", "Delete the middle node"], [`Danh sách có ${num(n)} nút. Nút giữa ở vị trí ⌊n / 2⌋ = <b>${num(md)}</b>, đếm từ 0. Chỉ đi được theo chiều mũi tên.`, `The list has ${numE(n)} node${es(n)}. The middle is at ⌊n / 2⌋ = <b>${numE(md)}</b>, counting from 0. We can only follow the arrows.`], {});
    push(0, [`Bỏ nút ${num(A[md])}`, `Node ${numE(A[md])} goes`], n > 1 ? ["Nối nút đứng trước thẳng sang nút đứng sau.", "Link the node before it straight to the one after."] : ["Không còn nút nào.", "No node is left."], { cut: true });
    push(1, ["Chậm 1, nhanh 2, cùng xuất phát?", "Slow 1, fast 2, from the same start?"], n > 1 ? [`Khi nhanh hết đường, chậm đứng <b>ngay trên nút giữa</b>. Muốn xoá nó ta lại cần nút <b>đứng trước</b>, mà không đi lùi được.`, `When fast runs out, slow stands <b>on the middle node</b>. But deleting it takes the node <b>before</b> it, and there is no way back.`] : ["Chậm sẽ dừng đúng nút giữa, trong khi xoá cần nút <b>đứng trước</b> nó.", "Slow would stop on the middle, while deleting takes the node <b>before</b> it."], { s: md, bad: true });
    if (n === 1) push(2, ["Một nút: xử lý riêng", "One node: a special case"], ["Nó chính là nút giữa, xoá đi thì danh sách rỗng.", "It is the middle itself, so the list becomes empty."], { s: 0, cut: true, lines: [0] }); else { let s = 0, f = 2; push(2, ["Cho nhanh đi trước hai nút", "Give fast a head start of two"], ["Vậy chậm sẽ dừng <b>sớm hơn một nút</b>.", "Then slow stops <b>one node earlier</b>."], { s, f, lines: [1] }); if (sm) { let c = 0; while (f + 1 < n) { s++; f += 2; c++; push(2, [`Bước ${c}: chậm +1, nhanh +2`, `Move ${c}: slow +1, fast +2`], f + 1 < n ? [`Chậm ở nút ${A[s]}, nhanh ở nút ${A[f]}.`, `Slow at ${A[s]}, fast at ${A[f]}.`] : f < n ? [`Nhanh ở nút cuối ${A[f]}: dừng.`, `Fast is on the last node ${A[f]}: stop.`] : ["Nhanh đã ra khỏi danh sách: dừng.", "Fast has left the list: stop."], { s, f, lines: [2] }); } } else { s = md - 1; f = n; push(2, ["Đi tới khi nhanh hết đường", "Move until fast runs out"], ["Chậm đi được nửa quãng đường của nhanh.", "Slow covers half the distance of fast."], { s, f, lines: [2] }); } push(2, ["Bỏ qua nút giữa", "Skip the middle node"], [`Chậm đứng ngay trước nút giữa: nối ${num(A[md - 1])} ${md + 1 < n ? `sang ${num(A[md + 1])}` : "vào chỗ trống"}.`, `Slow stands right before it: link ${numE(A[md - 1])} ${md + 1 < n ? `to ${numE(A[md + 1])}` : "to nothing"}.`], { s: md - 1, cut: true, lines: [3] }); }
    end([n === 1 ? "Danh sách rỗng." : `Còn <b>${num(n - 1)}</b> nút.`, n === 1 ? "The list is empty." : `<b>${numE(n - 1)}</b> node${es(n - 1)} left.`], ["Một lượt đi, hai con trỏ: <b>O(n)</b>, bộ nhớ O(1).", "One pass, two pointers: <b>O(n)</b>, O(1) memory."], ["Tìm giữa trong một lượt? <b>Chậm và nhanh</b>. Cần nút đứng trước thì cho nhanh <b>đi trước thêm</b>.", "Middle in one pass? <b>Slow and fast</b>. For the node before it, give fast <b>a longer lead</b>."], { cut: true, lines: [4] });
    return { answer, steps, A: sm ? A : [], n, md, sm, out: num(n - 1), outE: numE(n - 1), answer };
  },

  draw(st, g, { A, n, md, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const s = Math.min(58, (W - 40) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, bw = Math.min(36, s * 0.66), yc = y + 74; A.forEach((v, i) => { const gone = st.cut && i === md, bad = st.bad && i === md; if (i + 1 < n) { const br = st.cut && (i === md || i + 1 === md); g.line("e" + i, X(i) + bw / 2, yc, X(i + 1) - bw / 2 - 2, yc, { c: "soft", w: 2, arrow: true, dash: br, dim: br }); } g.box("n" + i, X(i), yc, bw, 36, { t: String(v), size: 16, bold: true, r: 7, c: gone || bad ? "red" : st.s === i ? "g0" : "line", fill: gone ? "none" : st.s === i ? "tint" : "pane", dash: gone, on: st.s === i || bad, ink: gone ? "red" : "ink" }); g.text("i" + i, X(i), yc + 28, String(i), { size: 11.5, c: i === md ? "red" : "soft", bold: i === md }); }); if (st.cut && md > 0 && md + 1 < n) g.line("sk", X(md - 1), yc - 19, X(md + 1), yc - 21, { c: "g2", w: 3, arrow: true, bend: 22, layer: 2 }); const lab = (key, i, t, c, up) => { const x = i < n ? X(i) : X(n - 1) + s * 0.8, yy = yc + (up ? -44 : 44); g.text(key, Math.min(W - 26, Math.max(26, x)), yy - (up ? 8 : -20), t, { size: 14, bold: true, c }); if (i < n) g.line(key + "l", X(i), yy + (up ? 0 : 10), X(i), yc + (up ? -21 : 38), { c, w: 2.4, arrow: true, layer: 2 }); }; if (st.s != null && !(st.cut && n === 1) && !st.cut) lab("sl", st.s, ["chậm", "slow"], "g0", true); if (st.cut && st.s != null && n > 1) lab("sl", st.s, ["chậm", "slow"], "g0", false); if (st.f != null) lab("fa", st.f, ["nhanh", "fast"], "g1", false); y = yc + 78; }
    if (st.done) { if (sm && n > 1) ans([answer.join(" → "), answer.join(" → ")]); else ans(n === 1 ? ["rỗng", "empty"] : [`còn ${out} nút`, `${outE} nodes left`]); }
    g.text("floor", 0, y, "");
  },
};
