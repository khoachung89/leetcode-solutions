const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3862, Find the Smallest Balanced Index. Precompute the product to the right of each index, capping it once it is larger than any possible sum, then walk left to right comparing with the running sum. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 4, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 2]] },
    ex1: { name: ["Không có chỉ số nào", "No index works"], input: [[5, 5, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [r(0, 2) ? arr(r(1, 8), () => r(1, 5)) : [r(1, 3), r(1, 3), r(1, 5), r(1, 3), 1]];
  },
  code: [
    ["phải[n] = 1", "right[n] = 1"],
    ["với i = n − 1 → 0:   phải[i] = phải[i + 1] × nums[i],   vượt 10¹⁵ thì ghi \"quá lớn\"", "for i = n − 1 → 0:   right[i] = right[i + 1] × nums[i],   above 10¹⁵ store \"too big\""],
    ["trái = 0", "left = 0"],
    ["với i = 0 → n − 1:", "for i = 0 → n − 1:"],
    ["    nếu trái = phải[i + 1]:   return i", "    if left = right[i + 1]:   return i"],
    ["    trái += nums[i]", "    left += nums[i]"],
    ["return −1", "return −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, CAP = 1e15, Q = Array(n + 1).fill(1); for (let i = n - 1; i >= 0; i--) Q[i] = Q[i + 1] > Math.floor(CAP / A[i]) ? CAP + 1 : Q[i + 1] * A[i]; const Ls = [0]; A.forEach((v) => Ls.push(Ls.at(-1) + v)); const R = Q.slice(1), L = Ls.slice(0, n), answer = L.findIndex((v, i) => v === R[i]), last = answer < 0 ? n - 1 : answer, big = (v) => v > CAP, V = (v) => (big(v) ? "quá lớn" : num(v)), E = (v) => (big(v) ? "too big" : numE(v)), e = answer < 0 ? Math.min(1, n - 1) : answer;
    push(0, ["Tổng bên trái, tích bên phải", "Sum on the left, product on the right"], [`Với chỉ số ${e}: tổng các số bên trái là <b>${V(L[e])}</b>, tích các số bên phải là <b>${V(R[e])}</b>.`, `At index ${e}: the sum on the left is <b>${E(L[e])}</b>, the product on the right is <b>${E(R[e])}</b>.`], { sp: e });
    push(0, ["Tìm chỉ số cân bằng nhỏ nhất", "Find the smallest balanced index"], answer < 0 ? ["Không có chỗ nào hai bên bằng nhau: <b>−1</b>.", "Nowhere are the two sides equal: <b>−1</b>."] : [`Đó là <b>${answer}</b>. Bên trái rỗng tính là 0, bên phải rỗng tính là 1.`, `It is <b>${answer}</b>. An empty left counts as 0, an empty right as 1.`], answer < 0 ? {} : { sp: answer });
    push(1, ["Tính lại hai bên mỗi lần?", "Recompute both sides each time?"], ["100.000 chỉ số × 100.000 số: <b>10 tỉ</b> phép tính.", "100,000 indices × 100,000 numbers: <b>10 billion</b> operations."], {});
    push(1, ["Tích có thể khổng lồ", "The product can be gigantic"], ["Hàng nghìn số nhân nhau <b>tràn mọi kiểu số</b>. Nhưng tổng trái không quá 10¹⁴, nên tích lớn hơn thế chỉ cần ghi \"quá lớn\".", "Thousands of factors <b>overflow every type</b>. But the left sum never passes 10¹⁴, so any larger product can just be marked \"too big\"."], {});
    push(2, ["Tính tích từ phải sang", "Products from right to left"], [`Bên phải ô cuối rỗng nên bằng 1. Mỗi ô nhân thêm số ngay bên phải nó: <b>${R.slice(0, 8).map(V).join("; ")}</b>.`, `Right of the last cell is empty, so 1. Each cell multiplies in the number on its right: <b>${R.slice(0, 8).map(E).join("; ")}</b>.`], { r: 1, k: 0, lines: [0, 1] });
    for (let i = 0; i <= Math.min(last, 7); i++) push(2, L[i] === R[i] ? [`Chỉ số ${i}: ${V(L[i])} = ${V(R[i])}`, `Index ${i}: ${E(L[i])} = ${E(R[i])}`] : [`Chỉ số ${i}: ${V(L[i])} khác ${V(R[i])}`, `Index ${i}: ${E(L[i])} is not ${E(R[i])}`], L[i] === R[i] ? ["<b>Cân bằng!</b> Đi từ trái nên đây là chỉ số nhỏ nhất.", "<b>Balanced!</b> We came from the left, so it is the smallest."] : [`Chưa cân bằng. Cộng ${num(A[i])} vào tổng trái rồi <b>đi tiếp</b>.`, `Not balanced. Add ${numE(A[i])} to the left sum and <b>go on</b>.`], { r: 1, k: i + 1, at: i, lines: L[i] === R[i] ? [3, 4] : [3, 5] });
    end(answer < 0 ? ["Đi hết mảng: <b>−1</b>.", "The array ends: <b>−1</b>."] : [`Chỉ số nhỏ nhất: <b>${answer}</b>.`, `The smallest index: <b>${answer}</b>.`], ["Hai lượt đi qua mảng: <b>thời gian tuyến tính</b>.", "Two passes over the array: <b>linear time</b>."], ["Số quá lớn không thể là đáp án? <b>Chặn nó lại</b>, không cần giá trị chính xác.", "A number too large to matter? <b>Cap it</b>; the exact value is not needed."], { r: 1, k: last + 1, at: answer < 0 ? null : answer, lines: [answer < 0 ? 6 : 4] });
    return { answer, steps, A, L, R, n };
  },

  draw(st, g, { A, L, R, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A, (v, i) => (st.sp != null ? (i === st.sp ? "g3!" : i < st.sp ? "g0" : "g1") : i === st.at ? "g3!" : st.at != null ? (i < st.at ? "g0" : "g1") : ""), { max: 52, h: 40 });
    if (st.sp != null || st.at != null) note("cn", ["xanh: cộng lại; cam: nhân lại", "blue: added up; orange: multiplied"], { size: 13 });
    const f = (v) => (v > 1e15 ? "∞" : v);
    if (st.r) { note("ln", ["tổng bên trái", "sum on the left"], { size: 13 }); cells("l", L.map((v, i) => (i < st.k ? v : "")), (v, i) => (v === "" ? "" : i === st.at ? "g0!" : "g0"), { max: 52, h: 34, idx: false }); note("rn", ["tích bên phải", "product on the right"], { size: 13 }); cells("r", R.map(f), (v, i) => (i === st.at ? "g1!" : "g1"), { max: 52, h: 34, idx: false }); if (st.at != null) { const q = L[st.at] === R[st.at]; chips("c", [`${L[st.at]} ${q ? "=" : "≠"} ${f(R[st.at])}`], () => (q ? "g2!" : "red")); } }
    if (st.done) { const z = String(answer).replace("-", "−"); ans([`đáp án ${z}`, `answer ${z}`]); }
    g.text("floor", 0, y, "");
  },
};
