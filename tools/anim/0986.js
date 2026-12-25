const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 986, Interval List Intersections. Walk both sorted lists side by side. Two intervals overlap from the later start to the earlier end; then drop the one that ends first, since it can meet nobody else. Viewers play, pause, step or scrub, switch language, change speed and try random two short lists of intervals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 3], [5, 10], [12, 14]], [[2, 6], [8, 9], [10, 13]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 2], [5, 10], [13, 23], [24, 25]], [[1, 5], [8, 12], [15, 24], [25, 26]]] },
    ex1: { name: ["Không giao nhau", "No overlap"], input: [[[1, 2], [7, 8]], [[3, 6]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = (k) => { const o = []; let p = r(0, 2); for (let i = 0; i < k; i++) { const e = p + r(1, 5); o.push([p, e]); p = e + r(1, 3); } return o; }; const a = r(0, 4); return [f(a), f(a ? r(0, 4) : r(1, 4))];
  },
  code: [
    ["i = 0,     j = 0", "i = 0,     j = 0"],
    ["trong khi cả hai danh sách còn đoạn:", "while both lists have intervals left:"],
    ["    đầu = điểm đầu muộn hơn,     cuối = điểm cuối sớm hơn", "    lo = the later start,     hi = the earlier end"],
    ["    đầu ≤ cuối:     ghi lại phần giao [đầu, cuối]", "    lo ≤ hi:     record the overlap [lo, hi]"],
    ["    đoạn nào kết thúc trước thì bỏ,     sang đoạn kế tiếp của danh sách đó", "    drop the one that ends first,     go to the next interval of its list"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = B.length, answer = [], S = []; let i = 0, j = 0; while (i < n && j < m) { const lo = Math.max(A[i][0], B[j][0]), hi = Math.min(A[i][1], B[j][1]), ok = lo <= hi; if (ok) answer.push([lo, hi]); const da = A[i][1] < B[j][1]; if (n + m <= 14) S.push({ i, j, lo, hi, ok, da, c: answer.length }); if (da) i++; else j++; } const mx = Math.max(0, ...A.map((q) => q[1]), ...B.map((q) => q[1])), sm = n <= 6 && m <= 6 && mx <= 30, f = (q) => `[${num(q[0])}, ${num(q[1])}]`, fe = (q) => `[${numE(q[0])}, ${numE(q[1])}]`, ls = (h) => answer.map(h).join(", ");
    push(0, ["Phần chung của hai danh sách đoạn", "Where two lists of intervals overlap"], ["Mỗi danh sách đã xếp theo thứ tự và các đoạn trong đó không chạm nhau. Tìm <b>mọi phần giao</b> giữa hai bên, kể cả khi chỉ chung một điểm.", "Each list is in order and its own intervals do not touch. Find <b>every overlap</b> between the two, even of a single point."], { c: 0 });
    push(0, [`${num(answer.length)} phần giao`, `${numE(answer.length)} overlap${es(answer.length)}`], [answer.length ? (answer.length <= 7 ? `${ls(f)}.` : "Xem các bước sau.") : "Không đoạn nào chạm nhau.", answer.length ? (answer.length <= 7 ? `${ls(fe)}.` : "See the next steps.") : "No intervals touch."], { c: answer.length });
    push(1, ["So mọi cặp đoạn?", "Compare every pair?"], [`${num(n)} × ${num(m)} = ${num(n * m)} cặp. Đúng, nhưng 1.000 đoạn mỗi bên là <b>một triệu</b> cặp, mà hầu hết ở xa nhau.`, `${numE(n)} × ${numE(m)} = ${numE(n * m)} pair${es(n * m)}. Correct, but 1,000 on each side make <b>a million</b>, most of them far apart.`], { c: 0 });
    push(2, ["Đi song song, bỏ đoạn kết thúc trước", "Walk side by side, drop the first to end"], ["Đoạn kết thúc trước <b>không thể gặp ai nữa</b>: các đoạn sau bên kia đều bắt đầu muộn hơn. Đoạn kết thúc sau thì còn có thể gặp tiếp.", "The one that ends first <b>can meet nobody else</b>: later intervals on the other side start even later. The other one may still meet more."], { c: 0, lines: [0] });
    if (!S.length) push(2, ["Một danh sách rỗng", "One list is empty"], [n && m ? "Có quá nhiều đoạn để vẽ từng bước." : "Không có gì để giao.", n && m ? "Too many to draw step by step." : "There is nothing to overlap with."], { c: 0, lines: [1] }); else if (sm) S.forEach((s) => push(2, s.ok ? [`${f(A[s.i])} và ${f(B[s.j])}: chung ${f([s.lo, s.hi])}`, `${fe(A[s.i])} and ${fe(B[s.j])}: share ${fe([s.lo, s.hi])}`] : [`${f(A[s.i])} và ${f(B[s.j])}: không chạm`, `${fe(A[s.i])} and ${fe(B[s.j])}: do not touch`], [`Đầu muộn hơn là ${s.lo}, cuối sớm hơn là ${s.hi}. Bỏ đoạn của danh sách <b>${s.da ? "trên" : "dưới"}</b>${A[s.i][1] === B[s.j][1] ? " (cùng kết thúc, bỏ đoạn nào cũng được)" : " vì nó kết thúc trước"}.`, `The later start is ${s.lo}, the earlier end ${s.hi}. Drop the one from the <b>${s.da ? "upper" : "lower"}</b> list${A[s.i][1] === B[s.j][1] ? " (both end together, either will do)" : ", which ends first"}.`], { i: s.i, j: s.j, c: s.c, ok: s.ok, da: s.da, lines: s.ok ? [2, 3, 4] : [2, 4] })); else push(2, ["Đi hết hai danh sách", "Walk both lists"], [`${num(n + m)} đoạn.`, `${numE(n + m)} intervals.`], { c: 0, lines: [1, 2, 3, 4] });
    end([answer.length ? (answer.length <= 7 ? `<b>${ls(f)}</b>` : `<b>${num(answer.length)}</b> phần giao.`) : "Không có phần giao nào: <b>[]</b>.", answer.length ? (answer.length <= 7 ? `<b>${ls(fe)}</b>` : `<b>${numE(answer.length)}</b> overlaps.`) : "No overlap: <b>[]</b>."], ["Mỗi bước bỏ một đoạn: <b>O(n + m)</b>.", "Each step drops one interval: <b>O(n + m)</b>."], ["Hai danh sách đã sắp xếp? <b>Hai con trỏ</b>, và hỏi: cái nào chắc chắn không cần nữa?", "Two sorted lists? <b>Two pointers</b>, and ask: which one is surely done?"], { c: answer.length });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], mx, sm, answer };
  },

  draw(st, g, { A, B, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(các đoạn quá dài để vẽ)", "(intervals too long to draw)"]); else { const u = (W - 40) / Math.max(1, mx), X = (t) => 20 + t * u, sp = mx > 14 ? (mx > 24 ? 4 : 2) : 1, ys = [y + 16, y + 48, y + 88], bar = (k, q, cy, o) => { const w = (q[1] - q[0]) * u; g.box(k, X(q[0]) + w / 2, cy, Math.max(8, w), o.h || 20, { r: Math.min(5, Math.max(8, w) / 2), ...o }); }; if (st.i != null) { const lo = Math.max(A[st.i][0], B[st.j][0]), hi = Math.min(A[st.i][1], B[st.j][1]); [lo, hi].forEach((t, k) => g.line("v" + k, X(t), ys[0] - 12, X(t), ys[2] + 14, { c: st.ok ? "g2" : "red", w: 1.8, dash: true, layer: 0 })); } A.forEach((q, i) => { const cu = st.i === i, old = st.i != null && i < st.i; bar("a" + i, q, ys[0], { c: old ? "line" : "g0", fill: old ? "pane" : "tint", on: cu }); }); B.forEach((q, i) => { const cu = st.j === i, old = st.j != null && i < st.j; bar("b" + i, q, ys[1], { c: old ? "line" : "g1", fill: old ? "pane" : "tint", on: cu }); }); g.line("ax", X(0), ys[2], X(mx), ys[2], { c: "line", w: 1.5 }); answer.slice(0, st.c).forEach((q, i) => bar("c" + i, q, ys[2], { c: "g2", fill: "solid", on: st.ok && i === st.c - 1, h: 18 })); for (let t = 0; t <= mx; t += sp) g.text("t" + t, X(t), ys[2] + 22, String(t), { size: 12, c: "soft" }); y = ys[2] + 36; if (!st.done) note("lg", ["dưới cùng: các phần giao", "bottom: the overlaps"], { size: 12.5, c: "g2" }); }
    if (st.done) ans([`${answer.length} phần giao`, `${answer.length} overlap${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
