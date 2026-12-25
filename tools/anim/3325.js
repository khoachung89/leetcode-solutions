const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3325, Count Substrings With K-Frequency Characters I. Once a piece has some letter k times, every longer piece from the same start has it too. So a sliding window finds the earliest end for each start and counts all the later ends in one go. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacbab", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abacb", 2] },
    ex1: { name: ["Toàn cùng một chữ", "All one letter"], input: ["aaaa", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => "abc"[r(0, 2)]).join(""), r(2, 3)];
  },
  code: [
    ["trái = 0,   đáp án = 0,   các bộ đếm = 0", "left = 0,   answer = 0,   all counters = 0"],
    ["với mỗi vị trí phải:", "for each position right:"],
    ["    đếm[s[phải]] += 1", "    count[s[right]] += 1"],
    ["    khi đếm[s[phải]] ≥ k:", "    while count[s[right]] ≥ k:"],
    ["        đáp án += n − phải          (mọi chỗ kết thúc từ đây trở đi)", "        answer += n − right          (every end from here on)"],
    ["        đếm[s[trái]] −= 1,   trái += 1", "        count[s[left]] −= 1,   left += 1"],
    ["trả về đáp án", "return answer"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 10, C = new Map(), T = []; let l = 0, answer = 0, f = null; const id = [...new Set(s)].sort(), snap = () => id.map((c) => [c, C.get(c) || 0]); for (let i = 0; i < n; i++) { const c = s[i]; C.set(c, (C.get(c) || 0) + 1); if (sm) T.push({ l, i, C: snap(), c, m: C.get(c), a: answer }); while (C.get(c) >= k) { answer += n - i; f ??= [l, i]; if (sm) T.push({ l, i, C: snap(), c, hit: true, a: answer }); C.set(s[l], C.get(s[l]) - 1); l++; } }
    push(0, [`Có chữ nào xuất hiện ít nhất ${num(k)} lần?`, `Does some letter appear at least ${numE(k)} time${es(k)}?`], ["Đếm các <b>chuỗi con liên tiếp</b> có một chữ như vậy.", "Count the <b>contiguous pieces</b> that have such a letter."], {});
    push(0, [`Có ${num(answer)} chuỗi con`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} piece${es(answer)}`], f ? [`Ví dụ “${sm ? s.slice(f[0], f[1] + 1) : "…"}” là một chuỗi con đạt.`, `For example, “${sm ? s.slice(f[0], f[1] + 1) : "…"}” is one of them.`] : ["Không chuỗi con nào đạt.", "No piece qualifies."], f ? { l: f[0], i: f[1], ex: true } : {});
    push(1, ["Xét mọi cặp đầu cuối?", "Look at every start and end?"], ["n² chuỗi con, mỗi cái lại phải đếm chữ.", "n² pieces, each needing its letters counted."], {});
    push(2, ["Đạt rồi thì dài hơn cũng đạt", "Once it qualifies, longer does too"], [`Với một chỗ bắt đầu, tìm <b>chỗ kết thúc sớm nhất</b>; mọi chỗ sau đó đều được tính.`, "For one start, find <b>the earliest end</b>; every later end counts as well."], { l: 0, i: -1, C: sm ? id.map((c) => [c, 0]) : null, a: 0, lines: [0] });
    T.forEach((t) => push(2, t.hit ? [`Từ ${t.l}: thêm ${num(n - t.i)} chuỗi con`, `From ${t.l}: ${numE(n - t.i)} more piece${es(n - t.i)}`] : [`Thêm chữ “${t.c}”`, `Add the letter “${t.c}”`], t.hit ? [`Kết thúc ở ${t.i}${t.i < n - 1 ? ` tới ${n - 1}` : ""} đều đạt. Rồi <b>bỏ chữ đầu</b> “${s[t.l]}”.`, `Ending at ${t.i}${t.i < n - 1 ? ` to ${n - 1}` : ""} all qualify. Then <b>drop the first letter</b> “${s[t.l]}”.`] : [t.m >= k ? `Trong cửa sổ có ${num(t.m)} chữ ${t.c}: <b>đủ ${num(k)}</b>.` : `Trong cửa sổ có ${num(t.m)} chữ ${t.c}, chưa đủ ${num(k)}.`, t.m >= k ? `The window now has ${numE(t.m)} of ${t.c}: <b>that is ${numE(k)}</b>.` : `The window has ${numE(t.m)} of ${t.c}, not yet ${numE(k)}.`], { ...t, lines: t.hit ? [3, 4, 5] : [1, 2] })); if (!sm) push(2, ["Trượt cửa sổ", "Slide the window"], ["Hai đầu chỉ tiến, không lùi.", "Both ends only move forward."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> chuỗi con.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> piece${es(answer)}.`], ["Mỗi chữ vào và ra cửa sổ một lần: <b>O(n)</b>.", "Each letter enters and leaves once: <b>O(n)</b>."], ["Đạt rồi thì dài hơn vẫn đạt? <b>Cửa sổ trượt</b>, đếm cả loạt chỗ kết thúc.", "Longer keeps qualifying? <b>Slide a window</b> and count all later ends at once."], { lines: [6] });
    return { answer, steps, s, k, sm };
  },

  draw(st, g, { s, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, iw = (i) => st.l != null && i >= st.l && i <= st.i, X = cells("s", [...s], (c, i) => (iw(i) ? ((st.hit || st.ex) && c === s[st.i] ? "g2!" : i === st.i && !st.ex ? "g1!" : "g0") : st.l != null && i < st.l ? "-" : ""), { max: 40, h: 36 });
    if (st.C) { chips("z", st.C.map(([c, v]) => `${c}: ${v}`), (_, i) => (st.C[i][1] >= k ? "g2!" : st.C[i][0] === st.c ? "g1!" : st.C[i][1] ? "g0" : "-"), { size: 14, min: 44 }); note("an", [`đáp án tới giờ: ${st.a}`, `answer so far: ${st.a}`], { bold: true }); }
    if (st.hit) for (let e = st.i; e < n; e++) { const x1 = X.X(st.l) - X.c / 2, x2 = X.X(e) + X.c / 2; g.box("p" + e, (x1 + x2) / 2, y + 10, x2 - x1, 18, { t: s.slice(st.l, e + 1), size: 13, bold: true, r: 4, ...look("g2") }); y += 21; } }
    if (st.done) ans([`${answer} chuỗi con`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
