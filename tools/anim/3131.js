const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3131, Find the Integer Added to Array I. Adding x to every number shifts the smallest one by x too, and the smallest does not depend on the order. So x is min(nums2) − min(nums1). Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers and a hidden x.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 2, 7], [12, 5, 7, 10]] },
    ex1: { name: ["x là số âm", "x is negative"], input: [[10, 6, 13], [8, 1, 5]] },
    ex2: { name: ["Các số bằng nhau", "Equal numbers"], input: [[3, 3, 3], [3, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const x = r(-6, 9), A = arr(r(3, 6), () => r(6, 30)), B = A.map((v) => [Math.random(), v + x]).sort((a, b) => a[0] - b[0]).map((v) => v[1]); return [A, B];
  },
  code: [
    "def addedInteger(self, nums1, nums2):",
    "    a = min(nums1)",
    "    b = min(nums2)",
    "    return b - a",
  ],

  record([A, B]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, up = (L) => L.map((v, i) => i).sort((a, b) => L[a] - L[b] || a - b), PA = up(A), PB = up(B), pair = PA.map((i, k) => [i, PB[k]]);
    const a = A[PA[0]], b = B[PB[0]], answer = b - a, wrong = B[0] - A[0];
    if (pair.some(([i, j]) => A[i] + answer !== B[j]) || Math.max(...B) - Math.max(...A) !== answer) throw new Error("x does not turn nums1 into nums2");
    const m = (v) => String(v).replace("-", "−"), sg = answer < 0 ? `− ${-answer}` : `+ ${answer}`, eq = `${m(b)} − ${a < 0 ? `(${m(a)})` : a} = ${m(answer)}`, bad = A.findIndex((v) => !B.includes(v + wrong));
    push(0, ["Cộng cùng một số x rồi xáo trộn", "Add the same x, then shuffle"], ["Mọi số của <b>nums1</b> được cộng cùng một <b>x</b>, rồi xáo trộn thành <b>nums2</b>. Tìm x.", "Every number of <b>nums1</b> gets the same <b>x</b> added, then the order is mixed to give <b>nums2</b>. Find x."], {});
    push(0, [`Đáp án: x = ${m(answer)}`, `The answer: x = ${m(answer)}`], [`Mỗi số ở trên ${sg} thì ra đúng một số ở dưới.`, `Each number on top ${sg} gives exactly one number below.`], { link: true });
    push(1, ["Lấy hai số đầu trừ nhau?", "Subtract the first two numbers?"], wrong !== answer ? [`${m(B[0])} − ${m(A[0])} = <b>${m(wrong)}</b>, sai. ${bad >= 0 ? `Lấy x = ${m(wrong)} thì ${m(A[bad])} thành ${m(A[bad] + wrong)}, không có trong nums2. ` : ""}Thứ tự đã xáo nên hai số đầu <b>không phải một cặp</b>.`, `${m(B[0])} − ${m(A[0])} = <b>${m(wrong)}</b>, wrong. ${bad >= 0 ? `With x = ${m(wrong)}, ${m(A[bad])} becomes ${m(A[bad] + wrong)}, which nums2 lacks. ` : ""}After the shuffle the first two <b>are not a pair</b>.`] : [`${m(B[0])} − ${m(A[0])} = ${m(wrong)}, đúng nhưng chỉ do <b>may mắn</b>: xáo trộn xong hai số đầu không chắc là một cặp.`, `${m(B[0])} − ${m(A[0])} = ${m(wrong)} is right only by <b>luck</b>: after a shuffle the first two need not be a pair.`], { first: true });
    push(1, ["Số nhỏ nhất vẫn là số nhỏ nhất", "The smallest stays the smallest"], ["Cộng cùng một số thì <b>thứ tự lớn bé không đổi</b>. Nên số nhỏ nhất của nums1 biến thành số nhỏ nhất của nums2, dù nằm ở đâu. Không cần sắp xếp.", "Adding the same number <b>keeps the ranking</b>. So the smallest of nums1 becomes the smallest of nums2, wherever it lands. No sorting needed."], { mins: true });
    let p = 0, q = 0;
    push(2, [`nums1: bắt đầu với ${m(A[0])}`, `nums1: start with ${m(A[0])}`], ["Tạm coi số đầu tiên là nhỏ nhất.", "Take the first number as the smallest for now."], { p, now: [0, 0], lines: [1] });
    for (let i = 1; i < n; i++) { const o = A[p], s = A[i] < o; if (s) p = i; push(2, s ? [`${m(A[i])} < ${m(o)}: nhỏ hơn`, `${m(A[i])} < ${m(o)}: smaller`] : [`${m(A[i])} ≥ ${m(o)}: bỏ qua`, `${m(A[i])} ≥ ${m(o)}: skip`], [`Nhỏ nhất của nums1 tới giờ: <b>${m(A[p])}</b>.`, `Smallest of nums1 so far: <b>${m(A[p])}</b>.`], { p, now: [0, i], lines: [1] }); }
    push(2, [`nums2: bắt đầu với ${m(B[0])}`, `nums2: start with ${m(B[0])}`], ["Làm y như vậy với mảng thứ hai.", "Do the same with the second array."], { p, q, now: [1, 0], lines: [2] });
    for (let i = 1; i < n; i++) { const o = B[q], s = B[i] < o; if (s) q = i; push(2, s ? [`${m(B[i])} < ${m(o)}: nhỏ hơn`, `${m(B[i])} < ${m(o)}: smaller`] : [`${m(B[i])} ≥ ${m(o)}: bỏ qua`, `${m(B[i])} ≥ ${m(o)}: skip`], [`Nhỏ nhất của nums2 tới giờ: <b>${m(B[q])}</b>.`, `Smallest of nums2 so far: <b>${m(B[q])}</b>.`], { p, q, now: [1, i], lines: [2] }); }
    push(2, [`x = ${eq}`, `x = ${eq}`], [`Nhỏ nhất đi từ ${m(a)} tới ${m(b)}, mọi số khác cũng dời đúng chừng ấy.`, `The smallest went from ${m(a)} to ${m(b)}, and every other number moved by just as much.`], { p, q, one: true, lines: [3] });
    end([`x = <b>${m(answer)}</b>. Mỗi số ở trên ghép đúng với một số ở dưới.`, `x = <b>${m(answer)}</b>. Each number on top matches one below.`], ["Tìm hai số nhỏ nhất: <b>O(n)</b>. Sắp xếp cả hai mảng cũng đúng nhưng tốn O(n log n).", "Finding two minimums: <b>O(n)</b>. Sorting both arrays works too, but costs O(n log n)."], ["Thứ tự bị xáo? Tìm đại lượng <b>không phụ thuộc thứ tự</b>: nhỏ nhất, lớn nhất, hoặc tổng.", "Is the order scrambled? Look for something that <b>ignores order</b>: the minimum, the maximum or the sum."], { p, q, link: true, lines: [3] });
    return { answer, steps, A, B, pair, PA, PB };
  },

  draw(st, g, { A, B, pair, PA, PB, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), o = { idx: false, max: 58, h: 40 }, pp = st.mins ? PA[0] : st.p, qq = st.mins ? PB[0] : st.q;
    const f = (row, best) => (v, i) => (st.first && i === 0 ? "red#" : st.now && st.now[0] === row && st.now[1] === i ? (i === best ? "g2#!" : "g1#") : i === best ? "g2#" : "g0");
    y += 2; note("la", "nums1", { size: 14, bold: true });
    const P = cells("a", A.map(m), f(0, pp), o);
    y += st.link || st.mins || st.one || st.first ? 40 : 40;
    const Q = cells("b", B.map(m), f(1, qq), o);
    note("lb", "nums2", { size: 14, bold: true });
    const go = (i, j, c, w) => g.line("l" + i, P.X(i), P.y + 22, Q.X(j), Q.y - 22, { c, w, arrow: true });
    if (st.link) pair.forEach(([i, j]) => go(i, j, "g2", 2.4));
    if (st.mins || st.one) go(pp, qq, "g2", 4);
    if (st.first) go(0, 0, "red", 3);
    y += 4;
    if (!st.done) note("mn", st.p === undefined ? " " : [`nhỏ nhất: ${m(A[st.p])}${st.q === undefined ? "" : " và " + m(B[st.q])}`, `smallest: ${m(A[st.p])}${st.q === undefined ? "" : " and " + m(B[st.q])}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans("x = " + m(answer));
    g.text("floor", 0, y, "");
  },
};
