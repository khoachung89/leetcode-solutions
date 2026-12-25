const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2074, Reverse Nodes in Even Length Groups. Groups have sizes 1, 2, 3 and so on, but the last may be short, so count the nodes actually there before deciding. Reverse the group while tying its old first node to whatever comes after. Viewers play, pause, step or scrub, switch language, change speed and try random short lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 6, 3, 9, 1, 7, 3, 8, 4, 6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 0, 6]] },
    ex1: { name: ["Nhóm cuối đủ 5 nút", "The last group has all 5"], input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 15), () => r(1, 9))];
  },
  code: [
    ["trước = nút đầu,     cỡ = 2          (nhóm một nút không cần đảo)", "prev = first node,     size = 2          (a group of one needs no reversing)"],
    ["khi sau trước còn nút:", "while there are nodes after prev:"],
    ["    đếm = số nút thật sự có trong nhóm          (tối đa cỡ)", "    count = nodes really in this group          (at most size)"],
    ["    nếu đếm chẵn:   đảo nhóm,     nút đầu cũ nối vào phần sau nhóm", "    if count is even:   reverse the group,     its old first node links to what follows"],
    ["    trước = nút cuối của nhóm,     cỡ += 1", "    prev = last node of the group,     size += 1"],
    ["trả về nút đầu", "return the first node"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, G = []; for (let i = 0, k = 1; i < n; k++) { const c = Math.min(k, n - i); G.push({ k, c, i, ev: c % 2 === 0 }); i += c; } const ord = G.flatMap((g) => { const t = Array.from({ length: g.c }, (_, z) => g.i + z); return g.ev ? t.reverse() : t; }), answer = ord.map((i) => A[i]), sm = n <= 15 && Math.max(...A) <= 999, L = G[G.length - 1], sh = L.c < L.k, m = G.length, ev = G.filter((g) => g.ev).length;
    push(0, ["Cắt danh sách thành nhóm 1, 2, 3…", "Cut the list into groups 1, 2, 3…"], ["Mỗi hàng là một nhóm, nhóm cuối có thể thiếu. Đảo ngược mọi nhóm có <b>số nút chẵn</b>.", "Each row is a group; the last may be short. Reverse every group with an <b>even number of nodes</b>."], { k: 0 });
    push(0, [ev ? `Có ${num(ev)} nhóm bị đảo` : "Không nhóm nào bị đảo", ev ? `${numE(ev)} group${es(ev)} reversed` : "No group is reversed"], ["Các nhóm lẻ giữ nguyên thứ tự.", "Odd groups keep their order."], { k: m });
    push(1, ["Nhóm thứ k có k nút?", "Does group k have k nodes?"], sh ? [`Nhóm cuối đáng ra có ${num(L.k)} nút nhưng <b>chỉ có ${num(L.c)}</b>. ${L.c % 2 !== L.k % 2 ? "Xét theo k là <b>quyết định sai</b>." : "Phải xét theo số nút thật."}`, `The last group should have ${numE(L.k)} nodes but <b>has only ${numE(L.c)}</b>. ${L.c % 2 !== L.k % 2 ? "Judging by k gives <b>the wrong decision</b>." : "Judge by the real count."}`] : ["Lần này đủ, nhưng nhóm cuối có thể thiếu nút. Phải <b>đếm thật</b> rồi mới quyết định.", "All full this time, but the last group may be short. <b>Count the real nodes</b> before deciding."], { k: 0, bad: sh ? m - 1 : null });
    push(2, ["Đi từng nhóm, nhớ nút đứng trước", "Group by group, remember the node before"], ["Nhóm đầu chỉ có một nút, không cần làm gì.", "The first group is a single node, nothing to do."], { k: 1, pv: 0, cnt: 1, lines: [0] });
    if (sm) G.slice(1).forEach((g, z) => push(2, g.ev ? [`Nhóm ${z + 2}: ${g.c} nút, chẵn, đảo`, `Group ${z + 2}: ${g.c} nodes, even, reverse`] : [`Nhóm ${z + 2}: ${g.c} nút, lẻ, giữ nguyên`, `Group ${z + 2}: ${g.c} node${g.c === 1 ? "" : "s"}, odd, keep`], g.ev ? [`Nút đầu cũ ${A[g.i]} thành nút cuối, nối vào ${g.i + g.c < n ? "nhóm sau" : "chỗ trống"}.`, `The old first node ${A[g.i]} becomes the last and links to ${g.i + g.c < n ? "the next group" : "nothing"}.`] : ["Chỉ đi qua.", "Just walk past it."], { k: z + 2, cur: z + 1, cnt: z + 2, pv: z, lines: g.ev ? [1, 2, 3, 4] : [1, 2, 4] })); else push(2, ["Đếm, rồi đảo nếu chẵn", "Count, then reverse if even"], ["Mỗi nút được đếm một lần và đi qua một lần.", "Each node is counted once and passed once."], { k: m, lines: [1, 2, 3, 4] });
    end([ev ? `Đã đảo <b>${num(ev)}</b> nhóm.` : "Danh sách <b>giữ nguyên</b>.", ev ? `<b>${numE(ev)}</b> group${es(ev)} reversed.` : "The list <b>stays the same</b>."], ["Mỗi nút hai lần: <b>O(n)</b>, bộ nhớ O(1).", "Each node twice: <b>O(n)</b>, O(1) memory."], ["Nhóm cuối có thể thiếu: <b>đếm thật</b> trước. Đảo xong, nút đầu cũ là nút cuối.", "The last group may be short: <b>count first</b>. After reversing, the old first node is the last."], { k: m, cnt: m, lines: [5] });
    return { answer, steps, A: sm ? A : [], G: sm ? G : [], n, sm, out: num(n), outE: numE(n), answer };
  },

  draw(st, g, { A, G, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const m = G.length, sw = 96, cw = Math.min(46, (W - sw - 12) / m), x0 = W / 2 - (cw * m + sw) / 2, dy = 44, X = (c) => x0 + (c + 0.5) * cw, Y = (z) => y0 + z * dy, y0 = y + 24, bw = Math.min(32, cw - 10); G.forEach((q, z) => { const dn = z < st.k, rv = dn && q.ev, cur = st.cur === z, bad = st.bad === z; if (cur || bad) g.box("wn", X((q.c - 1) / 2), Y(z), q.c * cw + 2, 39, { t: "", r: 8, c: bad ? "red" : rv ? "g1" : "g0", fill: "tint", layer: 0 }); for (let j = 0; j < q.c; j++) { const pos = rv ? q.c - 1 - j : j, i = q.i + j; g.box("n" + i, X(pos), Y(z), bw, 30, { t: String(A[i]), size: 15, bold: true, r: 7, c: dn ? (q.ev ? "g1" : "g0") : "line", fill: dn && !cur ? "tint" : "pane", on: st.pv === z && pos === q.c - 1 }); if (j + 1 < q.c) g.line(`e${z}_${j}`, X(j) + bw / 2, Y(z), X(j + 1) - bw / 2 - 1, Y(z), { c: "soft", w: 2, arrow: true }); } if (z + 1 < m) g.line("t" + z, X(q.c - 1), Y(z) + 15, X(0) + (z ? 8 : 0), Y(z + 1) - 16, { c: "soft", w: 1.8, arrow: true, dash: true, layer: 0 }); if (st.cnt != null ? z < st.cnt : bad) g.text("c" + z, x0 + cw * m + sw / 2 + 2, Y(z), bad ? [`có ${q.c}, không ${q.k}`, `${q.c}, not ${q.k}`] : q.ev ? [`${q.c}: chẵn, đảo`, `${q.c}: even, flip`] : [`${q.c}: lẻ`, `${q.c}: odd`], { size: 12.5, bold: true, c: bad ? "red" : q.ev ? "g1" : "g0" }); }); y = Y(m - 1) + 28; }
    if (st.done) { if (sm) note("o", answer.join(" → "), { size: answer.length > 11 ? 13 : 15, bold: true, c: "g2" }); else ans([`${out} nút`, `${outE} nodes`]); }
    g.text("floor", 0, y, "");
  },
};
