const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1823, Find the Winner of the Circular Game. After one person leaves, the rest play the same game from a shifted start. So the winner's place in a game of i people comes from the game of i − 1 by adding k around the circle. Viewers play, pause, step or scrub, switch language, change speed and try random people and step.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 2] },
    ex1: { name: ["Loại từng người một", "Remove one after another"], input: [6, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10); return [n, r(1, n)];
  },
  code: [
    ["w = 0          (ván 1 người, đánh số từ 0)", "w = 0          (game of 1 person, counted from 0)"],
    ["với i = 2, 3, …, n:", "for i = 2, 3, …, n:"],
    ["    w = (w + k) mod i", "w = (w + k) mod i"],
    ["trả về w + 1", "return w + 1"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 10; let w = 0; const J = [0, 0]; for (let i = 2; i <= n; i++) { w = (w + k) % i; J.push(w); } const answer = w + 1; const out = []; let left = Array.from({ length: n }, (_, i) => i + 1), p = 0; const ev = []; if (sm) while (left.length > 1) { p = (p + k - 1) % left.length; ev.push({ x: left[p], cnt: Array.from({ length: Math.min(k, 99) }, (_, q) => left[(((p - k + 1 + q) % left.length) + left.length * k) % left.length]) }); left.splice(p, 1); } const gone = (q) => ev.slice(0, q).map((e) => e.x);
    push(0, ["Ai còn lại cuối cùng?", "Who is the last one left?"], [`${num(n)} người ngồi vòng tròn. Đếm <b>${num(k)}</b> người tính cả người bắt đầu, người cuối bị loại, rồi đếm tiếp từ người kế.`, `${numE(n)} ${n === 1 ? "person sits" : "people sit"} in a circle. Count <b>${numE(k)}</b>, starter included; the last one counted leaves, and counting goes on from the next.`], { gone: [], mode: "p" });
    push(0, [`Người ${num(answer)} thắng`, `Person ${numE(answer)} wins`], sm && n > 1 ? [`Thứ tự bị loại: ${gone(n).join(", ")}.`, `Leaving order: ${gone(n).join(", ")}.`] : ["Đây là người còn lại cuối cùng.", "This is the last one left."], { gone: gone(n), mode: "p", win: true });
    if (n > 1) { if (sm) ev.slice(0, 2).forEach((e, q) => push(1, [`Đếm thật: loại người ${e.x}`, `Really counting: ${e.x} leaves`], [q ? "Cứ thế tới khi còn một người. Mỗi lượt đi lại một vòng: <b>O(n · k)</b>." : `Đếm ${e.cnt.join(", ")}. Người ${e.x} rời vòng.`, q ? "And so on until one is left. Each round walks the circle again: <b>O(n · k)</b>." : `Count ${e.cnt.join(", ")}. Person ${e.x} leaves.`], { gone: gone(q), out: e.x, cnt: e.cnt, mode: "p" })); else push(1, ["Đếm thật từng người?", "Really count each one?"], ["Mỗi lượt đi lại một vòng: <b>O(n · k)</b>.", "Each round walks the circle again: <b>O(n · k)</b>."], { gone: [], mode: "p" }); } else push(1, ["Chỉ có một người", "Only one person"], ["Không cần đếm gì.", "Nothing to count."], { gone: [], mode: "p" });
    push(2, ["Loại một người là thành ván nhỏ hơn", "One leaves, a smaller game begins"], ["Ván mới bắt đầu <b>lệch đi k chỗ</b>. Chỗ x trong ván nhỏ là chỗ <b>(x + k) mod i</b> trong ván i người. Đi ngược từ ván 1 người.", "The new game starts <b>k seats further</b>. Seat x there is seat <b>(x + k) mod i</b> in the game of i people. Go back up from the game of 1."], sm ? { mode: "j", i: 1, w: 0, lines: [0] } : { mode: "j", lines: [0] });
    if (sm) for (let i = 2; i <= n; i++) push(2, [`Ván ${i} người: chỗ ${J[i]}`, `Game of ${i}: seat ${J[i]}`], [`(${J[i - 1]} + ${k}) mod ${i} = <b>${J[i]}</b>.${J[i - 1] + k >= i ? " Đi quá thì vòng lại." : ""}`, `(${J[i - 1]} + ${k}) mod ${i} = <b>${J[i]}</b>.${J[i - 1] + k >= i ? " Past the end, wrap around." : ""}`], { mode: "j", i, w: J[i], lines: [1, 2] }); else push(2, ["Tính dần lên", "Work upwards"], [`Từ ván 2 người tới ván ${num(n)} người.`, `From the game of 2 up to the game of ${numE(n)}.`], { mode: "j", lines: [1, 2] });
    end([`Chỗ ${num(w)} đếm từ 0, tức là <b>người ${num(answer)}</b>.`, `Seat ${numE(w)} counted from 0, that is <b>person ${numE(answer)}</b>.`], ["Một vòng lặp, một biến: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One loop, one variable: <b>O(n)</b>, memory <b>O(1)</b>."], ["Sau một bước mà còn lại <b>cùng bài toán, nhỏ hơn</b>? Tìm cách đổi số thứ tự giữa hai ván.", "One step leaves <b>the same problem, smaller</b>? Find how positions map between the two games."], { gone: gone(n), mode: "p", win: true, lines: [3] });
    return { answer, steps, n, k, J: sm ? J : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, k, J, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vòng quá đông để vẽ)", "(circle too large to draw)"]); else if (st.mode === "p") { const A = Array.from({ length: n }, (_, i) => i + 1), last = {}; (st.cnt || []).forEach((x, q) => { last[x] = q + 1; }); const R = ring("p", A, (v) => (st.win && v === answer ? "g2#" : st.gone.includes(v) ? "line-" : v === st.out ? "red!" : last[v] ? "g3" : "g0"), { R: 84, r: 17 }); A.forEach((v, i) => { if (last[v]) { const [x, yy] = R.at(i, 55); g.text("n" + v, x, yy, String(last[v]), { size: 14, bold: true, c: v === st.out ? "red" : "g3" }); } }); } else { const u = Math.min(28, (W - 74) / n), h = 25, x0 = (W - 64 - u * n) / 2 + 64, y0 = y + 24; g.text("hd", W / 2, y + 8, ["mỗi hàng một ván, ô tô màu là chỗ thắng", "one game per row, the coloured seat wins"], { size: 13, c: "soft" }); for (let i = 1; i <= n; i++) { const Yi = y0 + (i - 0.5) * h, seen = i <= st.i; g.text("s" + i, x0 - 36, Yi, i === n ? ["n = " + i, "n = " + i] : ["" + i, "" + i], { size: 13, c: seen ? "ink" : "soft", bold: i === st.i }); for (let x = 0; x < i; x++) { const on = seen && x === J[i]; g.box(`j${i}_${x}`, x0 + (x + 0.5) * u, Yi, u - 3, h - 3, { t: on ? String(x) : "", size: 14, bold: true, r: 4, c: on ? (i === st.i ? "g1" : "g2") : "line", fill: on ? "tint" : "pane", on: on && i === st.i }); } } y = y0 + n * h + 10; }
    if (st.done) ans([`người ${out}`, `person ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
