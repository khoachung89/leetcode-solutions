const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 729, My Calendar I. Accepted bookings never overlap, so sorted by start they are sorted by end too. A new one can only clash with its two neighbours. Find its place by halving and compare twice. Viewers play, pause, step or scrub, switch language, change speed and try random up to eight bookings between 0 and 20.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MyCalendar", "book", "book", "book", "book", "book", "book"], [[], [8, 12], [2, 5], [15, 19], [10, 14], [13, 16], [12, 15]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["MyCalendar", "book", "book", "book"], [[], [10, 20], [15, 25], [20, 30]]] },
    ex1: { name: ["Lượt ngắn trong lượt dài", "A short one inside a long one"], input: [["MyCalendar", "book", "book", "book", "book"], [[], [4, 14], [6, 8], [0, 4], [14, 16]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = ["MyCalendar"], a = [[]]; for (let q = r(1, 8); q--;) { const s = r(0, 17); o.push("book"); a.push([s, s + r(1, 5)]); } return [o, a];
  },
  code: [
    ["lượt = các lượt đã nhận, luôn sắp theo lúc bắt đầu", "booked = accepted bookings, always sorted by start"],
    ["book(s, e):", "book(s, e):"],
    ["    tìm chỗ của s bằng chia đôi", "    find the place of s by halving"],
    ["    lượt ngay bên trái kết thúc sau s:     trả về sai", "    the left neighbour ends after s:     return false"],
    ["    lượt ngay bên phải bắt đầu trước e:     trả về sai", "    the right neighbour starts before e:     return false"],
    ["    chèn [s, e) vào chỗ đó,     trả về đúng", "    insert [s, e) there,     return true"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = [], S = [], answer = [null], nq = ops.length - 1, sm = nq <= 9 && args.every((a) => !a.length || a[1] <= 200); let look = 0; for (let i = 1; i <= nq; i++) { const [s, e] = args[i]; look += B.length; let k = B.findIndex((b) => b[0] > s); if (k < 0) k = B.length; const L = B[k - 1] || null, R = B[k] || null, w = L && L[1] > s ? 1 : R && R[0] < e ? 2 : 0; if (sm) S.push({ q: i, L, R, w, B: B.map((b) => [...b]) }); if (w) answer.push(false); else { B.splice(k, 0, [s, e]); answer.push(true); } } const ac = answer.filter((v) => v === true).length, nx = args.slice(1), F = ([a, b]) => `[${num(a)}, ${num(b)})`, FE = ([a, b]) => `[${numE(a)}, ${numE(b)})`;
    push(0, ["Lịch không cho phép trùng", "A calendar without overlaps"], ["<b>book(s, e)</b> đặt từ s tới <b>trước</b> e. Chỉ nhận khi không trùng lúc nào với các lượt đã nhận. Kết thúc lúc 5 và bắt đầu lúc 5 thì không trùng.", "<b>book(s, e)</b> books from s up to but <b>not including</b> e. Accept it only if it shares no moment with those accepted before. Ending at 5 and starting at 5 is no clash."], { q: 0, B: [] });
    push(0, [`Nhận ${num(ac)} trên ${num(nq)} lượt`, `${numE(ac)} of ${numE(nq)} accepted`], ["Các lượt được nhận nằm trên một hàng, không đè lên nhau.", "The accepted ones fit on one line without touching."], { q: 0, B: sm ? [...B] : [] });
    push(1, ["So với từng lượt đã nhận?", "Compare with every accepted one?"], [`Đúng, và ở đây chỉ ${num(look)} lần so. Nhưng n lượt thì cần cỡ <b>n²/2</b> lần, trong khi các lượt đã nhận <b>không bao giờ đè nhau</b>.`, `Correct, and here just ${numE(look)} comparison${es(look)}. But n bookings need about <b>n²/2</b>, although accepted ones <b>never overlap</b>.`], { q: 0, B: [] });
    push(2, ["Chỉ hai hàng xóm mới có thể trùng", "Only two neighbours can clash"], ["Sắp các lượt theo lúc bắt đầu thì lúc kết thúc cũng tăng dần. Nên lượt mới chỉ cần so với lượt <b>ngay bên trái</b> và lượt <b>ngay bên phải</b>; các lượt xa hơn càng không chạm tới.", "Sorted by start, the bookings are sorted by end as well. So the new one is compared only with the one <b>just to its left</b> and the one <b>just to its right</b>; those farther away cannot reach it."], { q: 0, B: [], lines: [0] });
    if (sm) S.forEach((t) => { const v = args[t.q]; push(2, t.w ? [`${F(v)}: từ chối`, `${FE(v)}: refused`] : [`${F(v)}: nhận`, `${FE(v)}: accepted`], t.w === 1 ? [`Hàng xóm trái ${F(t.L)} kết thúc ở ${t.L[1]}, <b>sau ${v[0]}</b>.`, `Its left neighbour ${FE(t.L)} ends at ${t.L[1]}, <b>after ${v[0]}</b>.`] : t.w === 2 ? [`${t.L ? "Bên trái ổn. " : ""}Hàng xóm phải ${F(t.R)} bắt đầu ở ${t.R[0]}, <b>trước ${v[1]}</b>.`, `${t.L ? "The left side is fine. " : ""}Its right neighbour ${FE(t.R)} starts at ${t.R[0]}, <b>before ${v[1]}</b>.`] : [`${t.L ? `Bên trái kết thúc ở ${t.L[1]}. ` : ""}${t.R ? `Bên phải bắt đầu ở ${t.R[0]}. ` : ""}${t.L || t.R ? "Không trùng." : "Chưa có ai."}`, `${t.L ? `The left one ends at ${t.L[1]}. ` : ""}${t.R ? `The right one starts at ${t.R[0]}. ` : ""}${t.L || t.R ? "No clash." : "Nobody is there yet."}`], { q: t.q, B: t.B, L: t.L, R: t.R, w: t.w, lines: t.w === 1 ? [1, 2, 3] : t.w === 2 ? [1, 2, 4] : [1, 2, 5] }); }); else push(2, ["Xét từng lượt", "Booking by booking"], [`${num(nq)} lượt.`, `${numE(nq)} bookings.`], { q: 0, B: [], lines: [1, 2, 3, 4, 5] });
    end([`Nhận <b>${num(ac)}</b> lượt, từ chối ${num(nq - ac)}.`, `<b>${numE(ac)}</b> accepted, ${numE(nq - ac)} refused.`], ["Tìm chỗ mất <b>O(log n)</b>, chèn vào mảng O(n), hoặc O(log n) với cây cân bằng.", "Finding the place takes <b>O(log n)</b>, inserting into an array O(n), or O(log n) with a balanced tree."], ["Các đoạn <b>không đè nhau</b> và đã sắp thì đoạn mới chỉ phải hỏi <b>hai hàng xóm</b>.", "Among sorted stretches that <b>do not overlap</b> a new one only asks <b>two neighbours</b>."], { q: 0, B: sm ? [...B] : [] });
    return { answer, steps, Q: sm ? nx : [], sm, ac, nq, answer };
  },

  draw(st, g, { Q, sm, ac, nq }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều lượt để vẽ)", "(too many bookings to draw)"]); else { const lo = Math.min(...Q.map((v) => v[0])), hi = Math.max(...Q.map((v) => v[1])), xa = 14, w = W - 28, X = (v) => xa + ((v - lo) / (hi - lo)) * w, sp = hi - lo, stp = [1, 2, 5, 10, 20, 50].find((s) => (s / sp) * w >= 26), t0 = y + 28, y1 = t0 + 30, y2 = t0 + 100; for (let v = Math.ceil(lo / stp) * stp; v <= hi; v += stp) { g.line("t" + v, X(v), t0 - 8, X(v), y2 + 22, { c: "line", w: 1 }); g.text("n" + v, X(v), t0 - 17, String(v), { size: 12, c: "soft" }); } const bar = (k, [a, b], cy, c, o) => { const wd = X(b) - X(a), lab = `${a}, ${b}`; g.box(k, (X(a) + X(b)) / 2, cy, wd - 2, 28, { t: wd > lab.length * 7 + 8 ? lab : "", size: 12.5, bold: true, r: 5, c, ...o }); }; const cur = st.q ? Q[st.q - 1] : null; if (cur) { bar("q" + cur.join("_") + "_" + st.q, cur, y1, st.w ? "red" : "g1", { fill: "tint", on: true, layer: 1 }); const nb = st.w === 1 ? st.L : st.w === 2 ? st.R : null; if (nb) { const a = Math.max(nb[0], cur[0]), b = Math.min(nb[1], cur[1]); g.box("ov", (X(a) + X(b)) / 2, (y1 + y2) / 2, X(b) - X(a), y2 - y1 - 34, { r: 3, c: "red", fill: "tint", edge: false, layer: 0 }); } } const same = (p, q) => p && q && p[0] === q[0]; st.B.forEach((b) => { const nl = same(b, st.L), nr = same(b, st.R), bad = (st.w === 1 && nl) || (st.w === 2 && nr); bar("b" + b[0], b, y2, bad ? "red" : nl || nr ? "g3" : "g0", { fill: "tint", on: nl || nr, layer: 1 }); }); g.line("ax", xa - 6, y2 + 22, W - 8, y2 + 22, { c: "soft", w: 2 }); y = y2 + 30; note("lg", cur ? ["trên: lượt mới, dưới: đã nhận, tím: hàng xóm", "above: new, below: accepted, purple: neighbours"] : ["hàng dưới: các lượt đã nhận", "bottom line: accepted bookings"], { size: 12, c: "soft" }); }
    if (st.done) ans([`nhận ${ac} trên ${nq}`, `${ac} of ${nq} accepted`]);
    g.text("floor", 0, y, "");
  },
};
