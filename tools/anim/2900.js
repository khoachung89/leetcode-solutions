const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2900, Longest Unequal Adjacent Groups Subsequence I. Words inside one run of equal group labels can never stand together, so each run gives at most one word, and taking the first word of every run reaches that limit. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 6 words in two groups.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["red", "rose", "blue", "ruby", "bay", "boat"], [0, 0, 1, 0, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["a", "b", "c", "d"], [1, 0, 1, 1]] },
    ex1: { name: ["Cả danh sách cùng nhóm", "All in one group"], input: [["pen", "ink", "book"], [1, 1, 1]] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6), w = ["sun", "sea", "map", "fox", "owl", "cup", "hat", "ice", "bus", "key"].sort(() => Math.random() - .5); return [w.slice(0, n), arr(n, () => r(0, 1))];
  },
  code: [
    "result = []",
    "for i, word in enumerate(words):",
    "    if i == 0 or groups[i] != groups[i - 1]:",
    "        result.append(word)",
    "return result",
  ],

  record([A, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, pick = [], run = []; A.forEach((_, i) => { const ok = i === 0 || G[i] !== G[i - 1]; if (ok) pick.push(i); run.push(pick.length); });
    const answer = pick.map((i) => A[i]), R = pick.length, dp = [0, 0]; for (const v of G) dp[v] = Math.max(dp[v], dp[1 - v] + 1); if (Math.max(...dp) !== R) throw new Error("the runs differ from the longest alternating choice"); if (pick.some((i, t) => t && G[i] === G[pick[t - 1]])) throw new Error("two neighbours share a group");
    const c1 = G.filter((v) => v).length, c0 = n - c1, mix = Math.min(n, 2 * Math.min(c0, c1) + 1), trap = mix > R, runs = `${R} run${es(R)}`;
    push(0, ["Chọn nhiều từ nhất, hai từ kề nhau khác nhóm", "Pick the most words, neighbours in different groups"], ["Giữ nguyên thứ tự ban đầu. Trong các từ được chọn, hai từ <b>đứng cạnh nhau</b> phải có nhãn <b>khác nhau</b> (0 hoặc 1).", "Keep the original order. Among the chosen words, any two <b>next to each other</b> must have <b>different</b> labels (0 or 1)."], {});
    push(0, [`Nhiều nhất ${R} từ`, `At most ${R} word${es(R)}`], [`Ví dụ: <b>${answer.join(", ")}</b>, nhãn ${pick.map((i) => G[i]).join(", ")}.`, `For example <b>${answer.join(", ")}</b>, with label${es(R)} ${pick.map((i) => G[i]).join(", ")}.`], { k: n });
    push(1, trap ? [`Có ${c0} từ nhóm 0, ${c1} từ nhóm 1: chọn được ${mix}?`, `${c0} in group 0 and ${c1} in group 1: so ${mix}?`] : ["Thử mọi cách chọn?", "Try every choice?"], trap ? ["Chỉ đúng nếu được <b>xếp lại</b>. Ở đây phải giữ thứ tự, mà các từ cùng nhóm lại đứng <b>liền nhau</b>, không có gì chen vào giữa.", "That works only if you may <b>rearrange</b>. The order is fixed here, and words of one group stand <b>side by side</b> with nothing in between."] : [`Mỗi từ lấy hoặc bỏ: 2^${n} = ${num(2 ** Math.min(n, 30))} cách, thêm một từ là gấp đôi.`, `Take or leave each word: 2^${n} = ${numE(2 ** Math.min(n, 30))} ways, doubling with every extra word.`], {});
    push(1, ["Mỗi đoạn cùng nhãn góp tối đa một từ", "Each run of equal labels gives one word at most"], [`Lấy hai từ trong cùng một đoạn thì chúng sẽ kề nhau mà <b>cùng nhóm</b>. Có ${R} đoạn, nên không thể quá <b>${R}</b> từ.`, `Two words from the same run would end up neighbours in the <b>same group</b>. There ${R === 1 ? "is" : "are"} ${runs}, so no more than <b>${R}</b> word${es(R)}.`], { runs: n });
    A.forEach((s, i) => { const ok = pick.includes(i); push(2, ok ? [`“${s}”: mở đoạn mới, lấy`, `“${s}”: a new run, take it`] : [`“${s}”: vẫn nhóm ${G[i]}, bỏ qua`, `“${s}”: still group ${G[i]}, skip`], i === 0 ? ["Từ đầu tiên luôn được lấy.", "The first word is always taken."] : ok ? [`Nhãn đổi từ ${G[i - 1]} sang <b>${G[i]}</b>, nên khác nhóm với từ vừa lấy.`, `The label goes from ${G[i - 1]} to <b>${G[i]}</b>, so it differs from the last word taken.`] : [`Cùng nhãn với từ ngay trước, tức là cùng đoạn. Đoạn này đã có “${A[pick[run[i] - 1]]}” rồi.`, `Same label as the word before, so the same run. This run already gave “${A[pick[run[i] - 1]]}”.`], { i, k: i + 1, runs: i + 1, lines: i ? (ok ? [1, 2, 3] : [1, 2]) : [0, 1, 2, 3] }); });
    end([`Một lựa chọn dài nhất: <b>${answer.join(", ")}</b>.`, `One longest choice: <b>${answer.join(", ")}</b>.`], ["Mỗi từ xem một lần: <b>O(n)</b>.", "Each word is looked at once: <b>O(n)</b>."], ["Thay vì tìm kiếm, hãy tìm <b>giới hạn trên</b> (số đoạn) rồi chỉ ra cách <b>đạt đúng giới hạn đó</b>.", "Instead of searching, find an <b>upper limit</b> (the number of runs), then show a way to <b>reach it exactly</b>."], { k: n, runs: n, lines: [4] });
    return { answer, steps, A, G, n, pick, run };
  },

  draw(st, g, { A, G, n, pick, run, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const i = st.i ?? -1, k = st.k || 0, gc = (t) => (G[t] ? "g3" : "g0");
    if (n > 9) note("big", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { note("h", ["trên: từ, dưới: nhãn nhóm", "top: word, below: group label"], { size: 13, c: "soft" });
    const T = table("t", [A, G], (v, a, t) => { const now = t === i ? "!" : ""; if (a) return gc(t) + now; return t < k ? (pick.includes(t) ? "g2#" : t === i ? "red!" : "line-") : gc(t); }, { max: 58, h: 40, size: 16 });
    if (st.runs) { y += 4; const last = run[st.runs - 1]; for (let q = 1; q <= last; q++) { const a = run.indexOf(q), b = Math.min(st.runs - 1, run.lastIndexOf(q)), xa = T.X(a) - T.c / 2 + 5, xb = T.X(b) + T.c / 2 - 5; g.line("rl" + q, xa, y + 2, xb, y + 2, { c: gc(a), w: 3.5 }); g.text("rt" + q, (xa + xb) / 2, y + 16, [`đoạn ${q}`, `run ${q}`], { size: 12.5, bold: true, c: gc(a) }); } y += 30; } }
    if (st.part === 2) note("p", [`đã lấy: ${pick.filter((t) => t < k).map((t) => A[t]).join(", ")}`, `taken: ${pick.filter((t) => t < k).map((t) => A[t]).join(", ")}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(answer.join(", "));
    g.text("floor", 0, y, "");
  },
};
