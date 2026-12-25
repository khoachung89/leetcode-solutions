const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2130, Maximum Twin Sum of a Linked List. A linked list cannot be walked backwards, so find the middle with a slow and a fast pointer, reverse the second half in place, and then walk both halves together. Viewers play, pause, step or scrub, switch language, change speed and try random short linked lists of even length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 1, 7, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 2, 1]] },
    ex1: { name: ["Cặp ở giữa thắng", "The middle pair wins"], input: [[1, 2, 9, 8, 3, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(1, 5), () => r(1, 9))];
  },
  code: [
    ["chậm đi 1 nút, nhanh đi 2 nút;     nhanh hết danh sách thì chậm ở đầu nửa sau", "slow moves 1 node, fast moves 2;     when fast is done, slow is at the second half"],
    ["đảo chiều nửa sau", "reverse the second half"],
    ["đi song song nửa đầu và nửa sau đã đảo:", "walk the first half and the reversed second half together:"],
    ["    lớn nhất = max(lớn nhất,   a + b)", "    best = max(best,   a + b)"],
    ["trả về lớn nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, h = n / 2, sm = n <= 10 && Math.max(...A) < 1000; let answer = 0, bi = 0; for (let i = 0; i < h; i++) if (A[i] + A[n - 1 - i] > answer) { answer = A[i] + A[n - 1 - i]; bi = i; } const st2 = [...A].sort((a, b) => b - a), t2 = st2[0] + st2[1];
    push(0, ["Cặp song sinh có tổng lớn nhất", "The twin pair with the largest sum"], ["Nút thứ i <b>từ đầu</b> ghép với nút thứ i <b>từ cuối</b>.", "Node i <b>from the front</b> pairs with node i <b>from the back</b>."], { tw: true });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], [`${num(A[bi])} + ${num(A[n - 1 - bi])}.`, `${numE(A[bi])} + ${numE(A[n - 1 - bi])}.`], { tw: true, b: bi });
    push(1, ["Lấy hai số lớn nhất?", "Take the two largest?"], t2 > answer ? [`${num(st2[0])} + ${num(st2[1])} = ${num(t2)}, nhưng hai nút đó <b>không phải song sinh</b>.`, `${numE(st2[0])} + ${numE(st2[1])} = ${numE(t2)}, but those nodes <b>are not twins</b>.`] : ["Lần này trùng, nhưng hai số lớn nhất thường <b>không phải song sinh</b>.", "It agrees here, but the two largest are usually <b>not twins</b>."], {});
    push(1, ["Danh sách không đi lùi được", "A list cannot be walked backwards"], ["Chép ra mảng thì dễ, nhưng tốn <b>O(n) bộ nhớ</b>. Ta sẽ đảo chiều nửa sau.", "Copying into an array is easy but costs <b>O(n) memory</b>. Reverse the second half instead."], {});
    if (sm) for (let z = 0; z <= h; z++) push(2, z === h ? [`Chậm ở nút ${h}: đầu nửa sau`, `Slow is at node ${h}: the second half`] : z ? [`Chậm ở ${z}, nhanh ở ${2 * z}`, `Slow at ${z}, fast at ${2 * z}`] : ["Hai con trỏ cùng xuất phát", "Both pointers start together"], z === h ? ["Nhanh đã ra khỏi danh sách. Không cần đếm độ dài.", "Fast has left the list. No need to count the length."] : ["Nhanh đi gấp đôi, nên khi nó hết đường, chậm mới tới <b>giữa</b>.", "Fast moves twice as far, so when it runs out slow is <b>in the middle</b>."], { sl: z, fa: 2 * z < n ? 2 * z : null, hf: z === h, lines: [0] }); else push(2, ["Chậm và nhanh tìm điểm giữa", "Slow and fast find the middle"], ["Nhanh đi gấp đôi chậm.", "Fast moves twice as far."], { lines: [0] });
    push(2, ["Đảo chiều nửa sau", "Reverse the second half"], ["Đổi hướng từng mũi tên. Giờ nút cuối cùng đứng <b>đầu tiên</b> trong nửa sau.", "Turn every arrow around. Now the very last node comes <b>first</b> in this half."], { rv: true, lines: [1] });
    let bs = 0; if (sm) for (let i = 0; i < h; i++) { const q = A[i] + A[n - 1 - i], up = q > bs; bs = Math.max(bs, q); push(2, [`${A[i]} + ${A[n - 1 - i]} = ${q}`, `${A[i]} + ${A[n - 1 - i]} = ${q}`], up ? ["<b>Lớn nhất</b> tới giờ.", "The <b>largest</b> so far."] : [`Không hơn ${bs}.`, `Not more than ${bs}.`], { rv: true, i, bs, up, lines: [2, 3] }); } else push(2, ["Đi song song hai nửa", "Walk both halves together"], ["Mỗi bước gặp đúng một cặp song sinh.", "Each step meets exactly one twin pair."], { lines: [2, 3] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest sum is <b>${numE(answer)}</b>.`], ["Ba lượt ngắn: <b>O(n)</b>, bộ nhớ thêm <b>O(1)</b>.", "Three short passes: <b>O(n)</b>, <b>O(1)</b> extra memory."], ["Cần đi lùi trên danh sách liên kết? <b>Tìm giữa rồi đảo nửa sau</b>.", "Need to go backwards on a linked list? <b>Find the middle, reverse the rest</b>."], { rv: true, b: bi, lines: [4] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const h = n / 2, sz = (v) => (v > 99 ? 12 : 17); if (st.rv) { const s = Math.min(62, (W - 20) / h), X = (i) => W / 2 + (i - (h - 1) / 2) * s, ya = y + 24, yb = ya + 74, bw = s * 0.62; for (let i = 0; i < h; i++) { const c = st.i === i || st.b === i, up = st.b === i || (st.up && c); g.box("n" + i, X(i), ya, bw, 36, { t: String(A[i]), size: sz(A[i]), bold: true, r: 8, c: c ? "g2" : "g0", fill: c ? "solid" : "tint" }); g.box("n" + (n - 1 - i), X(i), yb, bw, 36, { t: String(A[n - 1 - i]), size: sz(A[n - 1 - i]), bold: true, r: 8, c: c ? "g2" : "g1", fill: c ? "solid" : "tint" }); if (i < h - 1) { g.line("a" + i, X(i) + bw / 2, ya, X(i + 1) - bw / 2, ya, { c: "soft", w: 1.8, arrow: true }); g.line("b" + i, X(i) + bw / 2, yb, X(i + 1) - bw / 2, yb, { c: "soft", w: 1.8, arrow: true }); } if (c) { g.line("v" + i, X(i), ya + 19, X(i), yb - 19, { c: "g2", w: 3 }); g.box("sm" + i, X(i), (ya + yb) / 2, 34, 22, { t: String(A[i] + A[n - 1 - i]), size: 14, bold: true, r: 5, c: "g2", fill: "tint", layer: 2 }); } } y = yb + 28; } else { const s = Math.min(52, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, bw = s * 0.68, yc = y + (st.tw ? 74 : 40); A.forEach((v, i) => { const t = st.b != null && (i === st.b || i === n - 1 - st.b), lt = i < h; g.box("n" + i, X(i), yc, bw, 36, { t: String(v), size: Math.min(sz(v), bw * 0.6), bold: true, r: 8, c: t ? "g2" : st.hf ? (lt ? "g0" : "g1") : st.tw ? "g" + (Math.min(i, n - 1 - i) % 5) : "g0", fill: t ? "solid" : "tint" }); if (i < n - 1) g.line("a" + i, X(i) + bw / 2, yc, X(i + 1) - bw / 2, yc, { c: "soft", w: 1.8, arrow: s > 34 }); }); if (st.tw) for (let i = 0; i < h; i++) if (st.b == null || st.b === i) g.line("t" + i, X(i), yc - 20, X(n - 1 - i), yc - 20, { c: st.b != null ? "g2" : "g" + (i % 5), w: 2.4, bend: 12 + (h - 1 - i) * Math.min(20, 38 / Math.max(1, h - 1)) }); if (st.sl != null) { const sc = st.sl === st.fa; g.text("ps", X(st.sl), yc - 30, ["chậm", "slow"], { size: 13, bold: true, c: "g2" }); if (st.fa != null) g.text("pf", X(st.fa), yc + 31, ["nhanh", "fast"], { size: 13, bold: true, c: "red" }); } y = yc + 44; } if (st.bs != null) chips("s", [[`lớn nhất: ${st.bs}`, `best: ${st.bs}`]], () => "g2" + (st.up ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
