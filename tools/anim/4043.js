const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4043, Count Rotations With Exactly K Equal Adjacent Pairs. Every rotation is the same circle of letters cut at one place, so its score is the number of equal neighbours around the circle, minus one if the cut splits an equal pair. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 3 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabba", 2] },
    ex1: { name: ["Cắt đâu cũng như nhau", "Every cut is the same"], input: ["abab", 0] },
    ex2: { name: ["Toàn một chữ", "One letter only"], input: ["zzzz", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(3, 8), () => "abc"[r(0, Math.random() < .3 ? 2 : 1)]).join(""), n = s.length, t = [...s].filter((c, i) => c === s[(i + 1) % n]).length; return [s, Math.min(n - 1, Math.max(0, t - r(0, 1)))];
  },
  code: [
    "n = len(s)",
    "same = [s[i] == s[(i + 1) % n] for i in range(n)]",
    "total = sum(same)",
    "count = 0",
    "for r in range(n):          # cut between r-1 and r",
    "    if total - same[r - 1] == k:",
    "        count += 1",
    "return count",
  ],

  record([s, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, same = [...s].map((c, i) => c === s[(i + 1) % n]), total = same.filter(Boolean).length, rot = (r) => s.slice(r) + s.slice(0, r), score = (t) => [...t].filter((c, i) => i + 1 < t.length && c === t[i + 1]).length;
    let answer = 0; const S = same.map((_, r) => { const cut = same[(r + n - 1) % n], v = total - cut, ok = v === k; if (ok) answer++; return { r, cut, v, ok, cnt: answer }; });
    const plain = S.filter((q) => score(rot(q.r)) === k).length; if (plain !== answer) throw new Error("recorded run differs from building every rotation");
    const first = score(s), other = S.find((q) => q.v !== first), sm = n <= 12, T = (t) => (t.length > 20 ? t.slice(0, 20) + "…" : t);
    push(0, [`Mấy phép xoay có đúng ${k} cặp kề bằng nhau?`, `How many rotations have exactly ${k} equal pair${es(k)}?`], [`Xoay vòng "${T(s)}" có ${n} cách. Điểm của mỗi cách = số vị trí mà chữ <b>giống chữ ngay sau nó</b>.`, `"${T(s)}" has ${n} rotations. The score of each = places where a letter <b>equals the next one</b>.`], {});
    push(0, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`<b>${answer}</b> trong ${n} phép xoay có điểm đúng ${k}.`, `<b>${answer}</b> of the ${n} rotations score${answer === 1 ? "s" : ""} exactly ${k}.`], {});
    push(1, ["Cái bẫy: xoay không đổi điểm?", "The trap: do rotations keep the score?"], other ? [`"${T(s)}" có điểm ${first}, nhưng "${T(rot(other.r))}" có điểm <b>${other.v}</b>. Phải xét từng phép xoay; dựng lại từng chuỗi rồi đếm thì tốn <b>O(n²)</b>.`, `"${T(s)}" scores ${first}, but "${T(rot(other.r))}" scores <b>${other.v}</b>. Each rotation must be checked; building and counting each one costs <b>O(n²)</b>.`] : ["Ở ví dụ này điểm luôn như nhau, nhưng nói chung thì không. Dựng lại từng chuỗi rồi đếm tốn <b>O(n²)</b>.", "Here every rotation scores the same, but that is not so in general. Building and counting each one costs <b>O(n²)</b>."], other ? { show: other.r, bad: true } : {});
    push(1, ["Mọi phép xoay là một vòng tròn", "All rotations are one circle"], ["Chúng chỉ khác nhau <b>chỗ cắt</b>. Cắt ở đâu thì chỉ mất cặp kề <b>tại chỗ đó</b>, các cặp khác còn nguyên.", "They differ only in <b>where it is cut</b>. A cut loses only the pair <b>at that place</b>; the rest stay."], { ring: true });
    push(2, [`Cả vòng có ${total} cặp bằng nhau`, `The circle has ${total} equal pair${es(total)}`], ["Đếm cả cặp <b>chữ cuối và chữ đầu</b>. Các cạnh dày màu xanh là cặp bằng nhau.", "Include the pair <b>last letter and first letter</b>. Thick green edges are equal pairs."], { ring: true, tot: true, lines: [0, 1, 2] });
    if (sm) S.forEach((q) => push(2, [`Bắt đầu ở ${q.r}: ${total} − ${+q.cut} = ${q.v}${q.ok ? ", đếm" : ""}`, `Start at ${q.r}: ${total} − ${+q.cut} = ${q.v}${q.ok ? ", count it" : ""}`], [q.cut ? `Nhát cắt chia đôi một cặp <b>bằng nhau</b>, mất 1. ${q.ok ? `Đúng ${k}.` : `Không phải ${k}.`}` : `Nhát cắt nằm giữa hai chữ khác nhau, không mất gì. ${q.ok ? `Đúng ${k}.` : `Không phải ${k}.`}`, q.cut ? `The cut splits an <b>equal</b> pair, so lose 1. ${q.ok ? `Exactly ${k}.` : `Not ${k}.`}` : `The cut falls between different letters, nothing lost. ${q.ok ? `Exactly ${k}.` : `Not ${k}.`}`], { ring: true, tot: true, show: q.r, ok: q.ok, cnt: q.cnt, lines: q.ok ? [4, 5, 6] : [4, 5] })); else push(2, ["Thử hết các chỗ cắt", "Try every cut"], [`${n} chỗ cắt, ${answer} chỗ cho điểm ${k}.`, `${n} cuts, ${answer} of them score ${k}.`], { tot: true, cnt: answer, lines: [4, 5, 6] });
    end([`<b>${answer}</b> phép xoay.`, `<b>${answer}</b> rotation${es(answer)}.`], ["Đếm một vòng, rồi mỗi chỗ cắt một phép trừ: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "One trip round, then one subtraction per cut: time <b>O(n)</b>, memory <b>O(n)</b>."], ["Nhiều biến thể gần giống nhau? Tính <b>phần chung một lần</b>, rồi chỉ sửa <b>chỗ khác nhau</b>.", "Many near-identical variants? Compute the <b>shared part once</b>, then fix only <b>what differs</b>."], { ring: true, tot: true, cnt: answer, lines: [7] });
    return { answer, steps, s, k, n, same, total, sm };
  },

  draw(st, g, { s, k, n, same, total, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("k", `k = ${k}`, { size: 15, bold: true, c: "g3" });
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else {
    const r0 = st.show, r = r0 ?? 0, line = [...s.slice(r) + s.slice(0, r)], c = st.bad ? "red" : "g2";
    const R = cells("w", line, (v, i) => ((i && line[i - 1] === v) || line[i + 1] === v ? (r0 !== undefined || !st.ring ? c : "g0") : "g0"), { idx: false, max: 40, h: 32 });
    line.forEach((v, i) => { if (line[i + 1] === v && (r0 !== undefined || !st.ring)) g.line("u" + i, R.X(i) + 4, y + 2, R.X(i + 1) - 4, y + 2, { c, w: 4 }); }); y += 12;
    if (st.ring) { const e = ring("r", [...s], (v, i) => (i === r0 ? "g1#" : "g0"), { R: 66, r: Math.min(18, 170 / n) }), cut = r0 === undefined ? -1 : (r0 + n - 1) % n;
    same.forEach((q, i) => { const a = e.at(i), b = e.at((i + 1) % n), d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, z = e.r + 1, eq = q && st.tot; g.line("e" + i, a[0] + ux * z, a[1] + uy * z, b[0] - ux * z, b[1] - uy * z, { c: i === cut ? "red" : eq ? "g2" : "soft", w: eq ? 5 : 2, dash: i === cut }); });
    if (cut >= 0) { const m = [0, 1].map((q) => (e.at(cut)[q] + e.at(r0)[q]) / 2), o = [W / 2, e.cy], d = Math.hypot(m[0] - o[0], m[1] - o[1]) || 1, ux = (m[0] - o[0]) / d, uy = (m[1] - o[1]) / d; g.line("cut", m[0] - ux * 15, m[1] - uy * 15, m[0] + ux * 15, m[1] + uy * 15, { c: "red", w: 3 }); }
    if (st.tot) g.text("tt", W / 2, e.cy, total, { size: 22, bold: true, c: "g2" }); } }
    if (st.cnt !== undefined) note("n", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
