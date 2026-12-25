const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1123, Lowest Common Ancestor of Deepest Leaves. Every subtree reports two things: its height and its own answer. The higher side passes its answer up; if both sides are equally high, the current node itself joins the deepest leaves. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, null, null, 7, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]] },
    ex1: { name: ["Một lá sâu nhất", "A single deepest leaf"], input: [[0, 1, 3, null, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10), out = [1]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(++k); open++; } } } return [out];
  },
  code: [
    ["hỏi(nút) trả về hai thứ: chiều cao,     đáp án của cây con", "ask(node) returns two things: height,     the answer of the subtree"],
    ["nút rỗng:     cao 0,     không có đáp án", "empty node:     height 0,     no answer"],
    ["hỏi con trái,     hỏi con phải", "ask the left child,     ask the right child"],
    ["trái cao hơn:     trả về (cao trái + 1,     đáp án trái)", "left is higher:     return (left height + 1,     left answer)"],
    ["phải cao hơn:     trả về (cao phải + 1,     đáp án phải)", "right is higher:     return (right height + 1,     right answer)"],
    ["bằng nhau:     trả về (cao + 1,     chính nút này)", "equal:     return (height + 1,     this node)"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, H = Array(n).fill(0), A = Array(n).fill(-1), od = [], st0 = [[0, 0]]; while (st0.length) { const [u, f] = st0.pop(); if (u < 0) continue; if (!f) { st0.push([u, 1], [N[u].r, 0], [N[u].l, 0]); continue; } od.push(u); const a = N[u].l < 0 ? 0 : H[N[u].l], b = N[u].r < 0 ? 0 : H[N[u].r]; H[u] = Math.max(a, b) + 1; A[u] = a > b ? A[N[u].l] : b > a ? A[N[u].r] : u; } const w = A[0], answer = [], qq = [w]; while (qq.length) { const u = qq.shift(); if (u < 0) { answer.push(null); continue; } answer.push(N[u].v); qq.push(N[u].l, N[u].r); } while (answer[answer.length - 1] === null) answer.pop(); const sm = n <= 12 && D <= 6, dp = N.map((t, i) => i).filter((i) => N[i].d === D - 1), sb = new Set(), s3 = [w]; while (s3.length) { const u = s3.pop(); if (u < 0) continue; sb.add(u); s3.push(N[u].l, N[u].r); }
    push(0, ["Nút thấp nhất ôm mọi lá sâu nhất", "Lowest node holding all the deepest leaves"], ["Xét các lá ở <b>tầng sâu nhất</b>. Tìm nút thấp nhất mà <b>cây con của nó chứa tất cả</b> các lá ấy.", "Take the leaves on the <b>deepest level</b>. Find the lowest node whose <b>subtree contains them all</b>."], { k: 0, dl: 1 });
    push(0, [`Đó là nút ${N[w].v}`, `It is node ${N[w].v}`], [dp.length === 1 ? "Chỉ có một lá sâu nhất, nên chính nó là đáp án." : `Có ${num(dp.length)} lá sâu nhất${sm ? `: ${dp.map((i) => N[i].v).join(", ")}` : ""}.`, dp.length === 1 ? "There is just one deepest leaf, so it is the answer itself." : `${numE(dp.length)} leaves are deepest${sm ? `: ${dp.map((i) => N[i].v).join(", ")}` : ""}.`], { k: 0, dl: 1, w: 1 });
    push(1, ["Tìm lá sâu nhất, rồi tìm tổ tiên chung?", "Find the deepest leaves, then their ancestor?"], ["Được, nhưng phải <b>đi cây nhiều lượt</b> và leo ngược từ nhiều lá. Một lượt từ dưới lên là đủ.", "It works, but takes <b>several walks</b> and climbs from many leaves. One pass from the bottom up is enough."], { k: 0, dl: 1 });
    push(2, ["Mỗi cây con báo lên hai thứ", "Each subtree reports two things"], ["<b>Chiều cao</b> và <b>đáp án của riêng nó</b>. Bên nào cao hơn thì lá sâu nhất nằm hết bên đó. Bằng nhau thì có ở cả hai bên: nút này gom chúng lại.", "Its <b>height</b> and <b>its own answer</b>. The higher side holds all the deepest leaves. If equal, both sides do, and this node joins them."], { k: 0, lines: [0, 1] });
    if (sm) od.forEach((u, z) => { const a = N[u].l < 0 ? 0 : H[N[u].l], b = N[u].r < 0 ? 0 : H[N[u].r], lf = !a && !b; push(2, lf ? [`Lá ${N[u].v}: cao 1`, `Leaf ${N[u].v}: height 1`] : [`Nút ${N[u].v}: trái cao ${a}, phải cao ${b}`, `Node ${N[u].v}: left ${a}, right ${b}`], lf ? ["Lá sâu nhất trong nó là chính nó.", "Its deepest leaf is itself."] : a === b ? [`Bằng nhau, nên đáp án là <b>chính nút ${N[u].v}</b>.`, `Equal, so the answer is <b>node ${N[u].v} itself</b>.`] : [`Bên ${a > b ? "trái" : "phải"} cao hơn: lấy đáp án <b>${N[A[u]].v}</b> của bên đó.`, `The ${a > b ? "left" : "right"} is higher: take its answer <b>${N[A[u]].v}</b>.`], { k: z + 1, u, lines: lf ? [2, 5] : a > b ? [2, 3] : b > a ? [2, 4] : [2, 5] }); }); else push(2, ["Từ lá lên gốc", "From the leaves to the root"], ["Mỗi nút ghép hai báo cáo của con.", "Each node combines its children's two reports."], { k: 0, lines: [2, 3, 4, 5] });
    end([`Nút <b>${N[w].v}</b>, trả về cả cây con của nó.`, `Node <b>${N[w].v}</b>, returned with its subtree.`], ["Mỗi nút ghép một lần: <b>O(n)</b>.", "Each node is combined once: <b>O(n)</b>."], ["Hỏi: <b>cha cần biết gì từ con</b>? Ở đây là chiều cao và đáp án, thế là đủ.", "Ask <b>what a parent needs from its children</b>. Here it is the height and the answer, nothing more."], { k: n, w: 1 });
    return { answer, steps, N: sm ? N : [], rk, H, av: A.map((a) => N[a].v), od, dp, sb: [...sb], w, n, D, sm, tt: N[w].v, answer };
  },

  draw(st, g, { N, rk, H, av, od, dp, sb, w, n, D, sm, tt }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(56, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 66, dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) { const pass = st.u === t.p && av[t.p] !== N[t.p].v && av[i] === av[t.p]; g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: pass ? "g1" : "soft", w: pass ? 4 : 1.8 }); } }); N.forEach((t, i) => { const cu = st.u === i, W1 = st.w && i === w, in1 = st.w && sb.includes(i), dl = st.dl && dp.includes(i); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(15.5, r + 1), bold: true, r, c: in1 ? "g2" : dl ? "g1" : cu ? "g1" : dn.has(i) ? "g0" : "soft", fill: W1 ? "solid" : in1 || dl || cu || dn.has(i) ? "tint" : "pane", on: cu || W1 }); if (dn.has(i) && !st.w) { const q = H[i] + " | " + av[i]; g.box("s" + i, X(rk[i]), Y(t.d) + r + 12, q.length * 6.6 + 8, 18, { t: q, size: 12, bold: true, r: 5, c: cu ? "g1" : "g3", fill: "pane", layer: 2 }); } }); y = Y(D - 1) + r + (st.k && !st.w ? 28 : 12); if (st.k && !st.w) note("cp", ["nhãn: chiều cao | đáp án", "label: height | answer"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`nút ${tt}`, `node ${tt}`]);
    g.text("floor", 0, y, "");
  },
};
