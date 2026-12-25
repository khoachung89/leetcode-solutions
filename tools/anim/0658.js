const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 658, Find K Closest Elements. The answer is always a window of k neighbours, so search only for where it starts. Windows starting at mid and mid + 1 differ in just two numbers, and comparing those two halves the choices. Viewers play, pause, step or scrub, switch language, change speed and try random up to nine sorted numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 4, 7, 9, 12, 15, 18], 3, 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], 4, 3] },
    ex1: { name: ["x nằm ngoài mảng", "x lies outside the array"], input: [[1, 1, 2, 3, 4, 5], 4, -1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(1, 20)).sort((a, b) => a - b), r(1, n), r(-3, 24)];
  },
  code: [
    ["thấp = 0,     cao = n − k", "low = 0,     high = n − k"],
    ["khi thấp < cao:", "while low < high:"],
    ["    giữa = (thấp + cao) div 2", "    mid = (low + high) div 2"],
    ["    x − a[giữa] > a[giữa + k] − x:     thấp = giữa + 1", "    x − a[mid] > a[mid + k] − x:     low = mid + 1"],
    ["    không thì:     cao = giữa", "    otherwise:     high = mid"],
    ["trả về k số bắt đầu từ thấp", "return the k numbers from low on"],
  ],

  record([A, k, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let lo = 0, hi = n - k; const h0 = hi; while (lo < hi) { const m = (lo + hi) >> 1, a = x - A[m], b = A[m + k] - x, R = a > b, o = [lo, hi]; if (R) lo = m + 1; else hi = m; S.push({ m, a, b, R, o, lo, hi }); } const answer = A.slice(lo, lo + k), sm = n <= 14, df = A.map((v) => Math.abs(v - x)), eq = (a, b) => (a === b ? 1 : 0);
    push(0, [`${num(k)} số gần ${num(x)} nhất`, `The ${numE(k)} number${es(k)} closest to ${numE(x)}`], ["Mảng đã sắp tăng dần. Hai số cách <b>x</b> bằng nhau thì ưu tiên <b>số nhỏ hơn</b>.", "The array is sorted. If two numbers are equally far from <b>x</b>, prefer the <b>smaller</b> one."], { lo: 0, hi: -1 });
    push(0, sm ? [answer.map((v) => num(v)).join(", "), answer.map((v) => numE(v)).join(", ")] : ["Một đoạn liền nhau", "One unbroken stretch"], ["Các số gần nhất luôn <b>đứng liền nhau</b> trong mảng.", "The closest numbers always <b>stand next to each other</b>."], { lo: 0, hi: -1, w: lo, fi: 1 });
    push(1, ["Sắp xếp lại theo khoảng cách?", "Sort again by distance?"], [`Phải tính cả <b>${num(n)}</b> khoảng cách rồi sắp xếp, bỏ phí việc mảng <b>đã có thứ tự</b>. Bỏ dần từng đầu xa hơn thì cũng mất ${num(n - k)} bước.`, `That needs all <b>${numE(n)}</b> distances and a sort, wasting the fact that the array <b>is already in order</b>. Dropping the farther end again and again also takes ${numE(n - k)} step${es(n - k)}.`], { lo: 0, hi: -1, ds: 1 });
    push(2, ["Chỉ cần tìm chỗ bắt đầu", "Just find where it starts"], [`Kết quả là một cửa sổ ${num(k)} số. Cửa sổ bắt đầu ở <b>giữa</b> và ở <b>giữa + 1</b> chỉ khác nhau hai số: a[giữa] và a[giữa + k]. So hai số đó là biết đi về <b>phía nào</b>.`, `The result is a window of ${numE(k)}. Windows starting at <b>mid</b> and <b>mid + 1</b> differ in two numbers only: a[mid] and a[mid + k]. Comparing them tells <b>which way</b> to go.`], { lo: 0, hi: h0, lines: [0] });
    if (sm) S.forEach((t) => { const l = A[t.m], r0 = A[t.m + k]; push(2, [`So ${num(l)} với ${num(r0)}`, `Compare ${numE(l)} with ${numE(r0)}`], [`${num(x)} − ${num(l).replace(/^−(.*)/, "(−$1)")} = <b>${num(t.a)}</b>, ${num(r0)} − ${num(x).replace(/^−(.*)/, "(−$1)")} = <b>${num(t.b)}</b>. ${t.R ? `${num(l)} xa hơn: cửa sổ bắt đầu <b>bên phải</b> vị trí ${t.m}.` : t.a === t.b ? `Bằng nhau, ưu tiên số nhỏ: bắt đầu ở ${t.m} hoặc <b>bên trái</b>.` : `${num(r0)} không gần hơn: bắt đầu ở ${t.m} hoặc <b>bên trái</b>.`}`, `${numE(x)} − ${numE(l).replace(/^−(.*)/, "(−$1)")} = <b>${numE(t.a)}</b>, ${numE(r0)} − ${numE(x).replace(/^−(.*)/, "(−$1)")} = <b>${numE(t.b)}</b>. ${t.R ? `${numE(l)} is farther: the window starts <b>right</b> of position ${t.m}.` : t.a === t.b ? `A tie prefers the smaller: start at ${t.m} or <b>further left</b>.` : `${numE(r0)} is not closer: start at ${t.m} or <b>further left</b>.`}`], { lo: t.o[0], hi: t.o[1], m: t.m, w: t.m, R: t.R ? 1 : 0, lines: t.R ? [2, 3] : [2, 4] }); }); else push(2, ["Chia đôi các chỗ bắt đầu", "Halve the starting places"], [`${num(S.length)} lần so.`, `${numE(S.length)} comparison${es(S.length)}.`], { lo: 0, hi: h0, lines: [1, 2, 3, 4] });
    push(2, [`Bắt đầu ở vị trí ${num(lo)}`, `Start at position ${numE(lo)}`], [S.length ? "Chỉ còn một chỗ." : "Chỉ có một chỗ bắt đầu, không cần tìm.", S.length ? "Only one place is left." : "There is only one starting place, no search needed."], { lo, hi: lo, w: lo, fi: 1, lines: [5] });
    end([sm ? `Kết quả: <b>${answer.map((v) => num(v)).join(", ")}</b>.` : `${num(k)} số từ vị trí ${num(lo)}.`, sm ? `The result: <b>${answer.map((v) => numE(v)).join(", ")}</b>.` : `${numE(k)} numbers from position ${numE(lo)}.`], ["Mỗi lần so bỏ một nửa chỗ bắt đầu: <b>O(log(n − k) + k)</b>.", "Each comparison drops half of the starts: <b>O(log(n − k) + k)</b>."], ["Kết quả là một đoạn liền trong mảng đã sắp: <b>chia đôi trên chỗ bắt đầu</b>.", "If the result is a stretch of a sorted array, <b>binary search its start</b>."], { lo, hi: lo, w: lo, fi: 1 });
    return { answer, steps, nm: sm ? A.map((v) => num(v)) : [], df: sm ? df.map((v) => num(v)) : [], n, k, x: num(x), sm, as: answer.map((v) => num(v)).join(", "), answer };
  },

  draw(st, g, { nm, df, n, k, x, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { note("xx", [`x = ${x}`, `x = ${x}`], { size: 14.5, bold: true, c: "g3" }); const sw = 60, cw = Math.min(46, (W - sw - 8) / n), x0 = (W + sw - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, t0 = y + 24, h = 34, long = Math.max(...nm.map((s) => s.length)), fs = Math.max(11, Math.min(17, (cw - 6) / (long * 0.56))); if (st.w != null) g.box("wn", X(st.w + (k - 1) / 2), t0, k * cw + 2, h + 10, { t: "", r: 9, c: st.fi ? "g2" : "g0", fill: "tint", on: true, layer: 0 }); nm.forEach((v, i) => { const a = i === st.m, b = st.m != null && i === st.m + k, inw = st.w != null && i >= st.w && i < st.w + k; g.box("a" + i, X(i), t0, cw - 6, h - 2, { t: v, size: fs, bold: true, r: 6, c: a || b ? (((st.R && a) || (!st.R && b)) ? "red" : "g1") : inw ? (st.fi ? "g2" : "g0") : "line", fill: a || b ? "solid" : inw ? "tint" : "pane", on: a || b, layer: 1 }); const sh = st.ds || a || b || st.fi; g.text("d" + i, X(i), t0 + 40, sh ? df[i] : "", { size: Math.min(13, fs), bold: a || b, c: a || b ? "g1" : "soft" }); }); g.text("ld", x0 - 6, t0 + 40, ["cách x", "from x"], { size: 12.5, a: "end", c: "soft" }); const ts = t0 + 74; g.text("ls", x0 - 6, ts, ["bắt đầu", "start"], { size: 12.5, a: "end", c: "soft" }); for (let i = 0; i <= n - k; i++) { const al = i >= st.lo && i <= st.hi, m = i === st.m; g.box("s" + i, X(i), ts, Math.min(26, cw - 6), 26, { t: String(i), size: 12.5, bold: al, r: 13, c: m ? "g1" : al ? (st.fi ? "g2" : "g0") : "line", fill: m ? "solid" : al ? "tint" : "none", dash: !al && st.hi >= 0, on: m }); } y = ts + 22; }
    if (st.done && sm) ans([as, as]);
    g.text("floor", 0, y, "");
  },
};
