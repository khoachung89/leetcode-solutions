const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3179, Find the N-th Value After K Seconds. One second is one pass of running sums, and one array is enough because the left neighbor is already new. Every value is the one on its left plus the one above. Viewers play, pause, step or scrub, switch language, change speed and try random small n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 5] },
    ex1: { name: ["Chỉ có hai phần tử", "Only two elements"], input: [2, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 6), r(1, 6)];
  },
  code: [
    ["a = n số 1", "a = n ones"],
    ["lặp lại k lần          (mỗi lần là một giây):", "repeat k times          (once per second):"],
    ["    với i từ 1 tới n − 1:", "    for i from 1 to n − 1:"],
    ["        a[i] = a[i] + a[i − 1]          (lấy dư cho 10⁹ + 7)", "        a[i] = a[i] + a[i − 1]          (modulo 10⁹ + 7)"],
    ["trả về phần tử cuối của a", "return the last element of a"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007, sm = n <= 7 && k <= 7, a = Array(n).fill(1), H = [[...a]]; for (let t = 0; t < k; t++) { for (let i = 1; i < n; i++) a[i] = (a[i] + a[i - 1]) % M; if (sm) H.push([...a]); } const answer = a[n - 1];
    push(0, [`${num(n)} số 1, đợi ${num(k)} giây`, `${numE(n)} one${es(n)}, wait ${numE(k)} second${es(k)}`], ["Mỗi giây, mỗi số thành <b>tổng của nó và mọi số bên trái</b>. Tìm số cuối cùng.", "Each second every number becomes <b>itself plus all numbers on its left</b>. Find the last one."], { t: 0 });
    push(0, [`Số cuối là ${num(answer)}`, `The last one is ${numE(answer)}`], ["Đây là mảng sau từng giây.", "Here is the array after each second."], { t: sm ? k : 0, fin: true });
    push(1, ["Cộng lại từ đầu cho từng số?", "Add up from scratch each time?"], ["Mỗi giây tốn n² phép cộng, tổng cộng <b>O(k · n²)</b>.", "Each second costs n² additions, <b>O(k · n²)</b> in total."], { t: 0 });
    push(2, ["Mỗi giây là một lượt tổng dồn", "A second is one pass of running sums"], ["Đi từ trái sang: số bên trái <b>đã là số mới</b>, nên chỉ cần cộng nó với số cũ của mình.", "Going left to right, the left neighbor <b>is already new</b>, so just add it to your old value."], { t: 0, lines: [0] });
    if (sm) for (let t = 1; t <= k; t++) push(2, [`Sau giây ${t}: số cuối là ${num(H[t][n - 1])}`, `After second ${t}: the last is ${numE(H[t][n - 1])}`], n > 1 ? [`Bên trái cộng bên trên: ${num(H[t][n - 2])} + ${num(H[t - 1][n - 1])} = <b>${num(H[t][n - 1])}</b>.`, `Left plus above: ${numE(H[t][n - 2])} + ${numE(H[t - 1][n - 1])} = <b>${numE(H[t][n - 1])}</b>.`] : ["Chỉ có một số nên <b>không đổi</b>.", "A single number <b>never changes</b>."], { t, ar: true, lines: [1, 2, 3] }); else push(2, ["Lặp lại k lượt", "Repeat k passes"], ["Nhớ lấy dư sau mỗi phép cộng.", "Take the remainder after each addition."], { lines: [1, 2, 3] });
    end([`Số cuối sau ${num(k)} giây là <b>${num(answer)}</b>.`, `After ${numE(k)} second${es(k)} the last number is <b>${numE(answer)}</b>.`], ["k lượt, mỗi lượt n phép cộng: <b>O(n × k)</b>.", "k passes of n additions: <b>O(n × k)</b>."], ["Trái cộng trên là <b>tam giác Pascal</b>. Đáp án cũng bằng C(n + k − 1, k).", "Left plus above is <b>Pascal's triangle</b>. The answer is also C(n + k − 1, k)."], { t: sm ? k : 0, fin: true, lines: [4] });
    return { answer, steps, n, k, sm, H, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, k, sm, H, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const t = st.t || 0, sd = Array.from({ length: k + 1 }, (_, i) => (i ? (i <= t ? [`giây ${i}`, `sec ${i}`] : "") : ["đầu", "start"])); const X = table("t", H.map((w, i) => w.map((v) => (i <= t ? v : ""))), (v, i, j) => (i > t ? "-" : st.fin ? (i === k && j === n - 1 ? "g2#" : i === 0 ? "" : "g0") : st.ar && i === t ? (j === n - 1 ? "g2!" : n > 1 && j === n - 2 ? "g1!" : "g0") : st.ar && i === t - 1 && j === n - 1 && n > 1 ? "g3!" : i ? "g0-" : st.ar ? "-" : ""), { side: sd, sw: 48, max: 50, h: 30, size: 15 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
