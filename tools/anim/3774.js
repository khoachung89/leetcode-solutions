const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3774, Absolute Difference Between Maximum and Minimum K Elements. Sort the array. The k smallest numbers are then at the front and the k largest at the back, so add both ends and subtract. Repeated values count once per element, and the two groups may overlap. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 9, 3, 6], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 2, 4], 2] },
    ex1: { name: ["Hai nhóm chồng nhau", "The groups overlap"], input: [[8, 2, 5], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 8), () => r(1, 20)); return [A, r(1, Math.min(4, A.length))];
  },
  code: [
    "a = sorted(nums)",
    "small = sum(a[:k])",
    "large = sum(a[-k:])",
    "return abs(large - small)",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, pick = (f) => { const B = [...A]; let s = 0; for (let q = 0; q < k; q++) { const v = f(...B); s += v; B.splice(B.indexOf(v), 1); } return s; }, hiS = pick(Math.max), loS = pick(Math.min), answer = Math.abs(hiS - loS);
    const id = A.map((_, i) => i), P = [...id].sort((a, b) => A[a] - A[b] || a - b), a = P.map((i) => A[i]), lo = a.slice(0, k), hi = a.slice(n - k), sum = (l) => l.reduce((x, v) => x + v, 0), pl = (l) => l.slice(0, 8).join(" + ") + (l.length > 8 ? " + …" : ""), U = [...new Set(a)], uk = Math.min(k, U.length), us = sum(U.slice(-uk)) - sum(U.slice(0, uk)), ov = Math.max(0, 2 * k - n);
    push(0, [`${k} số lớn nhất so với ${k} số nhỏ nhất`, `The ${k} largest against the ${k} smallest`], [`Cộng <b>${k}</b> số lớn nhất, cộng <b>${k}</b> số nhỏ nhất, rồi lấy hiệu hai tổng.`, `Add up the <b>${k}</b> largest, add up the <b>${k}</b> smallest, and take the difference.`], { P: id });
    push(0, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], [`(${pl(hi)}) − (${pl(lo)}) = ${num(hiS)} − ${num(loS)} = <b>${num(answer)}</b>.`, `(${pl(hi)}) − (${pl(lo)}) = ${numE(hiS)} − ${numE(loS)} = <b>${numE(answer)}</b>.`], { P: id, L: k, R: k });
    if (us !== answer) push(1, ["Bỏ số trùng thì sai", "Skipping repeats goes wrong"], [`Nếu coi các số bằng nhau là một, chỉ còn ${U.slice(0, 8).join(", ")} và ra <b>${num(us)}</b>, không phải ${num(answer)}. Đề đếm <b>phần tử</b>, không đếm giá trị.`, `Treating equal numbers as one leaves ${U.slice(0, 8).join(", ")} and gives <b>${numE(us)}</b>, not ${numE(answer)}. The problem counts <b>elements</b>, not values.`], { P: id, dup: 1 });
    else push(1, ["Tìm lớn nhất, nhỏ nhất nhiều lần?", "Search for the largest and smallest again and again?"], [`Mỗi số phải quét cả mảng: ${2 * k} lượt × ${n} số = <b>${num(2 * k * n)}</b> lần xem, lại phải nhớ số nào đã lấy.`, `Each pick scans the whole array: ${2 * k} rounds × ${n} numbers = <b>${numE(2 * k * n)}</b> looks, while remembering what was taken.`], { P: id });
    push(1, ["Sắp xếp là hai nhóm dồn về hai đầu", "Sorting sends the groups to the two ends"], ["Tăng dần thì nhóm nhỏ ở <b>đầu mảng</b>, nhóm lớn ở <b>cuối mảng</b>. Số trùng nhau vẫn đứng riêng từng ô.", "In rising order the small group is at the <b>front</b> and the large one at the <b>back</b>. Equal numbers keep separate places."], { P: id });
    push(2, ["Sắp xếp tăng dần", "Sort in rising order"], [`Được ${a.slice(0, 10).join(", ")}${n > 10 ? ", …" : ""}.`, `This gives ${a.slice(0, 10).join(", ")}${n > 10 ? ", …" : ""}.`], { P, L: 0, R: 0, lines: [0] });
    for (let q = 1; q <= k; q++) push(2, [`Nhóm nhỏ thêm ${lo[q - 1]}: tổng ${num(sum(lo.slice(0, q)))}`, `Small group takes ${lo[q - 1]}: sum ${numE(sum(lo.slice(0, q)))}`], [`Lấy từ <b>đầu</b> mảng, ${q} trên ${k} số.`, `Taken from the <b>front</b>, ${q} of ${k}.`], { P, L: q, R: 0, now: q - 1, lines: [1] });
    for (let q = 1; q <= k; q++) { const o = n - q < k; push(2, [`Nhóm lớn thêm ${a[n - q]}: tổng ${num(sum(a.slice(n - q)))}`, `Large group takes ${a[n - q]}: sum ${numE(sum(a.slice(n - q)))}`], [o ? `Số này <b>cũng ở nhóm nhỏ</b>. Không sao: hai tổng tính riêng.` : `Lấy từ <b>cuối</b> mảng, ${q} trên ${k} số.`, o ? "It is <b>also in the small group</b>. That is fine: the two sums are separate." : `Taken from the <b>back</b>, ${q} of ${k}.`], { P, L: k, R: q, now: n - q, lines: [2] }); }
    push(2, [`${num(hiS)} − ${num(loS)} = ${num(answer)}`, `${numE(hiS)} − ${numE(loS)} = ${numE(answer)}`], ["Lấy tổng lớn trừ tổng nhỏ.", "The large sum minus the small sum."], { P, L: k, R: k, lines: [3] });
    end([`Hiệu là <b>${num(answer)}</b>.`, `The difference is <b>${numE(answer)}</b>.`], ["Sắp xếp tốn <b>O(n log n)</b>, cộng hai đầu tốn O(k).", "Sorting takes <b>O(n log n)</b>, adding the ends takes O(k)."], ["Thấy <b>“k số lớn nhất / nhỏ nhất”</b>: sắp xếp rồi lấy hai đầu. Khi n rất lớn mà k nhỏ, dùng <b>heap</b> cỡ k.", "See <b>“the k largest / smallest”</b>? Sort and take the ends. When n is huge and k small, use a <b>heap</b> of size k."], { P, L: k, R: k });
    return { answer, steps, A, n, k, P0: P };
  },

  draw(st, g, { A, n, k, P0, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(54, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * p, H = 110, most = Math.max(...A), base = y + H + 8, L = st.L || 0, R = st.R || 0, vis = {}, col = {};
    st.P.forEach((q, i) => { const rk = P0.indexOf(q), s = rk < L, b = rk >= n - R, first = A.indexOf(A[q]) === q, h = Math.max(5, A[q] / most * H); const c = st.dup ? (first ? "g0" : "red") : s && b ? "g4" : s ? "g3" : b ? "g2" : L || R ? "line" : "g0"; g.box("b" + q, X(i), base - h / 2, p - 6, h, { t: "", r: 4, c, fill: st.now === rk ? "solid" : c === "line" ? "pane" : "tint", on: st.now === rk, dash: c === "red" }); g.text("v" + q, X(i), base + 14, A[q], { size: Math.min(17, p * .5), bold: true, c: c === "line" ? "soft" : c }); });
    y = base + 30;
    if (st.dup) note("lg", ["viền đỏ: số trùng bị bỏ nhầm", "red: a repeat wrongly skipped"], { size: 13, c: "red" });
    if (st.L !== undefined) { const a = P0.map((i) => A[i]), sl = a.slice(0, L), sh = a.slice(n - R), tot = (l) => l.reduce((u, v) => u + v, 0), show = (l) => (l.length ? (l.length > 1 ? l.join(" + ") + " = " : "") + tot(l) : "0"); note("s1", [`${k} số nhỏ nhất: ${show(sl)}`, `${k} smallest: ${show(sl)}`], { size: 15, bold: true, c: "g3" }); note("s2", [`${k} số lớn nhất: ${show(sh)}`, `${k} largest: ${show(sh)}`], { size: 15, bold: true, c: "g2" }); if (L + R > n) note("s3", ["màu ô liu: thuộc cả hai nhóm", "olive: in both groups"], { size: 13, c: "g4" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
