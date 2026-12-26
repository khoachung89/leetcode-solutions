const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2932, Maximum Strong Pair XOR I. A pair is strong when the larger number is at most twice the smaller. With at most 50 numbers, trying every pair and keeping the best XOR is enough. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 numbers up to 31.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 6, 25, 30]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5]] },
    ex1: { name: ["Không cặp nào đủ gần", "No two are close enough"], input: [[10, 100]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 31))];
  },
  code: [
    "best = 0",
    "for i in range(n):",
    "    for j in range(i, n):",
    "        x, y = nums[i], nums[j]",
    "        if abs(x - y) <= min(x, y):",
    "            best = max(best, x ^ y)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let best = 0, bw = null, all = 0, aw = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const x = Math.min(A[i], A[j]), z = Math.max(A[i], A[j]), v = x ^ z, ok = z - x <= x, up = ok && v > best; if (up) { best = v; bw = [i, j]; } if (v > all) { all = v; aw = [i, j]; } S.push({ i, j, x, z, v, ok, up, best }); }
    const answer = best; let plain = 0; for (const x of A) for (const z of A) if (x <= z && z <= 2 * x) plain = Math.max(plain, x ^ z); if (plain !== answer) throw new Error("pairs differ from the doubling test");
    const strong = S.filter((q) => q.ok).length, trap = all > answer;
    push(0, ["Cặp mạnh: hiệu không quá số nhỏ hơn", "A strong pair: gap at most the smaller"], ["Trong mọi cặp mạnh, tìm <b>XOR lớn nhất</b>. XOR: hai bit khác nhau cho 1, giống nhau cho 0. Một số được ghép với chính nó.", "Among all strong pairs, find the <b>largest XOR</b>. XOR gives 1 where two bits differ and 0 where they agree. A number may pair with itself."], {});
    push(0, bw ? [`Lớn nhất: ${A[bw[0]]} XOR ${A[bw[1]]} = ${answer}`, `The largest: ${A[bw[0]]} XOR ${A[bw[1]]} = ${answer}`] : ["Chỉ ghép được với chính mình: 0", "Only self pairs count: 0"], bw ? [`Hiệu là ${Math.abs(A[bw[0]] - A[bw[1]])}, không quá ${Math.min(A[bw[0]], A[bw[1]])}, nên đây là cặp mạnh.`, `The gap is ${Math.abs(A[bw[0]] - A[bw[1]])}, not more than ${Math.min(A[bw[0]], A[bw[1]])}, so the pair is strong.`] : ["Một số XOR với chính nó bằng 0.", "A number XOR itself is 0."], bw ? { p: bw, ok: 1, bits: 1 } : {});
    push(1, trap ? [`Quên xét cặp mạnh: ra ${all}, sai`, `Forgetting the strong test gives ${all}, wrong`] : ["Cặp có XOR lớn chưa chắc hợp lệ", "A large XOR may not be allowed"], trap ? [`${A[aw[0]]} XOR ${A[aw[1]]} = ${all} thật, nhưng hiệu là ${Math.abs(A[aw[0]] - A[aw[1]])}, <b>lớn hơn ${Math.min(A[aw[0]], A[aw[1]])}</b>. Cặp này không mạnh.`, `${A[aw[0]]} XOR ${A[aw[1]]} is ${all}, but the gap is ${Math.abs(A[aw[0]] - A[aw[1]])}, <b>more than ${Math.min(A[aw[0]], A[aw[1]])}</b>. The pair is not strong.`] : ["Phải kiểm tra điều kiện cặp mạnh <b>trước</b> khi lấy XOR.", "Test whether the pair is strong <b>before</b> taking its XOR."], trap ? { p: aw, ok: 0, bits: 1 } : {});
    push(1, ["Số lớn không quá hai lần số nhỏ", "The larger is at most twice the smaller"], [`Hiệu không quá số nhỏ, tức là số lớn ≤ <b>2 × số nhỏ</b>. Đề cho nhiều nhất 50 số, nên cứ <b>thử hết mọi cặp</b>.`, `A gap of at most the smaller means larger ≤ <b>2 × smaller</b>. There are at most 50 numbers, so simply <b>try every pair</b>.`], {});
    push(2, ["Bắt đầu với best = 0", "Start with best = 0"], ["Mỗi số ghép với chính nó luôn là cặp mạnh và cho 0, nên đáp án không bao giờ nhỏ hơn 0.", "Each number paired with itself is strong and gives 0, so the answer is never below 0."], { k: 0, best: 0, lines: [0] });
    S.forEach((q, t) => push(2, q.ok ? [`${A[q.i]} XOR ${A[q.j]} = ${q.v}${q.up ? ": lớn nhất mới" : ""}`, `${A[q.i]} XOR ${A[q.j]} = ${q.v}${q.up ? ": a new best" : ""}`] : [`${A[q.i]} và ${A[q.j]}: không phải cặp mạnh`, `${A[q.i]} and ${A[q.j]}: not a strong pair`], q.ok ? [`${q.z} ≤ 2 × ${q.x} = ${2 * q.x}: cặp mạnh. ${q.up ? "Ghi lại." : `Không hơn ${q.best}.`}`, `${q.z} ≤ 2 × ${q.x} = ${2 * q.x}: strong. ${q.up ? "Keep it." : `Not better than ${q.best}.`}`] : [`${q.z} &gt; 2 × ${q.x} = ${2 * q.x}. Bỏ qua.`, `${q.z} &gt; 2 × ${q.x} = ${2 * q.x}. Skip it.`], { p: [q.i, q.j], ok: q.ok ? 1 : 0, bits: q.ok, k: t + 1, best: q.best, lines: q.ok ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }));
    end(bw ? [`XOR lớn nhất của cặp mạnh: <b>${answer}</b>.`, `The largest XOR of a strong pair: <b>${answer}</b>.`] : ["Không cặp nào hơn được một số ghép với chính nó: <b>0</b>.", "No pair beats a number paired with itself: <b>0</b>."], [`Thử hết mọi cặp: <b>O(n²)</b>. 50 số chỉ có 1.275 cặp.`, `Every pair is tried: <b>O(n²)</b>. 50 numbers make only 1,275 pairs.`], ["Xem <b>giới hạn</b> trước. Đủ nhỏ thì vét cạn là lời giải đúng. Bản khó, bài 2935, mới cần sắp xếp và cây tiền tố.", "Check the <b>limits</b> first. When they are small, trying everything is right. The hard version, problem 2935, needs sorting and a trie."], { p: bw, ok: 1, bits: bw ? 1 : 0, k: S.length, best: answer, lines: [6] });
    return { answer, steps, A, S, n };
  },

  draw(st, g, { A, S, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = st.p, bin = (v, L) => [...v.toString(2).padStart(L, "0")];
    cells("a", A, (v, i) => (p && p.includes(i) ? (st.ok ? "g2#" : "red#") : "g0"), { max: 58, h: 38 });
    if (n <= 7) { const R = A.slice(0, n - 1).map((_, i) => A.slice(1).map((_, j) => (j + 1 > i ? "" : null))); S.forEach((q, t) => { if (st.k > t) R[q.i][q.j - 1] = q.ok ? q.v : "×"; });
    if (st.k !== undefined && n > 1) { y += 4; table("t", R, (v, i, j) => { const c = p && p[0] === i && p[1] === j + 1; return v === "" ? "line~" : v === "×" ? (c ? "red!" : "red-") : c ? "g2#" : v === st.best ? "g2!" : "g0"; }, { top: A.slice(1), side: A.slice(0, n - 1), max: 48, h: 32, size: 15 }); } }
    if (p && st.bits) { y += 6; const x = A[p[0]], z = A[p[1]], L = Math.max(3, Math.max(x, z).toString(2).length), X = bin(x, L), Z = bin(z, L), V = bin(x ^ z, L); table("b", [X, Z, V], (v, i, j) => (i === 2 ? (v === "1" ? (st.ok ? "g2#" : "red#") : "line") : X[j] !== Z[j] ? "g1" : "line"), { side: [x, z, "XOR"], sw: 42, max: 34, h: 30, size: 15 }); }
    if (st.part === 2) note("bs", ["best = " + st.best, "best = " + st.best], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
