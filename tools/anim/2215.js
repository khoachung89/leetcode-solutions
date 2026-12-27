const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2215, Find the Difference of Two Arrays. Turn both arrays into sets: duplicates disappear and asking whether a value is on the other side takes one step. Viewers play, pause, step or scrub, switch language, change speed and try random two arrays of 3 to 6 numbers from 1 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 2, 1, 4, 3], [3, 9, 1, 9, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], [2, 4, 6]] },
    ex1: { name: ["Không có gì khác", "No difference"], input: [[5, 5, 5], [5]] },
  },
  expected: (c) => c.output.map((p) => [...(p.$permutationOf || p)].sort((a, b) => a - b)),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 9)), arr(r(3, 6), () => r(1, 9))];
  },
  code: [
    "set1, set2 = set(nums1), set(nums2)",
    "only1 = [x for x in set1 if x not in set2]",
    "only2 = [x for x in set2 if x not in set1]",
    "return [only1, only2]",
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [[...new Set(A)], [...new Set(B)]], out = [[], []], Q = []; [0, 1].forEach((q) => { const o = new Set(q ? A : B); S[q].forEach((x, i) => { const ok = !o.has(x); if (ok) out[q].push(x); Q.push({ q, x, i, ok, got: out.map((l) => l.slice()) }); }); });
    const answer = out.map((l) => l.slice().sort((a, b) => a - b)), plain = [[A, B], [B, A]].map(([u, v]) => { const l = []; for (const x of u) { let f = false; for (const z of v) if (z === x) f = true; for (const z of l) if (z === x) f = true; if (!f) l.push(x); } return l.sort((a, b) => a - b); }); if (JSON.stringify(plain) !== JSON.stringify(answer)) throw new Error("differs from scanning");
    const dup = [A.filter((x) => !B.includes(x)), B.filter((x) => !A.includes(x))], rep = dup[0].length > out[0].length ? 0 : dup[1].length > out[1].length ? 1 : -1, sh = (l) => `[${l.map(num).join(", ")}]`, first = Q.map((q) => q);
    push(0, ["Số nào chỉ có ở một bên?", "Which numbers are on one side only?"], ["Trả về hai danh sách: số <b>chỉ có trong mảng 1</b> và số <b>chỉ có trong mảng 2</b>. Mỗi số ghi một lần.", "Return two lists: numbers <b>only in array 1</b> and numbers <b>only in array 2</b>. Write each number once."], { p: 0 });
    push(0, [`Đáp án: ${sh(out[0])} và ${sh(out[1])}`, `The answer: ${sh(out[0])} and ${sh(out[1])}`], out[0].length + out[1].length ? ["Số tô màu không có ở mảng bên kia. Thứ tự trong danh sách không quan trọng.", "The coloured numbers are missing from the other array. The order within a list does not matter."] : ["Số nào cũng có ở cả hai bên.", "Every number is on both sides."], { p: 0, show: 1 });
    push(1, ["Dò từng số trong mảng bên kia?", "Search the other array for each number?"], [`Tới ${num(A.length)} × ${num(B.length)} × 2 = <b>${num(2 * A.length * B.length)}</b> lần so, mảng 1.000 số là 2 triệu.${rep >= 0 ? ` Lại còn ghi trùng: danh sách ${rep + 1} thành <b>${sh(dup[rep])}</b>.` : ""}`, `Up to ${num(A.length)} × ${num(B.length)} × 2 = <b>${num(2 * A.length * B.length)}</b> comparisons, and 2 million for arrays of 1,000.${rep >= 0 ? ` It also repeats itself: list ${rep + 1} becomes <b>${sh(dup[rep])}</b>.` : ""}`], { p: 0, rep: rep >= 0 ? rep + 1 : 0, show: rep >= 0 ? 1 : 0 });
    push(1, ["Đổi mỗi mảng thành một tập hợp", "Turn each array into a set"], ["Tập hợp giữ mỗi số <b>một lần</b>, và hỏi “có số này không?” chỉ mất <b>một bước</b>. Giải quyết cả hai rắc rối.", "A set keeps each number <b>once</b>, and asking “is it here?” takes <b>one step</b>. Both troubles are gone."], { p: 0 });
    push(2, ["Lập hai tập hợp", "Build the two sets"], [`Mảng 1: ${A.length} số còn ${S[0].length}. Mảng 2: ${B.length} số còn ${S[1].length}.`, `Array 1: ${A.length} number${es(A.length)}, ${S[0].length} distinct. Array 2: ${B.length} number${es(B.length)}, ${S[1].length} distinct.`], { p: 1, q: 0, i: -1, got: [[], []], lines: [0] });
    Q.forEach((z) => push(2, z.ok ? [`${num(z.x)} không có trong tập ${2 - z.q}: ghi lại`, `${num(z.x)} is not in set ${2 - z.q}: write it down`] : [`${num(z.x)} có trong tập ${2 - z.q}: bỏ`, `${num(z.x)} is in set ${2 - z.q}: skip`], z.ok ? [`Nó chỉ có trong mảng ${z.q + 1}.`, `It is only in array ${z.q + 1}.`] : ["Có ở cả hai bên.", "It is on both sides."], { p: 1, q: z.q, i: z.i, x: z.x, ok: z.ok, got: z.got, lines: [1 + z.q] }));
    end([`<b>${sh(out[0])}</b> và <b>${sh(out[1])}</b>.`, `<b>${sh(out[0])}</b> and <b>${sh(out[1])}</b>.`], ["Đưa vào tập và hỏi mỗi số một lần: <b>O(n + m)</b> thời gian và bộ nhớ.", "Each number is stored and asked about once: <b>O(n + m)</b> time and memory."], ["Hỏi đi hỏi lại “có trong đó không?” là dấu hiệu dùng <b>tập hợp</b>. Nó còn tự bỏ số trùng. Bài 349 lấy phần chung thay vì phần khác.", "Asking “is it in there?” again and again calls for a <b>set</b>. It also drops duplicates. Problem 349 takes the common part instead of the difference."], { p: 1, i: -1, got: out, fin: 1, lines: [3] });
    return { answer, steps, A, B, S, out, L: [A.map(num), B.map(num)], SL: S.map((l) => l.map(num)), OL: out.map((l) => l.map(num)) };
  },

  draw(st, g, { A, B, S, out, L, SL, OL }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const AB = [A, B]; y += 2;
    if (!st.p) [0, 1].forEach((q) => { note("h" + q, [`mảng ${q + 1}`, `array ${q + 1}`], { size: 13.5 }); cells("a" + q + "_", L[q], (v, i) => { const x = AB[q][i], only = out[q].includes(x), again = AB[q].indexOf(x) < i; return !st.show ? "g0" : !only ? "line" : st.rep ? (st.rep === q + 1 ? (again ? "red#" : "g2") : "line") : again ? "g2" : "g2#"; }, { idx: false, max: 46, h: 36 }); y += 4; });
    else [0, 1].forEach((q) => { note("k" + q, [`tập ${q + 1}`, `set ${q + 1}`], { size: 13.5 }); chips("s" + q + "_", SL[q], (v, i) => { const x = S[q][i]; if (st.fin) return out[q].includes(x) ? "g2#" : "line"; if (st.i < 0) return "g0"; if (q === st.q) return i === st.i ? (st.ok ? "g2#" : "red#") : "g0"; return x === st.x ? "red#" : "g0"; }, { size: 17, h: 34, min: 40 }); });
    if (st.rep) note("rp", ["đỏ: bị ghi thêm lần nữa", "red: written down again"], { size: 13 });
    if (st.p) { y += 2; g.line("sp", 20, y, W - 20, y, { c: "line", w: 1.5 }); y += 8; [0, 1].forEach((q) => { note("o" + q, [`chỉ có trong mảng ${q + 1}`, `only in array ${q + 1}`], { size: 13.5 }); if (st.got[q].length) chips("r" + q + "_", OL[q].slice(0, st.got[q].length), () => "g2", { size: 17, h: 34, min: 40 }); else { g.text("n" + q, W / 2, y + 19, g.t(st.fin ? ["(rỗng)", "(empty)"] : ["(chưa có)", "(none yet)"]), { size: 14 }); y += 44; } }); }
    if (st.done) ans(`[${OL[0].slice(0, 6).join(", ")}], [${OL[1].slice(0, 6).join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
