const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2224, Minimum Number of Operations to Convert Time. Turn both times into minutes since midnight. Each step size 60, 15, 5, 1 divides the one before it, so taking the largest step first is optimal. Viewers play, pause, step or scrub, switch language, change speed and try random gaps of 1 to 130 minutes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["09:50", "11:17"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["02:30", "04:35"] },
    ex1: { name: ["Cùng một giờ", "The same time"], input: ["09:41", "09:41"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(0, 1300), b = a + r(1, 130), f = (t) => String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); return [f(a), f(b)];
  },
  code: [
    "diff = minutes(correct) - minutes(current)",
    "ops = 0",
    "for step in (60, 15, 5, 1):",
    "    ops += diff // step",
    "    diff %= step",
    "return ops",
  ],

  record([s, e]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = (t) => t.slice(0, 2) * 60 + +t.slice(3), a = M(s), b = M(e), d = b - a, C = [60, 15, 5, 1], Q = []; let left = d, ops = 0; for (const c of C) { const k = Math.floor(left / c), was = left; left %= c; ops += k; Q.push({ c, k, was, left, ops }); } const answer = ops;
    { const f = [0]; for (let i = 1; i <= d; i++) { f[i] = 1e9; for (const c of C) if (c <= i) f[i] = Math.min(f[i], f[i - c] + 1); } if (f[d] !== answer) throw new Error("differs from the coin table"); }
    const h = (t) => +t.slice(0, 2), m = (t) => +t.slice(3), neg = m(e) < m(s), parts = Q.filter((q) => q.k).map((q) => (q.k > 1 ? `${q.k} × ${q.c}` : String(q.c))).join(" + "), hh = h(e) - h(s), cnt = Q.map((q) => q.k);
    push(0, [`Chỉnh đồng hồ từ ${s} tới ${e}`, `Move the clock from ${s} to ${e}`], ["Mỗi thao tác cộng thêm <b>1, 5, 15 hoặc 60 phút</b>. Cần ít nhất bao nhiêu thao tác?", "Each operation adds <b>1, 5, 15 or 60 minutes</b>. What is the smallest number of operations?"], { f: -1 });
    push(0, [`Đáp án: ${answer} thao tác`, `The answer: ${answer} operation${es(answer)}`], d ? [`Cách nhau ${num(d)} phút: <b>${parts}</b>.`, `The gap is ${numE(d)} minute${es(d)}: <b>${parts}</b>.`] : ["Hai giờ đã giống nhau, không phải làm gì.", "The times are already equal, so there is nothing to do."], { f: 4, gap: 1, cnt });
    push(1, neg ? ["Trừ giờ với giờ, phút với phút?", "Subtract hours and minutes separately?"] : ["Cộng từng phút một?", "Add one minute at a time?"], neg ? [`Giờ: ${h(e)} − ${h(s)} = ${hh}. Phút: ${m(e)} − ${m(s)} = <b>−${m(s) - m(e)}</b>. Số phút bị âm, mà chỉ được cộng thêm. Cách này kẹt.`, `Hours: ${h(e)} − ${h(s)} = ${hh}. Minutes: ${m(e)} − ${m(s)} = <b>−${m(s) - m(e)}</b>. The minutes are negative, but we may only add. This gets stuck.`] : d > 1 ? [`Tốn <b>${num(d)}</b> thao tác, trong khi chỉ cần ${answer}.`, `That takes <b>${numE(d)}</b> operations, while ${answer} ${answer === 1 ? "is" : "are"} enough.`] : d ? ["Ở đây chỉ cách 1 phút nên vừa đủ. Cách xa hơn thì tốn quá nhiều thao tác.", "The gap is only 1 minute, so it works. For a longer gap it takes far too many operations."] : ["Ở đây không cần thao tác nào. Nhưng nếu cách nhau 60 phút thì tốn 60 thao tác thay vì 1.", "No operation is needed here. But a gap of 60 minutes would take 60 operations instead of 1."], { f: -1 });
    push(1, ["Đổi ra phút, rồi lấy bước lớn trước", "Convert to minutes, then use big steps first"], ["60 = 4 × 15, 15 = 3 × 5, 5 = 5 × 1: bước nhỏ gom đủ thì <b>luôn đổi được</b> thành một bước lớn. Vì vậy lấy bước lớn nhất trước là ít nhất.", "60 = 4 × 15, 15 = 3 × 5, 5 = 5 × 1: enough small steps <b>can always be traded</b> for one big step. So taking the biggest first gives the fewest."], { f: -1, cnt: [0, 0, 0, 0], idea: 1 });
    push(2, [`${s} là phút thứ ${num(a)}`, `${s} is minute ${numE(a)}`], [`${h(s)} × 60 + ${m(s)} = ${num(a)}.`, `${h(s)} × 60 + ${m(s)} = ${numE(a)}.`], { f: -1, mn: 1, lines: [0] });
    push(2, [`${e} là phút thứ ${num(b)}`, `${e} is minute ${numE(b)}`], [`${h(e)} × 60 + ${m(e)} = ${num(b)}.`, `${h(e)} × 60 + ${m(e)} = ${numE(b)}.`], { f: -1, mn: 2, lines: [0] });
    push(2, [`Cách nhau ${num(d)} phút`, `The gap is ${numE(d)} minute${es(d)}`], [`${num(b)} − ${num(a)} = <b>${num(d)}</b>.`, `${numE(b)} − ${numE(a)} = <b>${numE(d)}</b>.`], { f: 0, gap: 1, cnt: [0, 0, 0, 0], lines: [0, 1] });
    if (d) Q.forEach((q, i) => push(2, q.k ? [`Bước ${q.c} phút: ${num(q.k)} lần`, `Steps of ${q.c}: ${numE(q.k)} time${es(q.k)}`] : [`Bước ${q.c} phút: không dùng`, `Steps of ${q.c}: not used`], q.k ? [`${num(q.was)} = ${num(q.k)} × ${q.c} + ${num(q.left)}. Còn lại <b>${num(q.left)}</b> phút.`, `${numE(q.was)} = ${numE(q.k)} × ${q.c} + ${numE(q.left)}. That leaves <b>${numE(q.left)}</b> minute${es(q.left)}.`] : [q.was ? `Chỉ còn ${num(q.was)} phút, không đủ một bước ${q.c}.` : "Không còn phút nào.", q.was ? `Only ${numE(q.was)} minute${es(q.was)} left, less than one step of ${q.c}.` : "No minutes are left."], { f: i + 1, now: i, gap: 1, cnt: cnt.map((k, j) => (j <= i ? k : 0)), ops: q.ops, lines: [2, 3, 4] })); else push(2, ["Không còn phút nào để cộng", "There are no minutes to add"], ["Mọi bước đều dùng 0 lần.", "Every step is used 0 times."], { f: 4, gap: 1, cnt, ops: 0, lines: [2, 3, 4] });
    end([d ? `${parts} = ${num(d)} phút: <b>${answer}</b> thao tác.` : "<b>0</b> thao tác.", d ? `${parts} = ${numE(d)} minute${es(d)}: <b>${answer}</b> operation${es(answer)}.` : "<b>0</b> operations."], ["Luôn chỉ có 4 loại bước: <b>O(1)</b>.", "There are always just 4 step sizes: <b>O(1)</b>."], ["Đây là bài đổi tiền. Lấy lớn trước chắc chắn đúng khi mỗi mệnh giá <b>chia hết</b> cho mệnh giá nhỏ hơn. Với 1, 3, 4 và tổng 6 thì sai: phải dùng bảng như bài 322.", "This is making change. Largest first is safe when each coin is a <b>multiple</b> of the next smaller one. With 1, 3, 4 and a total of 6 it fails: use a table, as in problem 322."], { f: 4, gap: 1, cnt, lines: [5] });
    return { answer, steps, s, e, d, C, Q, mm: [[num(a), numE(a)], [num(b), numE(b)]], dd: [num(d), numE(d)] };
  },

  draw(st, g, { s, e, d, C, Q, mm, dd, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const xa = Math.max(50, W / 2 - 140), xb = W - xa, box = (k, x, t, on) => g.box(k, x, y + 21, 84, 40, { t, size: 20, bold: true, r: 8, ...look(on ? "g1#" : "g0") });
    box("s", xa, s, st.mn === 1); box("e", xb, e, st.mn === 2); g.line("ar", xa + 46, y + 25, xb - 46, y + 25, { arrow: true, c: "soft", w: 2 });
    if (st.gap) g.text("gp", W / 2, y + 9, d + g.t([" phút", " min"]), { size: 15, bold: true, c: "ink" });
    if (st.mn >= 1) { g.text("m1", xa, y + 54, g.t(["phút ", "minute "]) + g.t(mm[0]), { size: 14, bold: true, c: "ink" }); if (st.mn >= 2) g.text("m2", xb, y + 54, g.t(["phút ", "minute "]) + g.t(mm[1]), { size: 14, bold: true, c: "ink" }); }
    y += st.mn ? 70 : 54;
    if (st.gap && d) { const w = W - 16, u = w / d, Y = y + 20; let t = 0; g.box("bar", W / 2, Y, w, 34, { t: "", r: 5, c: "line", fill: "pane", layer: 0 }); Q.forEach((q, i) => { if (i < st.f) for (let j = 0; j < Math.min(q.k, 40); j++) { const x = 8 + (t + q.c / 2) * u, bw = q.c * u; g.box("g" + i + "_" + j, x, Y, Math.max(1.5, bw - (bw > 8 ? 3 : 1)), 30, { t: bw > 19 ? q.c : "", size: 14, bold: true, r: bw > 8 ? 5 : 0, c: i === st.now ? "g1" : "g2", fill: bw > 19 ? "tint" : "solid", ink: "ink" }); t += q.c; } }); y += 48; if (st.f < 4 || st.now === 3) { note("lf", [`còn lại: ${st.f ? Q[st.f - 1].left : d} phút`, `left: ${st.f ? Q[st.f - 1].left : d} min`], { size: 14.5, bold: true, c: "ink" }); } }
    if (st.cnt) { y += 6; const c = Math.min(76, (W - 10) / 4), X = (i) => W / 2 + (i - 1.5) * c; C.forEach((v, i) => { g.box("c" + i, X(i), y + 19, c - 12, 36, { t: "+" + v, size: 17, bold: true, r: 8, ...look(i === st.now ? "g1#" : i < st.f && st.cnt[i] ? "g2" : st.idea ? "g0" : "line") }); if (!st.idea) g.text("n" + i, X(i), y + 52, "× " + st.cnt[i], { size: 16, bold: true, c: i === st.now ? "g1" : st.cnt[i] ? "g2" : "soft" }); else if (i) g.text("dv" + i, X(i) - c / 2, y + 50, ["", "4 ×", "3 ×", "5 ×"][i], { size: 14, bold: true, c: "g2" }); }); y += 68; }
    if (st.ops !== undefined && !st.done) note("op", [`số thao tác: ${st.ops}`, `operations: ${st.ops}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
