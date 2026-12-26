const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1629, Slowest Key. A press lasts from the previous release to its own release. Keep the longest, and on a tie the later letter of the alphabet. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 6 key presses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 29, 49, 50], "cbcd"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[12, 23, 36, 46, 62], "spuda"] },
    ex1: { name: ["Mọi lần đều bằng nhau", "All equal"], input: [[3, 6, 9], "bca"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6); let t = 0; return [arr(n, () => (t += r(2, 12))), arr(n, () => "abcdef"[r(0, 5)]).join("")];
  },
  code: [
    "best_key, best = keys[0], times[0]",
    "for i in range(1, len(times)):",
    "    d = times[i] - times[i - 1]",
    "    if d > best or (d == best and keys[i] > best_key):",
    "        best_key, best = keys[i], d",
    "return best_key",
  ],

  record([T, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, D = T.map((t, i) => t - (i ? T[i - 1] : 0)), S = []; let b = 0; for (let i = 1; i < n; i++) { const o = b, tie = D[i] === D[b], win = D[i] > D[b] || (tie && K[i] > K[b]); if (win) b = i; S.push({ i, o, tie, win, b }); } const answer = K[b], toy = n <= 8 && T[n - 1] <= 120;
    { const m = Math.max(...D), q = [...K].filter((_, i) => D[i] === m).sort().pop(); if (q !== answer) throw new Error("differs from filtering the longest"); }
    const last = K[n - 1], bad = last !== answer, f1 = D.indexOf(D[b]), tieBad = K[f1] !== answer;
    push(0, ["Phím nào được giữ lâu nhất?", "Which key was held longest?"], ["Đề cho <b>thời điểm nhả</b> từng phím. Phím sau được bấm ngay khi phím trước nhả. Bằng nhau thì lấy chữ <b>đứng sau</b> trong bảng chữ cái.", "We get each key's <b>release time</b>. The next key goes down as the last one comes up. On a tie, take the <b>later letter</b>."]);
    push(0, [`Đó là “${answer}”`, `It is “${answer}”`], [`Được giữ ${num(D[b])} đơn vị thời gian.`, `It was held for ${numE(D[b])} time unit${es(D[b])}.`], { hit: b, D: n });
    push(1, ["Lấy phím có số lớn nhất?", "Take the key with the largest number?"], bad ? [`Ra “<b>${last}</b>”, sai: ${num(T[n - 1])} là <b>lúc nhả</b>, còn phím đó chỉ được giữ ${num(D[n - 1])}.${tieBad ? " Và có hai phím bằng nhau nên phải xét cả chữ cái." : ""}`, `That gives “<b>${last}</b>”, wrong: ${numE(T[n - 1])} is <b>when</b> it was released, but it was held for only ${numE(D[n - 1])}.${tieBad ? " And there is a tie, so the letters matter too." : ""}`] : ["Ở đây tình cờ đúng. Nhưng con số đó là <b>lúc nhả</b>, không phải <b>giữ bao lâu</b>.", "It happens to work here. But that number is <b>when</b> the key was released, not <b>how long</b> it was held."], bad ? { bad: n - 1 } : {});
    push(1, ["Thời gian giữ = hiệu hai lần nhả", "Time held = gap between two releases"], ["Lấy lúc nhả phím này <b>trừ</b> lúc nhả phím trước. Phím đầu tiên bấm từ thời điểm 0.", "Take this release time <b>minus</b> the one before. The first key goes down at time 0."], { D: 0 });
    if (toy) { push(2, [`“${K[0]}” giữ ${num(D[0])}`, `“${K[0]}” was held ${numE(D[0])}`], ["Tạm coi là lâu nhất.", "The longest so far."], { D: 1, i: 0, best: 0, lines: [0] });
      S.forEach((e) => push(2, [`“${K[e.i]}”: ${num(T[e.i])} − ${num(T[e.i - 1])} = ${num(D[e.i])}`, `“${K[e.i]}”: ${numE(T[e.i])} − ${numE(T[e.i - 1])} = ${numE(D[e.i])}`], e.tie ? (e.win ? [`Bằng nhau, mà “${K[e.i]}” <b>đứng sau</b> “${K[e.o]}”: thay.`, `A tie, and “${K[e.i]}” comes <b>after</b> “${K[e.o]}”: replace.`] : [`Bằng nhau, nhưng “${K[e.i]}” không đứng sau “${K[e.o]}”: giữ nguyên.`, `A tie, but “${K[e.i]}” does not come after “${K[e.o]}”: keep it.`]) : e.win ? [`Lâu hơn ${num(D[e.o])}: đây là phím mới dẫn đầu.`, `Longer than ${numE(D[e.o])}: a new leader.`] : [`Ngắn hơn ${num(D[e.o])}: bỏ qua.`, `Shorter than ${numE(D[e.o])}: skip.`], { D: e.i + 1, i: e.i, best: e.b, lines: e.win ? [1, 2, 3, 4] : [1, 2, 3] })); }
    else push(2, ["So từng lần bấm", "Compare the presses"], [`${num(n)} lần bấm.`, `${numE(n)} presses.`], { lines: [1, 2, 3, 4] });
    end([`“<b>${answer}</b>”.`, `“<b>${answer}</b>”.`], ["Một lượt: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Đề cho <b>mốc thời gian</b> mà hỏi <b>khoảng thời gian</b>? Lấy hiệu trước. Và luôn đọc kỹ luật khi <b>bằng nhau</b>.", "Given <b>points in time</b> but asked about <b>durations</b>? Take differences first. And always read the <b>tie</b> rule."], { hit: b, D: n });
    return { answer, steps, T, K, D, n, toy };
  },

  draw(st, g, { T, K, D, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(không tiện vẽ)", "(not practical to draw)"]); else {
      const c = Math.min(56, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, L = (i) => (i === st.hit ? "g2#" : i === st.bad ? "red#" : i === st.i ? "g1#" : i === st.best ? "g2" : "g0");
      const a = 12, u = (W - 24) / T[n - 1]; note("h", ["dòng thời gian", "timeline"], { size: 13 });
      T.forEach((t, i) => { const p = i ? T[i - 1] : 0, w = (t - p) * u; g.box("s" + i, a + (p + t) / 2 * u, y + 15, Math.max(3, w - 2), 28, { t: w > 16 ? K[i] : "", size: 14.5, bold: true, r: 4, ...look(L(i)) }); }); y += 40;
      note("hk", ["phím", "keys"], { size: 13 }); [...K].forEach((k, i) => g.box("k" + i, X(i), y + 16, c - 8, 32, { t: k, size: 17, bold: true, r: 6, ...look(L(i)) })); y += 38;
      note("ht", ["lúc nhả", "release time"], { size: 13 }); T.forEach((t, i) => g.text("t" + i, X(i), y + 10, t, { size: 15, bold: true, c: i === st.bad ? "red" : "ink" })); y += 24;
      if (st.D) { note("hd", ["giữ bao lâu", "time held"], { size: 13 }); D.forEach((d, i) => { if (i < st.D) g.box("d" + i, X(i), y + 16, c - 8, 30, { t: d, size: 16, bold: true, r: 6, ...look(L(i)) }); }); y += 38; } else y += 60;
    }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
