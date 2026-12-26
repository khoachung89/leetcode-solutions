const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2908, Minimum Sum of Mountain Triplets I. Fix the peak in the middle. The two sides are then independent, so take the smallest value on the left and the smallest on the right, if both are below the peak. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 8 numbers up to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 3, 7, 5, 8, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 6, 1, 5, 3]] },
    ex1: { name: ["Không có ngọn núi nào", "No mountain at all"], input: [[6, 5, 4, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => r(1, 9))];
  },
  code: [
    "best = -1",
    "for j in range(1, n - 1):",
    "    left = min(nums[:j])",
    "    right = min(nums[j + 1:])",
    "    if left < nums[j] and right < nums[j]:",
    "        total = left + nums[j] + right",
    "        if best == -1 or total < best:",
    "            best = total",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], low = (a, b) => { let q = a; for (let i = a; i <= b; i++) if (A[i] < A[q]) q = i; return q; }; let best = -1, bw = []; for (let j = 1; j < n - 1; j++) { const a = low(0, j - 1), b = low(j + 1, n - 1), ok = A[a] < A[j] && A[b] < A[j], t = A[a] + A[j] + A[b], up = ok && (best < 0 || t < best); if (up) { best = t; bw = [a, j, b]; } S.push({ j, a, b, ok, t, up, best }); }
    const answer = best; let plain = -1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if (A[i] < A[j] && A[k] < A[j]) { const t = A[i] + A[j] + A[k]; if (plain < 0 || t < plain) plain = t; } if (plain !== answer) throw new Error("fixing the peak differs from every triple");
    const three = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b).slice(0, 3).sort((a, b) => a - b), ts = three.reduce((s, i) => s + A[i], 0), trap = ts !== answer, v3 = three.map((i) => A[i]), trip = n * (n - 1) * (n - 2) / 6;
    push(0, ["Ngọn núi ba số có tổng nhỏ nhất", "The three-number mountain with the least sum"], ["Chọn ba vị trí i &lt; j &lt; k sao cho số ở giữa <b>lớn hơn hẳn</b> hai số hai bên. Các số không cần đứng sát nhau. Không có thì trả về −1.", "Pick three positions i &lt; j &lt; k where the middle number is <b>strictly larger</b> than the other two. They need not be next to each other. If there are none, return −1."], {});
    push(0, answer > 0 ? [`Nhỏ nhất: ${A[bw[0]]} + ${A[bw[1]]} + ${A[bw[2]]} = ${answer}`, `The least: ${A[bw[0]]} + ${A[bw[1]]} + ${A[bw[2]]} = ${answer}`] : ["Không có ngọn núi nào: −1", "There is no mountain: −1"], answer > 0 ? [`Đỉnh là ${A[bw[1]]}, hai bên là ${A[bw[0]]} và ${A[bw[2]]}.`, `The peak is ${A[bw[1]]}, with ${A[bw[0]]} and ${A[bw[2]]} on its sides.`] : ["Số nào ở giữa cũng không cao hơn hẳn được cả hai bên.", "No middle number is strictly higher than something on both sides."], { bw });
    push(1, trap ? [`Lấy ba số nhỏ nhất: ${ts}, sai`, `Taking the three smallest gives ${ts}, wrong`] : ["Thử mọi bộ ba?", "Try every triple?"], trap ? [`Theo thứ tự trong mảng, chúng là ${v3.join(", ")}: số ở giữa <b>không cao hơn hẳn</b> hai bên, nên không phải ngọn núi.`, `In array order they are ${v3.join(", ")}: the middle one is <b>not strictly higher</b> than both sides, so it is no mountain.`] : [`Có ${num(trip)} bộ ba. Số bộ ba tăng theo <b>O(n³)</b>.`, `There ${trip === 1 ? "is" : "are"} ${numE(trip)} triple${es(trip)}, growing as <b>O(n³)</b>.`], trap ? { bad: three } : {});
    push(1, ["Cố định đỉnh ở giữa", "Fix the peak in the middle"], ["Đỉnh đã chọn thì hai bên <b>không ảnh hưởng nhau</b>. Muốn tổng nhỏ, mỗi bên lấy <b>số nhỏ nhất</b> của bên đó.", "With the peak chosen, the two sides <b>do not affect each other</b>. For a small sum, take the <b>smallest number</b> of each side."], {});
    S.forEach((q, t) => { const v = A[q.j], L = A[q.a], R = A[q.b], left = L >= v, w = left ? L : R; push(2, q.ok ? [`Đỉnh ${v}: ${L} + ${v} + ${R} = ${q.t}`, `Peak ${v}: ${L} + ${v} + ${R} = ${q.t}`] : [`Đỉnh ${v}: bên ${left ? "trái" : "phải"} không có số nhỏ hơn`, `Peak ${v}: nothing smaller on the ${left ? "left" : "right"}`], q.ok ? (q.up ? [`Nhỏ nhất bên trái là ${L}, bên phải là ${R}. Tốt nhất tới giờ: <b>${q.best}</b>.`, `The least on the left is ${L}, on the right ${R}. Best so far: <b>${q.best}</b>.`] : [`Nhỏ nhất bên trái là ${L}, bên phải là ${R}. Không nhỏ hơn ${q.best}.`, `The least on the left is ${L}, on the right ${R}. Not below ${q.best}.`]) : [`Số nhỏ nhất bên đó là ${w}, không nhỏ hơn ${v}. Loại đỉnh này.`, `The least there is ${w}, which is not below ${v}. This peak is out.`], { j: q.j, a: q.a, b: q.b, ok: q.ok, best: q.best, lines: [...(t ? [] : [0]), 1, 2, 3, 4, ...(q.ok ? [5, 6] : []), ...(q.up ? [7] : [])] }); });
    end(answer > 0 ? [`Tổng nhỏ nhất: <b>${answer}</b>.`, `The least sum: <b>${answer}</b>.`] : ["Không có ngọn núi nào: <b>−1</b>.", "There is no mountain: <b>−1</b>."], ["Mỗi đỉnh quét lại hai bên: <b>O(n²)</b>. Tính sẵn số nhỏ nhất mỗi bên thì còn O(n), như bài 2909.", "Each peak scans both sides: <b>O(n²)</b>. With the side minimums prepared in advance it is O(n), as in problem 2909."], ["Chọn ba thứ i &lt; j &lt; k? Hãy thử <b>cố định cái ở giữa</b>: hai bên thường trở nên độc lập.", "Choosing three things i &lt; j &lt; k? Try <b>fixing the middle one</b>: the two sides often become independent."], { bw, lines: [8] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const j = st.j ?? -1, bw = st.bw || [], neg = (x) => String(x).replace("-", "−");
    bars("a", A, 130, (v, i) => (st.bad ? (st.bad.includes(i) ? "red#" : "g0") : bw.includes(i) ? "g2#" : j < 0 ? "g0" : i === j ? "g1#" : i === st.a || i === st.b ? (v < A[j] ? "g3#" : "red#") : "g0"), { idx: true });
    if (j >= 0) { note("lg", st.ok ? ["cam: đỉnh, tím: nhỏ nhất mỗi bên", "orange: peak, purple: least on each side"] : ["cam: đỉnh, đỏ: không nhỏ hơn đỉnh", "orange: peak, red: not below the peak"], { size: 13, c: "soft" }); note("b", st.best < 0 ? ["chưa có ngọn núi nào", "no mountain yet"] : [`tổng nhỏ nhất tới giờ: ${st.best}`, `least sum so far: ${st.best}`], { size: 15, bold: true, c: st.best < 0 ? "soft" : "g2" }); }
    if (st.done) ans(neg(answer));
    g.text("floor", 0, y, "");
  },
};
