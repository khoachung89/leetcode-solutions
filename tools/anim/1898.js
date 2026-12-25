const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1898, Maximum Number of Removable Characters. Removing more letters can only do harm, so the answers for k go yes, yes, no, no. Halve the range of k and test each choice with one left-to-right scan. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and removal orders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcacbcab", "acb", [3, 1, 5, 0, 4, 2, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcacb", "ab", [3, 1, 0]] },
    ex1: { name: ["Không xoá được chữ nào", "Nothing can go"], input: ["abcab", "abc", [0, 1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 9), s = arr(n, () => "abc"[r(0, 2)]).join(""), K = r(1, Math.min(3, n)), id = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5), p = id.slice(0, K).sort((a, b) => a - b).map((i) => s[i]).join(""), z = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5); return [s, p, z.slice(0, r(0, n - 1))];
  },
  code: [
    ["xoáLúc[i] = thứ tự vị trí i bị xoá          (không bị xoá thì ∞)", "removedAt[i] = when position i is removed          (∞ if never)"],
    ["trên đoạn k từ 0 đến độ dài danh sách:", "over k from 0 to the length of the list:"],
    ["    thử k ở giữa:     bỏ các vị trí có xoáLúc < k", "    test the middle k:     ignore positions with removedAt < k"],
    ["    quét s, lần lượt tìm từng chữ của p", "    scan s, looking for the letters of p in turn"],
    ["    còn đủ p:     k này được, thử lớn hơn;     thiếu:     thử nhỏ hơn", "    all of p found:     k works, try larger;     otherwise:     smaller"],
    ["trả về k lớn nhất còn được", "return the largest k that works"],
  ],

  record([s, p, Z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = Z.length, at = Array(n).fill(m); Z.forEach((x, i) => { at[x] = i; }); const tst = (k) => { const M = []; for (let i = 0; i < n; i++) if (at[i] >= k && M.length < p.length && s[i] === p[M.length]) M.push(i); return M; }; let lo = 0, hi = m; const T = [], kn = {}; while (lo < hi) { const c = (lo + hi + 1) >> 1, M = tst(c), ok = M.length === p.length; kn[c] = ok ? 1 : 0; const z = { c, M, ok, lo, hi }; if (ok) lo = c; else hi = c - 1; z.a = lo; z.b = hi; z.kn = { ...kn }; T.push(z); } const answer = lo, sm = n <= 12, fm = sm ? tst(answer) : [];
    push(0, ["Xoá được nhiều nhất mấy chữ?", "How many letters can go?"], [`Xoá các chữ theo <b>đúng thứ tự đã cho</b> (số nhỏ ở dưới). Sau khi xoá k chữ đầu, vẫn phải lấy được <b>${p.length <= 14 ? `“${p}”` : "p"}</b> theo thứ tự.`, `Letters are removed in <b>the given order</b> (small numbers below). After the first k, <b>${p.length <= 14 ? `“${p}”` : "p"}</b> must still be found in order.`], { k: 0 });
    push(0, [`Nhiều nhất ${num(answer)} chữ`, `At most ${numE(answer)} letter${es(answer)}`], answer < m ? ["Xoá thêm chữ nữa là hỏng.", "One more removal breaks it."] : ["Xoá cả danh sách vẫn được.", "The whole list can go."], { k: answer, M: fm });
    push(1, ["Thử k = 1, 2, 3, …?", "Try k = 1, 2, 3, …?"], ["Mỗi lần thử phải quét cả chuỗi. Với 10⁵ chữ và 10⁵ giá trị k là <b>10¹⁰</b> bước.", "Each try scans the whole string. With 10⁵ letters and 10⁵ values of k that is <b>10¹⁰</b> steps."], { k: 0 });
    push(2, ["Xoá thêm thì chỉ có hại", "Removing more only hurts"], ["Đã hỏng ở k thì hỏng ở mọi số lớn hơn. Kết quả luôn là <b>được, được, …, hỏng, hỏng</b>: tìm chỗ chuyển bằng cách chia đôi.", "If k fails, every larger k fails. The results always read <b>yes, yes, …, no, no</b>: find the switch by halving."], { k: 0, a: 0, b: m, kn: {}, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`k = ${t.c}: còn được`, `k = ${t.c}: still fine`] : [`k = ${t.c}: hỏng`, `k = ${t.c}: broken`], t.ok ? [`Vẫn tìm đủ “${p}”. Thử k lớn hơn.`, `“${p}” is still there. Try a larger k.`] : [`Chỉ khớp được ${t.M.length} trong ${p.length} chữ. Thử k nhỏ hơn.`, `Only ${t.M.length} of ${p.length} letter${es(p.length)} matched. Try a smaller k.`], { k: t.c, M: t.M, ok: t.ok, c: t.c, a: t.a, b: t.b, kn: t.kn, lines: [2, 3, 4] })); else push(2, ["Chia đôi khoảng k", "Halve the range of k"], [`Chỉ cần ${T.length} lần thử.`, `Just ${T.length} tries.`], { k: 0, lines: [2, 3, 4] });
    end([`Xoá được nhiều nhất <b>${num(answer)}</b> chữ.`, `At most <b>${numE(answer)}</b> letter${es(answer)} can be removed.`], ["Mỗi lần thử quét chuỗi một lượt: <b>O(n · log r)</b>, với r là độ dài danh sách.", "One scan per try: <b>O(n · log r)</b>, with r the length of the list."], ["Kết quả dạng “được… rồi hỏng…”? <b>Chia đôi trên đáp án</b>.", "Results like “yes… then no…”? <b>Binary search on the answer</b>."], { k: answer, M: fm, a: answer, b: answer, kn, lines: [5] });
    return { answer, steps, s: sm ? s : "", p: p.slice(0, 12), at: sm ? at : [], n, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, p, at, n, m, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(38, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, MM = st.M || [], pu = 27; g.text("pl", W / 2 - (p.length * pu) / 2 - 18, y + 18, "p", { size: 15, bold: true, c: "g3" }); [...p].forEach((c, i) => g.box("p" + i, W / 2 + (i - (p.length - 1) / 2) * pu, y + 18, pu - 4, 27, { t: c, size: 16, bold: true, r: 5, c: i < MM.length ? "g2" : st.M ? "red" : "g3", fill: "tint" })); const ys = y + 74; [...s].forEach((c, i) => { const gone = at[i] < st.k, q = MM.indexOf(i); g.box("s" + i, X(i), ys, u - 5, 36, { t: c, size: Math.min(18, u - 6), bold: !gone, r: 6, c: gone ? "line" : q >= 0 ? "g2" : "g0", fill: gone ? "pane" : q >= 0 ? "tint" : "pane", on: q >= 0, dash: gone, dim: gone }); g.text("a" + i, X(i), ys + 28, at[i] < m ? String(at[i] + 1) : "–", { size: 13, bold: at[i] < st.k, c: gone ? "red" : "soft" }); }); y = ys + 46; if (st.kn) { const v = Math.min(38, (W - 40) / (m + 1)), Q = (k) => W / 2 + 10 + (k - m / 2) * v, yk = y + 16; g.text("kl", Q(0) - v / 2 - 10, yk, "k", { size: 15, bold: true, c: "soft" }); for (let k = 0; k <= m; k++) { const t = k in st.kn ? st.kn[k] : k === 0 ? 1 : null, inn = k >= st.a && k <= st.b, now = st.c === k; g.box("k" + k, Q(k), yk, v - 4, 30, { t: String(k), size: 15, bold: inn || t != null, r: 6, c: now ? (st.ok ? "g2" : "red") : k < st.a ? "g2" : k > st.b ? "red" : t === 1 ? "g2" : "g0", fill: now ? "solid" : k < st.a || k > st.b || t === 1 ? "tint" : "pane", on: now }); } y = yk + 24; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
