const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1862, Sum of Floored Pairs. For each divisor the number line is cut into blocks where the quotient stays the same, and prefix counts tell how many numbers fall in each block. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a block counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 3, 5]] },
    lc: { name: ["Ba số", "Three numbers"], input: [[2, 5, 9]] },
    same: { name: ["Có số lặp", "With repeats"], input: [[3, 3, 7, 10]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 4 + R(2) }, () => 2 + R(11))]; },
  code: [
    ["đếm[v] = số lần v xuất hiện", "cnt[v] = how often v appears"],
    ["dồn[v] = bao nhiêu số ≤ v", "pre[v] = how many numbers are ≤ v"],
    ["với mỗi số chia d khác nhau:", "for each different divisor d:"],
    ["    khối k = từ k·d tới (k + 1)·d − 1", "    block k = from k·d to (k + 1)·d − 1"],
    ["    có = dồn[cuối khối] − dồn[k·d − 1]", "    c = pre[block end] − pre[k·d − 1]"],
    ["    ans += đếm[d] × k × có", "    ans += cnt[d] × k × c"],
    ["return ans  (lấy dư 10⁹ + 7)", "return ans  (modulo 10⁹ + 7)"],
  ],

  record([A]) {
    const M = 1000000007n, mx = Math.max(...A), cnt = new Int32Array(mx + 1); A.forEach((v) => cnt[v]++); const pre = new Int32Array(mx + 1); for (let v = 1; v <= mx; v++) pre[v] = pre[v - 1] + cnt[v]; let tot = 0n; const small = mx <= 12 && A.length <= 8, log = []; for (let d = 1; d <= mx; d++) { if (!cnt[d]) continue; let s = 0; const bl = []; for (let k = 1; k * d <= mx; k++) { const c = pre[Math.min(mx, (k + 1) * d - 1)] - pre[k * d - 1]; s += k * c; if (small) bl.push([k, c]); } tot = (tot + BigInt(s) * BigInt(cnt[d])) % M; if (small) log.push({ d, s, bl, m: cnt[d], tot: Number(tot) }); } const ans = Number(tot);
    if (A.length <= 1000) { let z = 0; for (const a of A) for (const b of A) z += Math.floor(a / b); if (z % 1000000007 !== ans) throw new Error("dividing every pair disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { on: true } : {}, f = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, ["Chia mọi cặp, bỏ phần lẻ", "Divide every pair, round down"], ["Lấy mỗi số chia cho mỗi số trong dãy, kể cả chính nó, <b>bỏ phần lẻ</b>. Cộng tất cả lại được mấy?", "Divide each number by each number of the array, itself included, and <b>round down</b>. What is the sum of it all?"], S);
    push(1, ["Chia từng cặp?", "Do every division?"], ["100\u00a0000 số thì có <b>mười tỉ cặp</b>.", "100,000 numbers make <b>ten billion pairs</b>."], S);
    push(2, ["Cùng thương thì cùng khối", "Same quotient, same block"], ["Chia cho d thì các số từ d tới 2d − 1 đều được 1, từ 2d tới 3d − 1 đều được 2… Chỉ cần biết <b>mỗi khối có mấy số</b>, và mảng đếm dồn trả lời ngay.", "Dividing by d, numbers from d to 2d − 1 give 1, from 2d to 3d − 1 give 2, and so on. Just ask <b>how many numbers lie in each block</b>, which prefix counts answer at once."], { ...S, lines: [0, 1] });
    if (small) log.forEach((l) => { const B = l.bl.filter((x) => x[1]); push(2, [`Chia cho ${l.d}`, `Divide by ${l.d}`], [`Các thương cộng lại: <b>${l.s}</b>.${l.m > 1 ? ` Số ${l.d} có mặt ${l.m} lần nên tính <b>${l.m} lần</b>.` : ""}`, `The quotients add to <b>${l.s}</b>.${l.m > 1 ? ` ${l.d} appears ${l.m} times, so count it <b>${l.m} times</b>.` : ""}`], { on: true, d: l.d, tot: l.tot, calc: [{ t: `${l.m > 1 ? `${l.m} × (` : ""}${B.map(([k, c]) => `${k}×${c}`).join(" + ")}${l.m > 1 ? ")" : ""} = ${l.s * l.m}`, c: "g2" }], lines: [2, 3, 4, 5] }); });
    else push(2, ["Đi qua từng khối", "Walk the blocks"], ["Với mỗi số chia d, có <b>max / d khối</b>, mỗi khối một phép trừ trên mảng đếm dồn.", "For each divisor d there are <b>max / d blocks</b>, one subtraction of prefix counts each."], { lines: [2, 3, 4, 5] });
    const F = small ? { on: true, tot: ans, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small ? [`Cộng qua mọi số chia được <b>${ans}</b>.`, `Over all divisors the sum is <b>${ans}</b>.`] : [`Tổng là <b>${f(ans)}</b>, đã lấy dư 10⁹ + 7.`, `The sum is <b>${e(ans)}</b>, modulo 10⁹ + 7.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Số khối phải đi qua là max/1 + max/2 + max/3 + …, cỡ <b>max × ln(max)</b>: hơn một triệu bước.", "The blocks add up to max/1 + max/2 + max/3 + …, about <b>max × ln(max)</b>: just over a million steps."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Phép chia bỏ phần lẻ <b>giữ nguyên trên cả khối</b>. Gom theo thương, đếm bằng <b>mảng dồn</b>.", "Rounded division is <b>constant over whole blocks</b>. Group by quotient and count with <b>prefix sums</b>."], F);
    return { answer: ans, steps, A, mx, cnt, small };
  },

  draw(st, g, { A, mx, cnt, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${A.length} số`, `${A.length} ${A.length === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const per = side ? 12 : 6, u = Math.min(side ? 62 : 56, (W - 6) / per), C = ["soft", "g0", "g1", "g3", "g4", "g2"], rows = Math.ceil(12 / per); g.text("t", W / 2, 12, st.d ? [`mỗi khối dài ${st.d} số, cùng một thương`, `blocks of ${st.d}, one quotient each`] : ["các số từ 1, số in đậm có trong dãy", "numbers from 1, bold ones are present"], { size: 14 }); for (let v = 1; v <= mx; v++) { const r = Math.floor((v - 1) / per), x = W / 2 + (((v - 1) % per) - (Math.min(per, mx) - 1) / 2) * u, y = 52 + r * 88, q = st.d ? Math.floor(v / st.d) : 0, c = st.d ? (q ? C[1 + ((q - 1) % 5)] : "soft") : cnt[v] ? (st.end ? "g2" : "g0") : "line"; g.box("a" + v, x, y, u - 5, 40, { t: String(v), size: cnt[v] ? 19 : 15, bold: !!cnt[v], c, fill: (st.d ? q : cnt[v]) ? "tint" : "pane", on: !!cnt[v] && !!st.d && q > 0, dim: !cnt[v] && !q, r: 5 }); if (cnt[v] > 1) g.text("m" + v, x, y - 28, `×${cnt[v]}`, { size: 14, bold: true, c: "ink" }); if (st.d && cnt[v]) g.text("q" + v, x, y + 34, `→ ${q}`, { size: 16, bold: true, c: q ? c : "soft" }); }
    const yb = 52 + rows * 88 + 4; g.box("tot", W / 2, yb, 170, 34, { t: [`cộng lại: ${st.tot ?? 0}`, `total: ${st.tot ?? 0}`], size: 17, bold: true, c: st.end ? "g2" : "g0", fill: st.tot ? "tint" : "pane", r: 6 }); g.text("floor", 0, yb + 24, "");
  },
};
