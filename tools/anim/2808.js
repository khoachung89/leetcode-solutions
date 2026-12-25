const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2808, Minimum Seconds to Equalize a Circular Array. Choose the winning value. Its copies flood one cell to each side per second, so only the longest gap between two copies around the circle matters, filled from both ends. Then watch the winner spread. Viewers play, pause, step or scrub, switch language, change speed and try random short circular arrays with few values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 7, 7, 1, 2, 3, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 3, 2]] },
    ex1: { name: ["Đã bằng nhau", "Already equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => r(1, 4))];
  },
  code: [
    ["với mỗi giá trị v:   nhớ chỗ đầu, chỗ cuối, khoảng trống dài nhất", "for each value v:   keep its first and last place and its longest gap"],
    ["    gặp lại v ở i:   khoảng = max(khoảng,   i − chỗ cuối − 1)", "    v again at i:   gap = max(gap,   i − last − 1)"],
    ["    khép vòng:   khoảng = max(khoảng,   n − chỗ cuối + chỗ đầu − 1)", "    close the circle:   gap = max(gap,   n − last + first − 1)"],
    ["    số giây của v = khoảng / 2 làm tròn lên          (lấp từ hai đầu)", "    seconds for v = gap / 2 rounded up          (filled from both ends)"],
    ["trả về số giây nhỏ nhất", "return the fewest seconds"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 12 && A.every((v) => v < 100), H = new Map(); A.forEach((v, i) => { if (!H.has(v)) H.set(v, []); H.get(v).push(i); }); const R = [...H].map(([v, p]) => { let b = [-1, 0]; p.forEach((a, q) => { const z = q + 1 < p.length ? p[q + 1] : p[0] + n, l = z - a - 1; if (l > b[0]) b = [l, a]; }); return { v, p: p.length, gap: b[0], s: b[1], t: Math.ceil(b[0] / 2) }; }); let w = R[0]; for (const q of R) if (q.t < w.t) w = q; const answer = w.t, fr = [...R].sort((a, b) => b.p - a.p)[0], fill = (v, t) => A.map((_, i) => H.get(v).some((p) => Math.min((i - p + n) % n, (p - i + n) % n) <= t));
    push(0, ["Làm cả vòng tròn bằng nhau", "Make the whole circle equal"], ["Mỗi giây, mọi ô cùng lúc được <b>giữ nguyên hoặc chép giá trị một ô kề</b>. Ít nhất mấy giây?", "Each second every cell may <b>stay or copy a neighbour</b>, all at once. How few seconds?"], {});
    push(0, [`Ít nhất ${num(answer)} giây`, `At least ${numE(answer)} second${es(answer)}`], [`Giá trị thắng là <b>${num(w.v)}</b>.`, `The winning value is <b>${numE(w.v)}</b>.`], { w: w.v });
    push(1, ["Giá trị nhiều nhất luôn thắng?", "Does the most frequent value win?"], fr.t > answer ? [`Số ${num(fr.v)} có ${fr.p} bản nhưng <b>dồn một chỗ</b>: cần ${num(fr.t)} giây.`, `${numE(fr.v)} has ${fr.p} copies but <b>bunched together</b>: it needs ${numE(fr.t)} second${es(fr.t)}.`] : ["Không hẳn: nhiều bản mà <b>dồn một chỗ</b> thì vẫn lâu.", "Not always: many copies <b>bunched together</b> are still slow."], { w: fr.v });
    push(2, ["Mỗi bản sao loang ra hai phía", "Each copy spreads both ways"], ["Một khoảng trống được lấp <b>từ hai đầu</b>: g ô cần g / 2 giây, làm tròn lên. Khoảng <b>dài nhất</b> quyết định.", "A gap fills <b>from both ends</b>: g cells take g / 2 seconds, rounded up. The <b>longest</b> gap decides."], { lines: [0, 3] });
    if (sm) { let b = Infinity; R.forEach((q) => { const up = q.t < b; if (up) b = q.t; push(2, [`Giá trị ${q.v}: ${q.t} giây`, `Value ${q.v}: ${q.t} second${es(q.t)}`], [`Khoảng trống dài nhất <b>${q.gap}</b> ô, cần ${q.t} giây${up ? ", nhanh nhất đến giờ" : ""}.`, `Longest gap <b>${q.gap}</b> cell${es(q.gap)}, so ${q.t} second${es(q.t)}${up ? ", the fastest so far" : ""}.`], { w: q.v, g0: [q.s, q.gap], b, lines: [1, 2, 3] }); }); for (let t = 1; t <= answer; t++) { const F = fill(w.v, t), c = F.filter(Boolean).length; push(2, [`Số ${w.v} loang, giây ${t}`, `${w.v} spreads, second ${t}`], c === n ? ["Cả vòng đã <b>bằng nhau</b>.", "The whole circle is <b>equal</b>."] : [`Đã chiếm <b>${c}</b> trong ${n} ô.`, `<b>${c}</b> of ${n} cells taken.`], { w: w.v, F, O: fill(w.v, t - 1), lines: [3, 4] }); } } else push(2, ["Một lượt cho mọi giá trị", "One pass for all values"], ["Nhớ chỗ cuối của từng giá trị là đủ.", "Remembering each value's last place is enough."], { lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> giây.`, `At least <b>${numE(answer)}</b> second${es(answer)}.`], ["Một lượt quét với bảng băm: <b>O(n)</b>.", "One pass with hash maps: <b>O(n)</b>."], ["Loang đồng thời từ nhiều nơi? Thời gian do <b>khoảng trống lớn nhất</b> quyết định.", "Flooding from many places at once? The <b>largest gap</b> sets the time."], { w: w.v, F: sm ? A.map(() => true) : null, O: [], lines: [4] });
    return { answer, steps, A, sm, n, V: R.map((q) => q.v), out: num(answer), outE: numE(answer), ans1: answer };
  },

  draw(st, g, { A, sm, n, V, out, outE, ans1 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vòng quá lớn để vẽ)", "(circle too large to draw)"]); else { const col = (v) => "g" + (V.indexOf(v) % 5), F = st.F, G = st.g0, inG = (i) => G && (i - G[0] + n) % n >= 1 && (i - G[0] + n) % n <= G[1]; ring("r", A.map((v, i) => (F && F[i] ? st.w : v)), (v, i) => (F ? (F[i] ? (st.O[i] || !st.O.length ? "g2" : "g2!") : "-") : st.w != null ? (A[i] === st.w ? "g2!" : inG(i) ? "g1" : "-") : col(v)), { R: 84, r: 17 }); }
    if (st.g0) chips("z", [["cam: khoảng trống dài nhất", "orange: the longest gap"], [`tốt: ${st.b} giây`, `best: ${st.b} s`]], (_, i) => (i ? "g3" : "g1"), { size: 13 });
    if (st.done) ans([`${out} giây`, `${outE} second${ans1 === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
