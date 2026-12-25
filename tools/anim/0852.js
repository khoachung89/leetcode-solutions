const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 852, Peak Index in a Mountain Array. The array is not sorted, but the slope is: up, up, …, up, down, …, down. Look at two neighbours in the middle to know on which side the peak lies, and drop half each time. Viewers play, pause, step or scrub, switch language, change speed and try random mountains of up to fourteen numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 4, 6, 9, 12, 15, 17, 20, 22, 18, 10, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 10, 5, 2]] },
    ex1: { name: ["Đỉnh ở gần đầu", "A peak near the start"], input: [[2, 7, 6, 5, 4, 3, 1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 14), k = r(1, n - 2), a = Array(n), t = r(8, 12); a[k] = t + 14; for (let i = k - 1; i >= 0; i--) a[i] = a[i + 1] - r(1, 2); for (let i = k + 1; i < n; i++) a[i] = a[i - 1] - r(1, 2); const m = Math.min(...a); return [a.map((v) => (m < 0 ? v - m : v))];
  },
  code: [
    ["thấp = 0,     cao = n − 1", "lo = 0,     hi = n − 1"],
    ["chừng nào thấp < cao:", "while lo < hi:"],
    ["    giữa = (thấp + cao) // 2", "    mid = (lo + hi) // 2"],
    ["    a[giữa] < a[giữa + 1]: đang lên dốc,     thấp = giữa + 1", "    a[mid] < a[mid + 1]: going up,     lo = mid + 1"],
    ["    ngược lại: đang xuống dốc,     cao = giữa", "    otherwise: going down,     hi = mid"],
    ["trả về thấp", "return lo"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let lo = 0, hi = n - 1; while (lo < hi) { const m = (lo + hi) >> 1, up = A[m] < A[m + 1]; S.push({ lo, hi, m, up }); if (up) lo = m + 1; else hi = m; } const answer = lo, sm = n <= 14, k = S.length;
    push(0, ["Tìm đỉnh núi", "Find the peak"], [`${num(n)} số <b>tăng dần rồi giảm dần</b>. Đỉnh ở vị trí nào? Phải nhanh hơn cách xem hết, tức là <b>O(log n)</b>.`, `${numE(n)} numbers <b>go up, then go down</b>. At which index is the peak? It must be faster than reading them all: <b>O(log n)</b>.`], { lo: 0, hi: n - 1 });
    push(0, [`Đỉnh ở vị trí ${num(answer)}`, `The peak is at index ${numE(answer)}`], [`Giá trị ở đó là ${num(A[answer])}.`, `The value there is ${numE(A[answer])}.`], { lo: 0, hi: n - 1, pk: 1 });
    push(1, ["Đi từ trái tới khi bắt đầu xuống?", "Walk from the left until it drops?"], [`Đúng, nhưng ở đây phải đọc ${num(answer + 2)} số, và với 100.000 số có thể phải đọc gần hết. Còn chia đôi thì thường cần mảng <b>đã sắp xếp</b>, mà mảng này thì không.`, `Correct, but here it reads ${numE(answer + 2)} numbers, and nearly all of them for a length of 100,000. Halving usually wants a <b>sorted</b> array, and this one is not.`], { lo: 0, hi: n - 1, wk: answer + 1 });
    push(2, ["Cái được sắp xếp là độ dốc", "It is the slope that is sorted"], ["Hỏi ở mỗi chỗ: số bên phải lớn hơn không? Câu trả lời luôn là <b>lên, lên, …, xuống, xuống</b>. So <b>hai số kề nhau ở giữa</b> là biết đỉnh nằm bên nào.", "Ask at each place whether the right neighbour is larger. The answers read <b>up, up, …, down, down</b>. Comparing <b>two neighbours in the middle</b> tells the side of the peak."], { lo: 0, hi: n - 1, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.up ? [`${A[t.m]} < ${A[t.m + 1]}: đang lên dốc`, `${A[t.m]} < ${A[t.m + 1]}: going up`] : [`${A[t.m]} > ${A[t.m + 1]}: đang xuống dốc`, `${A[t.m]} > ${A[t.m + 1]}: going down`], t.up ? [`Đỉnh nằm hẳn bên phải vị trí ${t.m}: <b>thấp = ${t.m + 1}</b>.`, `The peak is strictly right of ${t.m}: <b>lo = ${t.m + 1}</b>.`] : [`Đỉnh là vị trí ${t.m} hoặc ở bên trái: <b>cao = ${t.m}</b>.`, `The peak is ${t.m} or left of it: <b>hi = ${t.m}</b>.`], { lo: t.up ? t.m + 1 : t.lo, hi: t.up ? t.hi : t.m, m: t.m, up: t.up ? 1 : 0, lines: [1, 2, t.up ? 3 : 4] })); else push(2, ["Chia đôi khoảng còn lại", "Halve what is left"], [`Chỉ ${num(k)} lần so.`, `Only ${numE(k)} comparisons.`], { lo: 0, hi: n - 1, lines: [1, 2, 3, 4] });
    end([`Còn đúng một vị trí: <b>${num(answer)}</b>.`, `One index is left: <b>${numE(answer)}</b>.`], [`${num(k)} lần so cho ${num(n)} số: <b>O(log n)</b>.`, `${numE(k)} comparison${es(k)} for ${numE(n)} numbers: <b>O(log n)</b>.`], ["Tìm nhị phân không cần mảng sắp xếp, chỉ cần một câu hỏi có trả lời dạng <b>không … không, có … có</b>.", "Binary search needs no sorted array, only a question answered <b>no … no, yes … yes</b>."], { lo: answer, hi: answer, pk: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, answer };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { bars("a", A, 150, (v, i) => (st.pk && i === answer ? "g2!" : st.m === i || st.m + 1 === i ? "g1!" : st.wk != null && i <= st.wk ? "red" : i >= st.lo && i <= st.hi ? "g0" : "-"), { max: 34 }); y += 4; note("rg", st.m != null ? (st.up ? [`vị trí ${st.m} → ${st.m + 1}: lên`, `index ${st.m} → ${st.m + 1}: up`] : [`vị trí ${st.m} → ${st.m + 1}: xuống`, `index ${st.m} → ${st.m + 1}: down`]) : [" ", " "], { size: 13.5, c: "g1", bold: true }); note("lh", st.lo === st.hi ? [`còn lại: vị trí ${st.lo}`, `left: index ${st.lo}`] : [`còn lại: vị trí ${st.lo} tới ${st.hi}`, `left: indices ${st.lo} to ${st.hi}`], { size: 13, c: "soft" }); }
    if (st.done) ans([`vị trí ${answer}`, `index ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
