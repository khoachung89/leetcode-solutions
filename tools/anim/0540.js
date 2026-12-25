const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 540, Single Element in a Sorted Array. The lonely number pushes everything after it one place along. Before it every pair starts at an even index, after it at an odd one, so testing one even index tells which half to throw away. Viewers play, pause, step or scrub, switch language, change speed and try random sorted arrays of up to 13 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6, 8, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 3, 3, 4, 4, 8, 8]] },
    ex1: { name: ["Số lẻ loi ở cuối", "The single one is last"], input: [[1, 1, 2, 2, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const k = r(0, 6), o = []; let v = 0; const at = r(0, k); for (let i = 0; i <= k; i++) { v += r(1, 2); o.push(v); if (i !== at) o.push(v); } return [o];
  },
  code: [
    ["lo = 0, hi = n − 1", "lo = 0, hi = n − 1"],
    ["khi lo < hi:", "while lo < hi:"],
    ["    mid = giữa, lùi về chỉ số chẵn", "    mid = middle, stepped back to an even index"],
    ["    nếu A[mid] = A[mid + 1]:     lo = mid + 2", "    if A[mid] = A[mid + 1]:     lo = mid + 2"],
    ["    không thì:     hi = mid", "    otherwise:     hi = mid"],
    ["trả về A[lo]", "return A[lo]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let lo = 0, hi = n - 1; const T = []; while (lo < hi) { let m = (lo + hi) >> 1; if (m % 2) m--; const eq = A[m] === A[m + 1], a = lo, b = hi; if (eq) lo = m + 2; else hi = m; T.push({ a, b, m, eq, lo, hi }); } const answer = A[lo], at = lo;
    push(0, ["Số nào đứng một mình?", "Which number is alone?"], ["Mảng đã sắp xếp, mọi số xuất hiện <b>đúng hai lần</b>, chỉ một số xuất hiện <b>một lần</b>. Phải tìm trong O(log n).", "The array is sorted; every number appears <b>exactly twice</b>, just one appears <b>once</b>. It must be found in O(log n)."], { lo: 0, hi: n - 1 });
    push(0, [`Số ${num(answer)}`, `The number ${numE(answer)}`], [`Nó ở chỉ số ${at}.`, `It is at index ${at}.`], { lo: 0, hi: n - 1, sh: 1 });
    push(1, ["XOR cả mảng, hay xem từng cặp?", "XOR everything, or check pair by pair?"], [`Đúng, nhưng phải đọc <b>cả ${num(n)} số</b>: O(n). Mảng đã sắp xếp mà không dùng tới.`, `Correct, but it reads <b>all ${numE(n)} number${es(n)}</b>: O(n). It never uses that the array is sorted.`], { lo: 0, hi: n - 1 });
    push(2, ["Số lẻ loi đẩy lệch mọi cặp phía sau", "The single one shifts every later pair"], [n > 1 ? "Trước nó, cặp nào cũng <b>bắt đầu ở chỉ số chẵn</b> (xanh). Sau nó, cặp nào cũng bắt đầu ở <b>chỉ số lẻ</b> (cam)." : "Ở đây chỉ có một số nên không có cặp nào.", n > 1 ? "Before it every pair <b>starts at an even index</b> (blue). After it every pair starts at an <b>odd index</b> (orange)." : "Here there is just one number, so there are no pairs."], { lo: 0, hi: n - 1, sh: 1, pr: 1 });
    push(2, ["Hỏi ở một chỉ số chẵn là biết phía nào", "One even index tells the side"], ["A[mid] = A[mid + 1]: cặp còn ngay ngắn, số lẻ loi ở <b>bên phải</b>. Khác nhau: đã lệch, nó ở <b>chính mid hoặc bên trái</b>.", "A[mid] = A[mid + 1]: pairs are still in place, the single one is <b>to the right</b>. Different: already shifted, it is <b>at mid or to the left</b>."], { lo: 0, hi: n - 1, lines: [0] });
    T.forEach((t) => { const x = num(A[t.m]), z = num(A[t.m + 1]), xe = numE(A[t.m]), ze = numE(A[t.m + 1]); push(2, [`mid = ${t.m}: ${x} và ${z}`, `mid = ${t.m}: ${xe} and ${ze}`], t.eq ? ["<b>Bằng nhau</b>: từ đầu tới đây chưa lệch.", "<b>Equal</b>: nothing has shifted up to here."] : ["<b>Khác nhau</b>: đã lệch rồi.", "<b>Different</b>: already shifted."], { lo: t.a, hi: t.b, m: t.m, eq: t.eq, lines: [1, 2] }); push(2, t.eq ? [`Bỏ nửa trái, lo = ${t.lo}`, `Drop the left, lo = ${t.lo}`] : [`Bỏ nửa phải, hi = ${t.hi}`, `Drop the right, hi = ${t.hi}`], t.lo === t.hi ? ["Chỉ còn <b>một ô</b>.", "Only <b>one cell</b> is left."] : [`Còn ${num(t.hi - t.lo + 1)} ô.`, `${numE(t.hi - t.lo + 1)} cells are left.`], { lo: t.lo, hi: t.hi, lines: [t.eq ? 3 : 4] }); });
    if (!T.length) push(2, ["Chỉ có một số", "Just one number"], ["lo = hi ngay từ đầu.", "lo = hi right away."], { lo: 0, hi: 0, lines: [5] });
    end([`Số lẻ loi: <b>${num(answer)}</b>.`, `The single number: <b>${numE(answer)}</b>.`], [`Mỗi lần bỏ một nửa: <b>O(log n)</b>. Ở đây chỉ ${T.length} lần hỏi.`, `Each question drops half: <b>O(log n)</b>. Only ${T.length} question${es(T.length)} here.`], ["Tìm nhị phân cần một câu hỏi <b>đổi từ đúng sang sai đúng một lần</b>, không cần tìm chính giá trị.", "Binary search needs a question that <b>flips from true to false exactly once</b>, not a value to look for."], { lo: at, hi: at, sh: 1 });
    return { answer, steps, A, n, at, as: num(answer), answer };
  },

  draw(st, g, { A, n, at, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 16; const t0 = y, R = cells("a", A.map((v) => String(v)), (v, i) => { const inn = i >= st.lo && i <= st.hi; if (st.sh && i === at) return "g2#"; if (st.pr) return i < at ? "g0" : "g1"; if (st.m != null && (i === st.m || i === st.m + 1)) return st.eq ? "g0!" : "g1!"; return inn ? "g0" : "-"; }, { max: 40, h: 40 }), cw = n > 1 ? R.X(1) - R.X(0) : 40, yb = R.y - 20;
    for (let j = 0; j + 1 < n; j++) { const odd = j > at, ok = st.pr && j !== at && A[j] === A[j + 1] && (j < at ? j % 2 === 0 : j % 2 === 1); if (ok) g.line("p" + j, R.X(j) - cw * 0.32, yb - 9, R.X(j) + cw * 1.32, yb - 9, { c: odd ? "g1" : "g0", w: 4 }); }
    if (st.m != null) { g.line("q", R.X(st.m), yb - 9, R.X(st.m + 1), yb - 9, { c: st.eq ? "g0" : "g1", w: 4 }); }
    y += 4; const yl = y + 8, same = st.lo === st.hi; if (!st.pr) { if (same) g.text("lo", R.X(st.lo), yl, "lo = hi", { size: 13, bold: true, a: st.lo > n * 0.8 && n > 3 ? "end" : st.lo < n * 0.15 && n > 3 ? "start" : "middle" }); else { g.text("lo", R.X(st.lo), yl, "lo", { size: 13, bold: true }); g.text("hi", R.X(st.hi), yl, "hi", { size: 13, bold: true }); if (st.m != null && st.m !== st.lo) g.text("mi", R.X(st.m), yl, "mid", { size: 13, bold: true, c: st.eq ? "g0" : "g1" }); } } y = yl + 14;
    note("nt", st.pr ? ["vạch trên: các cặp", "bars above: the pairs"] : st.m != null && st.m === st.lo ? ["mid trùng với lo", "mid is the same as lo"] : [" ", " "], { size: 13, c: "soft" });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
