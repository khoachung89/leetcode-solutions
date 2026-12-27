const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2848, Points That Intersect With Cars. Write +1 where a car starts and -1 just after it ends, then add these up from left to right: a point is covered exactly when the running sum is above 0. Viewers play, pause, step or scrub, switch language, change speed and try random sets of 3 or 4 cars on points 1 to 11.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 5], [4, 7], [9, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 6], [1, 5], [4, 7]]] },
    ex1: { name: ["Hai xe trùng chỗ", "Two cars in the same spot"], input: [[[2, 2], [2, 2], [4, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 4), () => { const a = r(1, 9); return [a, Math.min(11, a + r(0, 4))]; })];
  },
  code: [
    "diff = [0] * (max(e for s, e in nums) + 2)",
    "for start, end in nums:",
    "    diff[start] += 1",
    "    diff[end + 1] -= 1",
    "covered = running = 0",
    "for d in diff:",
    "    running += d",
    "    if running > 0: covered += 1",
    "return covered",
  ],

  record([C]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const top = Math.max(...C.map((c) => c[1])), N = top + 1, P = new Set(); let sum = 0; for (const [a, b] of C) { sum += b - a + 1; for (let p = a; p <= b; p++) P.add(p); } const brute = P.size, diff = Array(N + 1).fill(0), run = Array(N + 1).fill(null), n = C.length;
    push(0, ["Mỗi xe chiếm một đoạn điểm nguyên", "Each car covers a stretch of whole points"], [`Có ${n} xe. Đếm số điểm bị <b>ít nhất một xe</b> chiếm, tính cả hai đầu của mỗi xe.`, `There ${n === 1 ? "is 1 car" : "are " + n + " cars"}. Count the points covered by <b>at least one car</b>, both ends included.`], {});
    push(0, [`Đáp án: ${brute} điểm`, `The answer: ${brute} point${es(brute)}`], ["Đó là các điểm được tô màu ở hàng trên cùng.", "Those are the coloured points in the top row."], { on: [...P] });
    push(1, ["Cộng độ dài các xe lại?", "Add up the lengths of the cars?"], sum > brute ? [`${C.slice(0, 8).map((c) => c[1] - c[0] + 1).join(" + ")} = <b>${sum}</b>, sai, vì điểm có nhiều xe bị <b>đếm nhiều lần</b>. Còn đánh dấu từng điểm của từng xe thì xe càng dài càng lâu.`, `${C.slice(0, 8).map((c) => c[1] - c[0] + 1).join(" + ")} = <b>${sum}</b>, wrong, because points under several cars are <b>counted several times</b>. Marking every point of every car gets slower as cars get longer.`] : ["Ở đây các xe không đè lên nhau nên vẫn đúng. Khi có xe <b>đè lên nhau</b>, điểm chung bị đếm nhiều lần.", "Here no cars overlap, so it works. When cars <b>overlap</b>, shared points are counted more than once."], { dup: [...P].filter((p) => C.filter(([a, b]) => a <= p && p <= b).length > 1) });
    push(1, ["Mỗi xe chỉ cần ghi hai chỗ", "Two marks per car are enough"], ["Ghi <b>+1</b> ở điểm xe bắt đầu và <b>−1</b> ở điểm <b>ngay sau</b> điểm cuối. Cộng dồn từ trái sang thì ra số xe đang đè lên mỗi điểm.", "Write <b>+1</b> where a car starts and <b>−1</b> at the point <b>right after</b> its end. Adding from left to right gives the number of cars over each point."], {});
    push(2, ["Hàng thay đổi toàn số 0", "The change row is all zeros"], ["Chưa ghi xe nào.", "No car has been written yet."], { d: [...diff], lines: [0] });
    C.forEach(([a, b], i) => { diff[a]++; diff[b + 1]--; push(2, [`Xe ${a}–${b}: +1 ở ${a}, −1 ở ${b + 1}`, `Car ${a}–${b}: +1 at ${a}, −1 at ${b + 1}`], [`Điểm ${b} vẫn có xe, nên phải tới ${b + 1} mới bớt đi.`, `Point ${b} is still covered, so the car leaves only at ${b + 1}.`], { car: i, d: [...diff], hot: [a, b + 1], lines: [1, 2, 3] }); });
    let cur = 0, answer = 0; for (let p = 1; p <= N; ) { cur += diff[p]; let e = p; while (e < N && diff[e + 1] === 0) e++; for (let x = p; x <= e; x++) run[x] = cur; const m = e - p + 1, d = diff[p]; if (cur > 0) answer += m; const w = [p === e ? `Điểm ${p}` : `Điểm ${p} đến ${e}`, p === e ? `Point ${p}` : `Points ${p} to ${e}`]; push(2, cur ? [`${w[0]}: ${cur} xe`, `${w[1]}: ${cur} car${es(cur)}`] : [`${w[0]}: không có xe`, `${w[1]}: no car`], [`Cộng dồn: ${cur - d} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = ${cur}. ${cur ? `Đếm thêm ${m}, được <b>${answer}</b>.` : `Không đếm, vẫn là <b>${answer}</b>.`}`, `Running sum: ${cur - d} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = ${cur}. ${cur ? `Count ${m} more, giving <b>${answer}</b>.` : `Nothing to count, still <b>${answer}</b>.`}`], { d: [...diff], r: [...run], seg: [p, e], cnt: answer, on: [...P].filter((x) => x <= e), lines: [5, 6, 7] }); p = e + 1; }
    if (answer !== brute) throw new Error("recorded run differs from marking every point");
    end([`<b>${answer}</b> điểm có xe.`, `<b>${answer}</b> covered point${es(answer)}.`], ["Mỗi xe hai phép ghi, rồi một lượt cộng dồn: <b>O(số xe + số điểm)</b>.", "Two writes per car, then one pass: <b>O(cars + points)</b>."], ["Nhiều đoạn chồng nhau? <b>Mảng hiệu</b>: ghi ở hai đầu rồi cộng dồn. Bài 1109 và 1094 cũng vậy; bài 56 thì sắp xếp rồi gộp đoạn.", "Many overlapping ranges? Use a <b>difference array</b>: mark both ends, then add up. Problems 1109 and 1094 do the same; problem 56 sorts and merges instead."], { d: [...diff], r: [...run], cnt: answer, on: [...P], lines: [8] });
    return { answer, steps, C, N, n };
  },

  draw(st, g, { C, N, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sw = 58, c = Math.min(42, (W - sw - 6) / N), x0 = W / 2 - (N * c + sw) / 2 + sw, X = (p) => x0 + (p - .5) * c, on = st.on || [], dup = st.dup || [], sz = Math.min(15, c * .56), hd = (k, yy, t) => g.text(k, x0 - 6, yy, t, { size: 13, a: "end", c: "ink" });
    const lk = (k, p, yy, h, t, s) => g.box(k + p, X(p), yy, c - 3, h, { t, size: sz, bold: true, r: 5, ...look(s) });
    let yy = 16; hd("h1", yy, ["điểm", "points"]); for (let p = 1; p <= N; p++) lk("p", p, yy, 26, String(p), dup.includes(p) ? "red#" : on.includes(p) ? "g2#" : "line"); yy += 32;
    C.forEach(([a, b], i) => { hd("cl" + i, yy, [`xe ${i + 1}`, `car ${i + 1}`]); g.box("car" + i, (X(a) + X(b)) / 2, yy, (b - a + 1) * c - 3, 20, { t: "", r: 6, ...look(st.car === i ? "g1#" : "g0") }); yy += 26; }); yy += 8;
    if (st.d) { hd("h2", yy, ["thay đổi", "change"]); for (let p = 1; p <= N; p++) { const v = st.d[p]; lk("d", p, yy, 28, v > 0 ? "+" + v : v < 0 ? "−" + -v : "0", st.hot && st.hot.includes(p) ? "g1#" : v ? "g3" : "line-"); } } yy += 34;
    if (st.r) { hd("h3", yy, ["số xe", "cars"]); for (let p = 1; p <= N; p++) { const v = st.r[p]; lk("r", p, yy, 28, v === null ? "" : String(v), v === null ? "line~" : st.seg && p >= st.seg[0] && p <= st.seg[1] ? (v ? "g2#" : "g1#") : v ? "g2" : "line"); } } yy += 24; y = yy;
    note("c", st.cnt === undefined ? [" ", " "] : [`đã đếm: ${st.cnt}`, `counted: ${st.cnt}`], { size: 16, bold: true, c: "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
