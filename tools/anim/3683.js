const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3683, Earliest Time to Finish One Task. A task that starts at s and lasts t finishes at s + t, so the answer is the smallest s + t, not the earliest start and not the shortest task. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 6 tasks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 9], [8, 1], [3, 4], [2, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 6], [2, 3]]] },
    ex1: { name: ["Hai việc xong cùng lúc", "Two finish together"], input: [[[5, 1], [1, 5], [3, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => [r(1, 9), r(1, 9)])];
  },
  code: [
    "best = infinity",
    "for s, t in tasks:",
    "    best = min(best, s + t)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = A.map(([s, t]) => s + t), answer = [...E].sort((a, b) => a - b)[0], n = A.length, w = E.indexOf(answer);
    const first = A.reduce((b, x, i) => (x[0] < A[b][0] ? i : b), 0), quick = A.reduce((b, x, i) => (x[1] < A[b][1] ? i : b), 0), miss = E[first] > answer || E[quick] > answer;
    push(0, ["Việc nào xong sớm nhất?", "Which task is done first?"], ["Mỗi thanh là một việc: bắt đầu lúc <b>s</b>, kéo dài <b>t</b>. Các việc chạy độc lập với nhau.", "Each bar is one task: it starts at <b>s</b> and lasts <b>t</b>. The tasks run independently."], { k: -1 });
    push(0, [`Sớm nhất: thời điểm ${answer}`, `The earliest: time ${answer}`], [`Việc ${w + 1} bắt đầu lúc ${A[w][0]}, kéo dài ${A[w][1]}, xong lúc <b>${answer}</b>. Không việc nào xong trước đó.`, `Task ${w + 1} starts at ${A[w][0]}, lasts ${A[w][1]} and is done at <b>${answer}</b>. None is done before that.`], { k: -1, win: w });
    push(1, ["Bắt đầu sớm nhất, hay ngắn nhất?", "The earliest start, or the shortest?"], [`Bắt đầu sớm nhất là việc ${first + 1}: xong lúc <b>${E[first]}</b>. Ngắn nhất là việc ${quick + 1}: xong lúc <b>${E[quick]}</b>. ${miss ? `Đáp án là ${answer}, nên chỉ nhìn một con số là chưa đủ.` : "Lần này may mắn đúng, nhưng không phải lúc nào cũng vậy."}`, `The earliest start is task ${first + 1}: done at <b>${E[first]}</b>. The shortest is task ${quick + 1}: done at <b>${E[quick]}</b>. ${miss ? `The answer is ${answer}, so one number alone is not enough.` : "Both happen to be right here, but not always."}`], { k: -1, bad: [first, quick] });
    push(1, ["Chỉ cần nhìn mép phải", "Only the right end matters"], ["Việc xong lúc <b>s + t</b>, chính là mép phải của thanh. Tìm mép phải nằm <b>gần bên trái nhất</b>.", "A task is done at <b>s + t</b>, the right end of its bar. Look for the right end that is <b>furthest to the left</b>."], { k: -1, lines: [0] });
    let b = Infinity, bi = -1;
    A.forEach(([s, t], i) => { const e = s + t, old = b, up = e < b; if (up) { b = e; bi = i; } push(2, [`Việc ${i + 1}: ${s} + ${t} = ${e}`, `Task ${i + 1}: ${s} + ${t} = ${e}`], !i ? [`Việc đầu tiên, tạm giữ <b>${e}</b>.`, `The first task, so keep <b>${e}</b> for now.`] : up ? [`${e} < ${old}, giữ <b>${e}</b>.`, `${e} < ${old}, so keep <b>${e}</b>.`] : [`Không sớm hơn ${b}, bỏ qua.`, `Not earlier than ${b}, so skip it.`], { k: i, bi, best: b, lines: [1, 2] }); });
    if (b !== answer) throw new Error("recorded run differs from sorting");
    end([`Sớm nhất có việc xong lúc <b>${answer}</b>.`, `The first task is done at time <b>${answer}</b>.`], [`Xem mỗi việc một lần: <b>O(n)</b>. Bộ nhớ thêm O(1).`, `Each task is looked at once: <b>O(n)</b>. Extra memory O(1).`], ["Đọc kỹ đề hỏi <b>bắt đầu</b>, <b>kéo dài</b> hay <b>kết thúc</b>. Đổi mỗi việc ra đúng con số được hỏi, rồi lấy nhỏ nhất.", "Check whether it asks about the <b>start</b>, the <b>length</b> or the <b>end</b>. Turn each task into that number, then take the smallest."], { k: n, win: w, best: b, lines: [3] });
    return { answer, steps, A, E };
  },

  draw(st, g, { A, E, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    const hue = (i) => (st.win === i ? "g2#" : st.bad ? (st.bad.includes(i) ? (E[i] > answer ? "red" : "g2") : "line") : st.k === i ? "g1#" : st.bi === i ? "g2" : i < st.k || st.win !== undefined ? "line" : "g0");
    const top = y, S = spans("t", A.map(([s, t]) => [s, s + t]), hue, { lo: 0, pad: 62, h: 34 });
    A.forEach(([s, t], i) => { const shown = st.win !== undefined || st.bad || i <= st.k; g.text("l" + i, S.X(0) - 8, S.Y(i), `${s} + ${t}`, { size: 14, bold: true, a: "end" }); g.text("r" + i, W - 58, S.Y(i), shown ? `= ${E[i]}` : "", { size: 14, bold: true, a: "start", c: hue(i).startsWith("line") ? "soft" : hue(i).replace("#", "") }); });
    g.text("ax", S.X(0) - 8, S.base + 11, ["giờ", "time"], { size: 12.5, a: "end" });
    y += 4;
    if (st.done) ans(String(answer)); else note("b", st.best ? [`sớm nhất tới giờ: ${st.best}`, `earliest so far: ${st.best}`] : [" ", " "], { size: 15, bold: true, c: "g2" });
    g.text("floor", 0, y, "");
  },
};
