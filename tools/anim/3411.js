const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3411, Maximum Subarray With Equal Products. Try every start and stretch the end, updating product, gcd and lcm from the step before. With values up to 10, lcm × gcd never passes 25,200, so stop as soon as the product does. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 3, 5, 7, 4]] },
    ex1: { name: ["Vượt ngưỡng thì dừng", "Stopping at the limit"], input: [[10, 9, 8, 7, 6, 5]] },
    ex2: { name: ["Toàn số 1", "All ones"], input: [[1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 10))];
  },
  code: [
    "for i in range(n):",
    "    prod, g, l = 1, 0, 1",
    "    for j in range(i, n):",
    "        prod *= nums[j]",
    "        if prod > 25200: break",
    "        g = gcd(g, nums[j])",
    "        l = lcm(l, nums[j])",
    "        if prod == l * g:",
    "            best = max(best, j - i + 1)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, gcd = (a, b) => (b ? gcd(b, a % b) : a), LIM = 25200; let answer = 0, bw = null; const run = [];
    for (let i = 0; i < n; i++) { let p = 1, d = 0, l = 1; const row = []; for (let j = i; j < n; j++) { p *= A[j]; if (p > LIM) { row.push({ j, p, stop: 1 }); break; } d = gcd(d, A[j]); l = l * A[j] / gcd(l, A[j]); const ok = p === l * d; if (ok && j - i + 1 > answer) { answer = j - i + 1; bw = [i, j]; } row.push({ j, p, d, l, m: l * d, ok }); } run.push(row); }
    let plain = 0; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { const B = A.slice(i, j + 1).map(BigInt), G = (a, b) => (b ? G(b, a % b) : a), p = B.reduce((a, b) => a * b, 1n), d = B.reduce(G, 0n), l = B.reduce((a, b) => a * b / G(a, b), 1n); if (p === l * d) plain = Math.max(plain, j - i + 1); } if (plain !== answer) throw new Error("early stop differs from the full check");
    const W0 = A.slice(bw[0], bw[1] + 1), sh = (L, s) => L.slice(0, 8).join(s) + (L.length > 8 ? s + "…" : ""), last = run[bw[0]].find((c) => c.j === bw[1]);
    const cols = (i, upto) => run[i].filter((c) => c.j <= upto);
    push(0, ["Khi nào một đoạn là tốt?", "When is a stretch good?"], ["Khi <b>tích</b> các số bằng <b>BCNN × ƯCLN</b> của chúng. Tìm độ dài của đoạn tốt dài nhất.", "When the <b>product</b> of its numbers equals their <b>lcm × gcd</b>. Find the length of the longest good stretch."], { i: -1, C: [] });
    push(0, [`Dài nhất: ${answer} số`, `The longest has ${answer} number${es(answer)}`], [`${sh(W0, " × ")} = <b>${num(last.p)}</b>, và ${num(last.l)} × ${num(last.d)} = <b>${num(last.m)}</b>.`, `${sh(W0, " × ")} = <b>${numE(last.p)}</b>, and ${numE(last.l)} × ${numE(last.d)} = <b>${numE(last.m)}</b>.`], { i: -1, C: [], bw });
    const all = run[0].at(-1), gA = A.reduce((a, b) => gcd(a, b), 0), whole = all.j === n - 1 && !all.stop && !all.ok && gA === 1;
    push(1, whole ? ["ƯCLN bằng 1 vẫn chưa đủ", "A gcd of 1 is not enough"] : ["Tính lại từng đoạn từ đầu?", "Recompute every stretch?"], whole ? [`Cả mảng có ƯCLN là 1, nhưng tích là <b>${num(all.p)}</b> còn BCNN × 1 chỉ là <b>${num(all.m)}</b>. Phải so đúng đẳng thức.`, `The whole array has gcd 1, yet its product is <b>${numE(all.p)}</b> while lcm × 1 is only <b>${numE(all.m)}</b>. The equality itself must be tested.`] : ["Mỗi đoạn lại nhân từ đầu: <b>O(n³)</b>. Tệ hơn, 100 số 10 nhân lại thành 1 kèm <b>100 số 0</b>.", "Multiplying each stretch afresh is <b>O(n³)</b>. Worse, a hundred 10s multiply to a 1 followed by <b>100 zeros</b>."], whole ? { i: 0, C: cols(0, n) } : { i: -1, C: [] });
    push(1, ["Tích vượt 25.200 thì dừng", "Past 25,200, stop"], ["Các số không quá 10 nên BCNN ≤ 2.520 và ƯCLN ≤ 10. Tích chỉ tăng hoặc giữ nguyên, nên vượt <b>25.200</b> là hết cơ hội.", "Values are at most 10, so lcm ≤ 2,520 and gcd ≤ 10. The product never shrinks, so past <b>25,200</b> there is no chance left."], { i: -1, C: [] });
    let best = 0;
    run.forEach((row, i) => { const say = (c, k) => { const len = c.j - i + 1, up = c.ok && len > best; if (up) best = len; push(2, c.stop ? [`Tích ${num(c.p)} > 25.200: dừng`, `Product ${numE(c.p)} > 25,200: stop`] : c.ok ? [`${num(c.p)} = ${num(c.m)}: tốt, dài ${len}`, `${numE(c.p)} = ${numE(c.m)}: good, length ${len}`] : [`${num(c.p)} ≠ ${num(c.m)}: không tốt`, `${numE(c.p)} ≠ ${numE(c.m)}: not good`], c.stop ? [`Bắt đầu từ vị trí ${i}, kéo dài thêm cũng vô ích.`, `From start ${i}, stretching further is useless.`] : [`Đoạn ${i} đến ${c.j}: BCNN ${num(c.l)}, ƯCLN ${num(c.d)}. ${up ? `Dài nhất tới giờ: <b>${best}</b>.` : `Dài nhất vẫn là ${best}.`}`, `Stretch ${i} to ${c.j}: lcm ${numE(c.l)}, gcd ${numE(c.d)}. ${up ? `The longest so far: <b>${best}</b>.` : `The longest is still ${best}.`}`], { i, j: c.j, C: row.slice(0, k + 1), best, lines: c.stop ? [2, 3, 4] : k ? [2, 3, 4, 5, 6, 7, 8] : [0, 1, 2, 3, 4, 5, 6, 7, 8] }); };
    if (i === 0) row.forEach(say); else { const good = row.filter((c) => c.ok).at(-1), len = good ? good.j - i + 1 : 0, up = len > best; if (up) best = len; const stop = row.at(-1).stop; push(2, good ? [`Từ vị trí ${i}: dài nhất ${len}`, `From start ${i}: at best ${len}`] : [`Từ vị trí ${i}: không có đoạn tốt`, `From start ${i}: nothing good`], [`${stop ? "Tích vượt ngưỡng nên dừng sớm. " : ""}${up ? `Kỷ lục mới: <b>${best}</b>.` : `Kỷ lục vẫn là ${best}.`}`, `${stop ? "The product passed the limit, so we stopped early. " : ""}${up ? `A new record: <b>${best}</b>.` : `The record is still ${best}.`}`], { i, C: row, best, good: good ? good.j : -1, lines: [0, 1, 2, 3, 4, 5, 6, 7, 8] }); } });
    end([`Đoạn tốt dài nhất có <b>${answer}</b> số.`, `The longest good stretch has <b>${answer}</b> number${es(answer)}.`], ["Mọi điểm đầu và điểm cuối, mỗi đoạn chỉ cập nhật thêm một số: khoảng <b>O(n²)</b>.", "Every start and end, each stretch updated by just one number: about <b>O(n²)</b>."], ["Tích phình rất nhanh? Tìm <b>mức trần</b> của vế kia rồi dừng sớm, khỏi lo tràn số.", "A product that explodes? Find a <b>ceiling</b> for the other side and stop early, with no overflow."], { i: -1, C: [], bw, lines: [9] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const n = A.length, C = st.C, row = (f) => { const L = A.map(() => null); C.forEach((c) => { L[c.j] = f(c); }); return L; }, end = C.length ? C.at(-1).j : -1, col = (j) => C.find((c) => c.j === j);
    const rows = [A, ...(C.length ? [row((c) => c.p), row((c) => (c.stop ? "–" : c.m)), row((c) => (c.stop ? "■" : c.ok ? "✓" : "✗"))] : [])];
    table("t", rows, (v, i, j) => { if (!i) return st.bw && j >= st.bw[0] && j <= st.bw[1] ? "g2#" : st.i >= 0 && j >= st.i && j <= end ? (st.good >= j ? "g2#" : j === st.j ? "g1#" : "g1") : "g0"; const c = col(j); return (c.stop ? "red" : c.ok ? "g2" : "line") + (j === st.j ? "!" : ""); }, { top: A.map((_, j) => j), side: ["nums", ["tích", "product"], ["BCNN×ƯCLN", "lcm × gcd"], ""], sw: 94, h: 38, max: 56, size: 14.5 });
    if (st.best !== undefined && !st.done) note("b", [`dài nhất tới giờ: ${st.best}`, `longest so far: ${st.best}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
