const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 696, Count Binary Substrings. The text splits into runs, and each border between two runs gives as many answers as the shorter run is long. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a run length visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["00110011"] },
    uneven: { name: ["Nhóm dài ngắn", "Uneven runs"], input: ["0001110001"] },
    flip: { name: ["Xen kẽ", "Alternating"], input: ["10101"] },
  },
  random() { let s = "", c = Math.floor(Math.random() * 2); for (let k = 3 + Math.floor(Math.random() * 3); k--; c = 1 - c) s += String(c).repeat(1 + Math.floor(Math.random() * 3)); return [s]; },
  code: [
    "total, prev, cur = 0, 0, 1",
    "for i in range(1, len(s)):",
    "    if s[i] == s[i - 1]:",
    "        cur += 1",
    "    else:",
    "        total += min(prev, cur)",
    "        prev, cur = cur, 1",
    "return total + min(prev, cur)",
  ],

  record([s]) {
    const n = s.length, steps = [], runs = [];
    // Reference answer: test every even stretch.
    let plain = 0;
    for (let i = 0; i < n; i++) for (let j = i + 2; j <= n; j += 2) { const m = (j - i) / 2, a = s.slice(i, i + m), b = s.slice(i + m, j); if (a === a[0].repeat(m) && b === b[0].repeat(m) && a[0] !== b[0]) plain++; }
    [...s].forEach((c, i) => { if (i && s[i - 1] === c) runs[runs.length - 1].len++; else runs.push({ at: i, len: 1, c }); });
    let total = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), bar = () => [{ c: "g2", t: [`đếm được <strong>${total}</strong>`, `counted <strong>${total}</strong>`] }], r = runs.length;

    push(0, ["Đếm các đoạn cân bằng", "Count the balanced stretches"], ["Đoạn hợp lệ có <b>số 0 bằng số 1</b>, và các số 0 đứng <b>dính liền nhau</b>, các số 1 cũng vậy. Ví dụ 01, 1100.", "A valid stretch has <b>as many 0s as 1s</b>, with the 0s <b>all together</b> and the 1s all together. For example 01 or 1100."]);
    push(0, [`Ở đây có ${plain}`, `Here there ${plain === 1 ? "is" : "are"} ${plain}`], ["Trùng nội dung nhưng khác vị trí thì vẫn đếm riêng.", "The same text at another place counts again."]);
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], [`Chuỗi dài ${n} có ${n * (n + 1) / 2} đoạn, còn phải kiểm tra từng đoạn. Chậm nhất là <b>O(n³)</b>.`, `Length ${n} has ${n * (n + 1) / 2} stretch${n === 1 ? "" : "es"}, and each must be checked: up to <b>O(n³)</b>.`]);
    push(1, ["Mỗi đoạn hợp lệ vắt qua một ranh giới", "Each valid stretch straddles one border"], ["Chia chuỗi thành các <b>nhóm giống nhau</b>. Ở ranh giới giữa hai nhóm, có thể lấy 1, 2, 3… chữ mỗi bên, tới khi <b>nhóm ngắn hơn hết chữ</b>.", "Split the text into <b>runs of equal digits</b>. At a border, take 1, 2, 3… from each side until <b>the shorter run is used up</b>."], { bands: true });

    push(2, [`Có ${r} nhóm`, `There ${r === 1 ? "is" : "are"} ${r} run${r === 1 ? "" : "s"}`], [`Độ dài: ${runs.map((q) => q.len).join(", ")}.${r < 2 ? " Không có ranh giới nào." : ""}`, `Lengths: ${runs.map((q) => q.len).join(", ")}.${r < 2 ? " No border at all." : ""}`], { bands: true, calc: bar(), lines: r < 2 ? [0, 1, 2, 3, 7] : [0, 1, 2, 3] });
    for (let k = 1; k < r; k++) {
      const a = runs[k - 1], b = runs[k], m = Math.min(a.len, b.len), was = total;
      total += m;
      const list = Array.from({ length: m }, (_, q) => a.c.repeat(q + 1) + b.c.repeat(q + 1)), shown = list.length > 4 ? [...list.slice(0, 3), "…"] : list;
      push(2, [`Ranh giới ${k}: min(${a.len}, ${b.len}) = ${m}`, `Border ${k}: min(${a.len}, ${b.len}) = ${m}`], [`Được ${shown.join(", ")}. ${was} + ${m} = <b>${total}</b>.`, `That gives ${shown.join(", ")}. ${was} + ${m} = <b>${total}</b>.`], { bands: true, k, m, calc: bar(), lines: k === r - 1 ? [7] : [4, 5, 6] });
    }
    if (total !== plain) throw new Error("recorded run differs from testing every stretch");

    push(3, ["Xong", "Done"], [`Trả về <b>${total}</b>.`, `Return <b>${total}</b>.`], { bands: true, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Chỉ nhớ độ dài hai nhóm gần nhất: bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. Only the last two run lengths are kept: <b>O(1)</b> memory."], { bands: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Chuỗi có nhiều chữ lặp liền nhau? Hãy <b>nén thành độ dài các nhóm</b> rồi nghĩ trên đó. Đừng quên <b>ranh giới cuối</b>.", "Many repeated neighbours? <b>Compress to run lengths</b> and think there. Do not forget <b>the last border</b>."], { bands: true });
    return { s, runs, answer: total, steps };
  },

  draw(st, g, { s, runs }) {
    const { W } = g, n = s.length, p = Math.min(58, (W - 12) / Math.max(n, 5)), c = p - Math.min(6, p * .14), y = 60, X = (i) => W / 2 + (i - (n - 1) / 2) * p, a = runs[st.k - 1], b = runs[st.k], edge = b?.at;
    [...s].forEach((ch, i) => { const inPair = st.k && i >= a.at && i < b.at + b.len, used = st.k && i >= edge - st.m && i < edge + st.m; g.box("c" + i, X(i), y, c, c, { t: ch, size: c * .52, c: used ? "g2" : ch === "0" ? "g0" : "g1", fill: used || !st.k && st.bands ? "tint" : "pane", on: used, dim: st.k && !inPair && .35 }); });
    // Nested arcs: one for each valid stretch over this border.
    if (st.k) for (let q = 0; q < st.m; q++) g.line(`a${st.k}-${q}`, X(edge - 1 - q), y - c / 2 - 6, X(edge + q), y - c / 2 - 6, { bend: Math.min(22, 8 + q * 7), c: "g2", w: 2 });
    if (st.bands) runs.forEach((r, k) => { const x0 = X(r.at) - c / 2, x1 = X(r.at + r.len - 1) + c / 2, on = st.k && (k === st.k || k === st.k - 1), col = r.c === "0" ? "g0" : "g1"; g.line("r" + k, x0, y + c / 2 + 14, x1, y + c / 2 + 14, { c: col, w: 5, dim: st.k && !on && .4 }); g.text("n" + k, (x0 + x1) / 2, y + c / 2 + 34, String(r.len), { size: 19, bold: true, c: col, dim: st.k && !on && .4 }); });
    g.text("floor", 0, y + c / 2 + 54, "");
  },
};
