const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2344, Minimum Deletions to Make Array Divisible. One number divides a whole list exactly when it divides their greatest common divisor, so test the sorted numbers from the smallest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greatest common divisor visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 2, 4, 3], [9, 6, 9, 3, 15]] },
    keep: { name: ["Không phải xóa", "Nothing to delete"], input: [[7, 8, 9, 3], [18, 27]] },
    none: { name: ["Không thể", "Impossible"], input: [[4, 3, 6], [8, 2, 6, 10]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), q = [2, 3, 4, 6, 12][R(0, 4)]; return [Array.from({ length: R(4, 6) }, () => R(2, 9)), Array.from({ length: R(3, 4) }, () => q * R(1, 5))]; },
  code: [
    ["g = ƯCLN của cả danh sách numsDivide", "g = gcd of the whole list numsDivide"],
    ["xếp nums tăng dần", "sort nums ascending"],
    ["với mỗi x ở vị trí i:", "for each x at position i:"],
    ["    nếu g chia hết cho x: return i", "    if x divides g: return i"],
    ["return −1", "return −1"],
  ],

  record([A, D]) {
    const gcd = (a, b) => (b ? gcd(b, a % b) : a), small = A.length <= 7 && D.length <= 6 && [...A, ...D].every((x) => x < 1000), S = [...A].sort((a, b) => a - b), gs = [D[0]]; let G = D[0]; for (let i = 1; i < D.length; i++) gs.push((G = gcd(G, D[i]))); const at = S.findIndex((x) => G % x === 0), ans = at; { let z = -1; const ok = [...new Set(A)].filter((x) => D.every((d) => d % x === 0)); if (ok.length) { const m = Math.min(...ok); z = A.filter((x) => x < m).length; } if (z !== ans) throw new Error("dividing every number disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), de = (k) => `${e(k)} ${k === 1 ? "number" : "numbers"}`;
    push(0, ["Xóa để số nhỏ nhất chia hết tất cả", "Delete until the smallest divides all"], ["Xóa bớt số trong nums sao cho <b>số nhỏ nhất còn lại</b> là ước của <b>mọi số</b> trong danh sách dưới. Xóa ít nhất mấy số?", "Delete numbers from nums until the <b>smallest one left</b> divides <b>every number</b> in the lower list. What is the fewest deletions?"], {});
    push(1, ["Thử chia từng cặp?", "Try every division?"], [`Mỗi số trong nums phải thử với cả danh sách dưới. Hai bên 100\u00a0000 số thì tới <b>10 tỉ phép chia</b>.`, "Each number in nums is tried against the whole lower list. With 100,000 on both sides that is <b>10 billion divisions</b>."], {});
    push(2, ["Gộp danh sách thành một số", "Shrink the list to one number"], ["x là ước của mọi số khi và chỉ khi x là ước của <b>ước chung lớn nhất g</b>. Cả danh sách chỉ còn <b>một con số</b>.", "x divides them all exactly when it divides their <b>greatest common divisor g</b>. The whole list becomes <b>one number</b>."], { lines: [0] });
    if (small) { for (let i = 1; i < D.length; i++) push(2, [`Gộp thêm số ${D[i]}`, `Fold in ${D[i]}`], gs[i] === gs[i - 1] ? [`${D[i]} đã chia hết cho ${gs[i]}, nên g <b>giữ nguyên</b>.`, `${D[i]} is already a multiple of ${gs[i]}, so g <b>stays</b>.`] : [`g giảm từ ${gs[i - 1]} xuống <b>${gs[i]}</b>.`, `g drops from ${gs[i - 1]} to <b>${gs[i]}</b>.`], { d: i, calc: [{ t: `gcd(${gs[i - 1]}, ${D[i]}) = ${gs[i]}`, c: "g3" }], lines: [0] }); const vs = [...new Set(S)]; for (const x of vs) { const i = S.indexOf(x), k = S.filter((y) => y === x).length, ok = G % x === 0; push(2, [`Thử số ${x}`, `Try ${x}`], ok ? [`${G} <b>chia hết</b> cho ${x}. Dừng, phía trước đã xóa <b>${i} số</b>.`, `${x} <b>divides</b> ${G}. Stop, with <b>${de(i)}</b> deleted before it.`] : [`${G} <b>không chia hết</b> cho ${x}: phải xóa${k > 1 ? ` cả ${k} số ${x}` : ""}.`, `${x} <b>does not divide</b> ${G}: ${k > 1 ? `delete all ${k} copies` : "delete it"}.`], { d: D.length - 1, so: true, cut: ok ? i : i + k, me: [i, i + k], ok, lines: ok ? [1, 2, 3] : [1, 2] }); if (ok) break; } }
    else push(2, ["Thử từ số nhỏ nhất", "Try from the smallest"], ["Xếp nums tăng dần, <b>số đầu tiên</b> là ước của g cho đáp án.", "Sort nums; <b>the first number</b> dividing g gives the answer."], { lines: [1, 2, 3] });
    const F = small ? { d: D.length - 1, so: true, cut: ans < 0 ? A.length : ans, ...(ans < 0 ? {} : { me: [ans, S.lastIndexOf(S[ans]) + 1], ok: true }), end: true } : {}; push(3, ans < 0 ? ["Kết quả: −1", "Result: −1"] : [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], ans < 0 ? [`Không số nào là ước của <b>${f(G)}</b>.`, `No number divides <b>${e(G)}</b>.`] : ans ? [`Xóa ${f(ans)} số, số nhỏ nhất còn lại là <b>${f(S[ans])}</b>.`, `Delete ${de(ans)}, and the smallest left is <b>${e(S[ans])}</b>.`] : [`Số nhỏ nhất, <b>${f(S[0])}</b>, đã là ước của tất cả.`, `The smallest, <b>${e(S[0])}</b>, already divides them all.`], { ...F, lines: ans < 0 ? [4] : [3] });
    push(3, ["Chi phí", "Cost"], ["Một lượt tính ƯCLN và <b>một lần sắp xếp</b>.", "One pass of gcds and <b>one sort</b>."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>chia hết cả danh sách</b> thì chỉ cần chia hết <b>ước chung lớn nhất</b> của nó.", "To divide <b>a whole list</b>, it is enough to divide its <b>greatest common divisor</b>."], F);
    return { answer: ans, steps, A, S, D, gs, small };
  },

  draw(st, g, { A, S, D, gs, small }) {
    const { W } = g, n = A.length, m = D.length; if (!small) { g.text("big", W / 2, 60, [`${n} số và ${m} số`, `${n} and ${m} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(64, (W - 8) / Math.max(n, 5)), X = (i, k) => W / 2 + (i - (k - 1) / 2) * u; g.text("t1", W / 2, 14, st.so ? ["nums, đã xếp tăng dần", "nums, sorted"] : ["nums", "nums"], { size: 14 }); const ids = A.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); ids.forEach(([v, id], i) => { const p = st.so ? i : id, me = st.me && i >= st.me[0] && i < st.me[1] && st.so, cut = st.so && i < st.cut; g.box("n" + id, X(p, n), 50, u - 8, 42, { t: String(v), size: 18, bold: true, c: me && st.ok ? "g2" : cut ? "red" : "g0", fill: cut ? "pane" : "tint", dash: cut, on: !!me, dim: cut && !me, r: 6 }); });
    g.text("t2", W / 2, 100, ["numsDivide", "numsDivide"], { size: 14 }); const w = Math.min(72, (W - 8) / Math.max(m, 4)), Y = (i) => W / 2 + (i - (m - 1) / 2) * w; D.forEach((v, i) => { g.box("d" + i, Y(i), 134, w - 8, 40, { t: String(v), size: 18, bold: true, c: "g1", fill: st.d >= i ? "tint" : "pane", on: i === st.d && !st.so, r: 6 }); const on = st.d >= i && i > 0; g.box("g" + i, Y(i), 188, w - 8, 34, { t: on || (i === 0 && st.d) ? String(gs[i]) : "", size: 17, bold: true, c: st.d >= i ? "g3" : "line", fill: st.d >= i ? "tint" : "pane", on: i === m - 1 && !!st.so, r: 6 }); }); g.text("t3", W / 2, 224, ["tím: ước chung lớn nhất tới đó", "purple: gcd so far"], { size: 14, c: "g3" }); g.text("floor", 0, 240, "");
  },
};
