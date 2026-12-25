const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1385, Find the Distance Value Between Two Arrays. Sort the second array and binary search the forbidden window of each number. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a binary search lower bound visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 5, 8], [10, 9, 1, 8], 2] },
    neg: { name: ["Có số âm", "With negatives"], input: [[1, 4, 2, 3], [-4, -3, 6, 10, 20, 30], 3] },
    zero: { name: ["d = 0", "d = 0"], input: [[1, 3, 5], [3, 2], 0] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), r = (k) => Array.from({ length: k }, () => f(31) - 5); return [r(3 + f(3)), r(4 + f(3)), f(5)]; },
  code: [
    "arr2.sort();  count = 0",
    "for x in arr1:",
    "    i = bisect_left(arr2, x - d)",
    "    if i == len(arr2) or arr2[i] > x + d:",
    "        count += 1",
    "return count",
  ],

  record([A, B, d]) {
    const n = A.length, m = B.length, steps = [], show = (v) => String(v).replace("-", "−"), S = [...B].sort((a, b) => a - b), good = [];
    // Reference answer: compare every pair.
    const far = A.map((x) => B.every((y) => Math.abs(x - y) > d)), plain = far.filter(Boolean).length;
    let count = 0;
    const calc = () => [{ c: "g2", t: [`đếm được <strong>${count}</strong>`, `count <strong>${count}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, good: [...good], ...extra });

    push(0, ["Số nào ở xa mọi số của mảng kia?", "Which numbers are far from the whole other array?"], [`Đếm các số của mảng trên mà <b>mọi</b> số mảng dưới đều cách nó <b>hơn ${d}</b>.`, `Count the numbers of the top array for which <b>every</b> bottom number is <b>more than ${d}</b> away.`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Các ô xanh là số được đếm.", "The green cells are counted."], { good: far });
    push(1, ["So mọi cặp?", "Compare every pair?"], [`${n} × ${m} = <b>${n * m} phép so</b>.`, `${n} × ${m} = <b>${n * m} comparison${n * m === 1 ? "" : "s"}</b>.`]);
    push(1, ["Mỗi số có một vùng cấm", "Each number has a forbidden window"], [`Vùng cấm của x là từ <b>x − ${d}</b> tới <b>x + ${d}</b>. Mảng dưới đã sắp xếp thì chỉ cần nhìn <b>số đầu tiên ≥ x − ${d}</b>.`, `For x it runs from <b>x − ${d}</b> to <b>x + ${d}</b>. With the bottom sorted, look only at <b>the first number ≥ x − ${d}</b>.`]);

    push(2, ["Sắp mảng dưới", "Sort the bottom array"], [S.map(show).join(", ") + ".", S.map(show).join(", ") + "."], { sorted: true, calc: calc(), lines: [0] });
    A.forEach((x, k) => {
      let lo = 0, hi = m;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (S[mid] < x - d) lo = mid + 1; else hi = mid; }
      const ok = lo === m || S[lo] > x + d; good.push(ok); if (ok) count++;
      push(2, [`${show(x)}: vùng cấm từ ${show(x - d)} tới ${show(x + d)}`, `${show(x)}: forbidden from ${show(x - d)} to ${show(x + d)}`], lo === m ? ["Mọi số bên dưới đều nhỏ hơn vùng cấm: <b>đếm</b>.", "Everything below is under the window: <b>count it</b>."] : ok ? [`Số đầu tiên ≥ ${show(x - d)} là ${show(S[lo])}, đã vượt ${show(x + d)}: <b>đếm</b>.`, `The first number ≥ ${show(x - d)} is ${show(S[lo])}, already past ${show(x + d)}: <b>count it</b>.`] : [`Số đầu tiên ≥ ${show(x - d)} là ${show(S[lo])}, nằm trong vùng: loại.`, `The first number ≥ ${show(x - d)} is ${show(S[lo])}, inside the window: reject.`], { sorted: true, k, i: lo, lo: x - d, hi: x + d, calc: calc(), lines: ok ? [1, 2, 3, 4] : [1, 2, 3] });
    });
    if (count !== plain) throw new Error("recorded run differs from every pair");

    push(3, ["Xong", "Done"], [`Trả về <b>${count}</b>.`, `Return <b>${count}</b>.`], { sorted: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp rồi tìm nhị phân: <b>O((n + m) log m)</b>.", "Sorting, then binary searches: <b>O((n + m) log m)</b>."], { sorted: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["“Có số nào trong đoạn [a, b] không?” trên mảng đã sắp: tìm <b>số đầu tiên ≥ a</b> rồi xem nó có ≤ b không.", "“Is anything in [a, b]?” on a sorted array: find <b>the first value ≥ a</b> and see whether it is ≤ b."], { sorted: true });
    return { A, B, S, show, answer: count, steps };
  },

  draw(st, g, { A, B, S, show }) {
    const { W } = g, n = A.length, m = B.length, p = Math.min(62, (W - 12) / Math.max(n, m, 5)), s = p - Math.min(8, p * .16), y1 = 14 + s / 2, y2 = y1 + s + 66, X = (i, k) => W / 2 + (i - (k - 1) / 2) * p, fit = (t) => Math.min(23, s * .48, (s - 4) / t.length * 1.7), used = [], place = B.map((v) => { let i = S.indexOf(v); while (used.includes(i)) i++; used.push(i); return i; });
    A.forEach((v, i) => { const k = st.good[i], now = st.k === i; g.box("a" + i, X(i, n), y1, s, s, { t: show(v), size: fit(show(v)), c: k === true ? "g2" : k === false ? "red" : "g1", fill: k !== undefined || now ? "tint" : "pane", on: now, dim: k === false && !now && .5 }); });
    if (st.k !== undefined) g.text("w", W / 2, y1 + s / 2 + 28, ["vùng cấm " + show(st.lo) + " … " + show(st.hi), "forbidden " + show(st.lo) + " … " + show(st.hi)], { size: 18, bold: true, c: "g1" });
    B.forEach((v, j) => { const i = st.sorted ? place[j] : j, inside = st.k !== undefined && v >= st.lo && v <= st.hi; g.box("b" + j, X(i, m), y2, s, s, { t: show(v), size: fit(show(v)), c: inside ? "red" : "g0", fill: inside ? "tint" : "pane", on: st.i === i, dim: st.k !== undefined && v < st.lo && .45 }); });
    if (st.i !== undefined && st.i < m) g.tag("i", X(st.i, m), y2 + s / 2 + 8, y2 + s / 2 + 28, "i", "g3");
    g.text("floor", 0, y2 + s / 2 + 42, "");
  },
};
