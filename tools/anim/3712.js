const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3712, Sum of Elements With Frequency Divisible by K. Whether a number counts depends only on how often it appears. Count every value, then each value whose count is a multiple of k adds value times count. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 small numbers and k from 1 to 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 3, 1, 2, 3, 4, 3], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 4, 4, 1, 2, 3], 3] },
    ex1: { name: ["Không số nào hợp lệ", "No value qualifies"], input: [[1, 2, 3, 4, 5], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 5)), r(1, 3)];
  },
  code: [
    "freq = Counter(nums)",
    "total = 0",
    "for v, c in freq.items():",
    "    if c % k == 0:",
    "        total += v * c",
    "return total",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, f = new Map(); A.forEach((v) => f.set(v, (f.get(v) || 0) + 1));
    const G = [...f], S = []; let total = 0; G.forEach(([v, c], i) => { const ok = c % k === 0; if (ok) total += v * c; S.push({ v, c, i, ok, total }); });
    const answer = total, plain = A.reduce((a, v) => a + (A.filter((x) => x === v).length % k ? 0 : v), 0); if (answer !== plain) throw new Error("recorded run differs from recounting every element");
    const good = G.filter(([, c]) => c % k === 0), once = good.reduce((a, q) => a + q[0], 0), sumT = good.slice(0, 5).map(([v, c]) => `${v} × ${c}`).join(" + ") + (good.length > 5 ? " + …" : "");
    push(0, [`Số lần xuất hiện chia hết cho ${k}`, `Counts divisible by ${k}`], [`Chỉ cộng những số có <b>số lần xuất hiện</b> chia hết cho ${k}. Mọi bản sao của nó đều được cộng.`, `Add only the numbers whose <b>number of appearances</b> is divisible by ${k}. Every copy is added.`]);
    push(0, [`Đáp án của ví dụ này là ${num(answer)}`, `The answer here is ${numE(answer)}`], good.length ? [`${sumT} = <b>${num(answer)}</b>.`, `${sumT} = <b>${numE(answer)}</b>.`] : ["Không số nào có số lần xuất hiện phù hợp.", "No number appears a fitting number of times."], { upto: G.length });
    push(1, once !== answer ? [`Cộng mỗi số một lần: ${num(once)}, thiếu`, `Add each value once: ${numE(once)}, too small`] : ["Đếm lại cho từng phần tử?", "Recount for every element?"], once !== answer ? [`${good.slice(0, 5).map((q) => q[0]).join(" + ")}${good.length > 5 ? " + …" : ""} = ${num(once)}: quên mất các <b>bản sao</b>. Còn đếm lại cho từng phần tử thì mất ${n} × ${n} = ${num(n * n)} lần so sánh.`, `${good.slice(0, 5).map((q) => q[0]).join(" + ")}${good.length > 5 ? " + …" : ""} = ${numE(once)}: the <b>copies</b> are forgotten. Recounting for every element takes ${n} × ${n} = ${numE(n * n)} comparisons.`] : [`Mất ${n} × ${n} = <b>${num(n * n)} lần so sánh</b>, trong khi các bản sao luôn cho cùng câu trả lời.`, `That is ${n} × ${n} = <b>${numE(n * n)} comparisons</b>, yet equal numbers always get the same answer.`], once !== answer ? { one: true } : {});
    push(1, ["Chỉ cần biết mỗi số có mấy lần", "Only the counts matter"], ["Các bản sao cùng được cộng hoặc cùng bị bỏ. Số v có c lần thì đóng góp <b>v × c</b>, hoặc 0.", "Copies are all added or all left out. A value v seen c times gives <b>v × c</b>, or 0."]);
    push(2, ["Đếm một lượt", "Count in one pass"], [`${n} số, ${G.length} giá trị khác nhau.`, `${n} number${es(n)}, ${G.length} different value${es(G.length)}.`], { tb: 1, r: 0, tot: 0, lines: [0, 1] });
    S.slice(0, 20).forEach((q) => push(2, q.ok ? [`Số ${q.v}: ${q.c} chia hết cho ${k}, cộng ${num(q.v * q.c)}`, `Value ${q.v}: ${q.c} is divisible by ${k}, add ${numE(q.v * q.c)}`] : [`Số ${q.v}: ${q.c} không chia hết cho ${k}, bỏ`, `Value ${q.v}: ${q.c} is not divisible by ${k}, skip`], q.ok ? [`${q.v} × ${q.c} = ${num(q.v * q.c)}, tổng thành <b>${num(q.total)}</b>.`, `${q.v} × ${q.c} = ${numE(q.v * q.c)}, the total becomes <b>${numE(q.total)}</b>.`] : [`${q.c} chia ${k} dư ${q.c % k}. Tổng vẫn là ${num(q.total)}.`, `${q.c} divided by ${k} leaves ${q.c % k}. The total stays ${numE(q.total)}.`], { tb: 1, r: q.i + 1, at: q.i, tot: q.total, lines: q.ok ? [2, 3, 4] : [2, 3] }));
    end([`Tổng: <b>${num(answer)}</b>.`, `The total: <b>${numE(answer)}</b>.`], ["Đếm một lượt, xét mỗi giá trị một lần: <b>O(n)</b> thời gian và bộ nhớ.", "One pass to count, one look per value: <b>O(n)</b> time and memory."], ["Điều kiện chỉ dựa vào <b>số lần xuất hiện</b>? Đếm bằng bảng băm trước, rồi xét từng giá trị. Họ hàng: 1748, 3158.", "Does the rule depend only on <b>how often</b> a value appears? Count with a hash map, then look at each value. Relatives: 1748, 3158."], { tb: 1, r: G.length, tot: answer, lines: [5] });
    return { answer, steps, A, k, G };
  },

  draw(st, g, { A, k, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const at = new Map(G.map(([v], i) => [v, i])), good = (i) => G[i][1] % k === 0, first = (i) => A.indexOf(A[i]) === i; y += 4;
    cells("a", A, (v, i) => { const q = at.get(v); return st.one ? (good(q) ? (first(i) ? "g2#" : "red~") : "line") : st.upto || st.tb ? (q === st.at ? (good(q) ? "g2#" : "red") : q < (st.upto ?? st.r) ? (good(q) ? "g2#" : "line-") : "g0") : "g0"; }, { idx: false, max: 48 }); y += 4;
    if (st.one) note("o", ["viền đỏ: bản sao bị quên", "red outline: forgotten copies"], { size: 14, c: "red", bold: true });
    if (st.tb) { table("t", G.map(([v, c], i) => [v, c, i < st.r ? c % k : "", i < st.r ? (good(i) ? v * c : 0) : ""]), (v, i, j) => { const now = i === st.at, seen = i < st.r; return j === 3 && seen ? (good(i) ? "g2#" : "line") : j === 2 && seen ? (good(i) ? "g2" : "red") : now ? "g1" : j === 0 ? "g0" : "line"; }, { top: [["số", "value"], ["số lần", "count"], [`chia ${k} dư`, `mod ${k}`], ["cộng", "adds"]], max: 78, h: 34 }); if (!st.done) note("m", [`tổng: ${st.tot}`, `total: ${st.tot}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
