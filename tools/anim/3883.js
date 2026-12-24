const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3883, Count Non Decreasing Arrays With Given Digit Sums. Each position lists its possible values in order, and a running total of the previous column gives the number of ways to end at each value. Viewers play, pause, step or scrub, switch language, change speed and try random digit sums. It reads like a prefix sum dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1]] },
    none: { name: ["Không có cách nào", "No way at all"], input: [[2, 49, 31]] },
  },
  random() {
    const S = [0, 1, 1, 2, 2, 29, 30, 31], a = Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => S[Math.floor(Math.random() * S.length)]);
    return [Math.random() < .6 ? a.sort((x, y) => x - y) : a];
  },
  code: [
    ["dsum[v] = tổng chữ số của v, với v = 0..5000", "dsum[v] = digit sum of v, for v = 0..5000"],
    ["ways[v] = 1 nếu dsum[v] == digitSum[0]", "ways[v] = 1 if dsum[v] == digitSum[0]"],
    "for t in digitSum[1:]:",
    "    running = 0",
    "    for v in 0..5000:",
    "        running += ways[v]",
    ["        nxt[v] = running nếu dsum[v] == t", "        nxt[v] = running if dsum[v] == t"],
    "    ways = nxt",
    "return sum(ways) % MOD",
  ],

  record([need]) {
    const n = need.length, M = 1000000007, steps = [], ds = [0]; for (let v = 1; v <= 5000; v++) ds[v] = ds[Math.floor(v / 10)] + v % 10; const by = {}; ds.forEach((d, v) => (by[d] ||= []).push(v)); const cand = need.map((t) => by[t] || []), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, pic = n <= 5 && cand.every((c) => c.length <= 12);
    const W = [cand[0].map(() => 1)], log = []; for (let j = 1; j < n; j++) { let run = 0, p = 0; W.push(cand[j].map((v, z) => { const from = p; while (p < cand[j - 1].length && cand[j - 1][p] <= v) run = (run + W[j - 1][p++]) % M; log.push({ j, z, v, from, p, run }); return run; })); } const answer = W[n - 1].reduce((a, b) => (a + b) % M, 0);
    const all = cand.reduce((a, c) => a * c.length, 1); if (all <= 20000) { let c = 0; const go = (j, last) => { if (j === n) { c++; return; } for (const v of cand[j]) if (v >= last) go(j + 1, v); }; go(0, 0); if (c % M !== answer) throw new Error("the running totals differ from listing every array"); }
    const ex = []; if (answer && n <= 12) { let hi = Infinity; for (let j = n - 1; j >= 0; j--) { const z = cand[j].findLastIndex((v, q) => v <= hi && W[j][q]); ex.unshift(z); hi = cand[j][z]; } } const exV = ex.map((z, j) => cand[j][z]), num = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ","), empty = cand.findIndex((c) => !c.length), need5 = need.length > 8 ? need.slice(0, 8).join(", ") + ", …" : need.join(", ");

    push(0, ["Mỗi chỗ một tổng chữ số", "A digit sum for each place"], [`Điền mỗi chỗ một số từ 0 đến 5.000 có <b>tổng chữ số</b> đúng yêu cầu (${need5}), sao cho dãy <b>không giảm</b>.`, `Fill each place with a number from 0 to 5,000 with the required <b>digit sum</b> (${need5}), so that the row <b>never falls</b>.`]);
    push(0, ["Đếm số dãy", "Count the rows"], [exV.length ? `Ví dụ <b>${exV.join(", ")}</b>. Tất cả có <b>${num(answer)}</b> dãy (lấy dư theo 10⁹ + 7).` : answer ? `Có <b>${num(answer)}</b> dãy (lấy dư theo 10⁹ + 7).` : "Ở đây không có dãy nào, đáp án là <b>0</b>.", exV.length ? `For example <b>${exV.join(", ")}</b>. In all there are <b>${numE(answer)}</b> (modulo 10⁹ + 7).` : answer ? `There are <b>${numE(answer)}</b> (modulo 10⁹ + 7).` : "Here there is no such row, so the answer is <b>0</b>."], { path: ex });
    push(1, ["Nhân số lựa chọn lại?", "Multiply the choices?"], all !== answer ? [`Các chỗ có ${cand.slice(0, 5).map((c) => c.length).join(", ")}${n > 5 ? ", …" : ""} lựa chọn${n <= 5 ? `, nhân lại được <b>${num(all)}</b>` : ""}. Nhưng nhiều dãy như vậy <b>bị giảm</b>; đúng chỉ là <b>${num(answer)}</b>.`, `The places have ${cand.slice(0, 5).map((c) => c.length).join(", ")}${n > 5 ? ", …" : ""} choices${n <= 5 ? `, which multiply to <b>${numE(all)}</b>` : ""}. But many of those rows <b>fall somewhere</b>; the right count is <b>${numE(answer)}</b>.`] : [`Nhân lại được <b>${num(all)}</b>. Ở đây tình cờ đúng, nhưng thường nhiều dãy như vậy bị giảm.`, `They multiply to <b>${numE(all)}</b>. Here that happens to be right, but usually many of those rows fall somewhere.`]);
    push(1, ["Liệt kê mọi dãy?", "List every row?"], ["Có tới 1.000 chỗ, mỗi chỗ hàng trăm lựa chọn. Không thể liệt kê hết.", "There are up to 1,000 places with hundreds of choices each. They cannot be listed."]);
    push(2, ["Chỉ cần nhớ số cuối cùng", "Only the last number matters"], ["Chỗ kế tiếp chỉ quan tâm số đứng ngay trước nó. Vậy với mỗi giá trị v, ghi <b>có bao nhiêu dãy kết thúc bằng v</b>. Ở chỗ đầu tiên, mỗi giá trị đúng tổng có 1 cách.", "The next place only cares about the number just before it. So for each value v, store <b>how many rows end in v</b>. At the first place every fitting value has 1 way."], { W: pic ? [W[0]] : null, lines: [0, 1] });
    push(2, ["Cộng dồn từ nhỏ đến lớn", "A running total from small to large"], ["Dãy kết thúc bằng v nối được sau mọi dãy kết thúc bằng số <b>không lớn hơn v</b>. Đi v từ nhỏ đến lớn thì tổng đó chỉ <b>cộng thêm dần</b>, không phải tính lại.", "A row ending in v can follow every row ending in a number <b>no larger than v</b>. Walking v upwards, that total only <b>keeps growing</b> and is never recomputed."], { W: pic ? [W[0]] : null, lines: [3, 5, 6] });
    if (pic) for (const e of log) { const add = cand[e.j - 1].slice(e.from, e.p), wa = W[e.j - 1].slice(e.from, e.p); push(2, [`Chỗ ${e.j + 1}, giá trị ${e.v}: ${e.run} cách`, `Place ${e.j + 1}, value ${e.v}: ${e.run} way${e.run === 1 ? "" : "s"}`], [add.length ? `Cộng thêm các dãy kết thúc bằng ${add.join(", ")}: ${wa.join(" + ")}. Tổng dồn là <b>${e.run}</b>.` : e.run ? `Không có thêm số nào ở cột trước ≤ ${e.v}. Vẫn là <b>${e.run}</b>.` : `Mọi số ở cột trước đều lớn hơn ${e.v}, nên có <b>0</b> cách.`, add.length ? `Add the rows ending in ${add.join(", ")}: ${wa.join(" + ")}. The running total is <b>${e.run}</b>.` : e.run ? `No further number in the previous column is ≤ ${e.v}. Still <b>${e.run}</b>.` : `Every number in the previous column is larger than ${e.v}, so there are <b>0</b> ways.`], { W: [...W.slice(0, e.j), W[e.j].slice(0, e.z + 1)], j: e.j, z: e.z, from: e.from, p: e.p, calc: [{ c: "g2", t: [`Tổng dồn: <strong>${e.run}</strong>`, `Running total: <strong>${e.run}</strong>`] }], lines: [4, 5, 6] }); }
    if (empty >= 0) push(2, [`Không có số nào tổng ${need[empty]}`, `No number has digit sum ${need[empty]}`], ["Trong 0…5.000, tổng chữ số lớn nhất là 31 (của 4.999). Cột này trống nên mọi thứ sau đó là 0.", "Within 0…5,000 the largest digit sum is 31 (from 4,999). This column is empty, so everything after it is 0."], { W: pic ? W : null, lines: [6] });
    push(3, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], [pic && W[n - 1].length ? `Cộng cả cột cuối: ${W[n - 1].join(" + ")} = <b>${num(answer)}</b>.` : `Cộng cả cột cuối được <b>${num(answer)}</b>.`, pic && W[n - 1].length ? `Add up the last column: ${W[n - 1].join(" + ")} = <b>${numE(answer)}</b>.` : `Adding up the last column gives <b>${numE(answer)}</b>.`], { W: pic ? W : null, final: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chỗ quét các số 0…5.000 một lượt: <b>O(n · 5.001)</b>, khoảng 5 triệu bước. Bộ nhớ O(5.001).", "Each place sweeps 0…5,000 once: <b>O(n · 5,001)</b>, about 5 million steps. Memory is O(5,001)."], { W: pic ? W : null });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi mỗi bước cần “tổng của mọi trạng thái <b>không lớn hơn v</b>”, hãy quét v tăng dần và giữ một <b>tổng dồn</b>.", "When each step needs “the sum over all states <b>no larger than v</b>”, sweep v upwards and keep a <b>running total</b>."], { W: pic ? W : null });
    return { need, n, cand: pic ? cand : [], pic, answer, steps };
  },

  draw(st, g, { need, n, cand, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} chỗ, quá nhiều giá trị để vẽ`, `${n} places, too many values to draw`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const w = Math.min(side ? 150 : 104, (W - 4) / n), rows = Math.max(3, ...cand.map((c) => c.length)), X = (j) => W / 2 + (j - (n - 1) / 2) * w, vw = Math.min(56, w * .5), cw = Math.min(56, w * .4), h = 26, y0 = 66, small = { size: side ? 14 : 12.5, c: "soft" };
    cand.forEach((c, j) => { g.box("h" + j, X(j), 18, w - 8, 28, { t: [`tổng ${need[j]}`, `sum ${need[j]}`], size: Math.min(15, w * .19), bold: true, r: 8, c: st.j === j ? "g1" : "g4", fill: st.j === j ? "solid" : "tint" }); if (!c.length) g.text("no" + j, X(j), y0 + 4, ["trống", "empty"], { size: 14, c: "red" });
      c.forEach((v, z) => { const y = y0 + z * h, ways = st.W?.[j]?.[z], cur = st.j === j && st.z === z, src = st.j === j + 1 && z < st.p, fresh = src && z >= st.from, on = st.path?.[j] === z, col = cur ? "g1" : on ? "g2" : fresh ? "g2" : "g0", full = st.W || st.path; const cx = full && st.W ? X(j) - cw / 2 : X(j); g.box(`v${j}-${z}`, cx, y, vw, h - 5, { t: v, size: 14, bold: cur || on || src, r: 5, c: col, fill: cur || on ? "solid" : src ? "tint" : "pane" }); if (st.W) g.box(`w${j}-${z}`, X(j) + vw / 2 + 2, y, cw, h - 5, { t: ways ?? "", size: Math.min(14, cw * 1.6 / Math.max(1, String(ways ?? "").length)), bold: ways > 0, r: 5, c: ways === undefined ? "line" : cur ? "g1" : fresh || st.final && j === n - 1 ? "g2" : "g3", fill: ways === undefined ? "pane" : cur || fresh || st.final && j === n - 1 ? "solid" : src || ways ? "tint" : "pane" }); }); });
    if (st.path?.length) for (let j = 1; j < n; j++) g.line("p" + j, X(j - 1) + vw / 2 + 2, y0 + st.path[j - 1] * h, X(j) - vw / 2 - 3, y0 + st.path[j] * h, { c: "g2", w: 3, arrow: true, layer: 0 });
    g.text("cap", W / 2, 44, st.W ? ["trái: giá trị, phải: số dãy kết thúc ở đó", "left: value, right: rows ending there"] : ["các số có đúng tổng chữ số", "numbers with the right digit sum"], small);
    g.text("floor", 0, y0 + rows * h - 8, "");
  },
};
