const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2462, Total Cost to Hire K Workers. Only the few people at each end can be picked. A heap holds them; each round takes the cheapest out and lets one more person in from the same side, until the two sides meet. Viewers play, pause, step or scrub, switch language, change speed and try random short queues of costs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 6, 3, 8, 5, 7, 2, 4, 6], 4, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[17, 12, 10, 2, 7, 2, 11, 20, 8], 3, 4] },
    ex1: { name: ["Hai đầu chồng lên nhau", "The two ends overlap"], input: [[3, 1, 2], 3, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 10); return [arr(n, () => r(1, 20)), r(1, Math.min(n, 5)), r(1, Math.min(n, 4))];
  },
  code: [
    ["trái = 0,     phải = n − 1          (người chưa vào heap gần nhất ở mỗi bên)", "lo = 0,     hi = n − 1          (next person not yet in the heap, each side)"],
    ["cho c người đầu và c người cuối vào heap,   không ai vào hai lần", "put the first c and the last c into the heap,   nobody twice"],
    ["lặp k lần:", "repeat k times:"],
    ["    lấy ra người rẻ nhất          (hoà thì chỉ số nhỏ hơn),     tổng += giá", "    take out the cheapest          (ties: smaller index),     total += cost"],
    ["    còn người chờ giữa (trái ≤ phải):", "    someone still waits in the middle (lo ≤ hi):"],
    ["        người vừa thuê ở bên nào thì cho một người bên đó vào", "        let one person in from the side just used"],
    ["trả về tổng", "return total"],
  ],

  record([A, k, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = new Set(), H = [], T = []; let lo = 0, hi = n - 1, answer = 0; const cmp = (i, j) => A[i] - A[j] || i - j; const push1 = (i) => { H.push(i); let z = H.length - 1; while (z && cmp(H[z], H[(z - 1) >> 1]) < 0) { const p = (z - 1) >> 1; [H[z], H[p]] = [H[p], H[z]]; z = p; } }, pop1 = () => { const t = H[0], l = H.pop(); if (H.length) { H[0] = l; let z = 0; for (;;) { let m = z; for (const q of [2 * z + 1, 2 * z + 2]) if (q < H.length && cmp(H[q], H[m]) < 0) m = q; if (m === z) break; [H[z], H[m]] = [H[m], H[z]]; z = m; } } return t; }; for (let q = 0; q < c && lo <= hi; q++) push1(lo++); for (let q = 0; q < c && lo <= hi; q++) push1(hi--); const H0 = [...H], sm = n <= 11 && k <= 9, hired = []; for (let q = 0; q < k; q++) { const B = [...H], i = pop1(); answer += A[i]; hired.push(i); let nw = -1; if (lo <= hi) { nw = i < lo ? lo : hi; if (i < lo) push1(lo++); else push1(hi--); } if (sm) T.push({ q, i, nw, B, H: [...H], X: [...hired], a: answer }); }
    const ks = [...A].sort((a, b) => a - b).slice(0, k).reduce((a, b) => a + b, 0);
    push(0, [`Thuê ${num(k)} người qua ${num(k)} vòng`, `Hire ${numE(k)} in ${numE(k)} round${es(k)}`], [`Mỗi vòng chỉ xét <b>${num(c)} người đầu</b> và <b>${num(c)} người cuối</b> hàng còn lại, thuê người rẻ nhất.`, `Each round looks only at the <b>first ${numE(c)}</b> and <b>last ${numE(c)}</b> still in line and hires the cheapest.`], { H: H0 });
    push(0, [`Tổng chi phí: ${num(answer)}`, `Total cost: ${numE(answer)}`], ["Bằng giá thì thuê người có <b>chỉ số nhỏ hơn</b>.", "On equal cost the <b>smaller index</b> wins."], { X: hired });
    push(1, ["Cứ lấy những người rẻ nhất?", "Just take the cheapest people?"], ks < answer ? [`Được ${num(ks)} nhưng <b>sai luật</b>: có người ở giữa hàng, chưa tới lượt xét.`, `That gives ${numE(ks)} but <b>breaks the rule</b>: some stand in the middle, out of reach.`] : ["Người ở giữa hàng chưa chắc đã tới lượt xét. Còn mỗi vòng quét lại hai đầu thì <b>quá chậm</b>.", "People in the middle may be out of reach. And rescanning both ends every round is <b>too slow</b>."], { Kc: true });
    push(2, ["Mỗi vòng chỉ đổi một người", "Each round changes one person"], ["Một người ra, <b>một người cùng bên</b> bước vào. Luôn cần số nhỏ nhất: dùng <b>heap</b>.", "One leaves, <b>one from the same side</b> steps in. We always need the minimum: use a <b>heap</b>."], { H: H0, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Vòng ${t.q + 1}: thuê người giá ${num(A[t.i])}`, `Round ${t.q + 1}: hire the one costing ${numE(A[t.i])}`], t.nw >= 0 ? [`Người giá <b>${num(A[t.nw])}</b> cùng bên bước vào. Tổng: <b>${num(t.a)}</b>.`, `The one costing <b>${numE(A[t.nw])}</b> steps in on that side. Total: <b>${numE(t.a)}</b>.`] : [`Không còn ai ở giữa để vào thêm. Tổng: <b>${num(t.a)}</b>.`, `Nobody is left in the middle. Total: <b>${numE(t.a)}</b>.`], { H: t.H, X: t.X, i: t.i, nw: t.nw, a: t.a, lines: t.nw >= 0 ? [2, 3, 4, 5] : [2, 3] })); else push(2, ["Lặp lại k vòng", "Repeat for k rounds"], ["Hai bên gặp nhau thì không thêm ai nữa.", "Once the sides meet, nobody else is added."], { lines: [2, 3, 4, 5] });
    end([`Tổng: <b>${num(answer)}</b>.`, `Total: <b>${numE(answer)}</b>.`], ["Mỗi lần vào ra heap O(log c): <b>O((c + k) log c)</b>.", "Each heap step is O(log c): <b>O((c + k) log c)</b>."], ["Lấy nhỏ nhất từ một nhóm <b>liên tục thay đổi</b>? Nghĩ tới heap.", "Smallest from a group that <b>keeps changing</b>? Think heap."], { X: hired, lines: [6] });
    return { answer, steps, A, n, k0: k, c0: c, sm, low: A.map((_, i) => i).sort((i, j) => A[i] - A[j]).slice(0, k), out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, k0, c0, sm, low, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(line too long to draw)"]); else { const H = st.H || [], X = st.X || [], C = bars("v", A, 74, (_, i) => (i === st.i ? "g2!" : X.includes(i) ? (st.H ? "-" : "g2") : st.Kc ? (low.includes(i) ? "red" : "") : i === st.nw ? "g1!" : H.includes(i) ? "g0" : ""), { max: 40 }); if (st.H) { note("lg", ["xanh dương: trong heap, trống: đang chờ", "blue: in the heap, blank: waiting"], { size: 12.5 }); const L = [...H].sort((a, b) => A[a] - A[b] || a - b); if (L.length) chips("h", L.map((i) => String(A[i])), (_, z) => (L[z] === st.nw ? "g1!" : "g0"), { size: 13, h: 25, min: 28 }); } if (st.a != null) note("a", [`tổng: ${st.a}`, `total: ${st.a}`], { size: 13.5, bold: true, c: "g2" }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
