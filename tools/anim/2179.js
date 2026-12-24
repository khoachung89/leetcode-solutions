const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2179, Count Good Triplets in an Array. Each value takes a turn as the middle one: count values before it in both rows and values after it in both rows, and multiply. Viewers play, pause, step or scrub, switch language, change speed and try random permutations. It reads like a Fenwick tree counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 0, 1, 3, 2], [4, 1, 0, 2, 3]] },
    four: { name: ["Bốn số", "Four numbers"], input: [[2, 0, 1, 3], [0, 1, 2, 3]] },
    none: { name: ["Không bộ nào", "No triplet"], input: [[0, 1, 2], [2, 1, 0]] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 2), sh = () => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }; return [sh(), sh()]; },
  code: [
    ["với mỗi số v theo thứ tự hàng trên (vị trí j):", "for each v in the top row's order (index j):"],
    ["    p = vị trí của v ở hàng dưới", "    p = v's position in the bottom row"],
    ["    trước = số đã gặp có vị trí < p", "    before = already seen, position < p"],
    ["    sau = (n − 1 − p) − (j − trước)", "    after = (n − 1 − p) − (j − before)"],
    ["    tổng += trước × sau", "    total += before × after"],
    ["    ghi p vào cây Fenwick", "    add p to the Fenwick tree"],
    ["return tổng", "return total"],
  ],

  record([A, B]) {
    const n = A.length, pos = []; B.forEach((v, i) => (pos[v] = i)); const T = new Int32Array(n + 1), small = n <= 7, log = []; let tot = 0; A.forEach((v, j) => { const p = pos[v]; let b = 0; for (let i = p; i > 0; i -= i & -i) b += T[i]; const a = n - 1 - p - (j - b), o = tot; tot += b * a; for (let i = p + 1; i <= n; i += i & -i) T[i]++; if (small) { const bs = A.slice(0, j).filter((x) => pos[x] < p), as = A.slice(j + 1).filter((x) => pos[x] > p); if (bs.length !== b || as.length !== a) throw new Error("counting by hand disagrees with the tree"); log.push({ v, j, p, b, a, o, tot, bs, as }); } });
    if (n <= 40) { let z = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (pos[A[i]] < pos[A[j]]) for (let k = j + 1; k < n; k++) if (pos[A[j]] < pos[A[k]]) z++; if (z !== tot) throw new Error("trying every triplet disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? {} : {}, f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), L = (a) => a.join(", ");
    push(0, ["Bộ ba cùng thứ tự ở hai hàng", "Triplets in the same order twice"], [`Hai hàng là cùng ${f(n)} số, <b>xếp khác nhau</b>. Đếm các bộ ba số xuất hiện theo <b>cùng một thứ tự</b> từ trái sang ở cả hai hàng.`, `Two rows hold the same ${e(n)} numbers in <b>different orders</b>. Count the triplets that appear in <b>the same left-to-right order</b> in both.`], S);
    push(1, ["Thử mọi bộ ba?", "Try every triplet?"], ["Với 100\u00a0000 số có khoảng <b>1,7 × 10¹⁴ bộ ba</b>. Không thử nổi.", "100,000 numbers make about <b>1.7 × 10¹⁴ triplets</b>. Far too many."], S);
    push(2, ["Cho mỗi số làm số ở giữa", "Let each number be the middle"], ["Cố định số giữa v. Chọn một số <b>đứng trước v ở cả hai hàng</b> và một số <b>đứng sau v ở cả hai hàng</b>: hai lựa chọn độc lập, nên <b>nhân</b>.", "Fix the middle v. Pick one number <b>before v in both rows</b> and one <b>after v in both rows</b>: the choices are independent, so <b>multiply</b>."], { ...S, lines: [0, 1] });
    if (small) log.forEach((l) => push(2, [`Số ${l.v} ở giữa`, `${l.v} in the middle`], [`${l.b ? `Trước ở cả hai hàng: <b>${L(l.bs)}</b>.` : "<b>Không số nào</b> đứng trước ở cả hai hàng."} ${l.a ? `Sau ở cả hai hàng: <b>${L(l.as)}</b>.` : "<b>Không số nào</b> đứng sau ở cả hai hàng."}`, `${l.b ? `Before it in both: <b>${L(l.bs)}</b>.` : "<b>Nothing</b> is before it in both."} ${l.a ? `After it in both: <b>${L(l.as)}</b>.` : "<b>Nothing</b> is after it in both."}`], { ...l, at: l.v, calc: [{ t: `${l.b} × ${l.a} = ${l.b * l.a}`, c: l.b * l.a ? "g2" : "soft" }, ...(l.tot > l.o ? [{ t: [`tổng: ${l.o} → ${l.tot}`, `total: ${l.o} → ${l.tot}`], c: "g3" }] : [])], lines: [0, 1, 2, 3, 4] }));
    push(2, ["Đếm nhanh bằng cây Fenwick", "Count fast with a Fenwick tree"], ["Số đã đi qua được <b>ghi vào vị trí của nó ở hàng dưới</b>. Đếm bao nhiêu số nằm trước p chỉ tốn log n. Số đứng sau thì <b>trừ ra là có</b>.", "Each number passed is <b>noted at its bottom position</b>. Counting those before p takes log n. The ones after follow <b>by subtraction</b>."], { ...S, tot, lines: [2, 3, 5] });
    const F = { tot, end: true }; push(3, [`Kết quả: ${f(tot)}`, `Result: ${e(tot)}`], tot ? [`Có <b>${f(tot)} bộ ba</b> cùng thứ tự.`, `<b>${e(tot)} ${tot === 1 ? "triplet keeps" : "triplets keep"}</b> the same order.`] : ["<b>Không có bộ ba nào</b> cùng thứ tự.", "<b>No triplet</b> keeps its order."], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số một lần hỏi, một lần ghi: <b>n log n</b>.", "One query and one update per number: <b>n log n</b>."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm bộ ba thì thử <b>đứng ở giữa</b>: hai đầu tách rời nhau, chỉ còn phép nhân.", "To count triplets, <b>stand in the middle</b>: the two ends separate and only a product is left."], F);
    return { answer: tot, steps, A, B, n, small };
  },

  draw(st, g, { A, B, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`hai hàng ${n} số`, `two rows of ${n} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(76, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, ya = 28, yb = 146, on = st.at !== undefined, pa = [], pb = []; A.forEach((v, i) => (pa[v] = i)); B.forEach((v, i) => (pb[v] = i)); const cl = (v) => (v === st.at ? "g3" : st.bs?.includes(v) ? "g0" : st.as?.includes(v) ? "g1" : "line"); for (let v = 0; v < n; v++) { const c = cl(v), hot = on && c !== "line"; g.line("l" + v, X(pa[v]), ya + 22, X(pb[v]), yb - 22, { c: hot ? c : "line", w: hot ? 3 : 1.5, dim: on && !hot, layer: 0 }); } [[A, ya, "a"], [B, yb, "b"]].forEach(([R, y, k]) => R.forEach((v, i) => { const c = cl(v), hot = c !== "line"; g.box(k + v, X(i), y, u - 12, 40, { t: String(v), size: 18, bold: true, c: on ? c : "g0", fill: on && hot ? "tint" : "pane", on: v === st.at, dim: on && !hot, r: 6 }); }));
    g.text("cap", W / 2, yb + 44, on ? ["xanh: trước cả hai; cam: sau cả hai", "blue: before in both; orange: after"] : ["đường nối: cùng một số ở hai hàng", "lines join the same number"], { size: 14 }); g.text("tot", W / 2, yb + 72, st.tot !== undefined ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, yb + 90, "");
  },
};
