const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3364, Minimum Positive Sum Subarray. Fix the start, stretch the end and keep a running sum; among the lengths allowed, remember the smallest sum that is still above zero. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, -1, -3, 4, 2], 2, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, -2, 1, 4], 2, 3] },
    ex1: { name: ["Không tổng nào dương", "No positive sum"], input: [[-2, 2, -3, 1], 2, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6), l = r(1, 3); return [arr(n, () => r(-5, 7)), l, Math.min(n, l + r(0, 1))];
  },
  code: [
    "best = -1",
    "for i in range(n):",
    "    s = 0",
    "    for j in range(i, min(n, i + r)):",
    "        s += nums[j]",
    "        if j - i + 1 >= l and s > 0 and (best == -1 or s < best):",
    "            best = s",
    "return best",
  ],

  record([A, lo, hi]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = {}, S = []; let best = -1, bw = null, mn = Infinity, brute = -1, bruteAt = null;
    for (let i = 0; i < n; i++) for (let j = i + lo - 1; j < Math.min(n, i + hi); j++) { const q = A.slice(i, j + 1).reduce((a, v) => a + v, 0); mn = Math.min(mn, q); if (q > 0 && (brute < 0 || q < brute)) { brute = q; bruteAt = [i, j]; } }
    const lens = lo === hi ? [`đúng ${lo} số`, `exactly ${lo} number${es(lo)}`] : [`từ ${lo} đến ${hi} số`, `${lo} to ${hi} numbers`], pr = (i, j) => A.slice(i, j + 1).map((v, k) => (k ? (v < 0 ? " − " : " + ") + Math.abs(v) : num(v))).join("");
    push(0, ["Tổng dương nhỏ nhất", "The smallest positive sum"], [`Xét các đoạn liền nhau dài <b>${lens[0]}</b>. Tìm tổng nhỏ nhất mà vẫn <b>lớn hơn 0</b>, không có thì trả về −1.`, `Look at stretches of <b>${lens[1]}</b>. Find the smallest sum that is still <b>above 0</b>, or return −1.`]);
    push(0, brute > 0 ? [`Đáp án: ${brute}`, `The answer: ${brute}`] : ["Đáp án: −1", "The answer: −1"], brute > 0 ? [`${pr(...bruteAt)} = <b>${brute}</b>.`, `${pr(...bruteAt)} = <b>${brute}</b>.`] : ["Không đoạn hợp lệ nào có tổng dương.", "No allowed stretch has a positive sum."], { bw: bruteAt });
    push(1, mn > 0 ? ["Cửa sổ trượt có dùng được không?", "Would a sliding window do?"] : [`Lấy luôn tổng nhỏ nhất? Ra ${num(mn)}`, `Just take the smallest sum? That is ${num(mn)}`], [`${mn > 0 ? "" : `Mà ${num(mn)} <b>không dương</b>. `}Có số âm thì kéo dài đoạn có khi tăng, có khi giảm, nên cửa sổ trượt không biết lúc nào nên dừng.`, `${mn > 0 ? "" : `But ${num(mn)} is <b>not positive</b>. `}With negatives, stretching may raise or lower the sum, so a sliding window cannot tell when to stop.`]);
    push(1, ["Mảng ngắn: cứ thử hết, nhưng cộng dồn", "The array is short: try all, but keep a running sum"], ["Giữ nguyên chỗ bắt đầu, mỗi lần kéo thêm một số thì chỉ <b>cộng đúng số đó</b>. Mỗi đoạn tốn một phép cộng.", "Hold the start still. Each time the end moves, <b>add just that one number</b>. Every stretch costs one addition."]);
    push(2, ["Mỗi hàng là một chỗ bắt đầu", "One row for each starting place"], ["Mỗi cột là một độ dài được phép. Chưa có tổng dương nào nên best = −1.", "One column for each length allowed. No positive sum yet, so best = −1."], { best, F: {}, lines: [0] });
    for (let i = 0; i < n; i++) { let s = 0; for (let j = i; j < Math.min(n, i + hi); j++) { s += A[j]; if (j - i + 1 < lo) continue; const old = best, ok = s > 0 && (best < 0 || s < best); if (ok) { best = s; bw = [i, j]; } F[i + "_" + (j - i + 1 - lo)] = s; const t = `${pr(i, j)} = ${num(s)}`;
    push(2, [t, t], s <= 0 ? (j - i + 1 < hi && j + 1 < n ? [`${num(s)} <b>không lớn hơn 0</b>: bỏ qua, nhưng vẫn kéo tiếp.`, `${num(s)} is <b>not above 0</b>: skip it, but keep stretching.`] : [`${num(s)} <b>không lớn hơn 0</b>: bỏ qua.`, `${num(s)} is <b>not above 0</b>: skip it.`]) : ok ? [old < 0 ? `Tổng dương đầu tiên: best = <b>${s}</b>.` : `Nhỏ hơn ${old}: best = <b>${s}</b>.`, old < 0 ? `The first positive sum: best = <b>${s}</b>.` : `Below ${old}: best = <b>${s}</b>.`] : [`Dương, nhưng không nhỏ hơn ${old}. Giữ nguyên.`, `Positive, but not below ${old}. No change.`], { i, j, s, best, F: { ...F }, ok, bw, lines: ok ? [4, 5, 6] : [4, 5] }); } }
    const answer = best; if (answer !== brute) throw new Error("differs from brute force");
    end(best > 0 ? [`Tổng dương nhỏ nhất là <b>${best}</b>.`, `The smallest positive sum is <b>${best}</b>.`] : ["Không có tổng dương nào: <b>−1</b>.", "There is no positive sum: <b>−1</b>."], ["Mỗi cặp đầu, cuối tốn một phép cộng: <b>O(n²)</b>, bộ nhớ <b>O(1)</b>. Với n ≤ 100 là rất nhẹ.", "One addition per pair of ends: <b>O(n²)</b> time, <b>O(1)</b> memory. Tiny for n ≤ 100."], ["Có số âm thì cửa sổ trượt hỏng. Xem giới hạn trước: n nhỏ thì <b>thử hết kèm cộng dồn</b> là đủ.", "Negatives break the sliding window. Check the limits first: for small n, <b>try all with a running sum</b>."], { F: { ...F }, best, bw, lines: [7] });
    return { answer, steps, A, lo, hi, n };
  },

  draw(st, g, { A, lo, hi, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const now = st.i !== undefined, bw = st.bw;
    cells("a", A.map((v) => String(v).replace("-", "−")), (v, i) => (now ? (i >= st.i && i <= st.j ? (st.s <= 0 ? "red#" : st.ok ? "g2#" : "g1#") : "g0") : bw && i >= bw[0] && i <= bw[1] ? "g2#" : "g0"));
    if (st.F) { y += 6; const m = hi - lo + 1, rows = [], starts = n - lo + 1; for (let i = 0; i < starts; i++) { const q = []; for (let k = 0; k < m; k++) { const v = st.F[i + "_" + k]; q.push(i + lo + k > n ? null : v === undefined ? "" : String(v).replace("-", "−")); } rows.push(q); }
    table("t", rows, (v, i, k) => { const x = st.F[i + "_" + k]; if (x === undefined) return "line"; const cur = now && st.i === i && st.j === i + lo + k - 1 ? "!" : ""; return (bw && bw[0] === i && bw[1] === i + lo + k - 1 ? "g2#" : x <= 0 ? "red" : "soft") + cur; }, { top: Array.from({ length: m }, (_, k) => k).map((k) => [`dài ${lo + k}`, `length ${lo + k}`]), side: rows.map((_, i) => [`từ ô ${i}`, `from ${i}`]), sw: 56, max: 76, h: 32 });
    if (!st.done) note("b", `best = ${String(st.best).replace("-", "−")}`, { size: 16, bold: true, c: st.best > 0 ? "g2" : "soft" }); }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
