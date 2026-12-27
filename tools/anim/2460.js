const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2460, Apply Operations to an Array. Do the merges one after another on the changing array, so a slot that has just become 0 cannot merge again with its old value. Then slide the non-zero numbers to the front in order. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 2, 1, 1, 0, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 1, 1, 0]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(0, 3))];
  },
  code: [
    "def applyOperations(a):",
    "    for i in range(len(a) - 1):",
    "        if a[i] == a[i + 1]:",
    "            a[i] *= 2",
    "            a[i + 1] = 0",
    "    res = [0] * len(a);  w = 0",
    "    for x in a:",
    "        if x != 0:",
    "            res[w] = x;  w += 1",
    "    return res",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, small = n <= 10, a = [...A], S = [], Q = [];
    for (let i = 0; i < n - 1; i++) { const p = a[i], q = a[i + 1], eq = p === q; if (eq) { a[i] = p * 2; a[i + 1] = 0; } S.push({ i, p, q, eq, a: [...a] }); }
    const res = Array(n).fill(0); let w = 0; a.forEach((x, k) => { if (x) { res[w] = x; Q.push({ k, w, x, res: [...res] }); w++; } }); const answer = res;
    const go = (l) => (l.length < 2 ? l : l[0] === l[1] ? [2 * l[0], ...go([0, ...l.slice(2)])] : [l[0], ...go(l.slice(1))]), t = small ? go(A).filter(Boolean) : a.filter(Boolean); while (t.length < n) t.push(0); if (String(t) !== String(answer)) throw new Error("recorded run differs from the recursive version");
    const o = [...A]; for (let i = 0; i < n - 1; i++) if (A[i] === A[i + 1]) { o[i] *= 2; o[i + 1] = 0; } const wr = o.filter(Boolean); while (wr.length < n) wr.push(0); const hurt = String(wr) !== String(answer), sum = (l) => l.reduce((x, z) => x + z, 0), L = (l) => l.slice(0, 12).join(", ");
    push(0, ["Gộp hai số bằng nhau đứng cạnh nhau", "Merge equal neighbours"], ["Đi từ trái sang phải: nếu số ở i <b>bằng</b> số kế tiếp thì nhân đôi nó và biến số kế tiếp thành 0. Xong thì dồn các số 0 về cuối.", "Go from left to right: if the number at i <b>equals</b> the next one, double it and turn the next one into 0. Then move all zeros to the end."], { a: A });
    push(0, [`Kết quả: ${L(answer)}`, `The result: ${L(answer)}`], w ? ["Các số khác 0 vẫn giữ <b>đúng thứ tự</b> trước sau.", "The non-zero numbers <b>keep their order</b>."] : ["Toàn số 0 thì <b>không có gì thay đổi</b>.", "With only zeros, <b>nothing changes</b>."], { a: A, res });
    push(1, ["So trên mảng ban đầu?", "Compare in the original array?"], hurt ? [`Hai cặp chồng lên nhau sẽ cùng được gộp, ra ${L(wr)}. Tổng từ ${sum(A)} còn ${sum(wr)}: <b>mất số</b>.`, `Two overlapping pairs both merge, giving ${L(wr)}. The sum drops from ${sum(A)} to ${sum(wr)}: a number is <b>lost</b>.`] : ["Mảng này may mắn không sao. Nhưng với 2, 2, 2 thì hai cặp chồng nhau cùng được gộp và <b>mất một số</b>.", "This array happens to survive. But with 2, 2, 2 the two overlapping pairs both merge and a number is <b>lost</b>."], { a: A, res: hurt ? wr : null, bad: 1 });
    push(1, ["Ý chính: sửa ngay trên mảng đang dùng", "Key idea: change the array as you go"], ["Số vừa thành 0 sẽ được so với tư cách <b>số 0</b>, không phải giá trị cũ. Còn dồn số 0 là việc riêng, làm <b>ở lượt sau</b>.", "A slot that has just become 0 is then compared <b>as a 0</b>, not as its old value. Moving the zeros is a separate job for a <b>second pass</b>."], { a: A });
    if (small) S.forEach((q) => push(2, q.eq ? (q.p ? [`${q.p} = ${q.q}: gộp thành ${2 * q.p} và 0`, `${q.p} = ${q.q}: merge into ${2 * q.p} and 0`] : ["0 = 0: gộp cũng vẫn là 0", "0 = 0: merging changes nothing"]) : [`${q.p} ≠ ${q.q}: để yên`, `${q.p} ≠ ${q.q}: leave them`], q.eq ? (q.p ? [`Ô ${q.i} nhân đôi, ô ${q.i + 1} thành 0. <b>Tổng không đổi</b>.`, `Slot ${q.i} doubles and slot ${q.i + 1} becomes 0. <b>The sum stays the same</b>.`] : ["Hai lần 0 vẫn là 0.", "Twice 0 is still 0."]) : q.p === 0 && q.i && S[q.i - 1].eq && S[q.i - 1].p ? [`Ô ${q.i} vừa thành 0 nên <b>không gộp thêm</b> được nữa.`, `Slot ${q.i} has just become 0, so it <b>cannot merge again</b>.`] : ["Hai số khác nhau, đi tiếp.", "The two differ, move on."], { a: q.a, i: q.i, eq: q.eq, lines: q.eq ? [1, 2, 3, 4] : [1, 2] })); else push(2, ["Gộp từ trái sang phải", "Merge from left to right"], [`${num(n)} số.`, `${numE(n)} numbers.`], { a, lines: [1, 2, 3, 4] });
    if (small) { if (!Q.length) push(2, ["Không có số nào khác 0", "There is no non-zero number"], ["Hàng kết quả giữ nguyên toàn số 0.", "The result row stays all zeros."], { a, res, lines: [5, 6, 7] }); Q.forEach((q) => push(2, [`Chép ${q.x} vào ô ${q.w}`, `Copy ${q.x} to slot ${q.w}`], q.k === q.w ? ["Số khác 0 kế tiếp vào ô trống đầu tiên.", "The next non-zero number goes to the first free slot."] : [`${q.x} từ ô ${q.k} trượt lên, <b>vượt qua số 0</b>.`, `${q.x} slides forward from slot ${q.k}, <b>past the zero${es(q.k - q.w)}</b>.`], { a, res: q.res, k: q.k, w: q.w, lines: [6, 7, 8] })); } else push(2, ["Dồn số 0 về cuối", "Move the zeros to the end"], ["Giữ nguyên thứ tự.", "Keep the order."], { a, lines: [6, 7, 8] });
    end([`<b>${L(answer)}</b>.`, `<b>${L(answer)}</b>.`], ["Hai lượt đi qua mảng: <b>O(n)</b>.", "Two passes over the array: <b>O(n)</b>."], ["Đề nói làm <b>tuần tự</b> thì phải đọc giá trị <b>mới nhất</b>. Dồn số 0 mà giữ thứ tự: dùng con trỏ ghi, như bài 283.", "When the moves are <b>one after another</b>, read the <b>latest</b> values. To move zeros and keep the order, use a write pointer, as in problem 283."], { a, res, lines: [9] });
    return { answer, steps, n, small };
  },

  draw(st, g, { n, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); return; }
    note("la", st.i !== undefined || st.lines ? ["mảng a", "array a"] : ["mảng nums", "array nums"], { size: 13.5 });
    const c = Math.min(50, (W - 12) / n), pr = st.i !== undefined, A1 = cells("a", st.a, (v, i) => (pr && (i === st.i || i === st.i + 1) ? (st.eq ? "g1#" : "g1!") : i === st.k ? "g1#" : v === 0 ? "line" : "g0"), { max: 50 });
    if (pr) { const x = (A1.X(st.i) + A1.X(st.i + 1)) / 2; g.box("cmp", x, y + 12, 52, 26, { t: st.eq ? g.t(["gộp", "merge"]) : "≠", size: 14, bold: true, r: 8, c: st.eq ? "g1" : "soft", fill: "tint", ink: "ink" }); } 
    if (!st.res) y += 34; else { y += 8; const top = y; y += st.k !== undefined ? 22 : 0; const B1 = cells("b", st.res, (v, i) => (i === st.w ? "g2#" : v === 0 ? "line" : st.bad ? "red" : "g2"), { max: 50 }); if (st.k !== undefined) g.line("mv", A1.X(st.k), A1.y + 43, B1.X(st.w), B1.y - 23, { arrow: true, c: "g1", w: 2.6 }); note("lb", st.bad ? ["kết quả sai", "wrong result"] : ["kết quả", "result"], { size: 13.5, c: st.bad ? "red" : "g2", bold: true }); }
    if (st.done) ans(answer.join(", "));
    g.text("floor", 0, y, "");
  },
};
