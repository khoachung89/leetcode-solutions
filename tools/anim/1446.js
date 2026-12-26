const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1446, Consecutive Characters. At each letter, either the current run grows by one or a new run starts. The longest run seen is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 10 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bbabbbaab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcode"] },
    ex1: { name: ["Toàn một chữ", "All the same"], input: ["zzzz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => "aab"[r(0, 2)]).join("")];
  },
  code: [
    "best = run = 1",
    "for i in range(1, len(s)):",
    "    run = run + 1 if s[i] == s[i - 1] else 1",
    "    best = max(best, run)",
    "return best",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, toy = n <= 12, run = [1]; for (let i = 1; i < n; i++) run.push(s[i] === s[i - 1] ? run[i - 1] + 1 : 1);
    const answer = Math.max(...run), e = run.indexOf(answer), at = [e - answer + 1, e]; if (Math.max(...s.match(/(.)\1*/g).map((x) => x.length)) !== answer) throw new Error("differs from splitting into runs");
    const cnt = {}; for (const c of s) cnt[c] = (cnt[c] || 0) + 1; const top = Object.keys(cnt).reduce((a, b) => (cnt[b] > cnt[a] ? b : a)), bad = cnt[top] !== answer;
    push(0, ["Đoạn lặp một chữ dài nhất", "The longest run of one letter"], ["Tìm đoạn <b>liền nhau</b> dài nhất chỉ gồm một chữ cái.", "Find the longest stretch of <b>neighbouring</b> equal letters."]);
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], [`Đó là “${s.slice(at[0], at[1] + 1).slice(0, 12)}”.`, `It is “${s.slice(at[0], at[1] + 1).slice(0, 12)}”.`], { at });
    push(1, ["Đếm chữ xuất hiện nhiều nhất?", "Count the most common letter?"], bad ? [`“${top}” xuất hiện ${num(cnt[top])} lần, nhưng chúng <b>không liền nhau</b>. Ra ${num(cnt[top])} là sai.`, `“${top}” appears ${numE(cnt[top])} times, but they are <b>not all together</b>. ${numE(cnt[top])} is wrong.`] : [`Ở đây tình cờ đúng. Với “aba” thì hỏng: “a” có 2 lần nhưng <b>không liền nhau</b>.`, "It happens to work here. With “aba” it fails: “a” appears twice but <b>not together</b>."], bad ? { top } : {});
    push(1, ["Chỉ cần nhìn chữ ngay trước", "Just look at the letter before"], ["<b>Giống</b> thì đoạn đang có dài thêm 1. <b>Khác</b> thì bắt đầu đoạn mới, dài 1.", "<b>Same</b>: the current run grows by 1. <b>Different</b>: a new run starts at 1."]);
    if (toy) { let b = 1; push(2, [`Bắt đầu với “${s[0]}”`, `Start with “${s[0]}”`], ["Đoạn đầu tiên dài 1.", "The first run has length 1."], { i: 0, best: 1, lines: [0] });
      for (let i = 1; i < n; i++) { const up = run[i] > b; b = Math.max(b, run[i]); push(2, run[i] > 1 ? [`“${s[i]}” giống chữ trước: dài ${num(run[i])}`, `“${s[i]}” is the same: length ${numE(run[i])}`] : [`“${s[i]}” khác “${s[i - 1]}”: đếm lại từ 1`, `“${s[i]}” is not “${s[i - 1]}”: back to 1`], up ? [`Kỷ lục mới: <b>${num(b)}</b>.`, `A new best: <b>${numE(b)}</b>.`] : [`Kỷ lục vẫn là ${num(b)}.`, `The best is still ${numE(b)}.`], { i, best: b, lines: [1, 2, 3] }); } }
    else push(2, ["Đi qua từng chữ", "Go through the letters"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Đi một lượt, nhớ hai số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, two numbers to remember: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Hỏi về đoạn liền nhau? Nghĩ tới <b>đoạn đang kết thúc ở đây</b> dài bao nhiêu. Bài 485 và 674 cùng một cách.", "A question about neighbours? Ask how long the run <b>ending here</b> is. Problems 485 and 674 work the same way."], { at, i: n - 1 });
    return { answer, steps, s, n, run, toy };
  },

  draw(st, g, { s, n, run, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(string too long to draw)"]); else {
      y += 4;
      const live = st.i !== undefined && !st.at, R = cells("a", [...s], (c, i) => (st.at && i >= st.at[0] && i <= st.at[1] ? "g2#" : c === st.top ? "red#" : live && i > st.i - run[st.i] && i <= st.i ? (i === st.i ? "g1#" : "g1") : live && i > st.i ? "line" : "g0"), { idx: false, h: 38, max: 48 });
      y += 8;
      const m = Math.max(3, answer), u = 84 / m, base = y + 100;
      if (st.i !== undefined) { run.forEach((v, i) => { if (i > st.i) return; g.box("r" + i, R.X(i), base - v * u / 2, R.c - 12, v * u, { r: 3, ...look(st.at ? (i === st.at[1] ? "g2#" : "g0") : i === st.i ? "g1#" : v === st.best ? "g2" : "g0") }); g.text("n" + i, R.X(i), base + 12, v, { size: 14, bold: true, c: "ink" }); }); g.line("ax", R.X(0) - R.c / 2, base + 1, R.X(n - 1) + R.c / 2, base + 1, { c: "soft", w: 2 }); }
      y = base + 24;
      note("k", st.i !== undefined ? ["cột: độ dài đoạn kết thúc ở chữ đó", "bars: length of the run ending there"] : [" ", " "], { size: 13 });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
