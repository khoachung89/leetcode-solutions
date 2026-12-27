const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2798, Number of Employees Who Met the Target. Look at each employee once and count the ones whose hours are at least the target. Viewers play, pause, step or scrub, switch language, change speed and try random teams of 4 to 8 employees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 8, 3, 6, 6, 2], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 2, 3, 4], 2] },
    ex1: { name: ["Không ai đạt", "Nobody makes it"], input: [[5, 1, 4, 2, 2], 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const t = r(1, 10); return [arr(r(4, 8), () => (r(0, 3) ? r(0, 12) : t)), t];
  },
  code: [
    "count = 0",
    "for h in hours:",
    "    if h >= target:",
    "        count += 1",
    "return count",
  ],

  record([A, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, eq = A.filter((h) => h === T).length, answer = A.filter((h) => !(h < T)).length, more = answer - eq;
    push(0, [`Ai làm được từ ${num(T)} giờ trở lên?`, `Who worked at least ${numE(T)} hour${es(T)}?`], ["Mỗi cột là số giờ của một nhân viên. Đếm những người làm <b>ít nhất</b> bằng mức đó.", "Each bar is one employee's hours. Count the people who worked <b>at least</b> that much."]);
    push(0, answer ? [`Có ${answer} người đạt`, `${answer} ${answer === 1 ? "person meets" : "people meet"} the target`] : ["Không ai đạt", "Nobody meets the target"], answer ? [`Cột màu xanh ngọc chạm tới vạch hoặc cao hơn.`, `The teal bar${es(answer)} reach${answer === 1 ? "es" : ""} the line or go${answer === 1 ? "es" : ""} above it.`] : ["Mọi cột đều nằm dưới vạch.", "Every bar stays below the line."], { k: n });
    push(1, ["Chỉ đếm người vượt mức?", "Count only those above it?"], eq ? [`So sánh bằng dấu > chỉ được <b>${more}</b>. Còn ${eq} người làm <b>đúng</b> ${num(T)} giờ bị bỏ sót.`, `Comparing with &gt; finds only <b>${more}</b>. It misses the ${eq === 1 ? "one person" : eq + " people"} with <b>exactly</b> ${numE(T)} hour${es(T)}.`] : ["Lần này không ai làm đúng bằng mức nên vẫn ra đúng. Nhưng hễ có người <b>vừa đúng mức</b> là đếm thiếu.", "Nobody is exactly on the line here, so it happens to work. As soon as someone is <b>right on it</b>, the count is short."], { k: n, strict: 1 });
    push(1, ["“Ít nhất” gồm cả bằng", "“At least” includes equal"], ["Phải dùng dấu <b>≥</b>. Mỗi người xét riêng, không cần sắp xếp: một lượt và một biến đếm là đủ.", "The test must be <b>≥</b>. Each person is judged alone, so no sorting: one pass and one counter."], { eq: 1 });
    let c = 0;
    push(2, ["Bắt đầu đếm từ 0", "Start the count at 0"], ["Đi từ trái sang phải.", "Go from left to right."], { k: 0, c, lines: [0] });
    A.forEach((h, i) => { const ok = h >= T; if (ok) c++; push(2, ok ? [`${num(h)} ≥ ${num(T)}: đạt`, `${numE(h)} ≥ ${numE(T)}: counts`] : [`${num(h)} < ${num(T)}: chưa đạt`, `${numE(h)} < ${numE(T)}: does not count`], ok ? [h === T ? `Vừa đúng mức vẫn tính. Đếm lên <b>${c}</b>.` : `Đếm lên <b>${c}</b>.`, h === T ? `Exactly on the line still counts. The count goes to <b>${c}</b>.` : `The count goes to <b>${c}</b>.`] : [`Số đếm vẫn là ${c}.`, `The count stays at ${c}.`], { k: i + 1, i, c, lines: ok ? [1, 2, 3] : [1, 2] }); });
    if (c !== answer) throw new Error("count differs");
    end([`<b>${answer}</b> nhân viên đạt mức.`, `<b>${answer}</b> employee${es(answer)} met the target.`], ["Nhìn mỗi người một lần: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One look at each person: <b>O(n)</b> time, O(1) memory."], ["Đọc kỹ “ít nhất” (≥) hay “nhiều hơn” (>). Hỏi <b>nhiều mức</b> trên cùng mảng thì mới nên sắp xếp rồi tìm nhị phân.", "Read closely: “at least” (≥) or “more than” (>). Sorting plus binary search pays off only for <b>many targets</b>."], { k: n, c: answer, lines: [4] });
    return { answer, steps, A, T };
  },

  draw(st, g, { A, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 12;
    const w = W - 50, B = bars("h", A, 130, (v, i) => { const s = i === st.i ? "!" : ""; if (st.eq) return v === T ? "g2!" : "soft-"; if (st.k === undefined) return "g0"; if (i >= st.k) return "g0"; if (st.strict && v === T) return "red!"; return v >= T ? "g2#" + s : "soft-" + s; }, { w, x: w / 2 + 2, top: T });
    g.line("tg", 4, B.Y(T), w + 4, B.Y(T), { c: "g1", w: 2.6, dash: true, layer: 2 });
    g.text("tt", W - 24, B.Y(T), "≥ " + T, { size: 15, bold: true, c: "g1" });
    y += 6;
    if (st.c !== undefined && !st.done) note("c", [`đã đếm: ${st.c}`, `count: ${st.c}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
