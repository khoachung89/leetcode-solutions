const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 725, Split Linked List in Parts. Fix the sizes before cutting. Divide the length by k, and the first parts get the remainder, one node each. Then walk once and cut the arrow after the last node of every part. Viewers play, pause, step or scrub, switch language, change speed and try random lists of up to ten nodes cut into one to five parts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 9, 4, 7, 1, 8, 3, 6, 2], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 5] },
    ex1: { name: ["Chia đều vừa khít", "An even split"], input: [[1, 2, 3, 4], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(0, 10), () => r(0, 9)), r(1, 5)];
  },
  code: [
    ["L = số nút,     cỡ = L // k,     dư = L % k", "L = number of nodes,     size = L // k,     rest = L % k"],
    ["với mỗi phần i từ 0 tới k − 1:", "for each part i from 0 to k − 1:"],
    ["    dài = cỡ,     thêm 1 nếu i < dư", "    length = size,     plus 1 if i < rest"],
    ["    đi tới nút cuối của phần,     cắt mũi tên sau nó", "    walk to the last node of the part,     cut the arrow after it"],
    ["trả về k phần", "return the k parts"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = A.length, sz = Math.floor(L / k), ex = L % k, len = Array.from({ length: k }, (_, i) => sz + (i < ex ? 1 : 0)), answer = [], at = []; let p = 0; len.forEach((q, i) => { answer.push(A.slice(p, p + q)); for (let j = 0; j < q; j++) at.push([i, j]); p += q; }); const sm = L <= 11 && k <= 6 && A.every((v) => v < 1000), up = Math.ceil(L / k), nv = Array.from({ length: k }, (_, i) => Math.max(0, Math.min(up, L - i * up))), nb = nv.join() !== len.join(), ls = len.slice(0, 8).join(", ") + (k > 8 ? ", …" : "");
    push(0, [`Cắt danh sách thành ${num(k)} phần`, `Cut the list into ${numE(k)} part${es(k)}`], ["Các phần dài ngắn <b>không chênh nhau quá 1</b>, phần dài đứng trước, và giữ nguyên thứ tự. Thiếu nút thì phần sau để trống.", "The lengths may <b>differ by at most 1</b>, longer parts come first, and the order stays. If nodes run out, later parts are empty."], { c: 0 });
    push(0, [`Độ dài: ${ls}`, `Lengths: ${ls}`], [`${num(L)} nút, ${num(k)} phần.`, `${numE(L)} node${es(L)}, ${numE(k)} part${es(k)}.`], { c: k });
    push(1, ["Mỗi phần cứ lấy số làm tròn lên?", "Give every part the rounded-up size?"], nb ? [`${num(L)} / ${num(k)} làm tròn lên là ${up}, chia ra ${nv.slice(0, 8).join(", ")}: phần cuối <b>quá ngắn</b>. Vừa đi vừa đoán thì không biết phần nào phải dài hơn.`, `${numE(L)} / ${numE(k)} rounded up is ${up}, which gives ${nv.slice(0, 8).join(", ")}: the last part is <b>too short</b>. Guessing on the way does not tell which part must be longer.`] : ["Ở đây thì vừa, nhưng 10 nút cho 4 phần sẽ thành 3, 3, 3, 1: phần cuối <b>quá ngắn</b>.", "It fits here, but 10 nodes in 4 parts would give 3, 3, 3, 1: the last part is <b>too short</b>."], { c: 0 });
    push(2, ["Tính độ dài trước, rồi mới cắt", "Work out the lengths, then cut"], [`Đếm được <b>${num(L)}</b> nút. ${num(L)} : ${num(k)} = <b>${num(sz)}</b>, dư <b>${num(ex)}</b>. Vậy mỗi phần ${num(sz)} nút, và <b>${num(ex)} phần đầu</b> thêm mỗi phần một nút.`, `Count <b>${numE(L)}</b> node${es(L)}. ${numE(L)} : ${numE(k)} = <b>${numE(sz)}</b>, remainder <b>${numE(ex)}</b>. So every part has ${numE(sz)}, and the <b>first ${numE(ex)}</b> get one more each.`], { c: 0, ln: 1, lines: [0] });
    if (sm) len.forEach((q, i) => push(2, q ? [`Phần ${i + 1}: ${q} nút`, `Part ${i + 1}: ${q} node${es(q)}`] : [`Phần ${i + 1}: rỗng`, `Part ${i + 1}: empty`], q ? [i < k - 1 && len[i + 1] ? `Đi tới nút ${answer[i].at(-1)} rồi <b>cắt mũi tên</b> sau nó, nhớ giữ nút kế tiếp.` : "Đây là đoạn cuối của danh sách, không cần cắt.", i < k - 1 && len[i + 1] ? `Walk to node ${answer[i].at(-1)} and <b>cut the arrow</b> after it, keeping hold of the next node.` : "This is the end of the list, nothing to cut."] : ["Hết nút rồi.", "There are no nodes left."], { c: i + 1, cur: i, ln: 1, lines: [1, 2, 3] })); else push(2, ["Cắt lần lượt từng phần", "Cut part by part"], [`${num(k)} phần.`, `${numE(k)} parts.`], { c: k, ln: 1, lines: [1, 2, 3] });
    end([`${num(k)} phần, độ dài <b>${ls}</b>.`, `${numE(k)} part${es(k)}, length${es(k)} <b>${ls}</b>.`], ["Một lượt đếm, một lượt cắt: <b>O(L + k)</b>, không tạo nút mới.", "One walk to count, one to cut: <b>O(L + k)</b>, no new nodes."], ["Chia đều có dư: <b>thương cho mọi phần, phần dư rải cho các phần đầu</b>.", "An even split with a remainder: <b>the quotient for all, the rest spread over the first parts</b>."], { c: k, ln: 1 });
    return { answer, steps, A: sm ? A : [], at: sm ? at : [], len: sm ? len : [], k, L, sm, ls, answer };
  },

  draw(st, g, { A, at, len, k, L, sm, ls }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const u = Math.min(44, (W - 10) / Math.max(L, 1)), z = u - 11, x0 = (W - L * u) / 2, y1 = y + 20, lw = 66, y2 = y1 + 56, rh = 34, u2 = Math.min(44, (W - lw - 74) / Math.max(1, ...len)); const P = (i) => (at[i][0] < st.c ? [lw + 8 + (at[i][1] + 0.5) * u2, y2 + at[i][0] * rh] : [x0 + (i + 0.5) * u, y1]); if (!L) note("em", ["(danh sách rỗng)", "(empty list)"], { size: 13, c: "soft" }); const G = ["g0", "g1", "g2", "g3", "g4"]; for (let i = 0; i < k; i++) { const cy = y2 + i * rh, on = i < st.c, cur = st.cur === i && !st.done; g.text("l" + i, 6, cy, g.t([`phần ${i + 1}`, `part ${i + 1}`]), { size: 13, a: "start", bold: cur, c: on ? G[i % 5] : "soft" }); g.box("s" + i, lw + 6 + (W - lw - 74) / 2, cy, W - lw - 72, 29, { r: 8, c: "line", dash: true, fill: "none", on: cur, layer: 0 }); if (st.ln || on) g.text("n" + i, W - 8, cy, g.t([`${len[i]} nút`, `${len[i]} node${len[i] === 1 ? "" : "s"}`]), { size: 12.5, a: "end", bold: true, c: on ? G[i % 5] : "soft" }); } A.forEach((v, i) => { const p = P(i), c = at[i][0] < st.c ? G[at[i][0] % 5] : "line", s = Math.min(z, 27); if (i + 1 < L) { const q = P(i + 1); if (q[1] === p[1]) g.line("a" + i, p[0] + s / 2 + 1, p[1], q[0] - s / 2 - 1, q[1], { c: "soft", w: 2, arrow: true }); } g.box("v" + i, p[0], p[1], s, s, { t: String(v), size: Math.min(15, s / (0.62 * Math.max(1.6, String(v).length))), bold: true, r: s / 2, c, fill: at[i][0] < st.c ? "tint" : "pane", on: st.cur === at[i][0] && !st.done, layer: 1 }); }); y = y2 + k * rh - 10; }
    if (st.done) ans([`${k} phần: ${ls}`, `${k} part${k === 1 ? "" : "s"}: ${ls}`]);
    g.text("floor", 0, y, "");
  },
};
