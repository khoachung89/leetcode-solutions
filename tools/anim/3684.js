const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3684, Maximize Sum of At Most K Distinct Elements. All values are positive, so take as many as allowed and the largest ones. Remove duplicates first, sort in decreasing order and keep the first k. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 8 numbers and k from 2 to 4.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 9, 5, 9, 3, 8], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[84, 93, 100, 77, 90], 3] },
    ex1: { name: ["Không đủ k số khác nhau", "Fewer than k different values"], input: [[5, 2, 5, 5], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => r(1, 12)), r(2, 4)];
  },
  code: [
    "distinct = set(nums)",
    "order = sorted(distinct, reverse=True)",
    "return order[:k]",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = [], S = []; A.forEach((x, i) => { const dup = D.includes(x); if (!dup) D.push(x); S.push({ x, i, dup, d: D.length }); });
    const order = [...D].sort((a, b) => b - a), answer = order.slice(0, k), pick = []; while (pick.length < k) { const c = A.filter((x) => !pick.includes(x)); if (!c.length) break; pick.push(Math.max(...c)); } if (String(pick) !== String(answer)) throw new Error("recorded run differs from picking the largest unused value again and again");
    const raw = [...A].sort((a, b) => b - a).slice(0, k), dupRaw = new Set(raw).size < raw.length, sum = answer.reduce((a, v) => a + v, 0), t = answer.length, ls = (a, f, s = ", ") => a.slice(0, 10).map(f).join(s) + (a.length > 10 ? s + "…" : "");
    push(0, [`Chọn tối đa ${k} số khác nhau, tổng lớn nhất`, `Pick at most ${k} different numbers, largest sum`], ["Mỗi giá trị chỉ được dùng <b>một lần</b>. Trả về các số đã chọn, từ lớn tới nhỏ.", "Each value may be used <b>only once</b>. Return the chosen numbers from large to small."]);
    push(0, [`Đáp án: ${ls(answer, num)}`, `The answer: ${ls(answer, numE)}`], [`Tổng ${ls(answer, num, " + ")} = <b>${num(sum)}</b>.`, `The sum is ${ls(answer, numE, " + ")} = <b>${numE(sum)}</b>.`], { win: 1 });
    push(1, dupRaw ? [`Lấy ${raw.length} số lớn nhất: ${ls(raw, num)}, sai`, `Take the ${raw.length} largest: ${ls(raw, numE)}, wrong`] : ["Thử mọi cách chọn?", "Try every choice?"], dupRaw ? ["Có <b>giá trị trùng nhau</b>, đề không cho phép. Phải bỏ trùng trước khi chọn.", "It holds <b>repeated values</b>, which is not allowed. Remove duplicates before choosing."] : [`Số cách chọn tăng rất nhanh. Mà ở đây lấy thẳng ${raw.length} số lớn nhất là đúng, vì <b>may mắn không trùng</b>.`, `The number of choices explodes. Taking the ${raw.length} largest works here only because <b>none of them repeat</b>.`], dupRaw ? { raw } : {});
    push(1, ["Số nào cũng dương nên cứ lấy cho đủ", "All are positive, so take as many as you can"], ["Thêm một số khác nữa thì tổng <b>luôn tăng</b>. Vậy chỉ cần: bỏ trùng, rồi lấy các số <b>lớn nhất</b>.", "One more different number <b>always raises</b> the sum. So: drop duplicates, then take the <b>largest</b>."]);
    push(2, ["Bắt đầu với tập hợp rỗng", "Start with an empty set"], ["Đưa từng số vào. Số đã có thì tập hợp không nhận thêm.", "Add the numbers one by one. The set ignores a value it already holds."], { set: 0, r: 0, lines: [0] });
    if (n <= 12) S.forEach((q) => push(2, q.dup ? [`${num(q.x)} đã có: bỏ`, `${numE(q.x)} is already there: drop it`] : [`${num(q.x)} chưa có: thêm vào`, `${numE(q.x)} is new: add it`], [`Tập hợp có ${q.d} số.`, `The set holds ${q.d} number${es(q.d)}.`], { set: q.d, r: q.i + 1, i: q.i, lines: [0] })); else push(2, ["Đưa hết mảng vào", "Add the whole array"], [`${n} số, còn ${D.length} giá trị khác nhau.`, `${n} numbers, ${D.length} different values.`], { set: D.length, r: n, lines: [0] });
    push(2, ["Sắp xếp từ lớn tới nhỏ", "Sort from large to small"], ["Các số lớn nhất giờ nằm ở <b>đầu hàng</b>.", "The largest numbers are now <b>at the front</b>."], { set: D.length, r: n, sorted: 1, lines: [1] });
    push(2, D.length >= k ? [`Lấy ${k} số đầu`, `Take the first ${k}`] : [`Chỉ có ${D.length} số: lấy hết`, `Only ${D.length}: take ${D.length === 1 ? "it" : "them all"}`], [D.length >= k ? `Tổng ${ls(answer, num, " + ")} = <b>${num(sum)}</b>.` : `Đề nói "tối đa ${k}", nên lấy ít hơn cũng được. Tổng <b>${num(sum)}</b>.`, D.length >= k ? `The sum is ${ls(answer, numE, " + ")} = <b>${numE(sum)}</b>.` : `The limit is "at most ${k}", so fewer is fine. The sum is <b>${numE(sum)}</b>.`], { set: D.length, r: n, sorted: 1, take: t, lines: [2] });
    end([`Chọn <b>${ls(answer, num)}</b>, tổng ${num(sum)}.`, `Pick <b>${ls(answer, numE)}</b>, sum ${numE(sum)}.`], ["Bỏ trùng O(n), sắp xếp O(n log n): tổng cộng <b>O(n log n)</b>.", "Removing duplicates is O(n), sorting O(n log n): <b>O(n log n)</b> in total."], ["Tổng lớn nhất với số lượng giới hạn? <b>Sắp xếp rồi lấy từ đầu</b>. Nếu có số âm thì phải dừng trước khi gặp chúng.", "Largest sum with a limited count? <b>Sort and take from the front</b>. With negative numbers, stop before reaching them."], { set: D.length, r: n, sorted: 1, take: t, lines: [2] });
    return { answer, steps, A, D, order, k };
  },

  draw(st, g, { A, D, order, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const fresh = (i) => A.indexOf(A[i]) === i;
    note("h1", ["mảng", "array"], { size: 13.5, c: "soft" }); const R = cells("a", A, (v, i) => (st.win ? (answer.includes(v) && fresh(i) ? "g2#" : "line") : i === st.i ? (fresh(i) ? "g1#" : "red") : i < st.r ? (fresh(i) ? "g0" : "line-~") : "g0"), { idx: false, max: 50 }); y += 10;
    if (st.raw) { note("h3", [`${st.raw.length} số lớn nhất`, `the ${st.raw.length} largest`], { size: 13.5, c: "soft" }); cells("w", st.raw, (v, i) => (st.raw.indexOf(v) < i ? "red#" : "g0"), { idx: false, max: 50 }); note("n", ["đỏ: bị trùng", "red: repeated"], { size: 14, bold: true, c: "red" }); }
    if (st.set !== undefined) { note("h2", st.sorted ? ["không trùng, từ lớn tới nhỏ", "no duplicates, large to small"] : ["tập hợp", "set"], { size: 13.5, c: "soft" }); const m = D.length, c = Math.min(50, (W - 14) / m), X = (p) => W / 2 + (p - (m - 1) / 2) * c, yy = y + 21, fs = Math.max(11, Math.min(18, (c - 7) / Math.max(...D.map((v) => String(v).length)) * 1.75));
    for (let p = 0; p < m; p++) g.box("s" + p, X(p), yy, c - 5, 38, { t: "", r: 7, c: "line", fill: "none", dash: true, layer: 0 });
    D.slice(0, st.set).forEach((v, q) => { const p = st.sorted ? order.indexOf(v) : q, got = p < (st.take || 0); g.box("d" + q, X(p), yy, c - 5, 38, { t: v, size: fs, bold: true, r: 7, c: got ? "g2" : st.i !== undefined && A[st.i] === v && fresh(st.i) ? "g1" : st.take ? "line" : "g0", fill: got ? "solid" : st.take ? "pane" : "tint", ink: got ? undefined : "ink", from: [R.X(A.indexOf(v)), R.y] }); }); y = yy + 28; }
    if (st.done) ans(answer.length > 8 ? answer.slice(0, 8).join(", ") + ", …" : answer.join(", "));
    g.text("floor", 0, y, "");
  },
};
