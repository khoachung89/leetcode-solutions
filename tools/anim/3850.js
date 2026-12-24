const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3850, Count Sequences to K. Multiplying and dividing by 1 to 6 only moves the exponents of 2, 3 and 5, so the walk lives on a small grid and each cell counts the ways to reach that value. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a grid path counting visualizer on exponents.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 4, 6], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 2], 6] },
    five: { name: ["Có số 1 và số 5", "With a 1 and a 5"], input: [[1, 5], 1] },
  },
  random() {
    const a = [], two = [0, 0, 1, 0, 2, 0, 1]; let A = 0; const n = 3 + Math.floor(Math.random() * 2); while (a.length < n) { const v = [1, 2, 2, 3, 3, 4, 6][Math.floor(Math.random() * 7)]; if (A + two[v] <= 4) { A += two[v]; a.push(v); } }
    let k = 1; a.forEach((v) => { if (Math.random() < .55) k *= v; }); return [a, k];
  },
  code: [
    ["tách k thành 2^x * 3^y * 5^z; còn dư thì return 0", "split k into 2^x * 3^y * 5^z; if anything is left return 0"],
    "dp = {(0, 0, 0): 1}",
    "for v in nums:",
    ["    e = số mũ của 2, 3, 5 trong v", "    e = exponents of 2, 3, 5 in v"],
    ["    for mỗi trạng thái s và số cách w:", "    for each state s with w ways:"],
    ["        nxt[s] += w          # giữ nguyên", "        nxt[s] += w          # keep"],
    ["        nxt[s + e] += w      # nhân", "        nxt[s + e] += w      # multiply"],
    ["        nxt[s - e] += w      # chia", "        nxt[s - e] += w      # divide"],
    "return dp[(x, y, z)]",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], P = [2, 3, 5], ex = (v) => P.map((p) => { let c = 0; while (v % p === 0) { v /= p; c++; } return c; }), rest = (v) => { for (const p of P) while (v % p === 0) v /= p; return v; }, E = nums.map(ex), T = ex(k), left = rest(k), es = (x) => (x === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const num = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ","), span = [0, 1, 2].map((q) => E.reduce((a, e) => a + e[q], 0)), axes = [0, 1, 2].filter((q) => span[q]); for (const q of [0, 1, 2]) if (axes.length < 2 && !axes.includes(q)) axes.push(q); axes.sort((a, b) => a - b); const pic = axes.length === 2 && span[axes[0]] <= 5 && span[axes[1]] <= 4;
    const val = (s) => { let a = 1, b = 1; s.forEach((e, q) => { if (e > 0) a *= P[q] ** e; else b *= P[q] ** -e; }); return b === 1 ? `${a}` : `${a}/${b}`; };
    let dp = new Map([["0,0,0", 1]]); const all = [dp]; for (const e of E) { const nx = new Map(); for (const [key, w] of dp) { const s = key.split(",").map(Number); for (const d of [0, 1, -1]) { const t = s.map((x, q) => x + d * e[q]).join(); nx.set(t, (nx.get(t) || 0) + w); } } dp = nx; all.push(dp); } const goal = T.join(), answer = left === 1 ? dp.get(goal) || 0 : 0;
    if (n <= 9) { let c = 0; const go = (i, a, b) => { if (i === n) { c += a === b * k; return; } go(i + 1, a, b); go(i + 1, a * nums[i], b); go(i + 1, a, b * nums[i]); }; go(0, 1, 1); if (c !== answer) throw new Error("the exponent grid differs from trying every sequence"); }
    let sub = new Map([[1, 1]]); for (const v of nums) { const nx = new Map(sub); for (const [p, w] of sub) if (p * v <= k) nx.set(p * v, (nx.get(p * v) || 0) + w); sub = nx; } const only = sub.get(k) || 0, G = (z) => pic ? [...all[z]].map(([key, w]) => [...key.split(",").map(Number), w]) : null, goalOk = pic && left === 1 && T.every((t, q) => axes.includes(q) ? t <= span[q] : t === 0), listN = nums.length > 10 ? nums.slice(0, 10).join(", ") + ", …" : nums.join(", ");

    push(0, ["Nhân, chia hoặc bỏ qua", "Multiply, divide or skip"], [`Bắt đầu từ 1. Lần lượt với từng số ${listN}: <b>nhân</b>, <b>chia</b> hoặc <b>giữ nguyên</b>. Chia ra phân số cũng được.`, `Start from 1. For each number ${listN} in turn: <b>multiply</b>, <b>divide</b> or <b>keep</b>. Fractions are allowed.`]);
    push(0, [`Đếm cách ra đúng ${num(k)}`, `Count the ways to end at ${numE(k)}`], [`Có <b>${num(answer)}</b> cách chọn để kết thúc đúng bằng <b>${num(k)}</b>.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> way${es(answer)} to end exactly at <b>${numE(k)}</b>.`]);
    push(1, ["Tìm nhóm số có tích bằng k?", "Find numbers whose product is k?"], only !== answer ? [`Chỉ chọn số để nhân thì được <b>${only}</b> cách. Còn thiếu những cách có <b>nhân rồi chia</b> bù nhau; đúng là <b>${num(answer)}</b>.`, `Only choosing numbers to multiply gives <b>${only}</b> way${es(only)}. That misses ways that <b>multiply and divide</b> to balance out; the right count is <b>${numE(answer)}</b>.`] : [`Chỉ chọn số để nhân thì được <b>${only}</b> cách. Ở đây tình cờ đúng, nhưng thường còn những cách <b>nhân rồi chia</b> bù nhau.`, `Only choosing numbers to multiply gives <b>${only}</b> way${es(only)}. Here that happens to be right, but usually some ways <b>multiply and divide</b> to balance out.`]);
    push(1, ["Thử mọi cách?", "Try every way?"], ["Mỗi số có 3 lựa chọn. Với 19 số là 3¹⁹, hơn <b>1 tỉ</b> cách, lại toàn phân số.", "Each number has 3 options. With 19 numbers that is 3¹⁹, over <b>1 billion</b> ways, all with fractions."]);
    push(2, ["Mọi giá trị đều từ 2, 3 và 5", "Every value is built from 2, 3 and 5"], [`Các số 1 đến 6 chỉ gồm thừa số 2, 3, 5. Nhân hay chia chỉ <b>dịch số mũ</b>. Vậy đặt mỗi giá trị vào một ô: ${pic ? `cột cho số ${P[axes[0]]}, hàng cho số ${P[axes[1]]}` : "ba chiều cho 2, 3 và 5"}.`, `The numbers 1 to 6 only contain the factors 2, 3 and 5. Multiplying or dividing just <b>shifts exponents</b>. So give each value a cell: ${pic ? `columns for ${P[axes[0]]}, rows for ${P[axes[1]]}` : "three directions for 2, 3 and 5"}.`], { G: G(0), goal: goalOk, lines: [0, 1] });
    push(2, ["Nhiều cách, ít ô", "Many ways, few cells"], ["Nhiều chuỗi lựa chọn khác nhau rơi vào <b>cùng một ô</b>, và từ đó trở đi chúng như nhau. Chỉ cần ghi <b>bao nhiêu cách</b> tới mỗi ô. Với 19 số cũng chỉ khoảng 117.000 ô.", "Different choices often land in <b>the same cell</b>, and from there on they behave alike. So just store <b>how many ways</b> reach each cell. Even 19 numbers give only about 117,000 cells."], { G: G(0), goal: goalOk, lines: [4] });
    if (pic) nums.forEach((v, i) => { const e = E[i], old = G(i).sort((a, b) => b[3] - a[3] || Math.abs(a[0]) + Math.abs(a[1]) + Math.abs(a[2]) - Math.abs(b[0]) - Math.abs(b[1]) - Math.abs(b[2])), s = old[0].slice(0, 3), w = old[0][3], up = s.map((x, q) => x + e[q]), dn = s.map((x, q) => x - e[q]); push(2, [`Số ${v}: từ ô ${val(s)}`, `Number ${v}: from cell ${val(s)}`], v === 1 ? [`Số 1 không đổi giá trị, nhưng nhân, chia, giữ nguyên vẫn là <b>ba lựa chọn khác nhau</b>: mỗi ô nhân 3.`, `A 1 changes nothing, but multiply, divide and keep are still <b>three different choices</b>: every cell is tripled.`] : [`${w} cách ở ô ${val(s)} chia ra ba ngả: ở lại ${val(s)}, nhân thành <b>${val(up)}</b>, chia thành <b>${val(dn)}</b>.`, `The ${w} way${es(w)} at cell ${val(s)} go${w === 1 ? "es" : ""} three ways: stay at ${val(s)}, multiply to <b>${val(up)}</b>, divide to <b>${val(dn)}</b>.`], { G: G(i), goal: goalOk, i, from: s, to: v === 1 ? [] : [up, dn], lines: [2, 3, 5, 6, 7] });
      const gt = goalOk ? all[i + 1].get(goal) || 0 : 0; push(2, [`Sau số ${v}`, `After number ${v}`], [`Mọi ô đều làm như vậy, cộng dồn ở ô đích. Giờ có ${all[i + 1].size} ô có cách tới${goalOk ? `, ô ${num(k)} có <b>${gt}</b>` : ""}.`, `Every cell does the same, adding up where they land. Now ${all[i + 1].size} cell${es(all[i + 1].size)} can be reached${goalOk ? `, and cell ${numE(k)} has <b>${gt}</b>` : ""}.`], { G: G(i + 1), goal: goalOk, i, fresh: true, lines: [4, 5, 6, 7] }); });
    push(3, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], left !== 1 ? [`${num(k)} còn thừa số ngoài 2, 3, 5 nên không bao giờ tới được: <b>0</b>.`, `${numE(k)} has a factor other than 2, 3, 5, so it can never be reached: <b>0</b>.`] : [`Ô của ${num(k)} có <b>${num(answer)}</b> cách.`, `The cell of ${numE(k)} holds <b>${numE(answer)}</b> way${es(answer)}.`], { G: G(n), goal: goalOk, end: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số đi qua mọi ô một lần: <b>O(n · S)</b>, S khoảng 117.000 ô. Bộ nhớ O(S).", "Each number visits every cell once: <b>O(n · S)</b>, with S about 117,000 cells. Memory is O(S)."], { G: G(n), goal: goalOk, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Nhân và chia các số nhỏ thì hãy nhìn vào <b>số mũ của thừa số nguyên tố</b>: phép nhân thành phép cộng, và phân số biến mất.", "When multiplying and dividing small numbers, look at the <b>exponents of the prime factors</b>: products become sums and fractions disappear."], { G: G(n), goal: goalOk, end: true });
    return { nums, k, n, T, P, axes, span, pic, answer, steps };
  },

  draw(st, g, { nums, k, n, T, P, axes, span, pic }) {
    const { W } = g, side = W >= 640, m = Math.min(n, 10), nw = Math.min(44, (W - 4) / m); for (let i = 0; i < m; i++) g.box("n" + i, W / 2 + (i - (m - 1) / 2) * nw, 20, nw - 7, 30, { t: nums[i], size: 16, bold: true, r: 7, c: st.i === i ? "g1" : st.i > i || st.end ? "g2" : "g0", fill: st.i === i ? "solid" : st.i > i || st.end ? "tint" : "pane" });
    if (!pic) { g.text("big", W / 2, 80, [`đích: ${k}`, `target: ${k}`], { size: 16, bold: true, c: "g2" }); g.text("floor", 0, 120, ""); return; }
    const [p, q] = axes, A = Math.max(1, span[p]), B = span[q], lab = 34, cw = Math.min(side ? 62 : 48, (W - lab - 6) / (2 * A + 1)), ch = 32, x0 = W / 2 - (lab + (2 * A + 1) * cw) / 2 + lab, X = (s) => x0 + (s[p] + A + .5) * cw, y0 = 76, Y = (s) => y0 + (B - s[q] + .5) * ch, frac = (b, e) => e >= 0 ? `${b ** e}` : `1/${b ** -e}`, at = new Map((st.G || []).map((s) => [`${s[p]},${s[q]}`, s[3]]));
    if (st.G) {
      for (let a = -A; a <= A; a++) g.text("h" + a, x0 + (a + A + .5) * cw, y0 - 9, frac(P[p], a), { size: Math.min(13, cw * .36), bold: a === 0, c: "g0" }); for (let b = -B; b <= B; b++) g.text("r" + b, x0 - 6, y0 + (B - b + .5) * ch, frac(P[q], b), { a: "end", size: 13, bold: b === 0, c: "g3" });
      for (let a = -A; a <= A; a++) for (let b = -B; b <= B; b++) { const v = at.get(`${a},${b}`), goal = st.goal && T[p] === a && T[q] === b, src = st.from && st.from[p] === a && st.from[q] === b, dst = st.to?.some((t) => t[p] === a && t[q] === b); g.box(`c${a}_${b}`, x0 + (a + A + .5) * cw, y0 + (B - b + .5) * ch, cw - 4, ch - 4, { t: v ?? "", size: Math.min(16, (cw - 6) * 1.6 / Math.max(1, String(v ?? "").length)), bold: true, r: 6, c: goal ? "g2" : src ? "g1" : dst ? "g1" : v ? "g0" : "line", fill: src || goal && st.end ? "solid" : v ? "tint" : "pane", on: goal, dash: dst && !v }); }
      if (st.from) st.to.forEach((t, z) => { const [a, b, c, d] = [X(st.from), Y(st.from), X(t), Y(t)], L = Math.hypot(c - a, d - b) || 1, ux = (c - a) / L, uy = (d - b) / L; g.line("m" + z, a + ux * 13, b + uy * 13, c - ux * 12, d - uy * 12, { c: z ? "red" : "g2", w: 3, arrow: true, bend: L > 60 ? 12 : 0, layer: 2 }); });
    } else g.text("tg", W / 2, y0 + 20, [`từ 1 tới ${k}`, `from 1 to ${k}`], { size: 18, bold: true, c: "g2" });
    const yb = y0 + (2 * B + 1) * ch + 16; if (st.G) g.text("cap", W / 2, yb, ["giá trị = cột × hàng; trong ô: số cách", "value = column × row; in cells: ways"], { size: side ? 14 : 12.5, c: "soft" });
    g.text("floor", 0, yb + 12, "");
  },
};
