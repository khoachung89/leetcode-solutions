const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4107, Count Valid Suffix Sorts I. Keep a front part of the array and sort the rest in descending order: which cuts give the target? The front must match, the target's tail must already descend, so the good cuts form one stretch. Viewers play, pause, step or scrub, switch language, change speed and try random array pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 5, 2, 6, 3], [4, 7, 6, 5, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 6, 4, 6], [1, 5, 6, 6, 4]] },
    ex1: { name: ["Khác bộ số", "Different numbers"], input: [[7, 6, 8], [8, 6, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7), a = arr(n, () => r(1, 5)), k = r(0, n - 1), t = [...a.slice(0, k), ...a.slice(k).sort((x, y) => y - x)]; if (r(0, 9) < 2) t[r(0, n - 1)] = r(1, 5); return [a, t];
  },
  code: [
    ["hai mảng phải có cùng bộ số, không thì return 0", "both arrays must hold the same numbers, else return 0"],
    ["hi = độ dài phần đầu giống nhau (nhiều nhất n − 1)", "hi = length of the common front (at most n − 1)"],
    ["lo = nơi đoạn cuối không tăng của target bắt đầu", "lo = where target's final non-increasing tail starts"],
    ["return max(0, hi − lo + 1)", "return max(0, hi − lo + 1)"],
  ],

  record([A, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, key = (x) => [...x].sort((a, b) => a - b).join(), same = key(A) === key(T); let L = 0; while (L < n && A[L] === T[L]) L++; const hi = Math.min(L, n - 1); let lo = n - 1; while (lo > 0 && T[lo - 1] >= T[lo]) lo--;
    const answer = same ? Math.max(0, hi - lo + 1) : 0, made = (i) => [...A.slice(0, i), ...A.slice(i).sort((a, b) => b - a)], W1 = [`Có <b>${num(answer)}</b> chỗ cắt cho ra đúng target.`, `<b>${numE(answer)}</b> cut${es(answer)} give${answer === 1 ? "s" : ""} exactly the target.`], ex = answer ? lo : Math.min(1, n - 1);
    push(0, ["Cắt một chỗ, sắp giảm dần phần sau", "Cut once, sort the rest descending"], [`Chọn chỗ cắt i: giữ nguyên các số trước i, sắp phần từ i trở đi theo thứ tự <b>giảm dần</b>. Đây là i = ${ex}.`, `Choose a cut i: keep the numbers before i, sort everything from i on in <b>descending</b> order. This is i = ${ex}.`], { i: ex, row: made(ex) });
    push(0, ["Bao nhiêu chỗ cắt cho ra target?", "How many cuts give the target?"], W1, { row: made(ex), i: ex });
    push(1, ["Thử từng chỗ cắt?", "Try every cut?"], ["Mỗi lần thử phải <b>sắp xếp lại</b> cả phần đuôi. Với 100.000 chỗ cắt thì quá chậm.", "Each attempt <b>sorts the whole tail again</b>. With 100,000 cuts that is far too slow."], { i: 0, row: made(0) });
    push(2, ["Tách thành ba điều kiện", "Split into three conditions"], ["Đừng dựng lại mảng. Hãy hỏi: khi nào phần đầu giữ nguyên ghép với đuôi giảm dần <b>trùng với target</b>?", "Do not rebuild the array. Ask: when does the kept front plus a descending tail <b>equal the target</b>?"], {});
    push(2, ["1. Cùng một bộ số", "1. The same numbers"], same ? ["Sắp xếp không thêm bớt số nào. Hai mảng có <b>cùng bộ số</b>, đi tiếp.", "Sorting adds and removes nothing. The arrays hold <b>the same numbers</b>, so go on."] : ["Hai mảng có bộ số <b>khác nhau</b>, nên không chỗ cắt nào được. Đáp án 0.", "The arrays hold <b>different numbers</b>, so no cut can work. The answer is 0."], { bag: true, bad: !same, lines: [0] });
    if (same) {
      push(2, ["2. Phần đầu phải khớp", "2. The front must match"], [`Hai mảng giống nhau ở <b>${L}</b> số đầu, nên chỗ cắt i ≤ <b>${hi}</b>.`, `The arrays agree on the first <b>${L}</b> number${es(L)}, so the cut has i ≤ <b>${hi}</b>.`], { hi, lines: [1] });
      push(2, ["3. Đuôi của target phải giảm dần", "3. The target's tail must descend"], [`Đi ngược từ cuối, target không tăng tới tận vị trí ${lo}. Vậy i ≥ <b>${lo}</b>.`, `Walking back from the end, the target never rises until position ${lo}. So i ≥ <b>${lo}</b>.`], { hi, lo, lines: [2] });
      for (let i = Math.min(lo, hi); i <= Math.max(lo, hi) && i < Math.min(lo, hi) + 8; i++) { const ok = i >= lo && i <= hi; push(2, [`Kiểm lại i = ${i}: ${ok ? "đúng" : "sai"}`, `Check i = ${i}: ${ok ? "yes" : "no"}`], ok ? ["Phần đầu khớp, đuôi sắp giảm dần đúng bằng đuôi của target.", "The front matches, and the sorted tail equals the target's tail."] : [i > hi ? "Phần đầu đã lệch target." : "Đuôi của target không giảm dần từ đây.", i > hi ? "The front already differs from the target." : "The target's tail does not descend from here."], { i, hi, lo, row: made(i), lines: [3] }); }
    }
    end(same ? [`i từ ${lo} đến ${hi}: ${hi} − ${lo} + 1 = ${hi - lo + 1}${hi < lo ? ", âm hoặc 0 nên lấy 0" : ""}. Đáp án <b>${num(answer)}</b>.`, `i from ${lo} to ${hi}: ${hi} − ${lo} + 1 = ${hi - lo + 1}${hi < lo ? ", not positive, so take 0" : ""}. The answer is <b>${numE(answer)}</b>.`] : W1, ["Ba lượt đi qua mảng: <b>O(n)</b>, không sắp xếp lần nào.", "Three passes over the arrays: <b>O(n)</b>, with no sorting at all."], ["Hãy tách yêu cầu “trùng nhau” thành <b>các điều kiện riêng</b>. Mỗi điều kiện chỉ chặn một đầu của đoạn.", "Break “must be equal” into <b>separate conditions</b>. Each one only bounds one side of the stretch."], same ? { hi, lo, lines: [3] } : { bag: true, bad: true, lines: [0] });
    return { answer, steps, A, T, n, same };
  },

  draw(st, g, { A, T, n, same, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const count = (X, v) => X.filter((q) => q === v).length, mark = (i) => (st.hi !== undefined && i < st.hi ? "g0" : "");
    note("na", ["mảng đã cho", "the given array"]); cells("a", A, (v, i) => (st.bag ? (count(A, v) === count(T, v) ? "g2" : "red!") : st.row ? (i < st.i ? "g0" : "g1") : mark(i)), { idx: false });
    if (st.row) { note("nr", [`cắt ở i = ${st.i}`, `cut at i = ${st.i}`]); cells("r", st.row, (v, i) => (v !== T[i] ? "red" : i < st.i ? "g0" : "g1"), { idx: false }); }
    note("nt", "target"); const c = cells("t", T, (v, i) => (st.bag ? (count(A, v) === count(T, v) ? "g2" : "red!") : st.lo !== undefined && i >= st.lo ? "g1" : mark(i)));
    if (st.lo !== undefined) { const ok = st.lo <= st.hi; if (ok) { cells("k", T.map((_, i) => (i >= st.lo && i <= st.hi ? "✓" : "")), (v, i) => (v ? "g2" + (i === st.i ? "!" : "") : "-"), { idx: false, h: 26 }); note("kn", ["chỗ cắt hợp lệ", "valid cuts"], { c: "g2" }); } else note("kn", [`i ≥ ${st.lo} và i ≤ ${st.hi}: không có`, `i ≥ ${st.lo} and i ≤ ${st.hi}: none`], { c: "red" }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
