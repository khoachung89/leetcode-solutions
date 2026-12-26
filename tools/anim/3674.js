const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3674, Minimum Operations to Equalize Array. One AND over the whole array makes every element equal, so the answer is never more than 1. It is 0 only when all elements are already equal. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 5, 7, 6]] },
    ex1: { name: ["Đã bằng nhau sẵn", "Already equal"], input: [[5, 5, 5]] },
    ex2: { name: ["Chỉ lệch một số", "Only one differs"], input: [[8, 8, 8, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const v = r(1, 15); return [Math.random() < 0.2 ? arr(r(3, 6), () => v) : arr(r(3, 6), () => r(1, 15))];
  },
  code: [
    "if all(x == nums[0] for x in nums):",
    "    return 0",
    "return 1    # AND over the whole array",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = new Set(A).size === 1 ? 0 : 1, all = A.reduce((a, v) => a & v), B = Math.max(...A).toString(2).length, bits = (v) => v.toString(2).padStart(B, "0").split("");
    push(0, ["Làm cho mọi số bằng nhau", "Make all the numbers equal"], ["Mỗi thao tác: chọn một đoạn liền nhau, tính <b>AND</b> của cả đoạn, rồi ghi kết quả đó vào mọi ô trong đoạn. Cần ít nhất mấy lần?", "One operation: pick a contiguous stretch, take the <b>AND</b> of it, and write that into every cell of it. How few are needed?"], { V: A });
    push(0, answer ? ["Chỉ cần 1 lần", "One is enough"] : ["Không cần lần nào: 0", "None is needed: 0"], answer ? [`Chọn cả mảng: mọi ô thành <b>${num(all)}</b>.`, `Pick the whole array: every cell becomes <b>${numE(all)}</b>.`] : ["Các số đã bằng nhau sẵn.", "The numbers are already equal."], { V: answer ? A.map(() => all) : A, ok: true });
    if (answer) { const P = A.map((v, i) => { const j = i - (i % 2); return j + 1 < n ? A[j] & A[j + 1] : v; }), c = Math.floor(n / 2), same = new Set(P).size === 1;
    push(1, ["Gộp từng cặp cạnh nhau?", "Fix neighbouring pairs?"], [`Đã mất <b>${c}</b> lần mà ${same ? "đáng ra chỉ cần 1" : "các số vẫn chưa bằng nhau"}. Tìm xem nên chọn đoạn nào trước còn phức tạp hơn nữa.`, `That took <b>${c}</b> operation${es(c)} and ${same ? "one would have done" : "the numbers still differ"}. Searching for the best order of stretches is even more work.`], { V: P, pair: true }); }
    else push(1, ["Lần nào cũng phải thao tác?", "Must we always operate?"], ["Không. Nếu mọi số đã bằng nhau thì thao tác thêm là <b>thừa</b>.", "No. If the numbers are all equal already, an operation is <b>wasted</b>."], { V: A });
    push(1, ["Đáp án không bao giờ quá 1", "The answer is never more than 1"], ["Chọn <b>cả mảng</b> thì mọi ô nhận cùng một kết quả, tức là bằng nhau ngay. Chỉ còn phải phân biệt <b>0</b> và <b>1</b>.", "Pick the <b>whole array</b> and every cell gets the same result, so they are equal at once. Only <b>0</b> or <b>1</b> is left to decide."], { V: A, frame: true });
    let i = 1; while (i < n && A[i] === A[0]) { if (i < 12) push(2, [`Ô ${i}: ${num(A[i])} = ${num(A[0])}`, `Cell ${i}: ${numE(A[i])} = ${numE(A[0])}`], ["Giống ô đầu, xem tiếp.", "Same as the first cell, go on."], { V: A, i, lines: [0] }); i++; }
    if (i < n) { push(2, [`Ô ${i}: ${num(A[i])} ≠ ${num(A[0])}`, `Cell ${i}: ${numE(A[i])} ≠ ${numE(A[0])}`], ["Có số khác, nên <b>0 lần là không đủ</b>. Kiểm tra xong.", "One differs, so <b>0 operations is not enough</b>. The check is over."], { V: A, i, diff: true, lines: [0, 2] });
    push(2, ["Thử thao tác trên cả mảng", "Operate on the whole array"], ["Viết các số ra bit. AND giữ bit 1 chỉ khi <b>cả cột</b> đều là 1.", "Write the numbers in bits. AND keeps a 1 only if the <b>whole column</b> is 1."], { V: A, frame: true, tb: 1, upto: 0, lines: [2] });
    if (B <= 5) for (let b = 0; b < B; b++) { const z = A.filter((v) => bits(v)[b] === "0").length; push(2, z ? [`Cột ${b + 1}: có ${z} số 0, ra 0`, `Column ${b + 1}: ${z} zero${es(z)}, gives 0`] : [`Cột ${b + 1}: toàn số 1, ra 1`, `Column ${b + 1}: all ones, gives 1`], z ? ["Một số 0 là đủ để xóa cả cột.", "A single 0 clears the column."] : ["Mọi số đều có bit này nên nó còn lại.", "Every number has this bit, so it stays."], { V: A, frame: true, tb: 1, upto: b + 1, col: b, lines: [2] }); }
    push(2, [`Mọi ô thành ${num(all)}`, `Every cell becomes ${numE(all)}`], ["Sau <b>1</b> thao tác, tất cả bằng nhau.", "After <b>1</b> operation they are all equal."], { V: A.map(() => all), ok: true, tb: 1, upto: B, lines: [2] }); }
    else push(2, ["Mọi ô đều giống ô đầu", "Every cell matches the first"], ["Không cần thao tác nào.", "No operation is needed."], { V: A, ok: true, lines: [1] });
    if ((A.every((v, j) => !j || v === A[j - 1]) ? 0 : 1) !== answer) throw new Error("recorded run differs");
    end(answer ? ["Cần <b>1</b> thao tác, trên cả mảng.", "<b>1</b> operation, on the whole array."] : ["Cần <b>0</b> thao tác.", "<b>0</b> operations."], ["Chỉ so mỗi số với số đầu: <b>O(n)</b>. Không cần tính AND, bộ nhớ thêm O(1).", "Only compare each number with the first: <b>O(n)</b>. No AND is computed, extra memory O(1)."], ["Trước khi mô phỏng, hãy hỏi <b>đáp án lớn nhất là bao nhiêu</b>. Thử thao tác mạnh nhất, có khi chỉ còn 0 hoặc 1.", "Before simulating, ask <b>how large the answer can be</b>. Try the strongest move; perhaps only 0 or 1 is left."], { V: answer ? A.map(() => all) : A, ok: true, tb: answer, upto: B, lines: [answer ? 2 : 1] });
    return { answer, steps, A, n, all, B, T: A.map(bits), R: bits(all) };
  },

  draw(st, g, { A, n, all, B, T, R, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 8;
    const C = cells("a", st.V.map(String), (v, i) => (st.ok ? "g2#" : st.i === i ? (st.diff ? "red#" : "g1#") : st.i !== undefined && i === 0 ? "g1" : st.pair ? (i - (i % 2) + 1 < n ? (i % 4 < 2 ? "g3" : "g4") : "g0") : "g0"), { max: 54 });
    if (st.frame) g.box("fr", W / 2, C.y, n * C.c + 6, C.h + 5, { t: "", r: 9, c: "g1", fill: "none", on: true, layer: 0 });
    if (st.pair) note("p", ["mỗi màu là một cặp đã gộp", "each colour is one merged pair"], { size: 13.5 });
    if (st.tb) { y += 2; table("b", [...T, R.map((v, j) => (j < st.upto ? v : ""))], (v, i, j) => (i === T.length ? (j < st.upto ? "g2#" : "line~") : st.col === j ? (v === "0" ? "red" : "g1") : "line"), { side: [...A.map(String), "AND"], sw: 44, h: 30, max: 40 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
