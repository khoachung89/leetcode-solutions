const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3840, House Robber V. Only the house just before matters, so carry two totals: best if this house is robbed, best if it is skipped. Colour only decides which of them a robbed house may build on. Viewers play, pause, step or scrub, switch language, change speed and try random houses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 6, 4, 9, 3, 7], [1, 1, 2, 2, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 3, 5], [1, 1, 2, 2]] },
    ex1: { name: ["Màu nào cũng khác nhau", "Neighbours always differ"], input: [[5, 3, 5, 2], [1, 2, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 3))];
  },
  code: [
    ["lấy = nums[0],   bỏ = 0", "take = nums[0],   skip = 0"],
    ["với i = 1 → n − 1:", "for i = 1 → n − 1:"],
    ["    khác màu nhà trước:   lấy' = nums[i] + max(lấy, bỏ)", "    colour differs from the last house:   take' = nums[i] + max(take, skip)"],
    ["    cùng màu:             lấy' = nums[i] + bỏ", "    same colour:                          take' = nums[i] + skip"],
    ["    bỏ' = max(lấy, bỏ)", "    skip' = max(take, skip)"],
    ["return max(lấy, bỏ)", "return max(take, skip)"],
  ],

  record([A, C]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, K = [A[0]], B = [0], fk = [null], fb = [null]; for (let i = 1; i < n; i++) { const m = Math.max(K[i - 1], B[i - 1]), t = K[i - 1] >= B[i - 1] ? 0 : 1; if (C[i] !== C[i - 1]) { K.push(A[i] + m); fk.push(t); } else { K.push(A[i] + B[i - 1]); fk.push(1); } B.push(m); fb.push(t); } const answer = Math.max(K[n - 1], B[n - 1]), pick = []; for (let i = n - 1, s = K[n - 1] >= B[n - 1] ? 0 : 1; i >= 0; i--) { if (!s) pick.unshift(i); s = s ? fb[i] : fk[i]; }
    const ps = pick.length < 9 ? pick.map((i) => A[i]).join(" + ") : "";
    push(0, ["Hai nhà kề cùng màu thì không lấy cả hai", "Never two neighbours of one colour"], ["Kề nhau mà <b>khác màu thì lấy cả hai vẫn được</b>. Tìm tổng tiền lớn nhất.", "Neighbours of <b>different colours may both be robbed</b>. Find the largest total."], { k: 0 });
    push(0, [`Nhiều nhất là ${answer}`, `The most is ${answer}`], ps && pick.length > 1 ? [`${ps} = <b>${answer}</b>.`, `${ps} = <b>${answer}</b>.`] : [`Lấy được <b>${answer}</b>.`, `We get <b>${answer}</b>.`], { k: 0, pk: true });
    push(1, ["Thử mọi bộ nhà?", "Try every set of houses?"], ["n nhà có <b>2ⁿ</b> bộ. Với 100.000 nhà thì không thể.", "n houses have <b>2ⁿ</b> sets. For 100,000 houses that is impossible."], { k: 0 });
    push(1, ["Cứ lấy nhà nhiều tiền nhất trước?", "Grab the richest house first?"], ["Có thể sai: với 4, 5, 4 cùng màu, lấy 5 chỉ được 5, còn <b>4 + 4 = 8</b>.", "It can fail: for 4, 5, 4 of one colour, taking 5 gives 5 but <b>4 + 4 = 8</b>."], { k: 0 });
    push(2, ["Chỉ cần nhớ nhà ngay trước", "Only the previous house matters"], [`Giữ hai tổng: <b>lấy</b> nhà này và <b>bỏ</b> nhà này. Nhà 0: ${A[0]} và 0.`, `Keep two totals: <b>take</b> this house and <b>skip</b> it. House 0: ${A[0]} and 0.`], { k: 1, at: 0, lines: [0] });
    for (let i = 1; i < Math.min(n, 9); i++) { const same = C[i] === C[i - 1]; push(2, same ? [`Nhà ${i}: cùng màu nhà trước`, `House ${i}: same colour as the last`] : [`Nhà ${i}: khác màu nhà trước`, `House ${i}: a different colour`], same ? [`Lấy phải nối từ <b>bỏ</b>: ${A[i]} + ${B[i - 1]} = <b>${K[i]}</b>. Bỏ: ${B[i]}.`, `Taking must build on <b>skip</b>: ${A[i]} + ${B[i - 1]} = <b>${K[i]}</b>. Skip: ${B[i]}.`] : [`Lấy nối từ bên lớn hơn: ${A[i]} + ${Math.max(K[i - 1], B[i - 1])} = <b>${K[i]}</b>. Bỏ: ${B[i]}.`, `Taking builds on the larger: ${A[i]} + ${Math.max(K[i - 1], B[i - 1])} = <b>${K[i]}</b>. Skip: ${B[i]}.`], { k: i + 1, at: i, lines: [same ? 3 : 2, 4] }); }
    end([ps && pick.length > 1 ? `${ps} = <b>${answer}</b>.` : `Nhiều nhất <b>${answer}</b>.`, ps && pick.length > 1 ? `${ps} = <b>${answer}</b>.` : `At most <b>${answer}</b>.`], ["Một lượt, <b>hai biến</b>.", "One pass, <b>two variables</b>."], ["Luật chỉ dính tới phần tử kề? Giữ <b>một tổng cho mỗi trạng thái</b> của phần tử trước.", "A rule about neighbours only? Keep <b>one total per state</b> of the previous item."], { k: n, pk: true, lines: [5] });
    return { answer, steps, A, C, K, B, fk, fb, pick, U: [...new Set(C)].sort((a, b) => a - b) };
  },

  draw(st, g, { A, C, K, B, fk, fb, pick, U, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g1", "g3", "g4"], co = (i) => pal[U.indexOf(C[i]) % 4], n = A.length; y += 22; const c = cells("a", A, (v, i) => (st.pk ? (pick.includes(i) ? co(i) + "#" : "-") : co(i) + (i === st.at ? "!" : "")), { max: 50, h: 36 });
    A.forEach((_, i) => { const h = c.c / 2 - 2, t = c.y - 19, d = st.pk && !pick.includes(i); g.line("l" + i, c.X(i) - h, t, c.X(i), t - 14, { c: d ? "line" : co(i), w: 2.5, layer: 2 }); g.line("r" + i, c.X(i), t - 14, c.X(i) + h, t, { c: d ? "line" : co(i), w: 2.5, layer: 2 }); });
    note("n", st.pk ? ["nhà tô đậm: được lấy", "solid houses: robbed"] : ["cùng màu và kề nhau: chỉ lấy một", "same colour and adjacent: only one"], { size: 13 });
    if (st.k) { const i = st.at, f = i ? (r) => (r === 0 && fk[i] === 0) || (r === 1 && fk[i] === 1) : () => false; table("t", [K.map((v, j) => (j < st.k ? v : "")), B.map((v, j) => (j < st.k ? v : ""))], (v, r, j) => (v === "" ? "" : j === i ? (r ? "g2" : "g2!") : i && j === i - 1 && f(r) ? "red!" : r ? "" : "g2"), { side: [["lấy", "take"], ["bỏ", "skip"]], sw: 34, max: 48, h: 36 }); if (i) note("fr", ["viền đỏ: tổng được nối tiếp", "red edge: the total being extended"], { size: 13 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
