const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2779, Maximum Beauty of an Array After Applying Operation. Each number can move anywhere within k, drawn as a bar around it. A group can meet when its bars share a point, that is when the largest and smallest differ by at most 2k. Sort, then slide a window. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 12, 5, 10, 9, 8], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 6, 1, 2], 2] },
    ex1: { name: ["Không được đổi gì", "No change allowed"], input: [[1, 2, 3], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 14)), r(0, 3)];
  },
  code: [
    ["sắp nums tăng dần", "sort nums"],
    ["trái = 0,     tốt = 0", "left = 0,     best = 0"],
    ["với mỗi phải:", "for each right:"],
    ["    chừng nào nums[phải] − nums[trái] > 2k:   trái += 1", "    while nums[right] − nums[left] > 2k:   left += 1"],
    ["    tốt = max(tốt,   phải − trái + 1)", "    best = max(best,   right − left + 1)"],
    ["trả về tốt", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => a - b), sm = n <= 8 && S[n - 1] + k <= 40, T = []; let l = 0, answer = 0, W1 = [0, 0]; for (let q = 0; q < n; q++) { const o = l; while (S[q] - S[l] > 2 * k) l++; const c = q - l + 1, up = c > answer; if (up) { answer = c; W1 = [l, q]; } if (sm) T.push({ q, l, o, c, up, b: answer }); } const m = S[W1[1]] - k, tg = Math.max(m, S[W1[0]]);
    push(0, ["Làm nhiều số bằng nhau nhất", "Make as many numbers equal as possible"], [`Mỗi số được dịch đi <b>nhiều nhất ${num(k)}</b> đơn vị, một lần.`, `Each number may shift by <b>at most ${numE(k)}</b>, once.`], {});
    push(0, [`Nhiều nhất ${num(answer)} số`, `At most ${numE(answer)} number${es(answer)}`], [`Ví dụ cùng đổi thành <b>${num(tg)}</b>.`, `For example, all become <b>${numE(tg)}</b>.`], { w: W1, srt: true });
    push(1, ["Thử mọi giá trị đích?", "Try every target value?"], ["Quá nhiều giá trị, mỗi lần lại <b>đếm hết mảng</b>.", "Too many values, and each time <b>the whole array is counted</b>."], {});
    push(2, ["Mỗi số là một thanh dài 2k", "Each number is a bar of length 2k"], [`Số x tới được mọi giá trị từ x − ${num(k)} tới x + ${num(k)}. Gặp nhau được khi các thanh có <b>điểm chung</b>.`, `x reaches everything from x − ${numE(k)} to x + ${numE(k)}. They can meet when their bars <b>share a point</b>.`], { srt: true, lines: [0] });
    T.forEach((t) => push(2, [`Thêm ${S[t.q]}: nhóm ${t.c} số`, `Add ${S[t.q]}: a group of ${t.c}`], [`${t.l > t.o ? `Bỏ ${t.l - t.o} số bên trái vì lệch quá ${2 * k}. ` : ""}Còn ${S[t.q]} − ${S[t.l]} = ${S[t.q] - S[t.l]} ≤ ${2 * k}${t.up ? ", <b>lớn nhất đến giờ</b>" : ""}.`, `${t.l > t.o ? `Drop ${t.l - t.o} on the left, over ${2 * k} apart. ` : ""}Now ${S[t.q]} − ${S[t.l]} = ${S[t.q] - S[t.l]} ≤ ${2 * k}${t.up ? ", <b>the largest so far</b>" : ""}.`], { w: [t.l, t.q], q: t.q, srt: true, b: t.b, up: t.up, on: true, lines: t.l > t.o ? [2, 3, 4] : [2, 4] })); if (!sm) push(2, ["Trượt cửa sổ trên mảng đã sắp", "Slide over the sorted array"], ["Lớn nhất trừ nhỏ nhất không quá 2k.", "Largest minus smallest is at most 2k."], { lines: [2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> số bằng nhau.`, `At most <b>${numE(answer)}</b> equal number${es(answer)}.`], ["Sắp xếp là nặng nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Các đoạn dài bằng nhau có điểm chung? Chỉ cần so <b>số lớn nhất và nhỏ nhất</b>.", "Equal-length intervals sharing a point? Compare just the <b>largest and smallest</b>."], { w: W1, srt: true, lines: [5] });
    return { answer, steps, A, S, k, sm, out: num(answer), outE: numE(answer), kv: num(k), kE: numE(k) };
  },

  draw(st, g, { A, S, k, sm, out, outE, kv, kE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const L = st.srt ? S : A, lo = S[0] - k, hi = S[S.length - 1] + k, u = (W - 48) / Math.max(1, hi - lo), X = (v) => (hi === lo ? W / 2 : 24 + (v - lo) * u), h = 25, y0 = y, n = L.length, w = st.w; if (w) { const a = X(S[w[1]] - k), b = X(S[w[0]] + k), t = y0 + w[0] * h, e = y0 + (w[1] + 1) * h; g.box("cm", (a + b) / 2, (t + e) / 2, Math.max(6, b - a), e - t + 4, { r: 4, layer: 0, ...look("g2") }); } L.forEach((v, i) => { const inn = !w || (i >= w[0] && i <= w[1]), c = w ? (inn ? (st.on && i === st.q ? "g1" : "g0") : "soft") : "g0", yy = y0 + (i + 0.5) * h; if (k) g.line("s" + i, X(v - k), yy, X(v + k), yy, { c, w: inn ? 4 : 2, dim: !inn }); g.box("v" + i, X(v), yy, 28, 20, { t: String(v), size: 13, bold: true, ...look(w ? (inn ? (st.on && i === st.q ? "g1!" : "g0") : "-") : "g0") }); }); y = y0 + n * h + 8; if (w) note("nn", ["cột lục: các giá trị mà cả nhóm tới được", "green column: values the whole group can reach"], { size: 12.5 }); }
    chips("z", [[`k = ${kv}`, `k = ${kE}`], ...(st.on ? [[`nhóm: ${st.w[1] - st.w[0] + 1}`, `group: ${st.w[1] - st.w[0] + 1}`], [`tốt nhất: ${st.b}`, `best: ${st.b}`]] : [])], (_, i) => ["soft", "g0", st.up ? "g3!" : "g3"][i], { size: 13 });
    if (st.done) ans([`${out} số`, `${outE} number${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
