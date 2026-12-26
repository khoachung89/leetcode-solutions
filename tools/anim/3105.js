const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3105, Longest Strictly Increasing or Strictly Decreasing Subarray. Keep two counters, the lengths of the strictly rising and strictly falling runs that end at the current number. Each new number updates both in O(1). Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 8, 8, 6, 4, 2, 7]] },
    ex1: { name: ["Toàn số bằng nhau", "All equal"], input: [[3, 3, 3, 3]] },
    ex2: { name: ["Tăng suốt", "Rising all the way"], input: [[1, 2, 4, 7, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 12))];
  },
  code: [
    "def longestMonotonicSubarray(self, nums):",
    "    best = inc = dec = 1",
    "    for i in range(1, len(nums)):",
    "        inc = inc + 1 if nums[i] > nums[i - 1] else 1",
    "        dec = dec + 1 if nums[i] < nums[i - 1] else 1",
    "        best = max(best, inc, dec)",
    "    return best",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, I = [1], D = [1]; let best = 1, seg = [0, 0], up = true; const B = [1];
    for (let i = 1; i < n; i++) { I.push(A[i] > A[i - 1] ? I[i - 1] + 1 : 1); D.push(A[i] < A[i - 1] ? D[i - 1] + 1 : 1); const v = Math.max(I[i], D[i]); if (v > best) { best = v; seg = [i - v + 1, i]; up = I[i] > D[i]; } B.push(best); }
    const answer = best, longest = (f) => { let m = 1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n && f(A[j - 1], A[j]); j++) m = Math.max(m, j - i + 1); return m; };
    if (answer !== Math.max(longest((a, b) => a < b), longest((a, b) => a > b))) throw new Error("recorded run differs from trying every start");
    let loose = 1, ls = [0, 0]; for (const f of [(a, b) => a <= b, (a, b) => a >= b]) for (let i = 0; i < n; i++) for (let j = i + 1; j < n && f(A[j - 1], A[j]); j++) if (j - i + 1 > loose) { loose = j - i + 1; ls = [i, j]; }
    const cut = ([a, b]) => A.slice(a, b + 1).join(", ");
    push(0, ["Đoạn tăng ngặt hoặc giảm ngặt dài nhất", "The longest strictly rising or falling stretch"], ["Đoạn phải <b>liền nhau</b>. Tăng ngặt: số sau lớn hơn số trước. Giảm ngặt: số sau nhỏ hơn số trước.", "It must be <b>contiguous</b>. Strictly rising: each number is larger than the one before. Strictly falling: each is smaller."], { k: 0 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer > 1 ? [`Đoạn <b>${cut(seg)}</b> ${up ? "tăng" : "giảm"} ngặt, dài ${answer}.`, `The stretch <b>${cut(seg)}</b> is strictly ${up ? "rising" : "falling"}, length ${answer}.`] : ["Không cặp kề nào tăng hay giảm, nên chỉ được đoạn <b>một số</b>.", "No neighbours rise or fall, so only a <b>single number</b> works."], { k: 0, seg });
    push(1, ["Hai số bằng nhau có nối được không?", "Can two equal numbers be joined?"], loose !== answer ? [`Nếu cho nối thì <b>${cut(ls)}</b> dài ${loose}, sai. <b>Ngặt</b> nghĩa là bằng nhau cũng <b>cắt đứt</b> đoạn.`, `If so, <b>${cut(ls)}</b> would have length ${loose}, wrong. <b>Strictly</b> means that equal numbers <b>break</b> the stretch.`] : ["Không. <b>Ngặt</b> nghĩa là hai số bằng nhau cũng <b>cắt đứt</b> đoạn, cả tăng lẫn giảm.", "No. <b>Strictly</b> means that equal numbers <b>break</b> the stretch, rising or falling."], loose !== answer ? { k: 0, bad: ls } : { k: 0 });
    push(1, ["Nhớ độ dài đoạn kết thúc tại đây", "Remember the run that ends here"], ["Dò lại từ mọi chỗ bắt đầu tốn <b>O(n²)</b>. Thay vào đó giữ hai số đếm: <b>tăng</b> và <b>giảm</b>. Số mới nối dài thì +1, không thì về 1.", "Restarting from every place is <b>O(n²)</b>. Instead keep two counters, <b>rise</b> and <b>fall</b>. A number that extends the run adds 1, otherwise back to 1."], { k: 0, rows: true });
    push(2, [`Số đầu tiên: ${A[0]}`, `The first number: ${A[0]}`], ["Một số đứng riêng là đoạn dài 1, tính cho cả hai bên.", "A single number is a run of length 1, for both counters."], { k: 1, now: 0, b: 1, lines: [1] });
    for (let i = 1; i < n; i++) {
      const a = A[i - 1], v = A[i], r0 = B[i] > B[i - 1];
      push(2, v > a ? [`${v} > ${a}: tăng lên ${I[i]}, giảm về 1`, `${v} > ${a}: rise is ${I[i]}, fall back to 1`] : v < a ? [`${v} < ${a}: giảm lên ${D[i]}, tăng về 1`, `${v} < ${a}: fall is ${D[i]}, rise back to 1`] : [`${v} = ${a}: cả hai về 1`, `${v} = ${a}: both back to 1`], r0 ? [`Kỷ lục mới: <b>${B[i]}</b>.`, `A new record: <b>${B[i]}</b>.`] : v === a ? [`Bằng nhau thì không tăng cũng không giảm. Dài nhất vẫn là <b>${B[i]}</b>.`, `Equal is neither rising nor falling. The best is still <b>${B[i]}</b>.`] : [`Dài nhất vẫn là <b>${B[i]}</b>.`, `The best is still <b>${B[i]}</b>.`], { k: i + 1, now: i, b: B[i], lines: [2, 3, 4, 5] });
    }
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Một lượt, hai số đếm: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, two counters: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Đoạn liên tiếp dài nhất? Hỏi <b>đoạn kết thúc tại đây</b> dài bao nhiêu. Nó chỉ phụ thuộc vào vị trí ngay trước. Cùng kiểu: 674.", "Longest contiguous stretch? Ask how long <b>the run ending here</b> is. It depends only on the position before. Same idea: 674."], { k: n, seg, b: answer, lines: [6] });
    return { answer, steps, A, I, D };
  },

  draw(st, g, { A, I, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, x = W / 2 + 22, w = W - 60, c = Math.min(50, w / n), edge = x - n * c / 2 - 6, inn = (s, i) => s && i >= s[0] && i <= s[1], L = st.now === undefined ? null : [st.now - Math.max(I[st.now], D[st.now]) + 1, st.now];
    const sh = st.k > 0 || st.rows;
    bars("a", A, 84, (v, i) => (i === st.now ? "g1#" : inn(st.bad, i) ? "red" : inn(st.seg, i) ? "g2#" : inn(L, i) ? "g1" : "g0"), { x, w, max: 50 });
    y += 2;
    const o = { x, w, max: 50, h: 30, size: 16, idx: false }, row = (k, V, col) => cells(k, V.map((v, i) => (i < st.k ? v : "")), (v, i) => (i >= st.k ? "line~" : V[i] === answer && inn(st.seg, i) && i === st.seg[1] ? "g2#" : i === st.now ? col + "#" : col), o);
    if (sh) {
    const P = row("i", I, "g3"), Q = row("d", D, "g4");
    g.text("ti", edge, P.y, g.t(["tăng", "rise"]), { size: 13.5, bold: true, a: "end", c: "g3" });
    g.text("td", edge, Q.y, g.t(["giảm", "fall"]), { size: 13.5, bold: true, a: "end", c: "g4" });
    }
    if (!st.done) note("bs", st.b === undefined ? " " : [`dài nhất: ${st.b}`, `best: ${st.b}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
