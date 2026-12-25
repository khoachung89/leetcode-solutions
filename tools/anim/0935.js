const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 935, Knight Dialer. Where the knight goes next depends only on the key it stands on. So keep ten counters, one per key, and each new digit just adds up the counters of the keys it can come from. Viewers play, pause, step or scrub, switch language, change speed and try random lengths up to 40.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Dài 3.131", "Length 3,131"], input: [3131] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 40)];
  },
  code: [
    ["đếm[mỗi phím] = 1     (dãy dài 1)", "ways[each key] = 1     (length 1)"],
    ["lặp lại n − 1 lần:", "repeat n − 1 times:"],
    ["    với mỗi phím p:", "    for each key p:"],
    ["        mới[p] = tổng đếm[q] của các phím q nhảy được tới p", "        new[p] = sum of ways[q] over keys q that jump to p"],
    ["    đếm = mới     (lấy dư cho 10⁹ + 7)", "    ways = new     (mod 10⁹ + 7)"],
    ["trả về tổng của đếm", "return the sum of ways"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007, J = [[4, 6], [6, 8], [7, 9], [4, 8], [0, 3, 9], [], [0, 1, 7], [2, 6], [1, 3], [2, 4]], K = Math.min(n, 5), T = [Array(10).fill(1)]; let w = T[0], big = false; for (let i = 1; i < n; i++) { w = J.map((l) => { let s = 0; for (const q of l) s += w[q]; if (s >= MD) big = true; return s % MD; }); if (i < 5) T.push(w); } const sum = (a) => a.reduce((s, v) => s + v, 0), answer = sum(w) % MD; big = big || sum(w) >= MD; const fo = [0, 4, 6, 8, 0], md = big ? [" (lấy dư cho 10⁹ + 7)", " (mod 10⁹ + 7)"] : ["", ""];
    push(0, [`Quân mã bấm số ${num(n)} chữ số`, `A knight dials ${numE(n)} digit${es(n)}`], ["Mã đứng ở phím nào thì bấm phím đó, rồi nhảy theo <b>nước đi chữ L</b> sang phím tiếp. Bắt đầu ở phím nào cũng được. Có bao nhiêu dãy số khác nhau?", "The knight dials the key it stands on, then jumps in an <b>L shape</b> to the next. It may start anywhere. How many different numbers?"], { v: null, f: 1 });
    push(0, [`Có ${num(answer)} dãy`, `There are ${numE(answer)}`], [n === 1 ? "Mỗi phím một dãy." : `Phím 5 không nhảy đi đâu được nên không bao giờ được dùng${md[0]}.`, n === 1 ? "One for each key." : `Key 5 has nowhere to jump, so it is never used${md[1]}.`], { v: null });
    push(1, ["Đi thử mọi đường?", "Walk every path?"], ["Mỗi phím có 2 hoặc 3 nước đi, nên số đường <b>hơn gấp đôi sau mỗi bước</b>. Dài 50 là đã không đếm xuể.", "Each key has 2 or 3 jumps, so the paths <b>more than double at every step</b>. At length 50 it is already hopeless."], { v: null, f: 4 });
    push(2, ["Chỉ cần biết đang đứng ở đâu", "Only the current key matters"], ["Đi tiếp thế nào <b>không tùy đường đã qua</b>. Vậy chỉ giữ 10 con số: có bao nhiêu dãy <b>kết thúc ở mỗi phím</b>. Dài 1 thì mỗi phím có 1 dãy.", "What comes next <b>does not depend on the way so far</b>. Keep just 10 numbers: how many <b>end at each key</b>. For length 1 each key has 1."], { v: T[0], L: 1, s: 10, lines: [0] });
    for (let i = 1; i < K; i++) { const p = fo[i], q = J[p]; push(2, [`Dài ${i + 1}: ${num(sum(T[i]))} dãy`, `Length ${i + 1}: ${numE(sum(T[i]))}`], [`Ví dụ phím ${p}: nhảy tới được từ ${q.join(", ")}, nên có ${q.map((x) => T[i - 1][x]).join(" + ")} = <b>${T[i][p]}</b>.`, `Take key ${p}: it is reached from ${q.join(", ")}, so ${q.map((x) => T[i - 1][x]).join(" + ")} = <b>${T[i][p]}</b>.`], { v: T[i], f: p, L: i + 1, s: sum(T[i]), lines: [1, 2, 3, 4] }); }
    if (n > K) push(2, [`Làm tiếp tới dài ${num(n)}`, `Go on to length ${numE(n)}`], [`Mỗi bước chỉ khoảng 20 phép cộng${big ? ", luôn lấy dư cho 10⁹ + 7" : ""}.`, `Each step is about 20 additions${big ? ", always mod 10⁹ + 7" : ""}.`], { v: T[K - 1], L: K, s: sum(T[K - 1]), lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> dãy${md[0]}.`, `There are <b>${numE(answer)}</b>${md[1]}.`], ["10 con số cho mỗi độ dài: <b>O(n)</b>, nhớ O(1).", "10 numbers per length: <b>O(n)</b>, O(1) memory."], ["Hỏi: để đi tiếp, <b>cần nhớ gì</b> về quá khứ? Chỉ giữ đúng chừng đó.", "Ask: to go on, <b>what must I remember</b> of the past? Keep just that."], n <= 5 ? { v: T[n - 1] } : { v: null });
    return { answer, steps, J, n, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { J, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const P = [[1, 3], [0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], kw = 74, kh = 52, X = (d) => W / 2 + (P[d][0] - 1) * (kw + 10), y0 = y + kh / 2 + 4, Y = (d) => y0 + P[d][1] * (kh + 8), f = st.f, src = f == null ? [] : J[f]; for (let d = 0; d < 10; d++) { const hot = d === f, s = src.includes(d); g.box("k" + d, X(d), Y(d), kw, kh, { r: 9, c: hot ? "g2" : s ? "g1" : d === 5 && n > 1 && st.v && st.L > 1 ? "line" : "g0", fill: hot || s ? "tint" : "pane", on: hot || s, layer: 1 }); g.text("d" + d, X(d), Y(d) - (st.v ? 11 : 0), String(d), { size: 17, bold: true, c: "ink" }); if (st.v) g.text("v" + d, X(d), Y(d) + 13, String(st.v[d]), { size: 14, bold: true, c: hot ? "g2" : "soft" }); } src.forEach((q) => { const a = st.v || true, [p, z] = st.v ? [q, f] : [f, q], dx = X(z) - X(p), dy = Y(z) - Y(p), L = Math.hypot(dx, dy); g.line("a" + q, X(p) + (dx / L) * 27, Y(p) + (dy / L) * 27, X(z) - (dx / L) * 31, Y(z) - (dy / L) * 31, { c: "g1", w: 3, arrow: true, layer: 2 }); }); y = Y(0) + kh / 2 + 12; if (st.L) note("s", [`dài ${st.L}, tổng ${st.s}`, `length ${st.L}, total ${st.s}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans([`${out} dãy`, `${outE} numbers`]);
    g.text("floor", 0, y, "");
  },
};
