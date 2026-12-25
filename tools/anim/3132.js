const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3132, Find the Integer Added to Array II. After sorting, the smallest number of the second list must come from one of the three smallest of the first, so only three shifts are possible. Test each from the smallest x with two pointers. Viewers play, pause, step or scrub, switch language, change speed and try random short lists built with a hidden shift.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 7, 12, 3, 8], [14, 13, 9, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 20, 16, 12, 8], [14, 18, 10]] },
    ex1: { name: ["Chỉ ứng viên cuối đúng", "Only the last candidate works"], input: [[3, 6, 5, 9], [8, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7), a = arr(n, () => r(0, 12)), x = r(-3, 9), i = r(0, n - 1); let j = r(0, n - 2); if (j >= i) j++; const b = a.filter((_, q) => q !== i && q !== j).map((v) => v + x), sh = -Math.min(0, ...b); return [a, b.map((v) => v + sh)];
  },
  code: [
    ["sắp xếp cả hai mảng:   a và b", "sort both lists:   a and b"],
    ["với k = 2, 1, 0          (a[k] lớn hơn cho x nhỏ hơn):", "for k = 2, 1, 0          (a larger a[k] gives a smaller x):"],
    ["    x = b[0] − a[k]", "    x = b[0] − a[k]"],
    ["    đi qua a bằng một con trỏ,   khớp dần b[j] = a[i] + x", "    walk over a with a pointer,   matching b[j] = a[i] + x"],
    ["    khớp hết b:   trả về x", "    all of b matched:   return x"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = [...A].sort((p, q) => p - q), b = [...B].sort((p, q) => p - q), n = a.length, m = b.length, sm = n <= 9 && a.every((v) => v < 1000), T = []; let answer = b[0] - a[0], K = 0; for (let k = 2; k >= 0; k--) { const x = b[0] - a[k], M = []; let j = 0; for (let i = 0; i < n; i++) if (j < m && a[i] + x === b[j]) { if (sm) M.push([i, j]); j++; } const ok = j === m; if (sm) T.push({ k, x, M, j, ok }); if (ok) { answer = x; K = k; break; } } const f = (v) => (v < 0 ? "−" + -v : "" + v), last = sm ? T[T.length - 1] : null, ad = (v, x) => (x < 0 ? `${v} − ${-x}` : `${v} + ${x}`);
    push(0, ["Bỏ hai số rồi cộng cùng một x", "Drop two numbers, add the same x"], ["Mảng 1 bỏ đi <b>đúng hai số</b>, cộng x vào các số còn lại thì thành mảng 2. Tìm x <b>nhỏ nhất</b>.", "Drop <b>exactly two</b> from list 1 and add x to the rest to get list 2. Find the <b>smallest</b> x."], {});
    push(0, [`x nhỏ nhất là ${num(answer)}`, `The smallest x is ${numE(answer)}`], ["Thứ tự trong mảng không quan trọng.", "The order inside the lists does not matter."], { so: true, M: last ? last.M : null, x: answer, ok: true });
    push(1, ["Thử mọi cặp để bỏ?", "Try every pair to drop?"], ["Có O(n²) cặp, mỗi cặp phải so lại: <b>O(n³)</b>.", "O(n²) pairs, each compared again: <b>O(n³)</b>."], {});
    push(2, ["Sắp xếp: chỉ có ba ứng viên", "Sort: only three candidates"], [`Số nhỏ nhất của mảng 2 đến từ <b>số nhỏ nhất được giữ</b>. Bỏ có hai số, nên đó là ${a.slice(0, 3).join(", ")}.`, `The smallest of list 2 comes from <b>the smallest one kept</b>. Only two are dropped, so it is ${a.slice(0, 3).join(", ")}.`], { so: true, cand: true, lines: [0, 1] });
    T.forEach((t) => push(2, t.ok ? [`Thử ${a[t.k]} → ${b[0]}, x = ${f(t.x)}: khớp hết`, `Try ${a[t.k]} → ${b[0]}, x = ${f(t.x)}: all match`] : [`Thử ${a[t.k]} → ${b[0]}, x = ${f(t.x)}: không khớp`, `Try ${a[t.k]} → ${b[0]}, x = ${f(t.x)}: no match`], t.ok ? ["Đúng <b>hai số</b> bị bỏ qua. Ứng viên đúng đầu tiên cũng là x nhỏ nhất.", "Exactly <b>two</b> are skipped. The first that works is the smallest x."] : [`Không tìm được số nào thành <b>${b[t.j]}</b>.`, `Nothing becomes <b>${b[t.j]}</b>.`], { so: true, ...t, lines: t.ok ? [2, 3, 4] : [2, 3] })); if (!sm) push(2, ["Thử ba ứng viên", "Test the three candidates"], ["Mỗi lần chỉ đi qua mảng một lượt.", "Each test is one walk."], { lines: [1, 2, 3, 4] });
    end([`x nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest x is <b>${numE(answer)}</b>.`], ["Sắp xếp, rồi ba lượt đi: <b>O(n log n)</b>.", "Sorting, then three walks: <b>O(n log n)</b>."], ["Chỉ bỏ được <b>ít phần tử</b>? Phần tử nhỏ nhất chỉ còn vài khả năng.", "Only <b>a few</b> can be dropped? The smallest has just a few options."], { so: true, M: last ? last.M : null, x: answer, ok: true, k: K, lines: [4] });
    return { answer, steps, A, B, a, b, n, m, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, a, b, n, m, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const M = st.M || [], ma = new Map(M), u = Math.min(46, (W - 6) / n), X = (i, q) => W / 2 + (i - (q - 1) / 2) * u, P = st.so ? a : A, Q = st.so ? b : B; note("n1", st.so ? ["mảng 1, đã sắp xếp:", "list 1, sorted:"] : ["mảng 1:", "list 1:"], { size: 13 }); const y1 = y + 16; P.forEach((v, i) => g.box("a" + i, X(i, n), y1, u - 5, 32, { t: v, size: 17, bold: true, r: 6, ...look(st.M ? (ma.has(i) ? (i === st.k ? "g1!" : "g2") : st.ok ? "red-" : "") : st.cand && i < 3 ? "g1" : "g0") })); const y2 = y1 + (st.M ? 84 : 54); Q.forEach((v, j) => { const hit = M.some((w) => w[1] === j); g.box("b" + j, X(j, m), y2, u - 5, 32, { t: v, size: 17, bold: true, r: 6, ...look(st.M ? (hit ? "g2" : j === st.j ? "red!" : "-") : st.cand && !j ? "g1" : "g3") }); }); M.forEach(([i, j]) => g.line("m" + j, X(i, n), y1 + 17, X(j, m), y2 - 17, { c: i === st.k ? "g1" : "g2", w: i === st.k ? 3 : 2, arrow: true, layer: 2 })); y = y2 + 20; note("n2", st.so ? ["mảng 2, đã sắp xếp", "list 2, sorted"] : ["mảng 2", "list 2"], { size: 13 }); if (st.x != null && st.M) chips("x", [`x = ${String(st.x).replace("-", "−")}`], () => (st.ok ? "g2!" : "red!")); }
    if (st.done) ans([`x = ${out}`, `x = ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
