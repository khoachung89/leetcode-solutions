const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 988, Smallest String Starting From Leaf. Unfinished pieces must not be compared, because the same ending can turn the order round. So put each letter in front on the way down, and compare whole words at the leaves. Viewers play, pause, step or scrub, switch language, change speed and try random small trees of letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[25, 1, 2, 0, 0, 3, null, 1, null, null, null, null, null, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 2, 3, 4, 3, 4]] },
    ex1: { name: ["Một nút", "One node"], input: [[0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), k = r(1, 4), out = [r(0, k)]; let open = 1, c = 1; while (c < n) { open--; for (let s = 0; s < 2 && c < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(r(0, k)); c++; open++; } } } return [out];
  },
  code: [
    ["đi(nút, từ của cha):", "walk(node, parent's word):"],
    ["    từ = chữ của nút + từ của cha          (ghép vào phía trước)", "    word = node's letter + parent's word          (put in front)"],
    ["    là lá:     nhỏ nhất = từ nhỏ hơn trong (nhỏ nhất, từ)", "    a leaf:     smallest = min(smallest, word)"],
    ["    không phải lá:     đi(các con, từ)", "    not a leaf:     walk(children, word)"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, sm = n <= 11 && D <= 6, w = [], lt = (i) => String.fromCharCode(97 + N[i].v); N.forEach((t, i) => { w[i] = n <= 2000 || t.d < 40 ? lt(i) + (t.p < 0 ? "" : w[t.p]) : lt(i) + w[t.p]; }); const lf = N.map((t, i) => i).filter((i) => N[i].l < 0 && N[i].r < 0), be = lf.reduce((a, b) => (w[b] < w[a] ? b : a)), answer = w[be], od = [], s2 = [0]; while (s2.length) { const u = s2.pop(); od.push(u); if (N[u].r >= 0) s2.push(N[u].r); if (N[u].l >= 0) s2.push(N[u].l); } const gr = []; for (let i = n - 1; i >= 0; i--) { const o = [N[i].l, N[i].r].filter((x) => x >= 0).map((x) => gr[x]).sort(); gr[i] = (o[0] || "") + lt(i); } const bad = gr[0] !== answer;
    push(0, ["Mỗi lá cho một từ, đọc ngược lên gốc", "Each leaf spells a word up to the root"], ["Đọc các chữ <b>từ lá lên gốc</b>. Từ nào đứng đầu từ điển?", "Read the letters <b>from the leaf up to the root</b>. Which word comes first in a dictionary?"], { k: 0 });
    push(0, [`Từ nhỏ nhất: ${sm ? answer : "ở bước cuối"}`, `The smallest: ${sm ? answer : "see the last step"}`], [`Có ${num(lf.length)} lá, tức là ${num(lf.length)} từ.`, `There ${lf.length === 1 ? "is 1 leaf, so 1 word" : `are ${numE(lf.length)} leaves, so ${numE(lf.length)} words`}.`], { k: 0, b: be });
    push(1, ["Ở mỗi nút, giữ nhánh nhỏ hơn?", "At each node, keep the smaller branch?"], bad && sm ? [`Ra <b>${gr[0]}</b>, không phải ${answer}. Khi một mảnh là phần đầu của mảnh kia, nối thêm cùng một đuôi có thể <b>đảo thứ tự</b>.`, `That gives <b>${gr[0]}</b>, not ${answer}. When one piece begins the other, adding the same ending can <b>turn the order round</b>.`] : ["Lần này đúng, nhưng ví dụ <b>ab</b> đứng trước <b>abab</b>, còn nối thêm z thì <b>abz</b> lại đứng sau <b>ababz</b>.", "Right this time, but <b>ab</b> comes before <b>abab</b>, while with a z added <b>abz</b> comes after <b>ababz</b>."], { k: 0 });
    push(2, ["Chỉ so sánh những từ đã trọn vẹn", "Compare only finished words"], ["Đi xuống, ghép chữ của mỗi nút vào <b>phía trước</b> từ của cha. Tới lá là có ngay từ đọc từ lá lên gốc.", "Going down, put each node's letter <b>in front of</b> its parent's word. At a leaf the word is complete."], { k: 0, lines: [0] });
    if (sm) { let b = -1; od.forEach((u, k) => { const l = lf.includes(u), im = l && (b < 0 || w[u] < w[b]), o = b; if (im) b = u; push(2, [`${lt(u)}: từ là ${w[u]}`, `${lt(u)}: the word is ${w[u]}`], !l ? [u ? `${lt(u)} đứng trước ${w[N[u].p]}.` : "Bắt đầu ở gốc.", u ? `${lt(u)} goes in front of ${w[N[u].p]}.` : "Start at the root."] : im ? [o < 0 ? "Lá đầu tiên, giữ từ này." : `Tới lá. Nhỏ hơn ${w[o]}, <b>giữ từ này</b>.`, o < 0 ? "The first leaf, keep this word." : `A leaf. Smaller than ${w[o]}, <b>keep it</b>.`] : [`Tới lá. Không nhỏ hơn ${w[o]}, bỏ qua.`, `A leaf. Not smaller than ${w[o]}, pass.`], { k: k + 1, u, b, lines: l ? [1, 2] : [1, 3] }); }); } else push(2, ["Đi qua mọi lá", "Visit every leaf"], [`${num(lf.length)} lá.`, `${numE(lf.length)} leaves.`], { k: 0, lines: [1, 2, 3] });
    end([sm ? `Từ nhỏ nhất: <b>${answer}</b>.` : "Đã tìm được từ nhỏ nhất.", sm ? `The smallest word: <b>${answer}</b>.` : "The smallest word is found."], ["n nút, mỗi từ dài tối đa bằng chiều cao h: <b>O(n · h)</b>.", "n nodes, words as long as the height h: <b>O(n · h)</b>."], ["Tham lam trên từng mảnh? Hỏi xem <b>thêm phần còn lại có đảo thứ tự không</b>.", "Greedy on pieces? Ask whether <b>adding the rest can turn the order round</b>."], { k: sm ? n : 0, b: be });
    return { answer, steps, N: sm ? N : [], w: sm ? w : [], rk, od, lf: sm ? lf : [], n, D, sm, answer };
  },

  draw(st, g, { N, w, rk, od, lf, n, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(56, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (q) => y0 + q * 52, dn = new Set(od.slice(0, st.k)), f = st.u != null ? st.u : st.b, pt = new Set(); for (let i = f != null ? f : -1; i >= 0; i = N[i].p) pt.add(i); const pc = st.u != null ? "g1" : "g2"; N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: pt.has(i) ? pc : "soft", w: pt.has(i) ? 3.4 : 1.6 }); }); N.forEach((t, i) => g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String.fromCharCode(97 + t.v), size: 16, bold: true, r, c: pt.has(i) ? pc : lf.includes(i) ? "g0" : "soft", fill: pt.has(i) || lf.includes(i) ? "tint" : "pane", on: st.u === i })); y = Y(D - 1) + r + 10; const l = lf.filter((i) => dn.has(i)); if (st.u != null) chips("cu", [g.t(["từ: ", "word: "]) + w[st.u]], () => "g1", { size: 15, h: 28 }); if (l.length) chips("lf", l.map((i) => w[i]), (v, i) => (l[i] === st.b ? "g2" + (st.done ? "#" : "!") : "soft"), { size: 14.5, h: 28 }); else if (!st.done && st.u == null) note("lg", ["xanh: các lá", "blue: the leaves"], { size: 12.5, c: "soft" }); }
    if (st.done && answer.length <= 20) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
