const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3904, Smallest Stable Index II. Fill the smallest-from-here row right to left once, then walk left to right carrying the largest so far; the first place where they differ by at most k is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 8, 3, 7, 9], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 0, 1, 4], 3] },
    ex1: { name: ["Không có chỉ số nào", "No index works"], input: [[3, 2, 1], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 12)), r(0, 8)];
  },
  code: [
    ["với i = n − 1 → 0:   nhỏ[i] = min(nums[i], nhỏ[i + 1])", "for i = n − 1 → 0:   low[i] = min(nums[i], low[i + 1])"],
    ["lớn = nums[0]", "high = nums[0]"],
    ["với i = 0 → n − 1:", "for i = 0 → n − 1:"],
    ["    lớn = max(lớn, nums[i])", "    high = max(high, nums[i])"],
    ["    nếu lớn − nhỏ[i] ≤ k:   return i", "    if high − low[i] ≤ k:   return i"],
    ["return −1", "return −1"],
  ],

  record([A, k]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, lo = [...A], hi = [...A]; for (let i = n - 2; i >= 0; i--) lo[i] = Math.min(A[i], lo[i + 1]); for (let i = 1; i < n; i++) hi[i] = Math.max(hi[i - 1], A[i]); const answer = A.findIndex((_, i) => hi[i] - lo[i] <= k), last = answer < 0 ? n - 1 : answer, e = Math.min(1, n - 1);
    push(0, ["Điểm bất ổn của một chỉ số", "How unstable is an index?"], [`Lấy <b>số lớn nhất từ đầu tới i</b> trừ <b>số nhỏ nhất từ i tới cuối</b>. Với i = ${e}: ${hi[e]} − ${lo[e]} = <b>${hi[e] - lo[e]}</b>.`, `Take <b>the largest from the start to i</b> minus <b>the smallest from i to the end</b>. For i = ${e}: ${hi[e]} − ${lo[e]} = <b>${hi[e] - lo[e]}</b>.`], { i: e, span: true });
    push(0, [`Chỉ số đầu tiên có hiệu ≤ ${k}`, `The first index with a gap ≤ ${k}`], answer < 0 ? ["Không có chỉ số nào: trả về <b>−1</b>.", "No index works: return <b>−1</b>."] : [`Đó là chỉ số <b>${answer}</b>.`, `It is index <b>${answer}</b>.`], answer < 0 ? {} : { i: answer, span: true });
    push(1, ["Quét lại hai phía cho mỗi chỉ số?", "Rescan both sides for each index?"], ["100.000 chỉ số, mỗi chỉ số nhìn cả mảng: <b>10 tỉ</b> bước.", "100,000 indices, each looking at the whole array: <b>10 billion</b> steps."], {});
    push(1, ["Dùng tìm nhị phân?", "Binary search?"], ["Không được. Đi sang phải thì cả số lớn lẫn số nhỏ đều tăng, nên hiệu <b>lên xuống thất thường</b>.", "No. Moving right, both the high and the low rise, so the gap <b>goes up and down</b>."], { hi: n, lo: 0, df: n - 1 });
    push(2, ["Số nhỏ nhất: tính từ phải sang", "The smallest: fill from the right"], ["Mỗi ô chỉ cần so <b>chính nó</b> với ô bên phải.", "Each cell only compares <b>itself</b> with the cell on its right."], { lo: n - 1, now: n - 1, lines: [0] });
    if (n > 1) push(2, ["Điền hết hàng số nhỏ nhất", "The whole low row is filled"], [`Từ đây tới cuối, số nhỏ nhất lần lượt là <b>${lo.slice(0, 9).join(", ")}</b>.`, `From each place to the end, the smallest is <b>${lo.slice(0, 9).join(", ")}</b>.`], { lo: 0, lines: [0] });
    for (let i = 0; i <= Math.min(last, 8); i++) push(2, [`Chỉ số ${i}: ${hi[i]} − ${lo[i]} = ${hi[i] - lo[i]}`, `Index ${i}: ${hi[i]} − ${lo[i]} = ${hi[i] - lo[i]}`], hi[i] - lo[i] <= k ? [`${hi[i] - lo[i]} ≤ ${k}: <b>tìm thấy rồi</b>, dừng ngay.`, `${hi[i] - lo[i]} ≤ ${k}: <b>found it</b>, stop here.`] : [`${hi[i] - lo[i]} > ${k}: chưa được, <b>đi tiếp</b>.`, `${hi[i] - lo[i]} > ${k}: not yet, <b>go on</b>.`], { lo: 0, hi: i + 1, df: i, now: i, lines: [3, 4] });
    end([answer < 0 ? "Đi hết mảng mà không có: <b>−1</b>." : `Chỉ số nhỏ nhất là <b>${answer}</b>.`, answer < 0 ? "The array ends with no match: <b>−1</b>." : `The smallest index is <b>${answer}</b>.`], ["Hai lượt đi qua mảng và <b>một hàng phụ</b>.", "Two passes over the array and <b>one extra row</b>."], ["Cần biết gì đó về <b>phần còn lại phía sau</b>? Tính sẵn từ phải sang.", "Need a fact about <b>everything still ahead</b>? Precompute it from the right."], { lo: 0, hi: last + 1, df: last, now: answer < 0 ? null : answer, lines: [answer < 0 ? 5 : 4] });
    return { answer, steps, A, n, k, lo, hi };
  },

  draw(st, g, { A, n, k, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`k = ${k}`], () => "g3");
    note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A, (v, i) => (st.span ? (i === st.i ? "g3!" : i < st.i ? "g0" : "g1") : i === st.now ? "g3!" : ""), { max: 48, h: 36 });
    if (st.span) note("sn", ["xanh: từ đầu tới i; cam: từ i tới cuối", "blue: start to i; orange: i to the end"], { size: 13 });
    const row = (key, vi, en, f, L) => { note(key + "n", [vi, en], { size: 13 }); cells(key, f, L, { max: 48, h: 32, idx: false }); };
    if (st.hi != null) row("h", "lớn nhất từ đầu tới đây", "largest from the start to here", hi.map((v, i) => (i < st.hi ? v : "")), (v, i) => (v === "" ? "" : i === st.now ? "g0!" : "g0"));
    if (st.lo != null) row("l", "nhỏ nhất từ đây tới cuối", "smallest from here to the end", lo.map((v, i) => (i >= st.lo ? v : "")), (v, i) => (v === "" ? "" : i === st.now ? "g1!" : "g1"));
    if (st.df != null) row("d", "hiệu", "gap", hi.map((v, i) => (i <= st.df ? v - lo[i] : "")), (v, i) => (v === "" ? "" : v <= k ? "g2!" : "red"));
    if (st.done) { const a = String(answer).replace("-", "−"); ans([`đáp án ${a}`, `answer ${a}`]); }
    g.text("floor", 0, y, "");
  },
};
