const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1450, Number of Students Doing Homework at a Given Time. A student is busy when the query time lies inside the interval, both ends included. One look per student is enough. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 6 students.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 5, 3, 6], [3, 7, 9, 5, 8], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], [3, 2, 7], 4] },
    ex1: { name: ["Chưa ai bắt đầu", "Nobody has started"], input: [[2, 5], [4, 9], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), S = arr(n, () => r(1, 9)); return [S, S.map((x) => r(x, 12)), r(1, 12)];
  },
  code: [
    "count = 0",
    "for s, e in zip(startTime, endTime):",
    "    if s <= queryTime <= e:",
    "        count += 1",
    "return count",
  ],

  record([S, E, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, ok = S.map((s, i) => s <= T && T <= E[i]), answer = ok.filter(Boolean).length, toy = n <= 7 && Math.max(...E, T) <= 24;
    if (S.reduce((a, s, i) => { for (let t = s; t <= E[i]; t++) if (t === T) return a + 1; return a; }, 0) !== answer) throw new Error("differs from walking each interval");
    const strict = S.filter((s, i) => s < T && T < E[i]).length, bad = strict !== answer, edge = S.map((s, i) => i).filter((i) => ok[i] && (S[i] === T || E[i] === T));
    push(0, [`Lúc ${num(T)} có mấy bạn đang làm bài?`, `How many are busy at time ${numE(T)}?`], ["Mỗi bạn làm từ lúc bắt đầu tới lúc kết thúc, <b>tính cả hai đầu</b>.", "Each student works from start to end, <b>both ends included</b>."], { seen: 0 });
    push(0, [`Có ${num(answer)} bạn`, `${numE(answer)} student${es(answer)}`], answer ? [`Vạch ${num(T)} đi qua ${num(answer)} đoạn.`, `The line at ${numE(T)} crosses ${numE(answer)} interval${es(answer)}.`] : [`Vạch ${num(T)} không chạm đoạn nào.`, `The line at ${numE(T)} touches no interval.`], { seen: n });
    push(1, ["Quên hai đầu mút?", "Forget the two ends?"], bad ? [`Dùng dấu nhỏ hơn hẳn thì chỉ đếm được <b>${num(strict)}</b>: bỏ sót ${num(edge.length)} bạn vừa bắt đầu hoặc vừa kết thúc đúng lúc ${num(T)}.`, `With a strict comparison the count is <b>${numE(strict)}</b>: it misses ${numE(edge.length)} student${es(edge.length)} who start${edge.length === 1 ? "s" : ""} or finish${edge.length === 1 ? "es" : ""} exactly at ${numE(T)}.`] : ["Ở đây không sao. Nhưng bạn nào bắt đầu hoặc kết thúc <b>đúng lúc hỏi</b> vẫn được tính.", "It does no harm here. But someone who starts or finishes <b>exactly then</b> still counts."], { seen: 0, edge: bad ? edge : [] });
    push(1, ["Mỗi bạn hỏi đúng một câu", "One question per student"], ["bắt đầu ≤ giờ hỏi ≤ kết thúc? Chỉ hỏi <b>một thời điểm</b> nên không cần sắp xếp gì.", "start ≤ time ≤ end? There is only <b>one time</b> to ask about, so nothing needs sorting."], { seen: 0 });
    if (toy) { let c = 0; S.forEach((s, i) => { c += ok[i]; push(2, ok[i] ? [`${num(s)} ≤ ${num(T)} ≤ ${num(E[i])}: đang làm`, `${numE(s)} ≤ ${numE(T)} ≤ ${numE(E[i])}: busy`] : T < s ? [`${num(T)} < ${num(s)}: chưa bắt đầu`, `${numE(T)} < ${numE(s)}: not started yet`] : [`${num(T)} > ${num(E[i])}: đã xong`, `${numE(T)} > ${numE(E[i])}: already finished`], [ok[i] ? `Đếm được <b>${num(c)}</b>.` : `Vẫn là ${num(c)}.`, ok[i] ? `The count is <b>${numE(c)}</b>.` : `The count stays ${numE(c)}.`], { seen: i + 1, now: i, count: c, lines: ok[i] ? [1, 2, 3] : [1, 2] }); }); }
    else push(2, ["Hỏi từng bạn", "Ask each student"], [`${num(n)} bạn.`, `${numE(n)} students.`], { seen: 0, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> bạn.`, `<b>${numE(answer)}</b> student${es(answer)}.`], ["Xem mỗi bạn một lần: <b>O(n)</b>, thêm O(1) bộ nhớ.", "One look per student: <b>O(n)</b>, O(1) extra memory."], ["Điểm nằm trong đoạn: kiểm tra <b>dấu bằng ở hai đầu</b>. Nếu có <b>nhiều</b> thời điểm phải hỏi, mới cần sắp xếp như bài 2251.", "A point in an interval: check <b>equality at both ends</b>. Only with <b>many</b> times to ask is sorting worth it, as in problem 2251."], { seen: n });
    return { answer, steps, S, E, T, n, ok, toy };
  },

  draw(st, g, { S, E, T, n, ok, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(không tiện vẽ)", "(not practical to draw)"]); else {
      y += 26;
      const hi = Math.max(...E, T), R = spans("s", S.map((s, i) => [s, E[i], E[i] - s < 3 ? "" : s + "–" + E[i]]), (i) => (st.edge && st.edge.includes(i) ? "red#" : i === st.now ? (ok[i] ? "g2#" : "red") : i < st.seen ? (ok[i] ? "g2" : "line-") : "g0"), { lo: Math.min(...S, T), hi, h: 32, pad: 24 });
      g.line("q", R.X(T), R.top - 6, R.X(T), R.base, { c: "g1", w: 3, dash: true, layer: 2 });
      g.text("qt", Math.max(40, Math.min(W - 40, R.X(T))), R.top - 16, [`lúc ${T}`, `time ${T}`], { size: 13.5, bold: true, c: "g1" });
      y += 4;
      if (st.count !== undefined) note("c", [`đếm được: ${st.count}`, `count: ${st.count}`], { size: 15, bold: true, c: "g2" }); else y += 25;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
