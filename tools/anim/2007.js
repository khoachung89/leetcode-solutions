const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2007, Find Original Array From Doubled Array. The smallest number left cannot be the double of anything, so it must be an original and its double must be there. Remove the pair, and the next smallest is again certain. Viewers play, pause, step or scrub, switch language, change speed and try random shuffled doubled arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 8, 2, 16, 5, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 4, 2, 6, 8]] },
    ex1: { name: ["Không khôi phục được", "It cannot be undone"], input: [[6, 3, 0, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const o = arr(r(1, 5), () => r(0, 9)), a = o.concat(o.map((v) => 2 * v)); if (r(0, 3) === 0) a[r(0, a.length - 1)] += 1; for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    ["số lượng lẻ:     trả về mảng rỗng", "odd length:     return an empty array"],
    ["đếm số lần của mỗi giá trị", "count every value"],
    ["với mỗi giá trị x còn lại,   từ nhỏ tới lớn:", "for each value x still left,   from small to large:"],
    ["    2x còn ít hơn x:     trả về mảng rỗng          (x = 0 thì phải có số lượng chẵn)", "    fewer 2x than x left:     return an empty array          (for x = 0 the count must be even)"],
    ["    thêm x vào kết quả,     bỏ x và 2x ra", "    add x to the result,     remove x and 2x"],
    ["trả về kết quả", "return the result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice().sort((a, b) => a - b), us = Array(n).fill(false), Pr = []; let bad = n % 2 ? "odd" : null, bi = -1; if (!bad) { const at = new Map(); S.forEach((v, i) => { if (!at.has(v)) at.set(v, []); at.get(v).push(i); }); const hd = new Map(); for (let i = 0; i < n; i++) { if (us[i]) continue; us[i] = true; const q = at.get(2 * S[i]) || []; let h = hd.get(2 * S[i]) || 0; while (h < q.length && us[q[h]]) h++; if (h >= q.length) { bad = "no"; bi = i; break; } us[q[h]] = true; hd.set(2 * S[i], h + 1); Pr.push([i, q[h]]); } } const answer = bad ? [] : Pr.map((p) => S[p[0]]), sm = n <= 12 && Math.max(...A) <= 999;
    const u2 = Array(Math.min(n, 400)).fill(false); let nf = -1; for (let i = 0; i < u2.length && nf < 0; i++) { if (u2[i]) continue; u2[i] = true; const j = u2.findIndex((x, z) => !x && A[z] === 2 * A[i]); if (j >= 0) u2[j] = true; else { let ok = false; for (let z = 0; z < u2.length; z++) if (!u2[z] && 2 * A[z] === A[i]) { u2[z] = true; ok = true; break; } if (!ok) nf = i; } } const nb = nf >= 0 && !bad && n <= 400;
    push(0, ["Tìm lại mảng gốc", "Recover the original array"], ["Người ta thêm vào mảng gốc <b>bản gấp đôi</b> của từng số rồi xáo trộn. Hãy tìm lại mảng gốc, hoặc báo là không thể.", "Someone appended <b>the double</b> of every number and shuffled everything. Recover the original, or say it is impossible."], { raw: true });
    push(0, bad ? ["Không thể: mảng rỗng", "Impossible: empty array"] : [`Mảng gốc có ${num(n / 2)} số`, `The original has ${numE(n / 2)} number${es(n / 2)}`], [bad === "odd" ? "Số lượng lẻ nên không chia đôi được." : bad ? "Có số không tìm được bạn." : "Mỗi cung nối một số với bản gấp đôi của nó.", bad === "odd" ? "An odd count cannot be split in half." : bad ? "Some number has no partner." : "Every arc joins a number to its double."], { p: Pr.length });
    push(1, ["Gặp số nào ghép ngay số đó?", "Pair each number as it comes?"], nb ? [`Theo thứ tự đã cho thì <b>bị kẹt</b> ở số ${num(A[nf])}: bạn của nó đã bị ghép mất.`, `In the given order we <b>get stuck</b> at ${numE(A[nf])}: its partner was already taken.`] : ["Một số như 4 có thể là bản gốc của 8 hoặc bản đôi của 2. Ghép bừa thì <b>dễ bị kẹt</b>.", "A number like 4 may be the original of 8 or the double of 2. Pairing blindly <b>may get stuck</b>."], { raw: true, stuck: nb ? nf : null });
    push(2, ["Số nhỏ nhất thì chắc chắn", "The smallest one is certain"], ["Không còn số nào nhỏ hơn để nó là bản đôi, nên nó <b>phải là bản gốc</b>, và 2x phải có mặt. Sắp xếp lại.", "Nothing smaller is left for it to double, so it <b>must be an original</b>, and 2x must exist. Sort them."], { p: 0, lines: [1] });
    if (bad === "odd") push(2, [`Có ${num(n)} số: lẻ`, `${numE(n)} number${es(n)}: odd`], ["Dừng ngay.", "Stop at once."], { p: 0, lines: [0] }); else if (sm) { Pr.forEach(([i, j], z) => push(2, [`Nhỏ nhất còn lại là ${S[i]}: ghép với ${S[j]}`, `The smallest left is ${S[i]}: pair it with ${S[j]}`], S[i] ? [`${S[i]} là bản gốc, bỏ cả hai ra.`, `${S[i]} is an original; remove both.`] : ["0 gấp đôi vẫn là 0, nên các số 0 ghép với nhau.", "Twice 0 is 0, so zeros pair with each other."], { p: z + 1, lines: [2, 4] })); if (bad) push(2, [`Nhỏ nhất còn lại là ${S[bi]}: không có ${2 * S[bi]}`, `The smallest left is ${S[bi]}: there is no ${2 * S[bi]}`], ["Không cách ghép nào cứu được.", "No other pairing can help."], { p: Pr.length, bi, lines: [2, 3] }); } else push(2, ["Gom theo giá trị cho nhanh", "Group equal values for speed"], ["c bản của x cần c bản của 2x.", "c copies of x need c copies of 2x."], { p: Pr.length, lines: [2, 3, 4] });
    end(bad ? ["Không thể: <b>mảng rỗng</b>.", "Impossible: <b>an empty array</b>."] : [answer.length <= 6 ? `Mảng gốc: <b>${answer.map((v) => num(v)).join(", ")}</b>.` : `Mảng gốc có <b>${num(answer.length)}</b> số.`, answer.length <= 6 ? `The original: <b>${answer.map((v) => numE(v)).join(", ")}</b>.` : `The original has <b>${numE(answer.length)}</b> numbers.`], ["Sắp xếp rồi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Ghép cặp mà rối? Bắt đầu từ <b>phần tử không còn lựa chọn</b>: nhỏ nhất hoặc lớn nhất.", "Confusing pairs? Start with <b>the element that has no choice</b>: the smallest or the largest."], { p: Pr.length, bi: bad === "no" ? bi : null, lines: [bad ? 3 : 5] });
    return { answer, steps, A: sm ? A : [], S: sm ? S : [], Pr: sm ? Pr : [], n, sm, li: answer.length <= 8 ? answer.map((v) => num(v)).join(", ") : "…", answer };
  },

  draw(st, g, { A, S, Pr, n, sm, li, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const s = Math.min(50, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 92, L = st.raw ? A : S, cl = ["g0", "g1", "g3", "g4", "g2", "g0"], by = Array(n).fill(-1); if (!st.raw) Pr.slice(0, st.p).forEach(([i, j], z) => { by[i] = by[j] = z; const last = z === st.p - 1 && !st.done && st.bi == null; g.line("c" + z, X(i), yc - 20, X(j), yc - 20, { c: cl[z % 6], w: last ? 4 : 2.4, arrow: true, bend: Math.min(56, 14 + (j - i) * 9), layer: 2 }); }); const or = new Set(st.raw ? [] : Pr.slice(0, st.p).map((q) => q[0])); L.forEach((v, i) => { const z = by[i], bad = (st.bi === i && !st.raw) || (st.raw && st.stuck === i); g.box("a" + i, X(i), yc, s - 6, 38, { t: String(v), size: s < 32 ? 13 : 17, bold: true, r: 6, c: bad ? "red" : z >= 0 ? cl[z % 6] : "line", fill: bad ? "tint" : z >= 0 ? (or.has(i) ? "solid" : "tint") : "pane", on: bad }); }); y = yc + 30; note("lg", st.raw || !st.p ? "" : ["ô đậm: bản gốc, ô nhạt: bản gấp đôi", "solid: original, light: its double"], { size: 12.5 }); }
    if (st.done) ans(answer.length ? [li, li] : ["mảng rỗng", "empty array"]);
    g.text("floor", 0, y, "");
  },
};
