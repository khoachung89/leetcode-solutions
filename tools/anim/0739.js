const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 739, Daily Temperatures. Days wait for a warmer one. The waiting days are never warmer towards the end, so a new day only has to look at the last ones waiting: those that are cooler get their answer and leave. Viewers play, pause, step or scrub, switch language, change speed and try random one to nine temperatures.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[70, 73, 68, 65, 71, 66, 75]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[73, 74, 75, 71, 69, 72, 76, 73]] },
    ex1: { name: ["Ngày càng lạnh", "Colder every day"], input: [[100, 90, 80, 70]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(60, 72))];
  },
  code: [
    ["chờ = ngăn xếp rỗng,     mọi đáp án = 0", "waiting = empty stack,     all answers = 0"],
    ["với mỗi ngày i:", "for each day i:"],
    ["    ngày j cuối ngăn xếp lạnh hơn ngày i:", "    while the last waiting day j is cooler than day i:"],
    ["        đáp án[j] = i − j,     bỏ j ra", "        answer[j] = i − j,     take j out"],
    ["    cho i vào chờ", "    put i in waiting"],
    ["trả về đáp án", "return answers"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, st = [], answer = Array(n).fill(0), S = []; let look = 0; A.forEach((t, i) => { const pp = []; while (st.length && A[st.at(-1)] < t) { const j = st.pop(); answer[j] = i - j; pp.push(j); } st.push(i); if (n <= 12) S.push({ i, pp, w: [...st], a: [...answer] }); }); for (let i = 0; i < Math.min(n, 3000); i++) look += answer[i] || n - 1 - i; const sm = n <= 12, f = answer.findIndex((v) => v > 0);
    push(0, ["Bao giờ thì ấm hơn?", "When will it be warmer?"], ["Mỗi cột là nhiệt độ một ngày. Với từng ngày, phải đợi <b>mấy ngày nữa</b> mới có ngày ấm hơn hẳn? Không bao giờ có thì ghi 0.", "Each bar is the temperature of a day. For every day, <b>how many days</b> until one that is strictly warmer? Write 0 if there is none."], { i: -1, w: [] });
    push(0, ["Đáp án cho từng ngày", "An answer for each day"], f >= 0 ? [`Chẳng hạn ngày ${f} (${A[f]}°) đợi ${num(answer[f])} ngày tới ${A[f + answer[f]]}°.`, `Day ${f} (${A[f]}°) for example waits ${numE(answer[f])} day${es(answer[f])} for ${A[f + answer[f]]}°.`] : ["Không ngày nào có ngày ấm hơn phía sau.", "No day has a warmer one after it."], { i: -1, w: [], all: 1 });
    push(1, ["Từng ngày nhìn về phía trước?", "Look ahead from every day?"], [`Ở đây ${num(look)} lần nhìn. Nếu trời lạnh dần suốt 100.000 ngày thì là <b>5 tỷ</b> lần, mà toàn nhìn lại <b>những ngày đã nhìn</b>.`, `Here ${numE(look)} look${es(look)}. If 100,000 days get colder and colder it is <b>5 billion</b>, always at <b>days already looked at</b>.`], { i: -1, w: [] });
    push(2, ["Đảo lại: ngày mới trả lời cho ngày cũ", "Turn it round: new days answer old ones"], ["Các ngày chưa có đáp án thì <b>đứng chờ</b>. Dãy chờ không bao giờ ấm lên về cuối, vì ngày lạnh hơn đã được trả lời rồi. Nên ngày mới chỉ cần xem <b>từ cuối dãy chờ</b>, gặp ngày không lạnh hơn thì dừng.", "Days without an answer <b>wait</b>. The waiting line never gets warmer towards its end, as cooler days were already answered. So a new day only looks <b>from the end of the line</b> and stops at the first one that is not cooler."], { i: -1, w: [], a: Array(n).fill(0), lines: [0] });
    if (sm) S.forEach((t) => push(2, t.pp.length ? [`Ngày ${t.i} (${A[t.i]}°) trả lời cho ${t.pp.length} ngày`, `Day ${t.i} (${A[t.i]}°) answers ${t.pp.length}`] : [`Ngày ${t.i} (${A[t.i]}°): vào chờ`, `Day ${t.i} (${A[t.i]}°): wait`], t.pp.length ? [`${t.pp.map((j) => `Ngày ${j} (${A[j]}°): đợi <b>${t.i - j}</b>`).join(". ")}. Rồi ngày ${t.i} vào chờ.`, `${t.pp.map((j) => `Day ${j} (${A[j]}°): <b>${t.i - j}</b>`).join(". ")}. Then day ${t.i} waits.`] : [t.i ? "Ngày chờ cuối không lạnh hơn, dừng ngay." : "Chưa có ai chờ.", t.i ? "The last one waiting is not cooler, stop at once." : "Nobody is waiting yet."], { i: t.i, w: t.w, pp: t.pp, a: t.a, lines: t.pp.length ? [1, 2, 3, 4] : [1, 4] })); else push(2, ["Đi qua từng ngày", "Go day by day"], [`${num(n)} ngày.`, `${numE(n)} days.`], { i: -1, w: [], lines: [1, 2, 3, 4] });
    end([sm ? `<b>[${answer.join(", ")}]</b>.` : `${num(n)} đáp án.`, sm ? `<b>[${answer.join(", ")}]</b>.` : `${numE(n)} answers.`], ["Mỗi ngày vào chờ một lần, ra một lần: <b>O(n)</b>.", "Every day enters and leaves the line once: <b>O(n)</b>."], ["\"Phần tử lớn hơn kế tiếp\" = <b>ngăn xếp đơn điệu</b>.", "\"Next greater element\" = <b>a monotonic stack</b>."], { i: n, w: sm ? S.at(-1).w : [], a: answer, all: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, answer };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const u = Math.min(44, (W - 66) / n), x0 = (W - 54 - n * u) / 2 + 54, X = (i) => x0 + (i + 0.5) * u, lo = Math.min(...A), hi = Math.max(...A), H = 104, h = (v) => 20 + (hi > lo ? (v - lo) / (hi - lo) : 1) * (H - 20), yb = y + H + 56, w = new Set(st.w), pp = new Set(st.pp || []); A.forEach((t, i) => { const cur = st.i === i, c = cur ? "g1" : pp.has(i) ? "g2" : w.has(i) && !st.done ? "g0" : "soft", bh = h(t); g.box("b" + i, X(i), yb - bh / 2, u * 0.62, bh, { r: 4, c, fill: cur || pp.has(i) ? "solid" : "tint", dim: st.i >= 0 && i > st.i }); g.text("t" + i, X(i), yb - bh - 11, String(t), { size: 13.5, bold: true, c: c === "soft" ? "ink" : c }); g.text("d" + i, X(i), yb + 13, String(i), { size: 12, c: "soft" }); }); (st.pp || []).forEach((j) => { const top = Math.max(...A.slice(j, st.i + 1).map(h)) + 22; g.line("a" + j, X(j), yb - h(A[j]) - 20, X(st.i) - u * 0.2, yb - h(A[st.i]) - 20, { c: "g2", w: 2.6, arrow: true, bend: Math.min(24, 8 + (st.i - j) * 5) }); }); g.text("ld", x0 - 6, yb + 13, g.t(["ngày", "day"]), { size: 12, c: "soft", a: "end" }); const ya = yb + 42; g.text("la", x0 - 6, ya, g.t(["đợi", "wait"]), { size: 12.5, c: "soft", a: "end" }); A.forEach((_, i) => { const kn = st.all || (st.a && st.a[i] > 0), v = answer[i]; g.box("r" + i, X(i), ya, u - 6, 28, { t: kn ? String(v) : "", size: 15, bold: true, r: 5, c: kn ? "g2" : "line", fill: kn ? "tint" : "pane", on: pp.has(i) }); }); y = ya + 22; note("wl", st.a && !st.done ? [`đang chờ: ${st.w.length ? st.w.map((i) => A[i] + "°").join(", ") : "không ai"}`, `waiting: ${st.w.length ? st.w.map((i) => A[i] + "°").join(", ") : "nobody"}`] : [" ", " "], { size: 13.5, c: "g0", bold: true }); }
    if (st.done) ans(sm && n <= 10 ? "[" + answer.join(", ") + "]" : [`${n} đáp án`, `${n} answers`]);
    g.text("floor", 0, y, "");
  },
};
