const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1505, Minimum Possible Integer After at Most K Adjacent Swaps On Digits. The smallest digit within reach is brought to the front, over and over. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a greedy choice with a Fenwick tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["6928151", 8] },
    lc: { name: ["Bốn chữ số", "Four digits"], input: ["4321", 4] },
    zero: { name: ["Có nhiều số 0", "Many zeros"], input: ["1000000", 3] },
  },
  random() { return [Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)).join(""), 3 + Math.floor(Math.random() * 6)]; },
  code: [
    ["where[d] = các vị trí của chữ số d", "where[d] = positions of digit d"],
    ["repeat n lần:", "repeat n times:"],
    ["    for d in 0 .. 9:          # nhỏ trước", "    for d in 0 .. 9:          # smallest first"],
    ["        pos = where[d] đầu tiên", "        pos = first of where[d]"],
    ["        cost = pos - số vị trí trước pos đã lấy", "        cost = pos - positions before pos already taken"],
    ["        if cost <= k: lấy d, k -= cost, break", "        if cost <= k: take d, k -= cost, break"],
    ["return các chữ số đã lấy", "return the digits taken"],
  ],

  record([num, k0]) {
    const n = num.length, small = n <= 9, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), taken = Array(n).fill(false), out = [], tr = []; let k = k0;
    for (let t = 0; t < n; t++) { let c = 0, b = null, first = null; const lim = []; for (let i = 0; i < n; i++) { if (taken[i]) continue; if (c <= k && (!b || num[i] < num[b.i])) b = { i, c }; if (!first || num[i] < num[first.i]) first = { i, c }; lim[i] = c++; } const was = taken.slice(), k1 = k; k -= b.c; taken[b.i] = true; out.push(b.i); if (small) tr.push({ i: b.i, c: b.c, k0: k1, k1: k, was, lim, far: num[first.i] < num[b.i] ? first : null, out: out.slice() }); } const ans = out.map((i) => num[i]).join("");
    if (n <= 7) { let L = new Set([num]); const seen = new Set(L); let z = num; for (let t = 0; t < k0 && L.size; t++) { const N = new Set(); for (const s of L) for (let i = 0; i + 1 < n; i++) if (s[i] > s[i + 1]) { const q = s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2); if (!seen.has(q)) { seen.add(q); N.add(q); if (q < z) z = q; } } L = N; } if (z !== ans) throw new Error(`trying every run of swaps gives ${z}, not ${ans}`); }
    const bub = num.split(""); let kk = Math.min(k0, 1e6); for (let mv = true; mv && kk; ) { mv = false; for (let i = 0; i + 1 < n && kk; i++) if (bub[i] > bub[i + 1]) { [bub[i], bub[i + 1]] = [bub[i + 1], bub[i]]; kk--; mv = true; } if (n > 60) break; } const bs = bub.join(""), sw = (x) => `${x} ${x === 1 ? "swap" : "swaps"}`, cut = (z) => (z.length > 14 ? `${z.slice(0, 12)}…` : z);

    push(0, ["Đổi chỗ để số nhỏ nhất", "Swap to the smallest number"], [`Được đổi chỗ hai chữ số <b>kề nhau</b>, nhiều nhất <b>${k0} lần</b>. Làm sao để số nhận được nhỏ nhất?`, `You may swap two <b>neighbouring</b> digits, at most <b>${k0} ${k0 === 1 ? "time" : "times"}</b>. What is the smallest number you can get?`], {});
    push(1, ["Thấy ngược thì đổi?", "Swap whenever out of order?"], small && bs !== ans ? [`Đi từ trái sang, cứ gặp cặp ngược là đổi: được <b>${bs}</b>, chưa phải nhỏ nhất. Lượt đổi bị <b>tiêu ở những chỗ ít quan trọng</b>.`, `Sweeping from the left and fixing each wrong pair gives <b>${bs}</b>, not the smallest. Swaps get <b>spent where they matter less</b>.`] : ["Gặp cặp ngược nào cũng đổi thì lượt đổi dễ bị <b>tiêu ở những chỗ ít quan trọng</b>. Chữ số đầu mới đáng nhất.", "Fixing every wrong pair can <b>spend swaps where they matter less</b>. The first digit is worth the most."], small && bs !== ans ? { bad: bs } : {});
    push(2, ["Chữ số đầu càng nhỏ càng tốt", "Make the first digit smallest"], ["Kéo một chữ số lên đầu tốn đúng bằng <b>số chữ số đang đứng trước nó</b>. Chọn chữ số nhỏ nhất trong tầm, rồi lặp lại với phần còn lại.", "Bringing a digit to the front costs exactly <b>the number of digits standing before it</b>. Take the smallest within reach, then repeat on the rest."], small ? { cost: tr[0], lines: [0, 1] } : { lines: [0, 1] });
    if (small) tr.forEach((r, t) => { const d = num[r.i], left = n - t; if (r.k0 === 0 && t && tr[t - 1].k0 === 0) return; if (r.k0 === 0) { push(2, ["Hết lượt đổi", "No swaps left"], left === 1 ? ["Chữ số cuối <b>đứng yên</b>.", "The last digit <b>stays put</b>."] : [`${left} chữ số còn lại <b>giữ nguyên thứ tự</b>.`, `The remaining ${left} digits <b>keep their order</b>.`], { rest: true, r: { ...r, out: out.slice() }, lines: [5] }); return; } if (left === 1) { push(2, [`Vị trí ${n}: chữ số ${d}`, `Place ${n}: digit ${d}`], ["Chỉ còn <b>một chữ số</b>, đặt vào cuối.", "Only <b>one digit</b> is left; it goes last."], { r, lines: [5] }); return; }
      push(2, [`Vị trí ${t + 1}: chữ số ${d}`, `Place ${t + 1}: digit ${d}`], [`${r.far ? `${num[r.far.i]} nhỏ hơn nhưng cần ${r.far.c} lượt, chỉ còn ${r.k0}. ` : ""}${r.c ? `Lấy <b>${d}</b>, ${r.c} chữ số đứng trước nên tốn <b>${r.c} lượt</b>.` : `Lấy <b>${d}</b> đang đứng đầu, <b>không tốn lượt nào</b>.`}`, `${r.far ? `${num[r.far.i]} is smaller but needs ${r.far.c}, and only ${r.k0} ${r.k0 === 1 ? "is" : "are"} left. ` : ""}${r.c ? `Take <b>${d}</b>: ${r.c} ${r.c === 1 ? "digit stands" : "digits stand"} before it, so it costs <b>${sw(r.c)}</b>.` : `Take <b>${d}</b>, already in front, <b>for free</b>.`}`], { r, calc: r.c ? [{ t: [`còn ${r.k0} − ${r.c} = ${r.k1} lượt`, `${r.k0} − ${r.c} = ${r.k1} left`], c: "g1" }] : [], lines: [2, 3, 4, 5] }); });
    else push(2, ["Lặp cho từng vị trí", "Repeat for each place"], ["Mỗi lượt thử 0, 1, 2… và lấy chữ số đầu tiên đủ gần.", "Each round tries 0, 1, 2… and takes the first one near enough."], { lines: [1, 2, 3, 4, 5] });
    push(3, [n > 14 ? "Kết quả" : `Kết quả: ${ans}`, n > 14 ? "Result" : `Result: ${ans}`], [`Số nhỏ nhất là <b>${cut(ans)}</b>.`, `The smallest number is <b>${cut(ans)}</b>.`], { fin: true, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Đếm số vị trí đã lấy bằng <b>cây Fenwick</b>: mỗi lần log n, nên tổng là <b>10 × n × log n</b>.", "A <b>Fenwick tree</b> counts the positions already taken in log n, so the total is <b>10 × n × log n</b>."], { fin: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn số nhỏ nhất thì <b>lo từ chữ số đầu</b>. Kéo một phần tử lên trước tốn bằng <b>số phần tử còn đứng trước nó</b>.", "For the smallest number, <b>settle the first digit first</b>. Moving an item forward costs <b>the items still standing before it</b>."], { fin: true });
    return { answer: ans, steps, num, n, k0, small, out };
  },

  draw(st, g, { num, n, k0, small, out }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} chữ số, k = ${k0}`, `${n} digits, k = ${k0}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 130 : 66, u = Math.min(side ? 54 : 44, (W - lab - 6) / n), L = (W - lab - u * n) / 2 + lab, X = (i) => L + (i + 0.5) * u, r = st.r || st.cost, y = 26, yo = 170, o = st.fin ? out : st.r ? st.r.out : [];
    g.text("l0", L - 8, y, ["ban đầu", "start"], { size: 14, a: "end" }); for (let i = 0; i < n; i++) { const was = st.fin || r?.was[i], me = st.r && !st.rest && st.r.i === i, reach = r && !st.rest && !was && r.lim[i] <= r.k0, far = st.r?.far?.i === i; g.box("d" + i, X(i), y, u - 6, 38, { t: num[i], size: 19, bold: true, c: me ? "g1" : far ? "red" : reach ? "g0" : "soft", fill: me || reach || far ? "tint" : "pane", on: me, dim: !!was || !!st.rest, r: 6 }); if (r && !was && !st.rest) g.text("c" + i, X(i), y + 36, String(r.lim[i]), { size: 15, c: me ? "g1" : far ? "red" : reach ? "g0" : "soft", bold: me }); }
    if (r && !st.rest) { g.text("l1", L - 8, y + 36, side ? ["số lượt cần", "swaps needed"] : ["cần", "needs"], { size: 14, a: "end" }); g.text("k", L + (u * n) / 2, y + 72, [`xanh: trong tầm ${r.k0} lượt`, `blue: within ${r.k0} ${r.k0 === 1 ? "swap" : "swaps"}`], { size: 14, c: "g0" }); }
    if (st.bad) { g.text("l2", L - 8, yo - 26, ["đổi ngay", "swept"], { size: 14, a: "end" }); st.bad.split("").forEach((c, i) => g.box("b" + i, X(i), yo - 26, u - 6, 38, { t: c, size: 19, bold: true, c: "red", fill: "tint", r: 6 })); }
    if (o.length || st.r) { g.text("l3", L - 8, yo, ["đáp án", "answer"], { size: 14, a: "end" }); for (let i = 0; i < n; i++) { if (i < o.length) g.box("o" + o[i], X(i), yo, u - 6, 38, { t: num[o[i]], size: 19, bold: true, c: "g2", fill: "tint", on: !st.fin && !st.rest && i === o.length - 1, r: 6, from: [X(o[i]), y], layer: 2 }); else g.box("e" + i, X(i), yo, u - 6, 38, { t: "", c: "line", fill: "none", dash: true, r: 6 }); } }
    g.text("floor", 0, 200, "");
  },
};
