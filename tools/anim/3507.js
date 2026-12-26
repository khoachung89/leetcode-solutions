const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3507, Minimum Pair Removal to Sort Array I. The rule leaves no choice: while the array is not in order, merge the neighbouring pair with the smallest sum, the leftmost one in a tie, and count the merges. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 6 numbers, some negative.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 3, 1]] },
    ex1: { name: ["Đã đúng thứ tự", "Already in order"], input: [[1, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 6), () => r(-3, 9))];
  },
  code: [
    "ops = 0",
    "while not in_order(arr):",
    "    i = leftmost pair with the smallest sum",
    "    arr[i:i+2] = [arr[i] + arr[i+1]]",
    "    ops += 1",
    "return ops",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = (x) => String(x).replace("-", "−"), pl = (a, b) => `${m(a)} + ${b < 0 ? `(${m(b)})` : b} = ${m(a + b)}`, brk = (L) => L.findIndex((e, i) => i + 1 < L.length && e.v > L[i + 1].v);
    const H = [], P = []; let L = A.map((v, i) => ({ v, l: i, r: i })); H.push(L); while (brk(L) >= 0) { let b = 0; for (let i = 1; i + 1 < L.length; i++) if (L[i].v + L[i + 1].v < L[b].v + L[b + 1].v) b = i; P.push(b); L = [...L.slice(0, b), { v: L[b].v + L[b + 1].v, l: L[b].l, r: L[b + 1].r }, ...L.slice(b + 2)]; H.push(L); }
    let c = 0; { let a = [...A]; while (a.join() !== [...a].sort((x, z) => x - z).join()) { const s = a.slice(1).map((v, i) => v + a[i]), i = s.indexOf(Math.min(...s)); a.splice(i, 2, s[i]); c++; } } const answer = P.length; if (c !== answer) throw new Error("two simulations differ");
    let nv = 0; { let a = [...A], i; while ((i = a.findIndex((v, j) => v > a[j + 1])) >= 0) { a.splice(i, 2, a[i] + a[i + 1]); nv++; } } const sm = n <= 7, b0 = brk(H[0]), tie = (t) => H[t].slice(1).filter((e, i) => e.v + H[t][i].v === H[t][P[t]].v + H[t][P[t] + 1].v).length > 1;
    push(0, ["Gộp cặp có tổng nhỏ nhất", "Merge the pair with the smallest sum"], ["Mỗi lần thay hai số kề nhau có <b>tổng nhỏ nhất</b> bằng tổng đó; hòa thì lấy cặp <b>bên trái nhất</b>. Hỏi mấy lần thì mảng không giảm?", "Each time, replace the neighbours with the <b>smallest sum</b> by that sum; in a tie take the <b>leftmost</b>. How many times until the array never goes down?"], { t: 0 });
    push(0, [`Cần ${answer} lần gộp`, `It takes ${answer} merge${es(answer)}`], answer ? [sm ? `Mảng cuối cùng là <b>${L.map((e) => m(e.v)).join(", ")}</b>.` : `Còn lại ${L.length} số.`, sm ? `The array ends as <b>${L.map((e) => m(e.v)).join(", ")}</b>.` : `${L.length} number${es(L.length)} remain.`] : ["Mảng đã không giảm sẵn.", "The array never goes down as it is."], { t: 0 });
    push(1, ["Gộp ngay chỗ sai thứ tự đầu tiên?", "Merge the first place that is out of order?"], answer && nv !== answer && sm ? [`Ví dụ gộp ${m(A[b0])} và ${m(A[b0 + 1])} trước. Làm mãi như vậy mất <b>${nv} lần</b>, không phải ${answer}. Đề đã <b>quy định</b> gộp cặp nào.`, `That means merging ${m(A[b0])} and ${m(A[b0 + 1])} first. Going on like this takes <b>${nv} merge${es(nv)}</b>, not ${answer}. The problem <b>dictates</b> the pair.`] : ["Nghe hợp lý, nhưng đề đã <b>quy định</b> gộp cặp nào: cặp có tổng nhỏ nhất, dù nó đang đúng thứ tự.", "It sounds sensible, but the problem <b>dictates</b> the pair: the smallest sum, even if that pair is in order."], { t: 0, bad: answer && nv !== answer && sm ? b0 : -1 });
    push(1, ["Không có gì để chọn: cứ làm theo", "There is no choice: just do it"], ["Mỗi lần gộp mảng ngắn đi 1, nên nhiều nhất <b>n − 1</b> lần. Với n ≤ 50, <b>mô phỏng</b> đúng luật là đủ.", "Each merge makes the array one shorter, so there are at most <b>n − 1</b>. With n ≤ 50, <b>simulating</b> the rule is enough."], { t: 0 });
    if (sm) { push(2, b0 >= 0 ? [`${m(A[b0])} > ${m(A[b0 + 1])}: chưa đúng thứ tự`, `${m(A[b0])} > ${m(A[b0 + 1])}: not in order`] : ["Không chỗ nào giảm", "It never goes down"], b0 >= 0 ? ["Phải gộp ít nhất một lần.", "At least one merge is needed."] : ["Dừng ngay, <b>0</b> lần gộp.", "Stop at once with <b>0</b> merges."], { t: 0, m: 1, br: b0, lines: b0 >= 0 ? [0, 1] : [0, 1, 5] });
    P.forEach((p, t) => { const a = H[t][p].v, b = H[t][p + 1].v, k = brk(H[t + 1]), N = H[t + 1]; push(2, [`Tổng nhỏ nhất: ${pl(a, b)}`, `Smallest sum: ${pl(a, b)}`], tie(t) ? ["Có cặp khác bằng tổng này, nên lấy cặp <b>bên trái nhất</b>.", "Another pair has the same sum, so take the <b>leftmost</b>."] : ["Các số nhỏ dưới hàng là tổng của từng cặp kề nhau.", "The small numbers under the row are the sums of neighbours."], { t, m: 1, p, lines: [2] }); push(2, [`Gộp lần ${t + 1}: được ${m(a + b)}`, `Merge ${t + 1}: it becomes ${m(a + b)}`], k >= 0 ? [`Vẫn còn ${m(N[k].v)} > ${m(N[k + 1].v)}, phải làm tiếp.`, `Still ${m(N[k].v)} > ${m(N[k + 1].v)}, so go on.`] : ["Không còn chỗ nào giảm. <b>Dừng</b>.", "It no longer goes down anywhere. <b>Stop</b>."], { t: t + 1, m: 1, br: k, ok: k < 0, lines: k >= 0 ? [3, 4, 1] : [3, 4, 1, 5] }); }); } else push(2, ["Gộp từng cặp theo luật", "Merge pair after pair by the rule"], [`${answer} lần gộp.`, `${answer} merge${es(answer)}.`], { t: 0, lines: [1, 2, 3, 4] });
    end([`Cần <b>${answer}</b> lần gộp.`, `It takes <b>${answer}</b> merge${es(answer)}.`], ["Nhiều nhất n − 1 lần gộp, mỗi lần quét cả mảng: <b>O(n²)</b>.", "At most n − 1 merges, each scanning the array: <b>O(n²)</b>."], ["Đề <b>không cho lựa chọn</b> và n nhỏ? Cứ mô phỏng. Bản khó 3510 có n rất lớn, cần danh sách liên kết và heap.", "The rule leaves <b>no choice</b> and n is small? Simulate. The harder 3510 has a huge n and needs a linked list and a heap."], { t: answer, m: 1, ok: 1 });
    return { answer, steps, H, P, n, sm };
  },

  draw(st, g, { H, P, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (x) => String(x).replace("-", "−"); if (!sm) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else { const c = Math.min(60, (W - 10) / n), x0 = W / 2 - n * c / 2;
    for (let t = 0; t <= st.t; t++) { const last = t === st.t, L = H[t], yy = y + 20; L.forEach((e, i) => { const x = x0 + (e.l + e.r + 1) / 2 * c, w = (e.r - e.l + 1) * c - 5, pick = !last && (i === P[t] || i === P[t] + 1), now = last && st.p !== undefined && (i === st.p || i === st.p + 1), br = last && st.br >= 0 && (i === st.br || i === st.br + 1), bad = last && st.bad >= 0 && (i === st.bad || i === st.bad + 1), made = t && i === P[t - 1]; g.box("e" + t + "_" + i, x, yy, w, 34, { t: m(e.v), size: 18, bold: true, r: 7, c: now ? "g1" : bad || br ? "red" : last && st.ok ? "g2" : pick ? "g1" : last ? "g0" : "line", on: now, fill: last ? "tint" : "pane", ink: "ink", dim: last ? 0 : .6, from: t ? [x, yy - 46] : undefined }); });
    if (!last) y += 46; else { y += 42; if (st.p !== undefined) { for (let i = 0; i + 1 < L.length; i++) g.text("s" + i, x0 + (L[i].r + 1) * c, y + 9, m(L[i].v + L[i + 1].v), { size: 15, bold: true, c: i === st.p ? "g1" : "soft" }); } y += 24; } }
    if (st.m) note("o", [`số lần gộp: ${st.t}`, `merges so far: ${st.t}`], { size: 14.5, bold: true, c: "ink" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
