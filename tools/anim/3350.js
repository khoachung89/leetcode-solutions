const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3350, Adjacent Increasing Subarrays Detection II. Two neighboring climbing pieces sit either inside one climb, cut in half, or on both sides of a drop. So only the length of the current climb and of the one before it ever matter. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 8, 2, 4, 7, 9, 1, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 7, 8, 9, 2, 3, 4, 3, 1]] },
    ex1: { name: ["Chia đôi một dốc", "One climb cut in half"], input: [[1, 2, 4, 5, 7, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 10), a = [r(1, 4)]; while (a.length < n) a.push(r(0, 3) && a.at(-1) < 9 ? r(a.at(-1) + 1, Math.min(10, a.at(-1) + 3)) : r(1, a.at(-1))); return [a];
  },
  code: [
    ["trước = 0,   nay = 0,   tốt nhất = 0", "previous = 0,   current = 0,   best = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    x lớn hơn số ngay trước:   nay += 1", "    x beats the number before it:   current += 1"],
    ["    ngược lại:   trước = nay,   nay = 1", "    otherwise:   previous = current,   current = 1"],
    ["    tốt nhất = max của   tốt nhất,   nay ÷ 2,   min(trước, nay)", "    best = max of   best,   current ÷ 2,   min(previous, current)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => v >= 0 && v < 100), T = []; let p = 0, c = 0, answer = 0, at = null; const rid = []; A.forEach((x, i) => { const up = i > 0 && x > A[i - 1]; if (up) c++; else { p = c; c = 1; } rid.push(up ? rid[i - 1] : (rid[i - 1] ?? -1) + 1); const h = Math.floor(c / 2), q = Math.min(p, c), b = Math.max(h, q), w = b > answer; if (w) { answer = b; at = q >= h ? [i - c + 1 - q, i - c + 1, q] : [i - 2 * h + 1, i - h + 1, h]; } if (sm) T.push({ i, up, p, c, h, q, w, b: answer }); });
    push(0, ["Hai đoạn tăng dài bằng nhau, sát nhau", "Two climbing pieces, equal and touching"], ["Mỗi đoạn dài k và <b>tăng ngặt</b>. Tìm k lớn nhất.", "Each has length k and <b>strictly rises</b>. Find the largest k."], {});
    push(0, [`k lớn nhất là ${num(answer)}`, `The largest k is ${numE(answer)}`], ["Đoạn cam rồi tới đoạn tím, đứng liền nhau.", "The orange piece, then the purple one right after."], { at });
    push(1, ["Thử mọi k và mọi chỗ bắt đầu?", "Try every k and every start?"], ["Kiểm tra từng đoạn một tốn tới <b>n³</b> phép.", "Checking piece by piece costs up to <b>n³</b> steps."], {});
    push(1, ["Tìm nhị phân theo k?", "Binary search on k?"], ["Được, <b>O(n log n)</b>, nhưng chưa phải gọn nhất.", "It works in <b>O(n log n)</b>, yet there is something simpler."], {});
    push(2, ["Chỉ có hai kiểu nằm", "Only two ways to sit"], ["Cùng một dốc: chia đôi, <b>nay ÷ 2</b>. Hai bên một chỗ gãy: <b>min(trước, nay)</b>.", "In one climb: cut it in half, <b>current ÷ 2</b>. Around a drop: <b>min(previous, current)</b>."], { rn: n, lines: [0, 4] });
    T.forEach((t) => push(2, t.up ? [`${num(A[t.i])}: tiếp tục đi lên`, `${numE(A[t.i])}: still climbing`] : t.i ? [`${num(A[t.i])}: gãy, bắt đầu dốc mới`, `${numE(A[t.i])}: a drop, a new climb starts`] : [`Bắt đầu với ${num(A[0])}`, `Start with ${numE(A[0])}`], [`Chia đôi được ${num(t.h)}, hai bên chỗ gãy được ${num(t.q)}. Tốt nhất: <b>${num(t.b)}</b>.`, `Half gives ${numE(t.h)}, across the drop gives ${numE(t.q)}. Best: <b>${numE(t.b)}</b>.`], { ...t, rn: t.i + 1, lines: [1, t.up ? 2 : 3, 4] })); if (!sm) push(2, ["Đi một lượt qua mảng", "One pass over the array"], ["Luôn nhớ độ dài dốc trước và dốc này.", "Always remember the previous and current climb lengths."], { lines: [1, 2, 3, 4] });
    end([`k lớn nhất: <b>${num(answer)}</b>.`, `The largest k: <b>${numE(answer)}</b>.`], ["Một lượt, nhớ vài con số: <b>O(n)</b>.", "One pass with a few numbers: <b>O(n)</b>."], ["Đoạn tăng liền nhau? Chia mảng thành <b>các dốc</b> rồi chỉ nhìn hai dốc kề.", "Touching climbs? Split the array into <b>runs</b> and look at two neighbors only."], { at, lines: [5] });
    return { answer, steps, A, rid: sm ? rid : [], sm };
  },

  draw(st, g, { A, rid, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài hoặc có số âm nên không vẽ)", "(too long, or has negatives, so not drawn)"]); else { const co = ["g0", "g2", "g4"], a = st.at; bars("a", A, 120, (_, i) => { if (a) return i >= a[0] && i < a[0] + a[2] ? "g1!" : i >= a[1] && i < a[1] + a[2] ? "g3!" : "-"; if (st.rn == null) return ""; if (i >= st.rn) return "-"; return co[rid[i] % 3] + (st.i != null && rid[i] === rid[st.i] ? "!" : ""); }, { max: 40 });
    if (st.p != null) { chips("z", [[`trước: ${st.p}`, `previous: ${st.p}`], [`nay: ${st.c}`, `current: ${st.c}`]], (_, i) => (i ? co[rid[st.i] % 3] + "!" : ""), { size: 14 }); chips("w", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => (st.w ? "g2#" : "g2"), { size: 14 }); } else if (st.rn != null && !a) note("n", ["mỗi màu là một dốc đi lên", "each color is one climb"], { size: 13 }); }
    if (st.done) ans([`k = ${answer}`, `k = ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
