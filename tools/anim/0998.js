const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 998, Maximum Binary Tree II. The new value stands at the very end of the list, so only the right edge of the tree can change. Walk down it to the first smaller node, take its place, and hang that node on the left. Viewers play, pause, step or scrub, switch language, change speed and try random small maximum trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 6, null, null, 1, 4, null, null, 2], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 4, null, 1], 3] },
    ex1: { name: ["Lớn hơn tất cả", "Larger than all"], input: [[4, 1, 3, null, null, 2], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(); const n = r(1, 8); while (s.size <= n) s.add(r(1, 30)); const v = [...s], x = v.pop(); const T = (a) => { if (!a.length) return null; const m = Math.max(...a), k = a.indexOf(m); return [m, T(a.slice(0, k)), T(a.slice(k + 1))]; }, o = [], q = [T(v)]; while (q.length) { const t = q.shift(); if (!t) { o.push(null); continue; } o.push(t[0]); q.push(t[1], t[2]); } while (o.at(-1) === null) o.pop(); return [o, x];
  },
  code: [
    ["v > gốc:     v thành gốc mới,     cây cũ là con trái của v", "v > root:     v becomes the new root,     the old tree is its left child"],
    ["nút = gốc", "node = root"],
    ["trong khi con phải của nút > v:     xuống con phải", "while the node's right child > v:     go down to it"],
    ["v thành con phải của nút,     con phải cũ thành con trái của v", "v becomes the node's right child,     the old right child becomes v's left child"],
  ],

  record([L, v]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, ino = [], go = (u) => { if (u < 0) return; go(N[u].l); ino.push(u); go(N[u].r); }; go(0); const rk = Array(n + 1); ino.forEach((i, k) => { rk[i] = k; }); rk[n] = n; const dp = (R, P) => { const d = []; const f = (u, k) => { if (u < 0) return; d[u] = k; f(P[u].l, k + 1); f(P[u].r, k + 1); }; f(R, 0); return d; }, d0 = dp(0, N), sp = []; for (let u = 0; u >= 0; u = N[u].r) sp.push(u); const M = N.map((t) => ({ ...t })); M.push({ v, p: -1, l: -1, r: -1 }); let R = 0, at = -1; if (v > N[0].v) { M[n].l = 0; M[0].p = n; R = n; } else { let c = 0; while (M[c].r >= 0 && M[M[c].r].v > v) c = M[c].r; at = c; M[n].l = M[c].r; if (M[c].r >= 0) M[M[c].r].p = n; M[c].r = n; M[n].p = c; } const d1 = dp(R, M), o = [], qq = [R]; while (qq.length) { const u = qq.shift(); if (u < 0) { o.push(null); continue; } o.push(M[u].v); qq.push(M[u].l, M[u].r); } while (o.at(-1) === null) o.pop(); const answer = o, D = Math.max(...d0, ...d1) + 1, sm = n <= 11 && D <= 7, wl = at < 0 ? [] : sp.slice(1, sp.indexOf(at) + 1), low = M[n].l;
    push(0, [`Thêm ${num(v)} vào cuối dãy của cây cực đại`, `Append ${numE(v)} to the list behind a maximum tree`], ["Cây dựng từ một dãy: <b>số lớn nhất làm gốc</b>, phần bên trái và phần bên phải của nó dựng hai nhánh. Cây sẽ ra sao khi dãy dài thêm một số?", "The tree comes from a list: <b>the largest is the root</b>, what stands left and right of it builds the branches. How does it look after one more number?"], { s: 0 });
    push(0, at < 0 ? [`${num(v)} thành gốc mới`, `${numE(v)} becomes the new root`] : [`${num(v)} nằm dưới ${num(N[at].v)}`, `${numE(v)} goes below ${numE(N[at].v)}`], ["Hầu hết cây không đổi.", "Most of the tree does not change."], { s: 2 });
    push(1, ["Khôi phục dãy rồi dựng lại từ đầu?", "Recover the list and rebuild it all?"], ["Được, nhưng dựng lại cả cây có thể tốn <b>O(n²)</b>, trong khi chỉ một chỗ thay đổi.", "It works, but rebuilding may cost <b>O(n²)</b>, while only one place changes."], { s: 0 });
    push(2, ["Chỉ mép phải của cây bị đụng tới", "Only the right edge is touched"], [`${num(v)} đứng cuối dãy, nên với mỗi nút lớn hơn, nó luôn ở <b>bên phải</b>. Cứ đi theo đường phải, phần bên trái giữ nguyên.`, `${numE(v)} stands last, so for every larger node it lies on the <b>right</b>. Just follow the right edge; everything to the left stays.`], { s: 0, hl: sp });
    if (at < 0) push(2, [`${num(v)} > gốc ${num(N[0].v)}`, `${numE(v)} > root ${numE(N[0].v)}`], ["Nó là số lớn nhất mới. Cả dãy cũ đứng bên trái nó, nên <b>cả cây cũ thành con trái</b>.", "It is the new largest. The whole old list stands to its left, so <b>the old tree becomes its left child</b>."], { s: 2, lines: [0] }); else {
    push(2, [`Gốc ${num(N[0].v)} lớn hơn ${num(v)}: giữ nguyên`, `Root ${numE(N[0].v)} is above ${numE(v)}: keep it`], ["Đi tiếp sang bên phải.", "Go on to the right."], { s: 0, u: 0, hl: [0], lines: [0, 1] });
    if (sm) wl.forEach((u, k) => push(2, [`${num(N[u].v)} lớn hơn ${num(v)}: đi qua`, `${numE(N[u].v)} is above ${numE(v)}: pass it`], ["Nó vẫn đứng trên số mới.", "It stays above the new value."], { s: 0, u, hl: [0, ...wl.slice(0, k + 1)], lines: [2] }));
    push(2, low >= 0 ? [`${num(N[low].v)} nhỏ hơn ${num(v)}: dừng ở đây`, `${numE(N[low].v)} is below ${numE(v)}: stop here`] : ["Hết đường bên phải", "The right edge ends"], low >= 0 ? [`${num(v)} sẽ chiếm chỗ của ${num(N[low].v)}.`, `${numE(v)} will take the place of ${numE(N[low].v)}.`] : [`${num(v)} nhỏ hơn mọi nút trên đường này, nên thành lá.`, `${numE(v)} is below every node on this way, so it becomes a leaf.`], { s: 0, u: low >= 0 ? low : at, hl: [0, ...wl], lines: [2] });
    push(2, [`Đặt ${num(v)} làm con phải của ${num(N[at].v)}`, `Put ${numE(v)} as the right child of ${numE(N[at].v)}`], low >= 0 ? [`Phần có gốc ${num(N[low].v)} đứng <b>trước</b> ${num(v)} trong dãy, nên treo ở <b>bên trái</b> nó.`, `The part under ${numE(N[low].v)} stands <b>before</b> ${numE(v)} in the list, so it hangs on its <b>left</b>.`] : ["Không có gì phải dời.", "Nothing has to move."], { s: 2, lines: [3] }); }
    end([o.length <= 14 ? `<b>[${o.map((x) => (x === null ? "null" : num(x))).join(", ")}]</b>` : "Đã chèn xong.", o.length <= 14 ? `<b>[${o.map((x) => (x === null ? "null" : numE(x))).join(", ")}]</b>` : "The value is in place."], ["Chỉ đi dọc mép phải: <b>O(chiều cao)</b>.", "Only the right edge is walked: <b>O(height)</b>."], ["Thay đổi nhỏ ở đầu vào? Hỏi <b>phần nào của kết quả thật sự bị ảnh hưởng</b>.", "A small change to the input? Ask <b>which part of the result is really affected</b>."], { s: 2 });
    return { answer, steps, M: sm ? M : [], N: sm ? N : [], rk, d0, d1, D, n, sm, nv: v, answer };
  },

  draw(st, g, { M, N, rk, d0, d1, D, n, sm, nv }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(50, (W - 24) / (n + 1)), X = (k) => W / 2 + (k - n / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (q) => y0 + q * 50, af = st.s === 2, T = af ? M : N, d = af ? d1 : d0, h = new Set(st.hl || []); T.forEach((t, i) => { if (t.p >= 0) { const nw = i === n || t.p === n; g.line("e" + i, X(rk[t.p]), Y(d[t.p]), X(rk[i]), Y(d[i]), { c: nw ? "g1" : h.has(i) && h.has(t.p) ? "g3" : "soft", w: nw || (h.has(i) && h.has(t.p)) ? 3 : 1.7 }); } }); T.forEach((t, i) => g.box("n" + i, X(rk[i]), Y(d[i]), 2 * r, 2 * r, { t: String(t.v), size: Math.max(11, Math.min(15.5, r)), bold: true, r, c: i === n ? "g1" : h.has(i) ? "g3" : "g0", fill: i === n ? "solid" : "tint", on: st.u === i || i === n })); const cy = Y(D - 1) + r + 30; M.forEach((t, i) => { const nw = i === n; g.box("a" + i, X(rk[i]), cy, cw - 4, 28, { t: String(t.v), size: Math.max(11, Math.min(15, cw * 0.4)), bold: true, r: 6, c: nw ? "g1" : "soft", fill: nw ? "tint" : "pane", dash: nw && !af, on: nw }); }); y = cy + 18; note("lg", ["dãy ban đầu, thêm số mới ở cuối", "the list, with the new number at the end"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`đã thêm ${nv}`, `${nv} is in place`]);
    g.text("floor", 0, y, "");
  },
};
