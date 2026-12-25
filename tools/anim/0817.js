const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 817, Linked List Components. The list is one straight line, so a group is just a run of chosen nodes, and every run has exactly one end: a chosen node whose next one is not chosen. Count the ends. Viewers play, pause, step or scrub, switch language, change speed and try random lists of up to ten nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 6, 1, 5, 2, 7, 4, 8], [6, 0, 5, 2, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 2, 3, 4], [0, 3, 1, 4]] },
    ex1: { name: ["Chọn hết danh sách", "Every node chosen"], input: [[2, 0, 1], [0, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10), sh = () => { const p = arr(n, () => 0).map((_, i) => i); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return p; }; return [sh(), sh().slice(0, r(1, n))];
  },
  code: [
    ["chọn = bảng băm của nums,     đếm = 0", "chosen = hash set of nums,     count = 0"],
    ["đi từng nút của danh sách:", "walk along the list:"],
    ["    nút này được chọn     và nút sau không được chọn (hoặc hết):     đếm += 1", "    this node is chosen     and the next is not (or there is none):     count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([L, Z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, H = new Set(Z), S = [], sm = n <= 12, on = L.map((v) => H.has(v)), gr = Array(n).fill(-1); let answer = 0; L.forEach((v, i) => { if (on[i]) gr[i] = answer; const e = on[i] && (i === n - 1 || !on[i + 1]); if (e) answer++; if (sm) S.push({ i, e, o: on[i], c: answer }); }); const q = [...Z].sort((a, b) => a - b), nv = q.reduce((a, v, i) => a + (i && v === q[i - 1] + 1 ? 0 : 1), 0);
    push(0, ["Có mấy nhóm nút được chọn?", "How many groups of chosen nodes?"], ["Cho một danh sách liên kết và một số giá trị được chọn. Các nút được chọn <b>đứng liền nhau trong danh sách</b> thì chung một nhóm. Có bao nhiêu nhóm?", "Given a linked list and some chosen values. Chosen nodes <b>next to each other in the list</b> form one group. How many groups are there?"], { k: 0 });
    push(0, [`Có ${num(answer)} nhóm`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Mỗi màu là một nhóm.", "Each colour is one group."], { k: n });
    push(1, ["Nhìn các giá trị được chọn thôi?", "Look at the chosen values alone?"], nv !== answer ? [`${sm ? `Sắp lại thành ${q.join(", ")} rồi đếm các` : "Đếm các"} dãy số liền nhau thì ra <b>${num(nv)}</b>, sai. Liền nhau là <b>theo thứ tự trong danh sách</b>, không phải theo giá trị.`, `${sm ? `Sorting them into ${q.join(", ")} and counting` : "Counting"} runs of numbers gives <b>${numE(nv)}</b>, wrong. Neighbours are meant <b>in the list</b>, not by value.`] : ["Ở đây trùng kết quả, nhưng liền nhau là <b>theo thứ tự trong danh sách</b>, không phải theo giá trị. Còn dựng cả đồ thị thì quá thừa.", "It agrees here, but neighbours are meant <b>in the list</b>, not by value. And building a graph is overkill."], { k: 0 });
    push(2, ["Mỗi nhóm có đúng một điểm cuối", "Each group has exactly one end"], ["Danh sách là một đường thẳng, nên nhóm chỉ là <b>một đoạn liền</b>. Đếm đoạn bằng cách đếm <b>điểm cuối</b>: nút được chọn mà nút sau thì không. Đứng ở một nút, ta nhìn được nút sau chứ không nhìn được nút trước.", "The list is a straight line, so a group is <b>one unbroken run</b>. Count runs by counting <b>ends</b>: a chosen node whose next is not chosen. From a node we can see the next one, never the one before."], { k: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.e ? [`Nút ${L[t.i]}: hết một nhóm`, `Node ${L[t.i]}: a group ends`] : t.o ? [`Nút ${L[t.i]}: nhóm còn tiếp`, `Node ${L[t.i]}: the group goes on`] : [`Nút ${L[t.i]}: không được chọn`, `Node ${L[t.i]}: not chosen`], t.e ? [t.i === n - 1 ? `Hết danh sách. Đã đếm được <b>${t.c}</b>.` : `Nút sau là ${L[t.i + 1]}, không được chọn. Đã đếm được <b>${t.c}</b>.`, t.i === n - 1 ? `The list ends. Counted <b>${t.c}</b>.` : `Next is ${L[t.i + 1]}, not chosen. Counted <b>${t.c}</b>.`] : t.o ? [`Nút sau là ${L[t.i + 1]}, cũng được chọn.`, `Next is ${L[t.i + 1]}, chosen as well.`] : ["Đi tiếp.", "Move on."], { k: t.i + 1, cur: t.i, e: t.e, c: t.c, lines: t.e ? [1, 2] : [1] })); else push(2, ["Đi một lượt qua danh sách", "Walk the list once"], [`${num(n)} nút, ${num(Z.length)} nút được chọn.`, `${numE(n)} nodes, ${numE(Z.length)} chosen.`], { k: 0, lines: [1, 2] });
    end([`Có <b>${num(answer)}</b> nhóm.`, `<b>${numE(answer)}</b> group${es(answer)}.`], ["Một lượt đi, mỗi nút tra bảng băm O(1): <b>O(n + m)</b>.", "One walk with an O(1) look-up per node: <b>O(n + m)</b>."], ["Muốn đếm <b>đoạn</b>, hãy đếm <b>điểm đầu hoặc điểm cuối</b> của chúng.", "To count <b>runs</b>, count their <b>starts or their ends</b>."], { k: n, c: answer });
    return { answer, steps, L: sm ? L : [], on, gr, n, sm, answer };
  },

  draw(st, g, { L, on, gr, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const per = Math.min(n, 5), rows = Math.ceil(n / per), u = Math.min(64, (W - 16) / per), K = ["g0", "g1", "g3", "g4", "g2"], P = (i) => { const a = Math.floor(i / per); return [W / 2 + ((i % per) - (per - 1) / 2) * u, y0 + a * 62]; }, y0 = y + 34; for (let i = 0; i < n; i++) { const [x, cy] = P(i), dn = i < st.k, o = on[i]; if (i < n - 1) { const [x2, c2] = P(i + 1), sg = on[i] && on[i + 1], c = sg && dn ? K[gr[i] % 5] : "soft"; if (c2 === cy) g.line("e" + i, x + 18, cy, x2 - 20, cy, { c, w: sg && dn ? 4 : 1.8, arrow: true }); else { const my = cy + 31, w = sg && dn ? 4 : 1.8; g.line("ea" + i, x, cy + 18, x, my, { c, w }); g.line("eb" + i, x, my, x2, my, { c, w }); g.line("ec" + i, x2, my, x2, c2 - 20, { c, w, arrow: true }); } } g.box("n" + i, x, cy, 36, 36, { t: String(L[i]), size: 16.5, bold: o, r: 18, c: o ? (dn ? K[gr[i] % 5] : "ink") : "line", ink: o ? undefined : "soft", fill: o && dn ? "tint" : "pane", on: st.cur === i || (o && !dn) }); if (st.cur === i && st.e) g.text("en", x + 24, cy - 20, "+1", { size: 14, bold: true, c: "g2" }); } y = y0 + (rows - 1) * 62 + 30; note("ct", st.c != null ? [`số nhóm: ${st.c}`, `groups: ${st.c}`] : ["viền đậm: nút được chọn", "thick border: a chosen node"], { size: 13.5, bold: st.c != null, c: st.c != null ? "g2" : "soft" }); }
    if (st.done) ans([`${answer} nhóm`, `${answer} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
