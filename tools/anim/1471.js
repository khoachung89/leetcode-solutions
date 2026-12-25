const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1471, The k Strongest Values in an Array. After sorting, distance to the median only grows toward the two ends. So the strongest value left is always at one end: compare both ends and take the farther one, the right one on a tie. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 3, 1, 6, 7, 4, 8], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], 2] },
    ex1: { name: ["Lấy gần hết", "Take nearly all"], input: [[6, 7, 11, 7, 6, 8], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(-5, 15)), r(1, n)];
  },
  code: [
    ["sắp xếp tăng dần,     m = a[(n − 1) / 2 làm tròn xuống]", "sort,     m = a[(n − 1) / 2 rounded down]"],
    ["i = 0,     j = n − 1", "i = 0,     j = n − 1"],
    ["lặp k lần:", "k times:"],
    ["    m − a[i] > a[j] − m:     lấy a[i],     i + 1", "    m − a[i] > a[j] − m:     take a[i],     i + 1"],
    ["    ngược lại:     lấy a[j],     j − 1          (bằng nhau cũng lấy bên phải)", "    otherwise:     take a[j],     j − 1          (also on a tie)"],
    ["trả về các số đã lấy", "return the numbers taken"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, o = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), V = o.map((i) => A[i]), mi = (n - 1) >> 1, m = V[mi], T = [], answer = [], sm = n <= 9 && A.every((v) => Math.abs(v) <= 99), S = (v) => String(v).replace("-", "−"); let i = 0, j = n - 1; const D = V.map((v) => Math.abs(v - m)); while (answer.length < k) { const a = m - V[i], b = V[j] - m, lf = a > b, p = lf ? i : j; answer.push(V[p]); if (sm) T.push({ i, j, a, b, lf, p, tie: a === b && i !== j, one: i === j }); if (lf) i++; else j--; } const big = V.slice(n - k).join(), srt = [...answer].sort((a, b) => a - b).join(), id = A.map((_, q) => q), txt = sm ? answer.map(S).join(", ") : "";
    push(0, [`${num(k)} giá trị mạnh nhất`, `The ${numE(k)} strongest value${es(k)}`], ["m là số đứng giữa khi xếp tăng dần. Số nào <b>cách m xa hơn</b> thì mạnh hơn; xa bằng nhau thì số lớn hơn mạnh hơn.", "m is the middle number once sorted. The one <b>farther from m</b> is stronger; at equal distance the larger one is."], { o: id });
    push(0, sm ? [`Là ${txt}`, `They are ${txt}`] : [`Đủ ${num(k)} số`, `All ${numE(k)} found`], [`Số đứng giữa là m = ${num(m)}. Thứ tự trả về không quan trọng.`, `The middle number is m = ${numE(m)}. The order returned does not matter.`], { o, w: mi, got: k });
    push(1, ["Lấy các số lớn nhất?", "Take the largest ones?"], big !== srt && sm ? [`Các số lớn nhất là ${V.slice(n - k).map(S).join(", ")}. Nhưng số <b>rất nhỏ</b> cũng cách m rất xa, nên cũng mạnh.`, `The largest are ${V.slice(n - k).map(S).join(", ")}. But a <b>very small</b> number is far from m too, so it is strong as well.`] : ["Số <b>rất nhỏ</b> cũng cách m rất xa, nên cũng mạnh.", "A <b>very small</b> number is far from m too, so it is strong as well."], { o: id });
    push(2, ["Càng ra hai đầu càng mạnh", "Stronger toward both ends"], ["Xếp tăng dần rồi thì <b>khoảng cách tới m</b> (cột bên dưới) lớn dần về hai đầu. Số mạnh nhất còn lại luôn ở <b>một trong hai đầu</b>.", "Once sorted, the <b>distance to m</b> (bars below) grows toward the ends. The strongest left is always at <b>one of the two ends</b>."], { o, w: mi, got: 0, lines: [0, 1] });
    if (sm) T.forEach((t, z) => push(2, t.one ? [`Còn mỗi ${S(V[t.p])}: lấy`, `Only ${S(V[t.p])} is left: take it`] : [`${t.a} và ${t.b}: lấy ${S(V[t.p])}`, `${t.a} against ${t.b}: take ${S(V[t.p])}`], t.one ? ["Hết các số khác rồi.", "No others remain."] : t.tie ? ["Hai đầu xa bằng nhau, lấy <b>bên phải</b> vì số đó không nhỏ hơn.", "Both ends are equally far, take the <b>right one</b> as it is not smaller."] : [`Đầu ${t.lf ? "trái" : "phải"} xa m hơn.`, `The ${t.lf ? "left" : "right"} end is farther from m.`], { o, w: mi, got: z + 1, i: t.i, j: t.j, p: t.p, lines: [2, t.lf ? 3 : 4] })); else push(2, ["Hai con trỏ từ hai đầu", "Two pointers from the ends"], ["Mỗi lần lấy một số ở đầu xa m hơn.", "Each time take the end that is farther from m."], { o, w: mi, got: 0, lines: [2, 3, 4] });
    end([sm ? `<b>${txt}</b>` : `Đủ ${num(k)} số.`, sm ? `<b>${txt}</b>` : `All ${numE(k)}.`], ["Sắp xếp: <b>O(n log n)</b>. Phần chọn chỉ O(k).", "Sorting: <b>O(n log n)</b>. Picking is only O(k)."], ["Trên dãy đã sắp, \"xa một điểm nhất\" luôn nằm ở <b>hai đầu</b>: dùng hai con trỏ.", "In a sorted list, \"farthest from a point\" is always at the <b>ends</b>: use two pointers."], { o, w: mi, got: k, lines: [5] });
    return { answer, steps, A: sm ? A : [], D: sm ? D : [], P: T.map((t) => t.p), n, sm, txt: txt && txt.length < 36 ? txt : "✓", answer };
  },

  draw(st, g, { A, D, P, n, sm, txt }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const S = (v) => String(v).replace("-", "−"), u = Math.min(46, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (p) => x0 + (p + 0.5) * u, y0 = y + 42, mx = Math.max(1, ...D), H = 66, tk = new Set(P.slice(0, st.got || 0)), y1 = y0 + 26; if (st.w != null) g.text("mm", X(st.w), y0 - 30, "m", { size: 15, bold: true, c: "g3" }); st.o.forEach((i, p) => { const t = st.w != null && tk.has(p), cur = st.p === p, md = st.w === p; g.box("a" + i, X(p), y0, u - 7, 36, { t: S(A[i]), size: 16.5, bold: true, r: 7, c: t ? "g2" : md ? "g3" : st.w == null ? "g0" : "line", fill: t || md || st.w == null ? "tint" : "pane", on: cur || (st.p != null && (p === st.i || p === st.j)) }); if (st.w != null) { const h = 6 + (D[p] / mx) * (H - 6); g.box("d" + p, X(p), y1 + h / 2, u - 14, h, { t: "", r: 4, c: t ? "g2" : "g0", fill: "tint", on: cur }); g.text("t" + p, X(p), y1 + h + 10, String(D[p]), { size: 13.5, bold: cur, c: t ? "g2" : "soft" }); } }); y = st.w != null ? y1 + H + 20 : y0 + 26; if (st.w != null) note("lg", ["cột bên dưới: cách m bao xa", "bars below: distance from m"], { size: 13 }); }
    if (st.done) ans(txt);
    g.text("floor", 0, y, "");
  },
};
