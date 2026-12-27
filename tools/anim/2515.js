const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2515, Shortest Distance to Target String in a Circular Array. On a circle there are only two ways between two places, straight or around the other side, so the distance is the smaller of d and n − d. Take the least over every place that holds the target. Viewers play, pause, step or scrub, switch language, change speed and try random circles of 3 to 8 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["hi", "am", "go", "cat", "be", "cat", "on"], "cat", 0] },
    ex1: { name: ["Đang đứng ngay tại đó", "Already standing there"], input: [["a", "b", "c", "b"], "c", 2] },
    ex2: { name: ["Không có từ này", "The word is missing"], input: [["i", "eat", "pie"], "ate", 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["at", "be", "cat", "dog", "hi"], L = arr(r(3, 8), () => w[r(0, 4)]); return [L, r(0, 7) ? L[r(0, L.length - 1)] : "sun", r(0, L.length - 1)];
  },
  code: [
    "n, best = len(words), -1",
    "for i, w in enumerate(words):",
    "    if w == target:",
    "        gap = abs(i - startIndex)",
    "        dist = min(gap, n - gap)",
    "        if best == -1 or dist < best:",
    "            best = dist",
    "return best",
  ],

  record([A, T, s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let plain = -1; for (let k = 0; k < n && plain < 0; k++) if (A[(s + k) % n] === T || A[(s - k + n) % n] === T) plain = k;
    const hits = []; A.forEach((w, i) => { if (w === T) hits.push(i); });
    let answer = -1, at = -1; const S = hits.map((i) => { const gap = Math.abs(i - s), d = Math.min(gap, n - gap), up = answer < 0 || d < answer; if (up) { answer = d; at = i; } return { i, gap, d, up, best: answer, at }; });
    if (answer !== plain) throw new Error("recorded run differs from walking both ways");
    const naive = hits.length ? Math.min(...hits.map((i) => Math.abs(i - s))) : -1, fin = { at }, bestWay = at < 0 ? null : { i: at, short: 1 };
    push(0, ["Các từ xếp thành vòng tròn", "The words stand in a circle"], [`Đứng ở vị trí ${s}, mỗi bước sang một ô kề bên. Tới từ <b>"${T}"</b> gần nhất mất mấy bước?`, `Start at position ${s} and move to a neighbour each step. How many steps to the nearest <b>"${T}"</b>?`], {});
    push(0, answer < 0 ? ["Không có từ này: −1", "The word is missing: −1"] : [`Đáp án: ${answer} bước`, `The answer: ${answer} step${es(answer)}`], answer < 0 ? [`Không vị trí nào chứa "${T}".`, `No position holds "${T}".`] : answer ? [`"${T}" ở vị trí ${at} là gần nhất.`, `The "${T}" at position ${at} is the nearest.`] : [`Vị trí ${s} đã là "${T}", không cần đi.`, `Position ${s} already holds "${T}", no walking needed.`], { way: bestWay });
    push(1, naive === answer ? ["Chỉ lấy hiệu hai chỉ số?", "Just subtract the positions?"] : [`Chỉ lấy hiệu hai chỉ số: ra ${naive}, sai`, `Just subtract the positions: ${naive}, wrong`], naive === answer ? ["Như thế là quên rằng sau từ cuối lại tới từ đầu. Đi vòng có thể <b>gần hơn</b>.", "That forgets that the last word is followed by the first. Going around can be <b>shorter</b>."] : [`Đi vòng qua chỗ nối đầu với cuối chỉ mất <b>${answer}</b> bước.`, `Going around, past the join of end and start, takes only <b>${answer}</b> step${es(answer)}.`], naive === answer ? {} : { way: { i: hits.find((i) => Math.abs(i - s) === naive), bad: 1 } });
    push(1, ["Chỉ có đúng hai đường", "There are exactly two ways"], [`Đi thẳng mất d bước thì đi phía kia mất <b>n − d</b> bước, vì cả vòng có n = ${n} bước. Lấy số nhỏ hơn.`, `If the straight way takes d steps, the other takes <b>n − d</b>, since the whole circle is n = ${n} steps. Take the smaller.`], hits.length && answer ? { way: { i: at, both: 1 } } : {});
    push(2, [`Duyệt các từ, tìm "${T}"`, `Go through the words, looking for "${T}"`], [hits.length ? `Có ${hits.length} chỗ: vị trí ${hits.join(", ")}. Các từ khác bỏ qua.` : "So từng từ một, không từ nào khớp.", hits.length ? (hits.length === 1 ? `There is one, at position ${hits[0]}. Other words are skipped.` : `There are ${hits.length}, at positions ${hits.join(", ")}. Other words are skipped.`) : "Compared one by one, no word matches."], { lines: [0, 1, 2] });
    for (const q of S) push(2, [`Vị trí ${q.i}: ${q.d} bước`, `Position ${q.i}: ${q.d} step${es(q.d)}`], [`Đi thẳng ${q.gap}, đi vòng ${n} − ${q.gap} = ${n - q.gap}. ` + (q.up ? `Gần nhất tới giờ: <b>${q.d}</b>.` : `Không gần hơn ${q.best}.`), `Straight ${q.gap}, around ${n} − ${q.gap} = ${n - q.gap}. ` + (q.up ? `The nearest so far: <b>${q.d}</b>.` : `Not nearer than ${q.best}.`)], { way: { i: q.i, both: 1 }, best: q.best, lines: q.up ? [2, 3, 4, 5, 6] : [2, 3, 4, 5] });
    end(answer < 0 ? [`Không có "${T}": <b>−1</b>.`, `There is no "${T}": <b>−1</b>.`] : [`Đường ngắn nhất dài <b>${answer}</b> bước.`, `The shortest way takes <b>${answer}</b> step${es(answer)}.`], ["Xem mỗi từ một lần: <b>O(n)</b> phép so từ, O(1) bộ nhớ.", "Each word is looked at once: <b>O(n)</b> word comparisons, O(1) memory."], ["Khoảng cách trên vòng tròn luôn là <b>min(d, n − d)</b>. Bài họ hàng: 1184, 1652.", "Distance on a circle is always <b>min(d, n − d)</b>. Related: 1184, 1652."], { way: bestWay, lines: [7] });
    return { answer, steps, A, T, s, n };
  },

  draw(st, g, { A, T, s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 22; const q = st.way, dz = q ? (q.i - s + n) % n : 0, gap = q ? Math.abs(q.i - s) : 0;
    const R = ring("w", A, (w, i) => (i === s ? (w === T && st.way && !st.way.bad ? "g2#" : "g1#") : q && i === q.i ? (q.bad ? "red#" : q.short ? "g2#" : "g0#") : w === T ? "g0" : "line"), { R: 96, r: Math.min(23, Math.PI * 96 / n * .7) });
    for (let k = 0; k < n; k++) { const a = R.at(k), b = R.at((k + 1) % n), dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, f = (R.r + 3) / d, cw = q && (k - s + n) % n < dz, straight = q && (q.i >= s ? cw : !cw), sh = gap <= n - gap; let c = "line", w = 2; if (q && dz) { if (q.both) { c = straight ? "g0" : "g3"; w = 4; } else if (q.bad ? straight : straight === sh) { c = q.bad ? "red" : "g2"; w = 5; } } g.line("e" + k, a[0] + dx * f, a[1] + dy * f, b[0] - dx * f, b[1] - dy * f, { c, w }); }
    A.forEach((_, i) => { const [a, b] = R.at(i, R.R + R.r + 11); g.text("ix" + i, a, b, i, { size: 12.5 }); });
    g.text("mid", W / 2, R.cy - 10, g.t(["tìm", "find"]), { size: 13 }); g.text("mid2", W / 2, R.cy + 10, T, { size: 18, bold: true, c: "g0" });
    y += 18;
    if (q && q.both) { note("p1", [`đi thẳng: ${gap} bước`, `straight: ${gap} step${gap === 1 ? "" : "s"}`], { size: 14.5, bold: true, c: "g0" }); note("p2", [`đi vòng: ${n - gap} bước`, `around: ${n - gap} step${n - gap === 1 ? "" : "s"}`], { size: 14.5, bold: true, c: "g3" }); } else note("lg", [`cam: chỗ đứng (${s})`, `orange: the start (${s})`], { size: 13 });
    if (st.best !== undefined) note("bs", [`gần nhất tới giờ: ${st.best}`, `nearest so far: ${st.best}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
