const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3184, Count Pairs That Form a Complete Day I. Only the remainders by 24 matter. Keep a count of the remainders already seen and, for each number, add how many earlier ones complete it to a multiple of 24. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 7 hours.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 23, 24, 47, 12, 36, 48]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[12, 12, 30, 24, 24]] },
    ex1: { name: ["Không có cặp nào", "No pair at all"], input: [[5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const b = r(0, 12); return [arr(r(4, 7), () => { const q = [b, 24 - b, 0, 12, r(1, 23)][r(0, 4)] % 24, v = q + 24 * r(0, 2); return v || 24; })];
  },
  code: [
    "cnt = [0] * 24",
    "pairs = 0",
    "for h in hours:",
    "    r = h % 24",
    "    pairs += cnt[(24 - r) % 24]",
    "    cnt[r] += 1",
    "return pairs",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = Array(24).fill(0), zero = [...C], tot = n * (n - 1) / 2; let answer = 0, plain = 0, ex = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if ((A[i] + A[j]) % 24 === 0) { plain++; ex = ex || [i, j]; }
    push(0, ["Cặp nào ghép thành ngày trọn vẹn?", "Which pairs make whole days?"], ["Đếm các cặp có tổng số giờ <b>chia hết cho 24</b>.", "Count the pairs whose hours add up to a <b>multiple of 24</b>."], { i: -1, C: zero, k: 0 });
    push(0, plain ? [`Có ${plain} cặp`, `There ${plain === 1 ? "is 1 pair" : `are ${plain} pairs`}`] : ["Không có cặp nào", "There are none"], ex ? [`Chẳng hạn ${num(A[ex[0]])} + ${num(A[ex[1]])} = <b>${num(A[ex[0]] + A[ex[1]])}</b>, đúng ${num((A[ex[0]] + A[ex[1]]) / 24)} ngày.`, `For example ${numE(A[ex[0]])} + ${numE(A[ex[1]])} = <b>${numE(A[ex[0]] + A[ex[1]])}</b>, exactly ${numE((A[ex[0]] + A[ex[1]]) / 24)} day${es((A[ex[0]] + A[ex[1]]) / 24)}.`] : ["Không tổng nào chia hết cho 24.", "No sum is a multiple of 24."], { i: -1, C: zero, k: 0, ex });
    push(1, ["Cộng thử từng cặp?", "Add up every pair?"], [`${n} số có ${num(tot)} cặp. Với 500.000 số như ở bài II thì có hơn <b>100 tỉ</b> cặp: O(n²).`, `${n} number${es(n)} make ${numE(tot)} pair${es(tot)}. With 500,000 numbers, as in part II, there are over <b>100 billion</b>: O(n²).`], { i: -1, C: zero, k: 0 });
    push(1, ["Chỉ cần nhìn số dư khi chia cho 24", "Only the remainder by 24 matters"], ["Dư r thì cần bạn ghép dư <b>24 − r</b>. Riêng dư 0 cần dư 0, vì <b>không có ô 24</b>: lấy (24 − r) mod 24.", "Remainder r needs a partner with <b>24 − r</b>. But 0 needs 0, as there is <b>no slot 24</b>: use (24 − r) mod 24."], { i: -1, C: zero, k: n });
    for (let i = 0; i < n; i++) { const q = A[i] % 24, w = (24 - q) % 24, c = C[w]; answer += c; C[q]++; push(2, [`${num(A[i])} chia 24 dư ${q}, cần dư ${w}: có ${c}`, `${numE(A[i])} mod 24 is ${q}, needs ${w}: ${c} found`], [`${c ? `Thêm ${c} cặp, tổng cộng <b>${answer}</b>.` : `Chưa có bạn ghép nào phía trước, vẫn <b>${answer}</b> cặp.`} Rồi ghi thêm 1 vào ô ${q}.`, `${c ? `${c} more pair${es(c)}, <b>${answer}</b> in all.` : `No partner so far, still <b>${answer}</b> pair${es(answer)}.`} Then add 1 to slot ${q}.`], { i, C: [...C], q, w, c, hit: c > 0, k: i + 1, p: answer, lines: [2, 3, 4, 5] }); }
    if (answer !== plain) throw new Error("differs from all pairs");
    end([`Số cặp thành ngày trọn vẹn: <b>${num(answer)}</b>.`, `Pairs that make whole days: <b>${numE(answer)}</b>.`], ["Mỗi số tra một ô rồi ghi một ô: <b>O(n)</b>, bộ nhớ 24 ô.", "Each number reads one slot and writes one: <b>O(n)</b>, with 24 slots of memory."], ["Đếm cặp có tổng chia hết cho k? <b>Đếm theo số dư</b>, tra phần bù trước rồi mới ghi. Giống bài 1010.", "Counting pairs whose sum is divisible by k? <b>Count remainders</b>, look up the partner, then record. Like 1010."], { i: -1, C: [...C], k: n, p: answer, lines: [6] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bad = n > 12, dig = A.map((v) => v % 24);
    if (bad) note("b", ["(mảng dài)", "(long array)"]); else table("a", [A, dig.map((v, i) => (i < st.k ? v : null))], (v, i, j) => (st.ex && st.ex.includes(j) ? "g2#" : st.i === j ? "g1#" : i ? "g3" : "g0"), { side: [["số giờ", "hours"], st.k ? ["dư", "mod 24"] : ""], sw: 56, max: 46, h: 34 });
    if (st.k) { y += 8; note("cn", ["số lần đã gặp mỗi số dư", "how often each remainder was seen"], { size: 13.5 });
    const sl = (o) => (v, i, j) => (st.i >= 0 && j + o === st.w ? (st.hit ? "g2#" : "g2!") : st.i >= 0 && j + o === st.q ? "g1#" : v !== "" ? "g1" : "line"), lab = (o) => Array.from({ length: 12 }, (_, i) => i + o), val = (o) => [st.C.slice(o, o + 12).map((v) => v || "")];
    table("u", val(0), sl(0), { top: lab(0), max: 34, h: 30 }); table("v", val(12), sl(12), { top: lab(12), max: 34, h: 30 });
    } if (st.i >= 0) note("lg", st.q === st.w ? [`ô ${st.q}: tra thấy ${st.c}, ghi xong thành ${st.C[st.q]}`, `slot ${st.q}: read ${st.c}, then became ${st.C[st.q]}`] : [`xanh ngọc: ô cần tra · cam: ô vừa ghi`, `green: slot read · orange: slot written`], { size: 13 });
    if (st.p !== undefined && !st.done) note("p", [`số cặp: ${st.p}`, `pairs: ${st.p}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
