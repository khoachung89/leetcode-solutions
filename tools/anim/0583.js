const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 583, Delete Operation for Two Strings. Look at what stays instead of what goes. Deleting never changes the order, so the two words end as a common subsequence. Keep the longest one, and everything else is deleted. Viewers play, pause, step or scrub, switch language, change speed and try random two words of up to six letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["planet", "lament"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["sea", "eat"] },
    ex1: { name: ["Không có chữ chung", "No letter in common"], input: ["abc", "xyz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(0, 1) ? "abc" : "abcde"; return [arr(r(1, 6), () => k[r(0, k.length - 1)]).join(""), arr(r(1, 6), () => k[r(0, k.length - 1)]).join("")];
  },
  code: [
    ["hàng đầu, cột đầu toàn 0", "first row, first column all 0"],
    ["với mỗi chữ a của từ 1,     mỗi chữ b của từ 2:", "for each letter a of word 1,     each letter b of word 2:"],
    ["    a = b:     ô = ô chéo trên bên trái + 1", "    a = b:     cell = the cell up-left + 1"],
    ["    khác:     ô = max(ô trên, ô trái)", "    different:     cell = max(cell above, cell left)"],
    ["giữ = ô cuối,     trả về dài 1 + dài 2 − 2 × giữ", "keep = last cell,     return length 1 + length 2 − 2 × keep"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, m = b.length, T = [Array(m + 1).fill(0)]; for (let i = 1; i <= n; i++) { T.push([0]); for (let j = 1; j <= m; j++) T[i][j] = a[i - 1] === b[j - 1] ? T[i - 1][j - 1] + 1 : Math.max(T[i - 1][j], T[i][j - 1]); } const K = T[n][m], answer = n + m - 2 * K, ka = [], kb = [], pt = [[n, m]]; { let i = n, j = m; while (i || j) { if (i && j && a[i - 1] === b[j - 1]) { i--; j--; ka.push(i); kb.push(j); } else if (i && (!j || T[i][j] === T[i - 1][j])) i--; else j--; pt.push([i, j]); } } const C = {}, sm = n <= 6 && m <= 7; [...a].forEach((c) => { C[c] = (C[c] || 0) + 1; }); let sh = 0; [...b].forEach((c) => { if (C[c] > 0) { C[c]--; sh++; } }); const bad = n + m - 2 * sh, kept = [...ka].reverse().map((i) => a[i]).join("");
    push(0, ["Xóa ít chữ nhất để hai từ giống nhau", "Fewest deletions to make two words equal"], ["Mỗi bước xóa <b>một chữ</b> ở một trong hai từ. Các chữ còn lại <b>giữ nguyên thứ tự</b>.", "Each step deletes <b>one letter</b> from either word. The letters that stay <b>keep their order</b>."], { i: -1 });
    push(0, [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`], [K ? (sm ? `Còn lại “${kept}” ở cả hai từ.` : `Giữ được ${num(K)} chữ.`) : "Phải xóa sạch cả hai từ.", K ? (sm ? `“${kept}” stays in both words.` : `${numE(K)} letters stay.`) : "Both words must be deleted completely."], { i: -1, kp: 1 });
    push(1, ["Chỉ xóa chữ mà từ kia không có?", "Delete only letters the other word lacks?"], bad !== answer ? [`Vậy chỉ cần <b>${num(bad)}</b> bước, nhưng các chữ còn lại <b>đứng khác thứ tự</b>, hai từ vẫn chưa giống nhau.`, `That is just <b>${numE(bad)}</b> step${es(bad)}, but the letters left stand <b>in a different order</b>, so the words still differ.`] : ["Ở đây trùng nhau, nhưng nói chung thì <b>thứ tự</b> mới gây khó: “ab” và “ba” có cùng chữ mà vẫn phải xóa 2.", "It agrees here, but in general <b>the order</b> is the trouble: “ab” and “ba” have the same letters and still need 2."], { i: -1 });
    push(2, ["Xóa ít nhất là giữ nhiều nhất", "Delete least means keep most"], [`Phần còn lại là một <b>dãy con chung</b> của hai từ. Tìm cái dài nhất. Mỗi ô: giữ được mấy chữ từ <b>phần đầu của từ dọc</b> và <b>phần đầu của từ ngang</b>.`, `What stays is a <b>common subsequence</b> of both words. Find the longest. Each cell: how many letters can stay from <b>a beginning of the side word</b> and <b>a beginning of the top word</b>.`], { i: -1, lines: [0] });
    if (sm) { for (let i = 1; i <= n; i++) { const c = a[i - 1], mt = [...b].filter((x) => x === c).length; push(2, [`Thêm chữ ${c}`, `Add the letter ${c}`], mt ? [`Gặp ${c} ở từ trên thì <b>giữ cả hai</b>: ô chéo cộng 1. Chỗ khác lấy số lớn hơn của ô trên và ô trái.`, `Where the top letter is ${c} too, <b>keep both</b>: the diagonal cell plus 1. Elsewhere take the larger of above and left.`] : [`Từ trên không có ${c}: hàng này chép lại hàng trên.`, `The top word has no ${c}: the row copies the one above.`], { i, lines: mt ? [1, 2, 3] : [1, 3] }); } } else push(2, ["Điền từng hàng", "Fill row by row"], [`${num(n)} × ${num(m)} ô.`, `${numE(n)} × ${numE(m)} cells.`], { i: n, lines: [0, 1, 2, 3] });
    push(2, [`Giữ ${num(K)} chữ, xóa phần còn lại`, `Keep ${numE(K)} letter${es(K)}, delete the rest`], [`${num(n)} + ${num(m)} − 2 × ${num(K)} = <b>${num(answer)}</b>.`, `${numE(n)} + ${numE(m)} − 2 × ${numE(K)} = <b>${numE(answer)}</b>.`], { i: n, kp: 1, pt: 1, fi: 1, lines: [4] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi ô tính tức thì: <b>O(m · n)</b>. Chỉ cần giữ một hàng.", "Every cell is quick: <b>O(m · n)</b>. One row is enough to keep."], ["Bài hỏi <b>bỏ đi ít nhất</b> thường dễ hơn khi hỏi <b>giữ lại nhiều nhất</b>.", "A question about <b>removing least</b> is often easier as <b>keeping most</b>."], { i: n, kp: 1, pt: 1, fi: 1 });
    return { answer, steps, a: sm ? a : "", b: sm ? b : "", T: sm ? T.map((r) => r.map(String)) : [], ka, kb, pt: sm ? pt : [], sm, as: num(answer), answer };
  },

  draw(st, g, { a, b, T, ka, kb, pt, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const n = a.length, m = b.length, u = Math.min(42, (W - 46) / (m + 1)), h = 32, x0 = (W - 38 - (m + 1) * u) / 2 + 38, t0 = y + 50, X = (j) => x0 + (j + 0.5) * u, Y = (i) => t0 + (i + 0.5) * h, on = new Set(st.pt ? pt.map((p) => p.join()) : []), lk = (k, c, x, yy, keep, cur) => { const z = st.kp ? (keep ? "g2" : "red") : cur ? "g1" : "g0"; g.box(k, x, yy, 29, 27, { t: c, size: 16, bold: true, r: 6, c: z, fill: "tint", on: cur || st.kp, }); if (st.kp && !keep) g.line(k + "x", x - 11, yy + 9, x + 11, yy - 9, { c: "red", w: 2, layer: 0 }); }; [...b].forEach((c, j) => lk("b" + j, c, X(j + 1), y + 24, kb.includes(j), false)); [...a].forEach((c, i) => lk("a" + i, c, x0 - 20, Y(i + 1), ka.includes(i), st.i === i + 1 && !st.fi)); g.text("e1", X(0), y + 24, g.t(["rỗng", "none"]), { size: 11.5, c: "soft" }); for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const s = i <= st.i, cur = i === st.i && !st.fi, mt = i && j && a[i - 1] === b[j - 1], p = on.has(i + "," + j), la = st.fi && i === n && j === m, v = T[i][j]; g.box("c" + i + "_" + j, X(j), Y(i), u - 4, h - 4, { t: s ? v : "", size: Math.min(13.5, (u - 7) / (v.length * 0.58)), bold: cur || p, r: 5, c: la || (p && st.fi) ? "g2" : cur ? (mt ? "g2" : "g1") : "line", fill: la || cur || (p && st.fi) ? "tint" : "pane", on: la || (cur && !!mt) }); if (s && mt && cur) g.line("d" + i + "_" + j, X(j - 1) + u * 0.3, Y(i - 1) + h * 0.34, X(j) - u * 0.36, Y(i) - h * 0.36, { c: "g2", w: 2.4, layer: 2 }); } y = t0 + (n + 1) * h + 4; note("lg", st.kp ? ["xanh: giữ, đỏ: xóa", "green: kept, red: deleted"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
