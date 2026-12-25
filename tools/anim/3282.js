const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3282, Reach End of Array With Max Score. A jump of length d is just d single steps, all paid at the rate of the place you jumped from. The best possible rate for each step is the largest number seen so far, and one route earns it everywhere. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 3, 3, 6, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 1, 3, 2]] },
    ex1: { name: ["Tăng dần", "Always rising"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 9))];
  },
  code: [
    ["tổng = 0,     lương = 0", "total = 0,     rate = 0"],
    ["với mỗi vị trí i,   trừ vị trí cuối:", "for each position i,   except the last:"],
    ["    lương = max(lương, A[i])          (gặp số lớn hơn thì nhảy tới đó)", "    rate = max(rate, A[i])          (jump to any larger number)"],
    ["    tổng += lương          (trả cho bước i → i + 1)", "    total += rate          (pays the step i → i + 1)"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 1000), T = [], J = [0], R = []; let answer = 0, b = 0; for (let i = 0; i < n - 1; i++) { const nw = A[i] > b; if (nw) { b = A[i]; if (i) J.push(i); } answer += b; if (sm) { R.push(b); T.push({ i, b, nw, c: answer, J: [...J] }); } } const JF = n > 1 ? [...J, n - 1] : [0], tx = sm ? JF.slice(1).map((j, q) => `${j - JF[q]}×${A[JF[q]]}`).join(" + ") : "";
    push(0, ["Nhảy từ đầu tới cuối mảng", "Jump from the start to the end"], ["Nhảy từ i tới j được <b>(j − i) × A[i]</b> điểm. Tìm tổng điểm lớn nhất.", "A jump from i to j earns <b>(j − i) × A[i]</b>. Find the largest total."], {});
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)} point${es(answer)}`], n > 1 ? (sm ? [`${tx} = <b>${num(answer)}</b>.`, `${tx} = <b>${numE(answer)}</b>.`] : ["Đó là cách nhảy tốt nhất.", "That is the best route."]) : ["Đã đứng ở cuối sẵn rồi.", "We are at the end already."], { J: JF });
    push(1, ["Với mỗi chỗ tới, thử mọi chỗ nhảy đi?", "For each landing, try every take-off?"], ["Đúng nhưng tốn <b>O(n²)</b>.", "Right, but it costs <b>O(n²)</b>."], {});
    push(2, ["Nhảy d ô = đi d bước nhỏ", "A jump of d = d small steps"], ["Mỗi bước nhỏ được trả <b>mức lương</b> của chỗ vừa nhảy đi. Lương cao nhất có thể là <b>số lớn nhất tới giờ</b>.", "Each small step is paid <b>the rate</b> of the last take-off. The best possible rate is <b>the largest number so far</b>."], { k: 0, lines: [0] });
    T.forEach((t) => push(2, t.nw ? [`${num(A[t.i])} lớn hơn: lương mới`, `${numE(A[t.i])} is larger: a new rate`] : [`${num(A[t.i])} không hơn, giữ lương ${num(t.b)}`, `${numE(A[t.i])} is no larger, keep rate ${numE(t.b)}`], [`Bước ${t.i} → ${t.i + 1} được <b>${num(t.b)}</b> điểm. Tổng ${num(t.c)}.`, `The step ${t.i} → ${t.i + 1} earns <b>${numE(t.b)}</b>. Total ${numE(t.c)}.`], { ...t, k: t.i + 1, lines: [1, 2, 3] })); if (!sm) push(2, ["Cộng số lớn nhất tới giờ ở mỗi bước", "Add the largest so far at every step"], ["Một lượt là xong.", "A single pass does it."], { lines: [1, 2, 3] });
    end([`Nhiều nhất <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> point${es(answer)}.`], ["Một lượt, nhớ hai số: <b>O(n)</b>.", "One pass, two numbers: <b>O(n)</b>."], ["Điểm tỉ lệ với độ dài bước nhảy? <b>Chia thành từng bước đơn vị</b>.", "Score grows with jump length? <b>Split it into unit steps</b>."], { J: JF, k: n - 1, lines: [4] });
    return { answer, steps, A, R, n, sm };
  },

  draw(st, g, { A, R, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { y += 44; const JJ = st.J || [], S = new Set(JJ), B = bars("a", A, 110, (_, i) => (i === st.i ? "g1!" : S.has(i) ? "g2!" : ""), { max: 48, idx: true }), top = B.Y(Math.max(...A)); JJ.slice(1).forEach((j, q) => { const a = JJ[q]; g.line("j" + q, B.X(a) + 3, B.Y(A[a]) - 5, B.X(j) - 3, B.Y(A[j]) - 5, { c: "g2", w: 3, arrow: true, bend: 22 + 3 * (j - a) }); });
    if (st.k != null && n > 1) { note("n", ["lương của từng bước:", "the rate of each step:"], { size: 13 }); for (let i = 0; i < n - 1; i++) g.box("r" + i, (B.X(i) + B.X(i + 1)) / 2, y + 14, B.c - 5, 26, { t: i < st.k ? R[i] : "", size: 15, bold: true, r: 5, ...look(i >= st.k ? "-" : i === st.i ? "g1!" : "g2") }); y += 34; if (st.c != null) chips("z", [[`tổng: ${st.c}`, `total: ${st.c}`]], () => "g4"); } }
    if (st.done) ans([`${answer} điểm`, `${answer} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
