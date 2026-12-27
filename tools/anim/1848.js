const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1848, Minimum Distance to the Target Element. Walk outwards from the start, one step further each round, looking left and right. The first match met is the nearest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 6, 1, 4, 5], 5, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], 5, 3] },
    ex1: { name: ["Đứng ngay trên đích", "Already on the target"], input: [[1, 2, 1], 2, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), a = arr(n, () => r(1, 6)); return [a, a[r(0, n - 1)], r(0, n - 1)];
  },
  code: [
    "n = len(nums)",
    "for d in range(n):",
    "    left, right = start - d, start + d",
    "    if left >= 0 and nums[left] == target:",
    "        return d",
    "    if right < n and nums[right] == target:",
    "        return d",
  ],

  record([A, T, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, idx = A.flatMap((v, i) => (v === T ? [i] : [])), plain = Math.min(...idx.map((i) => Math.abs(i - s))), f = idx[0], fd = Math.abs(f - s), near = idx.find((i) => Math.abs(i - s) === plain), o = { d: -1 };
    push(0, [`Tìm số ${num(T)} gần chỗ đứng nhất`, `Find the nearest ${numE(T)}`], [`Đang đứng ở ô <b>${num(s)}</b>. Trả về số bước ít nhất để tới một ô chứa <b>${num(T)}</b>.`, `You stand at cell <b>${numE(s)}</b>. Return the fewest steps to a cell that holds <b>${numE(T)}</b>.`], o);
    push(0, [`Gần nhất: ${num(plain)} bước`, `The nearest: ${numE(plain)} step${es(plain)}`], plain ? [`Từ ô ${num(s)} tới ô ${num(near)}: |${num(near)} − ${num(s)}| = <b>${num(plain)}</b>.`, `From cell ${numE(s)} to cell ${numE(near)}: |${numE(near)} − ${numE(s)}| = <b>${numE(plain)}</b>.`] : ["Đang đứng ngay trên nó, không cần đi đâu.", "You are already standing on it, so no step is needed."], { ...o, arc: [near], good: near });
    push(1, [`Lấy số ${num(T)} đầu tiên từ bên trái?`, `Take the first ${numE(T)} from the left?`], fd === plain ? ["Ở đây ra đúng, nhưng số gặp đầu tiên từ bên trái <b>chưa chắc gần nhất</b>. Xem hết mảng rồi lấy nhỏ nhất thì đúng, chỉ là có khi xem thừa.", "It works here, but the first one from the left <b>need not be the nearest</b>. Scanning everything for the minimum is right, though it may look too far."] : [`Nó ở ô ${num(f)}, cách tới <b>${num(fd)}</b> bước. Ô ${num(near)} chỉ cách <b>${num(plain)}</b> bước.`, `It is at cell ${numE(f)}, <b>${numE(fd)}</b> steps away. Cell ${numE(near)} is only <b>${numE(plain)}</b> step${es(plain)} away.`], { ...o, arc: fd === plain ? [f] : [f, near], bad: fd === plain ? -1 : f, good: near });
    push(1, ["Đi từ chỗ đứng ra hai bên", "Walk outwards from the start"], ["Xem ô cách 0 bước, rồi 1 bước, rồi 2 bước… Ô nào khớp <b>đầu tiên</b> thì chắc chắn gần nhất, nên <b>dừng ngay</b>.", "Check the cells 0 steps away, then 1, then 2… The <b>first</b> match is surely the nearest, so <b>stop at once</b>."], o);
    push(2, [`Bắt đầu từ ô ${num(s)}`, `Start from cell ${numE(s)}`], ["Mỗi vòng xem nhiều nhất <b>hai ô</b>: một bên trái, một bên phải.", "Each round checks at most <b>two cells</b>: one on the left and one on the right."], { ...o, lines: [0] });
    let answer = -1; for (let d = 0; d < n && answer < 0; d++) { const L = s - d, R = s + d, c = d ? [L, R].filter((i) => i >= 0 && i < n) : [s], hit = c.filter((i) => A[i] === T); if (hit.length) answer = d; const vl = c.map((i) => num(A[i])).join(" và "), el = c.map((i) => numE(A[i])).join(" and ");
    push(2, [`Cách ${num(d)} bước: ${hit.length ? "gặp " + num(T) : "chưa thấy"}`, `${numE(d)} step${es(d)} away: ${hit.length ? "found " + numE(T) : "not yet"}`], hit.length ? [`Ô ${num(hit[0])} chứa ${num(T)}. Các ô chưa xem đều xa hơn hoặc bằng thế, nên <b>dừng</b>.`, `Cell ${numE(hit[0])} holds ${numE(T)}. No unseen cell is closer, so <b>stop</b>.`] : [`Thấy ${vl}, không phải ${num(T)}.${d && c.length < 2 ? " Bên kia đã hết mảng." : ""}`, `Here ${c.length > 1 ? "are" : "is"} ${el}, not ${numE(T)}.${d && c.length < 2 ? " The other side is past the edge." : ""}`], { d, arc: d ? c : [], hit: hit.length ? hit[0] : -1, lines: hit.length ? (hit[0] === L ? [1, 2, 3, 4] : [1, 2, 3, 5, 6]) : [1, 2, 3, 5] }); }
    if (answer !== plain) throw new Error("recorded run differs from checking every position");
    end([`Khoảng cách nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest distance: <b>${numE(answer)}</b>.`], ["Xấu nhất vẫn <b>O(n)</b>, nhưng đích ở gần thì dừng rất sớm.", "Still <b>O(n)</b> at worst, but it stops very early when the target is near."], ["Tìm thứ <b>gần nhất</b>? Xét theo khoảng cách <b>tăng dần</b>: gặp đầu tiên là gần nhất. Trên lưới hay đồ thị, đó là BFS.", "Looking for the <b>nearest</b> thing? Go by <b>increasing</b> distance: the first one met is nearest. On a grid or graph, that is BFS."], { ...o, arc: answer ? [near] : [], good: near, lines: near < s || !answer ? [4] : [6] });
    return { answer, steps, A, T, s, n };
  },

  draw(st, g, { A, T, s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    g.text("tg", W / 2, y + 12, [`cần tìm: ${T}`, `looking for: ${T}`], { size: 15, bold: true, c: "ink" }); y += 46;
    const R = cells("a", A.map(String), (v, i) => (i === st.hit || i === st.good ? "g2#" : i === st.bad ? "red#" : st.d >= 0 && Math.abs(i - s) === st.d ? "g1#" : st.d >= 0 && Math.abs(i - s) < st.d ? "line" : "g0") + (i === s ? "!" : ""), { h: 42, max: 52, size: 19 });
    g.text("st", Math.max(34, Math.min(W - 34, R.X(s))), R.y - 33, ["đứng đây", "start"], { size: 13.5, bold: true, c: "g3" });
    if (st.arc && st.arc.length) st.arc.filter((i) => i !== s).forEach((i) => { const far = st.arc.length > 1 && Math.abs(i - s) !== Math.abs(st.arc[1] - s) && i === st.bad, yy = R.y + 50 + (far ? 26 : 0), d = Math.abs(i - s), c = i === st.bad ? "red" : i === st.hit || i === st.good ? "g2" : "g1", side = Math.sign(i - s) * 3; g.line("l" + i, R.X(s) + side, yy, R.X(i), yy, { c, arrow: true, w: 2.6 }); g.text("dl" + i, (R.X(s) + R.X(i)) / 2, yy + 13, String(d), { size: 14.5, bold: true, c }); });
    y += 54;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
