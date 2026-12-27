const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2540, Minimum Common Value. Both arrays are sorted, so the smaller of the two front values cannot appear in the other array any more and is dropped. The first time the two are equal is the smallest common value. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of sorted arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 5, 6, 9], [2, 4, 6, 7]] },
    ex1: { name: ["Không có số chung", "Nothing in common"], input: [[1, 2, 6], [3, 4]] },
    ex2: { name: ["Có số lặp lại", "Repeated numbers"], input: [[1, 1, 2], [2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = () => arr(r(2, 7), () => r(1, 14)).sort((a, b) => a - b); return [f(), f()];
  },
  code: [
    "i = j = 0",
    "while i < len(nums1) and j < len(nums2):",
    "    if nums1[i] == nums2[j]:",
    "        return nums1[i]",
    "    if nums1[i] < nums2[j]:",
    "        i += 1",
    "    else:",
    "        j += 1",
    "return -1",
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const setB = new Set(B), hit = A.find((v) => setB.has(v)), plain = hit === undefined ? -1 : hit, m = (v) => num(v), e = (v) => numE(v);
    let tries = 0; if (A.length * B.length < 1e6) { out: for (const a of A) for (const b of B) { tries++; if (a === b) break out; } } else tries = A.length * B.length;
    let i = 0, j = 0, answer = -1, cmp = 0; const S = [];
    while (i < A.length && j < B.length) { cmp++; if (A[i] === B[j]) { S.push([0, i, j]); answer = A[i]; break; } if (A[i] < B[j]) { S.push([1, i, j]); i++; } else { S.push([2, i, j]); j++; } }
    if (answer !== plain) throw new Error("recorded run differs from the set lookup");
    const found = answer > 0, fin = { i, j, hit: found };
    push(0, ["Tìm số chung nhỏ nhất", "Find the smallest common number"], ["Hai mảng đều <b>đã sắp xếp tăng dần</b>. Không có số chung thì trả về −1.", "Both arrays are <b>sorted in increasing order</b>. If they share nothing, return −1."], {});
    push(0, found ? [`Đáp án: ${m(answer)}`, `The answer: ${e(answer)}`] : ["Không có số chung: −1", "Nothing in common: −1"], found ? [`${m(answer)} có ở cả hai mảng, và không số chung nào nhỏ hơn.`, `${e(answer)} is in both arrays, and no smaller number is shared.`] : ["Không số nào có mặt ở cả hai mảng.", "No number is in both arrays."], { i: found ? i : -1, j: found ? j : -1, hit: found });
    push(1, [`So từng cặp: ${m(tries)} lần so`, `Compare every pair: ${e(tries)} comparison${es(tries)}`], [`Với mỗi số ở mảng trên lại dò mảng dưới từ đầu: <b>O(n · m)</b>.`, `For each number above, search the lower array from its start: <b>O(n · m)</b>.`], { all: true });
    { const a = A[0], b = B[0]; push(1, ["Thứ tự tăng dần cho phép loại hẳn", "The order lets us drop numbers for good"], a === b ? [`Hai số đầu bằng nhau thì đó là số chung nhỏ nhất. Nếu khác nhau, <b>số nhỏ hơn</b> bị loại.`, `If the two first numbers are equal, that is the smallest common one. If not, the <b>smaller one</b> is dropped.`] : [`${m(Math.min(a, b))} nhỏ hơn ${m(Math.max(a, b))}, số <b>nhỏ nhất</b> của mảng kia, nên không thể là số chung.`, `${e(Math.min(a, b))} is less than ${e(Math.max(a, b))}, the <b>smallest</b> number of the other array, so it cannot be shared.`], { i: 0, j: 0, peek: a === b ? 0 : a < b ? 1 : 2 }); }
    push(2, ["Mỗi mảng một con trỏ ở đầu", "One pointer at the start of each array"], ["So hai số đang trỏ. Khác nhau thì bỏ số nhỏ hơn, bằng nhau thì xong.", "Compare the two numbers pointed at. If they differ, drop the smaller. If they are equal, we are done."], { i: 0, j: 0, lines: [0] });
    for (const [k, a, b] of S) push(2, k === 0 ? [`${m(A[a])} = ${m(B[b])}: tìm thấy`, `${e(A[a])} = ${e(B[b])}: found`] : k === 1 ? [`${m(A[a])} < ${m(B[b])}: bỏ ${m(A[a])} ở trên`, `${e(A[a])} < ${e(B[b])}: drop the upper ${e(A[a])}`] : [`${m(A[a])} > ${m(B[b])}: bỏ ${m(B[b])} ở dưới`, `${e(A[a])} > ${e(B[b])}: drop the lower ${e(B[b])}`], k === 0 ? ["Mọi số nhỏ hơn đã bị loại, nên lần bằng nhau <b>đầu tiên</b> là nhỏ nhất.", "Everything smaller is already dropped, so the <b>first</b> match is the smallest."] : k === 1 ? [`Các số còn lại ở dưới đều từ ${m(B[b])} trở lên.`, `All that is left below is ${e(B[b])} or more.`] : [`Các số còn lại ở trên đều từ ${m(A[a])} trở lên.`, `All that is left above is ${e(A[a])} or more.`], { i: a, j: b, hit: k === 0, peek: k, lines: k === 0 ? [1, 2, 3] : k === 1 ? [1, 4, 5] : [1, 6, 7] });
    if (!found) push(2, [i >= A.length ? "Mảng trên đã hết" : "Mảng dưới đã hết", i >= A.length ? "The upper array has run out" : "The lower array has run out"], ["Không còn gì để ghép, nên không có số chung.", "Nothing is left to match, so no number is shared."], { ...fin, lines: [1, 8] });
    end(found ? [`Số chung nhỏ nhất là <b>${m(answer)}</b>, sau ${cmp} lần so.`, `The smallest common number is <b>${e(answer)}</b>, after ${cmp} comparison${es(cmp)}.`] : [`Không có số chung: <b>−1</b>, sau ${cmp} lần so.`, `Nothing in common: <b>−1</b>, after ${cmp} comparison${es(cmp)}.`], ["Mỗi lần so bỏ được một số: <b>O(n + m)</b> thời gian, O(1) bộ nhớ.", "Each comparison drops a number: <b>O(n + m)</b> time, O(1) memory."], ["Hai mảng đã sắp xếp? Nghĩ tới <b>hai con trỏ</b>, như bước trộn của merge sort. Bài họ hàng: 88, 349.", "Two sorted arrays? Think of <b>two pointers</b>, like the merge step of merge sort. Related: 88, 349."], fin);
    return { answer, steps, A, B };
  },

  draw(st, g, { A, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mx = Math.min(50, (W - 14) / Math.max(A.length, B.length)), row = (k, L, p, side) => { note("n" + k, k === "a" ? "nums1" : "nums2", { size: 13 }); cells(k, L, (v, i) => (st.all ? "g1" : p === undefined || p < 0 ? "g0" : i < p ? "line-" : i === p ? (st.hit ? "g2#" : st.peek === side ? "red#" : "g1#") : "g0"), { idx: false, max: mx, h: 40 }); y += 6; };
    row("a", A, st.i, 1); row("b", B, st.j, 2);
    note("lg", st.hit ? ["xanh ngọc: số chung nhỏ nhất, mờ: đã bỏ", "teal: the smallest shared, faded: dropped"] : st.peek ? ["đỏ: số nhỏ hơn, bị loại", "red: the smaller one, dropped"] : st.all ? ["thử cả hai mảng cho mọi cặp", "try every pair of the two arrays"] : st.i >= 0 ? ["cam: đang so", "orange: being compared"] : " ", { size: 13 });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
