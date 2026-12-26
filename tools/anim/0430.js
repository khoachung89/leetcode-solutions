const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 430, Flatten a Multilevel Doubly Linked List. When a node has a child list, find its last node and slip the whole list in between. The old next hangs on behind that last node, so nothing has to be remembered, and deeper children are met later on the way. Viewers play, pause, step or scrub, switch language, change speed and try random one to four levels, up to ten nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, null, null, 5, 6, 7, null, null, 8, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, null, null, null, 7, 8, 9, 10, null, null, 11, 12]] },
    ex1: { name: ["Mỗi tầng một nút", "One node per level"], input: [[1, null, 2, null, 3, null, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(1, 4), o = []; let left = 10, c = 1, len = 0; for (let k = 0; k < m && left > 0; k++) { if (k) { o.push(null); for (let q = r(0, len - 1); q > 0; q--) o.push(null); } len = Math.min(left, r(1, 4)); left -= len; for (let q = 0; q < len; q++) o.push(c++); } return [o];
  },
  code: [
    ["nút = đầu danh sách", "node = head"],
    ["khi còn nút:", "while there is a node:"],
    ["    nút có danh sách con:", "    the node has a child list:"],
    ["        đi tới nút CUỐI của danh sách con", "        walk to the LAST node of the child list"],
    ["        nối cuối ⇄ nút.sau,     nối nút ⇄ đầu danh sách con", "        link last ⇄ node.next,     link node ⇄ head of the child list"],
    ["        nút.con = rỗng", "        node.child = null"],
    ["    nút = nút.sau", "    node = node.next"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = [], lv = [], par = []; { let i = 0, cur = [], pa = -1; while (i < L.length) { if (L[i] !== null) { V.push(L[i]); cur.push(V.length - 1); i++; } else { lv.push(cur); par.push(pa); i++; let k = 0; while (i < L.length && L[i] === null) { k++; i++; } pa = i < L.length ? cur[k] : -1; cur = []; } } if (cur.length) { lv.push(cur); par.push(pa); } } const n = V.length, sm = n > 0 && n <= 12, S = [], snap = (o) => S.push({ lv: [main1.slice(), ...rest.map((x) => x.slice())], par: [-1, ...rp], ...o }); let main1 = lv[0] ? lv[0].slice() : [], rest = lv.slice(1), rp = par.slice(1); const L0 = { lv: lv.map((x) => x.slice()), par: par.slice() }, nk = lv.length - 1 > 0 ? lv.length - 1 : 0; let at = 0; while (at < main1.length) { const u = main1[at]; if (rest.length && rp[0] === u) { const ch = rest[0], tail = ch.at(-1), nx = main1[at + 1] ?? -1; if (sm) snap({ t: "find", u, tail, nx, h: ch[0], len: ch.length }); main1.splice(at + 1, 0, ...ch); rest = rest.slice(1); rp = rp.slice(1); if (sm) snap({ t: "join", u, tail, nx, h: ch[0], ins: ch.slice(), len: ch.length }); } at++; } const answer = main1.map((i) => V[i]), F = { lv: main1.length ? [main1] : [], par: [-1] }, sh = (f) => answer.slice(0, 14).map(f).join(" → ") + (n > 14 ? " → …" : "");
    push(0, ["Làm phẳng danh sách nhiều tầng", "Flatten a multilevel list"], ["Mỗi nút nối hai chiều với nút trước và sau; vài nút có thêm một <b>danh sách con</b> bên dưới. Đưa tất cả về <b>một hàng</b>, con đứng <b>ngay sau</b> nút cha.", "Every node is linked both ways with its neighbours, and some have a <b>child list</b> below. Bring all into <b>one row</b>, with the children <b>right after</b> their parent."], { s: L0 });
    push(0, n ? ["Một hàng duy nhất", "One single row"] : ["Danh sách rỗng", "An empty list"], [n ? `<b>${sh(num)}</b>` : "Không có gì để làm.", n ? `<b>${sh(numE)}</b>` : "There is nothing to do."], { s: F, ok: 1 });
    push(1, ["Rẽ xuống con thì phần sau đi đâu?", "Turn down to the child: where does the rest go?"], ["Gán <b>nút.sau = con</b> là <b>mất dấu</b> phần phía sau. Cất chúng vào ngăn xếp thì được, nhưng tốn bộ nhớ theo <b>số tầng</b>.", "Setting <b>node.next = child</b> <b>loses</b> everything behind. Keeping it on a stack works, but takes memory for <b>every level</b>."], { s: L0 });
    push(2, ["Chèn luôn cả danh sách con vào giữa", "Slip the whole child list in between"], ["Phần sau được <b>móc vào nút cuối</b> của danh sách con, nên chính danh sách nhớ hộ. Con sâu hơn thì cứ đi tiếp sẽ gặp.", "The rest is <b>hooked onto the last node</b> of the child list, so the list itself remembers it. Deeper children are met further along."], { s: L0, lines: [0, 1] });
    if (sm) S.forEach((t) => { const a = num(V[t.u]), b = num(V[t.tail]), h = num(V[t.h]), x = t.nx >= 0 ? num(V[t.nx]) : ""; if (t.t === "find") push(2, [`Nút ${a} có con: đi tới nút cuối ${b}`, `Node ${a} has a child: walk to the last, ${b}`], t.nx >= 0 ? [`Sắp nối (nét đứt): <b>${b} ⇄ ${x}</b> và <b>${a} ⇄ ${h}</b>.`, `About to link (dashed): <b>${b} ⇄ ${x}</b> and <b>${a} ⇄ ${h}</b>.`] : [`Sau nút ${a} không còn gì, chỉ cần nối <b>${a} ⇄ ${h}</b>.`, `Nothing follows ${a}, so only link <b>${a} ⇄ ${h}</b>.`], { s: t, lines: [2, 3] }); else push(2, [`Chèn ${num(t.len)} nút vào sau nút ${a}`, `Slip ${numE(t.len)} node${es(t.len)} in after ${a}`], [`Bỏ con trỏ con của ${a}${t.nx >= 0 ? `. Nút ${x} giờ đứng sau ${b}` : ""}. Đi tiếp theo <b>nút.sau</b>.`, `Clear the child pointer of ${a}${t.nx >= 0 ? `. Node ${x} now follows ${b}` : ""}. Go on along <b>next</b>.`], { s: t, lines: [4, 5, 6] }); }); else if (n) push(2, ["Đi hết danh sách, gặp con thì chèn", "Walk the list, slip children in"], [`${num(nk)} danh sách con.`, `${numE(nk)} child list${es(nk)}.`], { s: L0, lines: [2, 3, 4, 5, 6] });
    push(2, ["Đi tới cuối: chỉ còn một hàng", "At the end: just one row"], ["Không còn nút nào có danh sách con.", "No node has a child list any more."], { s: F, lines: [1, 6] });
    end([n ? `<b>${sh(num)}</b>` : "Danh sách rỗng.", n ? `<b>${sh(numE)}</b>` : "An empty list."], ["Mỗi nút đi qua vài lần: <b>O(n)</b>, thêm <b>O(1)</b> bộ nhớ.", "Each node is passed a few times: <b>O(n)</b>, with <b>O(1)</b> extra memory."], ["Thứ tự “nút, rồi con, rồi phần sau” giống <b>duyệt cây tiền thứ tự</b>. Móc phần sau vào đuôi để khỏi cần ngăn xếp.", "The order “node, child, rest” is a <b>preorder walk</b>. Hook the rest onto the tail and no stack is needed."], { s: F, ok: 1 });
    return { answer, steps, V: sm ? V : [], n, D: lv.length, sm, answer };
  },

  draw(st, g, { V, n, D, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!sm) note("b", n ? ["(danh sách quá dài để vẽ)", "(list too long to draw)"] : ["(danh sách rỗng)", "(empty list)"]); else { const cw = Math.min(46, (W - 6) / n), x0 = (W - n * cw) / 2, bw = Math.min(30, cw - 10), dy = 58, top = y + 20, pos = {}, t = st.s; t.lv.forEach((R, d) => { const c0 = d ? pos[t.par[d]][2] : 0; R.forEach((i, j) => { const c = c0 + j; pos[i] = [x0 + (c + 0.5) * cw, top + d * dy, c]; }); }); t.lv.forEach((R, d) => { if (d) { const p = pos[t.par[d]], q = pos[R[0]], f = t.t === "find" && t.par[d] === t.u; g.line("ch" + R[0], p[0], p[1] + 15, q[0], q[1] - 16, { c: f ? "g2" : "g1", w: 2.2, arrow: true, dash: f }); } R.forEach((i, j) => { if (j) { const a = pos[R[j - 1]], b = pos[i], nw = t.t === "join" && ((R[j - 1] === t.u && i === t.h) || (R[j - 1] === t.tail && i === t.nx)); g.line("h" + i, a[0] + bw / 2, a[1], b[0] - bw / 2, b[1], { c: nw ? "g2" : "soft", w: nw ? 4 : 2 }); } }); }); if (t.t === "find" && t.nx >= 0) { const a = pos[t.tail], b = pos[t.nx], dn = a[1] - 15, up = b[1] + 16; g.line("pl", a[0], dn, b[0], up, { c: "g2", w: 2.2, dash: true, arrow: true }); } V.forEach((v, i) => { const [x, yy] = pos[i], me = t.u === i, tl = t.t === "find" && t.tail === i, ins = t.t === "join" && t.ins.includes(i), row = t.lv.findIndex((R) => R.includes(i)); const c = st.ok ? "g2" : me ? "g1" : tl || ins ? "g2" : row ? "g3" : "g0"; g.box("n" + i, x, yy, bw, 30, { t: String(v), size: Math.max(11, Math.min(15.5, ((bw - 4) / String(v).length) * 1.6)), bold: true, r: 6, c, fill: tl ? "solid" : "tint", on: me }); }); y = top + (D - 1) * dy + 30; note("lg", ["nét ngang: nối hai chiều, mũi tên xuống: danh sách con", "bar: linked both ways, arrow down: child list"], { size: 13 }); }
    g.text("floor", 0, y, "");
  },
};
