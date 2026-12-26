const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1512, Number of Good Pairs. A number pairs with every equal number before it. Counting how many were seen so far gives those pairs at once. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 8 numbers from 1 to 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 1, 1, 3]] },
    ex1: { name: ["Bốn số giống nhau", "Four equal numbers"], input: [[1, 1, 1, 1]] },
    ex2: { name: ["Không có cặp nào", "No pair"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 3))];
  },
  code: [
    "seen, pairs = {}, 0",
    "for x in nums:",
    "    c = seen.get(x, 0)",
    "    pairs += c             # one pair with each earlier x",
    "    seen[x] = c + 1",
    "return pairs",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 9, cnt = {}, S = []; let p = 0; A.forEach((x, j) => { const c = cnt[x] || 0; p += c; cnt[x] = c + 1; S.push({ j, c, p, cnt: { ...cnt } }); });
    const answer = p; { let q = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) q += A[i] === A[j]; if (q !== answer) throw new Error("differs from trying every pair"); }
    const V = [...new Set(A)].sort((a, b) => a - b), link = V.reduce((a, v) => a + cnt[v] - 1, 0), bad = link !== answer, top = V.reduce((a, v) => (cnt[v] > cnt[a] ? v : a), V[0]), k = cnt[top];
    push(0, ["Có bao nhiêu cặp số bằng nhau?", "How many equal pairs are there?"], ["Đếm số cặp vị trí <b>i &lt; j</b> có hai số bằng nhau.", "Count the pairs of places <b>i &lt; j</b> that hold equal numbers."]);
    push(0, [`Có ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], answer ? ["Mỗi cung nối một cặp.", "Each arc joins one pair."] : ["Mọi số đều khác nhau.", "All numbers are different."], { arcs: "all" });
    push(1, ["Mỗi số chỉ ghép với số giống nó gần nhất?", "Pair each number with the nearest equal one?"], bad ? [`Chỉ được <b>${num(link)}</b> cặp. Số ${num(top)} có ${num(k)} lần, nên phải có ${num(k * (k - 1) / 2)} cặp, không phải ${num(k - 1)}.`, `That finds only <b>${numE(link)}</b>. The number ${numE(top)} appears ${numE(k)} times, which makes ${numE(k * (k - 1) / 2)} pairs, not ${numE(k - 1)}.`] : ["Ở đây không sao, nhưng ba số 1 tạo ra <b>3</b> cặp chứ không phải 2. Còn thử mọi cặp thì O(n²).", "It does no harm here, but three 1s make <b>3</b> pairs, not 2. Trying every pair is O(n²)."], bad ? { arcs: "near" } : {});
    push(1, ["Đã gặp bao nhiêu số giống nó?", "How many equal ones came before?"], ["Gặp x thì nó ghép được với <b>mọi</b> số x đứng trước. Chỉ cần nhớ đã gặp x <b>mấy lần</b>.", "A new x pairs with <b>every</b> x before it. So just remember <b>how often</b> x was seen."]);
    if (toy) S.forEach((e) => push(2, e.c ? [`${num(A[e.j])} đã gặp ${num(e.c)} lần: thêm ${num(e.c)} cặp`, `${numE(A[e.j])} was seen ${e.c === 1 ? "once" : numE(e.c) + " times"}: ${numE(e.c)} more`] : [`${num(A[e.j])} gặp lần đầu`, `${numE(A[e.j])} is new`], [`Tổng: <b>${num(e.p)}</b> cặp. Giờ ${num(A[e.j])} đã gặp ${num(e.c + 1)} lần.`, `Total: <b>${numE(e.p)}</b>. Now ${numE(A[e.j])} has been seen ${e.c ? numE(e.c + 1) + " times" : "once"}.`], { ...e, arcs: "now", lines: [1, 2, 3, 4] }));
    else push(2, ["Đi qua từng số", "Go through the numbers"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b> cặp.`, `<b>${numE(answer)}</b> pair${es(answer)}.`], ["Mỗi số tra bảng một lần: <b>O(n)</b>.", "One lookup per number: <b>O(n)</b>."], ["Đếm cặp? Cố định <b>phần tử đứng sau</b>, hỏi bảng đếm có bao nhiêu phần tử hợp với nó ở trước. Bài 1 và 560 cũng vậy.", "Counting pairs? Fix the <b>later element</b> and ask a table how many earlier ones match. Problems 1 and 560 do the same."], { arcs: "all", cnt, p });
    return { answer, steps, A, V, n, toy };
  },

  draw(st, g, { A, V, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const P = []; for (let j = 0; j < n; j++) for (let i = 0; i < j; i++) if (A[i] === A[j] && (st.arcs === "all" || (st.arcs === "now" && j === st.j) || (st.arcs === "near" && !A.slice(i + 1, j).includes(A[i])))) P.push([i, j]);
      const col = ["g0", "g4", "g3", "g2"], K = (v) => col[V.indexOf(v) % 4]; y += 78;
      const R = cells("a", A, (v, i) => (i === st.j ? "g1#" : st.arcs === "now" && i > st.j ? "line" : K(v)), { h: 38, max: 50 });
      P.forEach(([i, j]) => g.line("p" + i + "-" + j, R.X(i) + 3, R.y - 24, R.X(j) - 3, R.y - 24, { c: st.arcs === "near" ? "red" : st.arcs === "now" ? "g1" : K(A[i]), w: 2.2, bend: 8 + 52 * (j - i) / Math.max(4, n - 1) }));
      y += 8;
      if (st.cnt) { note("hc", ["đã gặp mấy lần", "times seen"], { size: 13 }); const c = Math.min(50, (W - 10) / V.length); V.forEach((v, i) => { const x = W / 2 + (i - (V.length - 1) / 2) * c; g.text("v" + i, x, y + 8, v, { size: 14, bold: true, c: K(v) }); g.box("c" + i, x, y + 33, c - 8, 30, { t: st.cnt[v] || 0, size: 16, bold: true, r: 6, ...look(st.j !== undefined && A[st.j] === v ? "g1#" : K(v)) }); }); y += 56; if (!st.done) note("p", [`số cặp: ${st.p}`, `pairs: ${st.p}`], { size: 15, bold: true, c: "g2" }); } else y += 78;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
