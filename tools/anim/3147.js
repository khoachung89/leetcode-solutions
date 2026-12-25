const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3147, Taking Maximum Energy From the Mystic Dungeon. The route from a place is its own energy plus the whole route from k places further. So walk from the right end and add the finished value k steps ahead. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with negative numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -4, 2, 5, 6, -1, -7, 2], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, -10, -5, 1], 3] },
    ex1: { name: ["Mọi số đều âm", "All numbers negative"], input: [[-2, -3, -1], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => r(-9, 9)), r(1, Math.min(4, n - 1))];
  },
  code: [
    ["đi từ phải sang trái,   với mỗi vị trí i:", "go from right to left,   for each place i:"],
    ["    i + k còn trong dãy:   được[i] = năng lượng[i] + được[i + k]", "    i + k is still inside:   gain[i] = energy[i] + gain[i + k]"],
    ["    nếu không:   được[i] = năng lượng[i]", "    otherwise:   gain[i] = energy[i]"],
    ["trả về số lớn nhất trong mảng được", "return the largest number in gain"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && A.every((v) => Math.abs(v) < 100), H = [...A], T = []; for (let i = n - 1; i >= 0; i--) { const q = i + k < n ? i + k : -1; if (q >= 0) H[i] += H[q]; if (sm) T.push({ i, q, g: H.map((v, j) => (j >= i ? v : null)) }); } let bi = 0; for (let i = 1; i < n; i++) if (H[i] > H[bi]) bi = i; const answer = H[bi], f = (v) => (v < 0 ? "−" + -v : "" + v), pr = (v) => (v < 0 ? `(${f(v)})` : f(v)), R = []; if (sm) for (let i = bi; i < n; i += k) R.push(i);
    push(0, [`Nhảy mỗi lần ${num(k)} ô tới khi ra ngoài`, `Jump ${numE(k)} place${es(k)} until you leave`], ["Chọn ô xuất phát. Phải nhận năng lượng của <b>mọi ô đi qua</b>, không được dừng giữa chừng.", "Pick a start. You take the energy of <b>every place you land on</b> and may not stop early."], {});
    push(0, [`Nhiều nhất là ${num(answer)}`, `The most is ${numE(answer)}`], sm ? [`Bắt đầu ở vị trí ${bi}: ${R.map((i, z) => (z ? pr(A[i]) : f(A[i]))).join(" + ")} = <b>${f(answer)}</b>.`, `Start at ${bi}: ${R.map((i, z) => (z ? pr(A[i]) : f(A[i]))).join(" + ")} = <b>${f(answer)}</b>.`] : [`Bắt đầu ở vị trí ${num(bi)}.`, `Start at place ${numE(bi)}.`], { R });
    push(1, ["Đi thử từ mọi ô?", "Walk from every place?"], ["Với k = 1, mỗi đường dài tới n: tổng cộng <b>O(n²)</b>.", "With k = 1 each route is up to n long: <b>O(n²)</b> in total."], {});
    push(2, ["Các đường dùng chung phần đuôi", "Routes share their tails"], ["Đường từ i là số ở i, <b>rồi đúng đường từ i + k</b>. Tính từ phải sang thì phần đuôi đã có sẵn.", "The route from i is the number at i, <b>then the route from i + k</b>. From the right, the tail is ready."], { g: A.map(() => null).slice(0, 10), lines: [0] });
    T.forEach((t) => push(2, t.q >= 0 ? [`Vị trí ${t.i}: ${f(A[t.i])} + ${pr(t.g[t.q])} = ${num(t.g[t.i])}`, `Place ${t.i}: ${f(A[t.i])} + ${pr(t.g[t.q])} = ${numE(t.g[t.i])}`] : [`Vị trí ${t.i}: chỉ được ${f(A[t.i])}`, `Place ${t.i}: just ${f(A[t.i])}`], t.q >= 0 ? [`Lấy kết quả đã tính ở <b>vị trí ${t.q}</b>.`, `Use the finished value at <b>place ${t.q}</b>.`] : ["Nhảy tiếp là <b>ra khỏi dãy</b>.", "The next jump <b>leaves the row</b>."], { ...t, lines: [0, t.q >= 0 ? 1 : 2] })); if (!sm) push(2, ["Mỗi ô một phép cộng", "One addition per place"], ["Kết quả ở i + k luôn có trước.", "The value at i + k is always ready."], { lines: [0, 1, 2] });
    end([`Nhiều nhất là <b>${num(answer)}</b>.`, `The most is <b>${numE(answer)}</b>.`], ["Mỗi ô cộng một lần: <b>O(n)</b>.", "One addition per place: <b>O(n)</b>."], ["Các đường đi <b>chung đuôi</b>? Tính từ cuối về đầu.", "Do paths <b>share tails</b>? Compute from the end."], { R, g: sm ? [...H] : null, bi, lines: [3] });
    return { answer, steps, A, k, n, sm, AS: sm ? A.map(f) : [], out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k, n, sm, AS, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const f = (v) => (v == null ? "" : v < 0 ? "−" + -v : "" + v), R = st.R; y += 26 + 6 * k; const X = cells("a", AS, (_, i) => (R ? (R.includes(i) ? "g2!" : "-") : i === st.i ? "g1!" : ""), { max: 44, h: 34 }); const ar = (key, a, b, c) => g.line(key, X.X(a) + 3, X.y - 18, X.X(b) - 3, X.y - 18, { c, w: 2.4, arrow: true, bend: 12 + 6 * k, layer: 2 }); if (R) R.slice(1).forEach((b, z) => ar("r" + z, R[z], b, "g2")); else if (st.q >= 0) ar("j", st.i, st.q, "g1"); if (st.g) { note("gn", ["được bao nhiêu nếu bắt đầu ở đây:", "the total when starting here:"], { size: 13 }); cells("h", st.g.map(f), (v, i) => (v === "" ? "-" : st.done ? (i === st.bi ? "g2#" : "") : i === st.i ? "g1!" : i === st.q ? "g0!" : "g0"), { max: 44, h: 32, idx: false }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
