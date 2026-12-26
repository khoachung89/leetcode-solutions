const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 443, String Compression. Two fingers share one array. The reader runs over a whole group, then the writer puts down the letter and its count, and since that is never longer than the group itself, nothing unread is ever overwritten. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of four to fourteen letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaabcccccccccc".split("")] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["a", "a", "b", "b", "c", "c", "c"]] },
    ex1: { name: ["Không nén được gì", "Nothing to squeeze"], input: [["a", "b", "c"]] },
  },
  expected: (c) => (c.accept ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let o = ""; const n = r(4, 14); while (o.length < n) o += "abcd"[r(0, 3)].repeat(r(1, 4) === 4 ? r(8, 11) : r(1, 3)); return [o.slice(0, n).split("")];
  },
  code: [
    ["ghi = 0, đọc = 0", "write = 0, read = 0"],
    ["khi đọc < n:", "while read < n:"],
    ["    cho đọc chạy hết dãy ký tự giống nhau,     dài = độ dài dãy", "    let read run over the group of equal characters,     len = its length"],
    ["    A[ghi] = ký tự đó,     ghi += 1", "    A[write] = that character,     write += 1"],
    ["    dài > 1:     ghi từng chữ số của dài", "    len > 1:     write each digit of len"],
    ["trả về ghi", "return write"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A], S = []; let w = 0, rd = 0; const S0 = [...B]; while (rd < n) { const c = B[rd], s = rd; while (rd < n && B[rd] === c) rd++; const L = rd - s, w0 = w, bf = n <= 16 ? [...B] : null; B[w++] = c; if (L > 1) for (const d of String(L)) B[w++] = d; if (bf) S.push({ c, s, e: rd, L, w0, w, bf, af: [...B] }); } const answer = B.slice(0, w), sm = n <= 16, q = (c) => "“" + c + "”";
    push(0, ["Nén ngay trên mảng đã cho", "Compress inside the given array"], ["Mỗi dãy ký tự giống nhau thay bằng <b>ký tự và số lần</b>; chỉ một lần thì không ghi số. Kết quả nằm ở <b>đầu mảng</b>, chỉ dùng thêm O(1) bộ nhớ.", "Replace each group of equal characters by <b>the character and its count</b>; a single one gets no count. The result goes to <b>the front of the array</b>, using O(1) extra memory."], { a: S0, w: 0 });
    push(0, [`Còn ${num(w)} ký tự`, `${numE(w)} character${es(w)} remain`], [sm ? `Phần đầu mảng: <b>${answer.join(" ").replace(/&/g, "&amp;").replace(/</g, "&lt;")}</b>.` : `Từ ${num(n)} xuống ${num(w)}.`, sm ? `The front of the array: <b>${answer.join(" ").replace(/&/g, "&amp;").replace(/</g, "&lt;")}</b>.` : `Down from ${numE(n)} to ${numE(w)}.`], { a: B, w });
    push(1, ["Viết ra chuỗi mới rồi chép lại?", "Write a new string and copy it back?"], [`Đúng, nhưng tốn thêm bộ nhớ theo độ dài: <b>O(n)</b>, trái yêu cầu. Còn ghi đè thẳng lên mảng thì có <b>phá mất ký tự chưa đọc</b> không?`, `Correct, but it needs memory as long as the array: <b>O(n)</b>, which is not allowed. Writing over the same array: will that <b>destroy unread characters</b>?`], { a: S0, w: 0 });
    push(2, ["Ghi đè không bao giờ vượt chỗ đang đọc", "The writer never passes the reader"], ["Dãy 1 ký tự ghi 1 ô. Dãy 2 ghi 2 ô, dãy 10 ghi 3 ô. Bản nén <b>không dài hơn</b> chính dãy đó, nên <b>an toàn</b>.", "A group of 1 writes 1 cell, a group of 2 writes 2, a group of 10 writes 3. The short form is <b>never longer</b> than the group, so it is <b>safe</b>."], { a: S0, w: 0, r: 0, lines: [0] });
    if (sm) S.forEach((t) => { push(2, [`Đọc ${t.L} ký tự ${t.c}`, `Read ${t.L} × ${t.c}`], [t.e < n ? "Dừng khi gặp ký tự khác." : "Dừng vì hết mảng.", t.e < n ? "Stop at a different character." : "Stop at the end of the array."], { a: t.bf, w: t.w0, r: t.e, s: t.s, lines: [1, 2] }); push(2, t.L > 1 ? [`Ghi ${t.c}, rồi ${[...String(t.L)].join(", ")}`, `Write ${t.c}, then ${[...String(t.L)].join(", ")}`] : [`Ghi ${t.c}, không ghi số`, `Write ${t.c}, no count`], t.L > 1 ? [`Dùng ${t.w - t.w0} ô cho dãy dài ${t.L}${t.L > 9 ? ". Mỗi chữ số <b>một ô riêng</b>" : ""}.`, `${t.w - t.w0} cells for a group of ${t.L}${t.L > 9 ? ". Each digit gets <b>its own cell</b>" : ""}.`] : ["Đứng một mình thì để nguyên.", "A single one stays as it is."], { a: t.af, w: t.w, r: t.e, nw: t.w0, lines: t.L > 1 ? [3, 4] : [3] }); }); else push(2, ["Đọc một dãy, ghi một dãy", "Read a group, write a group"], ["Cứ thế tới hết mảng.", "And so on to the end."], { a: S0, w: 0, lines: [1, 2, 3, 4] });
    end([`Độ dài mới: <b>${num(w)}</b>.`, `The new length: <b>${numE(w)}</b>.`], ["Mỗi ký tự đọc một lần, ghi nhiều nhất một lần: <b>O(n)</b>, thêm O(1) bộ nhớ.", "Each character is read once and written at most once: <b>O(n)</b>, O(1) extra memory."], ["Sửa tại chỗ: <b>con trỏ ghi đi sau con trỏ đọc</b>, và phải chứng minh nó không vượt.", "Working in place: <b>the write pointer follows the read pointer</b>, and prove it never overtakes."], { a: B, w });
    return { answer, steps, n, sm, ws: String(w), answer };
  },

  draw(st, g, { n, sm, ws }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const cw = Math.min(40, (W - 6) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, yy = y + 52; st.a.forEach((c, i) => { const dn = i < st.w, grp = st.s != null && i >= st.s && i < st.r, old = st.r != null && i >= st.w && i < (st.s ?? st.r), nw = st.nw != null && i >= st.nw && i < st.w, fin = st.r == null && st.w && i >= st.w; g.box("c" + i, X(i), yy, cw - 3, 36, { t: c, size: Math.max(11, Math.min(17, cw * 0.62)), bold: true, r: 5, c: grp ? "g1" : dn ? "g2" : old || fin ? "soft" : "g0", fill: nw ? "solid" : old || fin ? "none" : "tint", on: grp, dim: old || fin }); }); if (st.r != null) { const xr = Math.min(X(st.r), W - 18); g.text("rd", Math.max(18, xr), yy - 38, g.t(["đọc", "read"]), { size: 13, bold: true, c: "g1" }); g.text("rt", Math.min(X(st.r), W - 8), yy - 25, "▼", { size: 12, c: "g1" }); const xw = Math.min(X(st.w), W - 18); g.text("wt", Math.min(X(st.w), W - 8), yy + 27, "▲", { size: 12, c: "g2" }); g.text("wr", Math.max(18, xw), yy + 42, g.t(["ghi", "write"]), { size: 13, bold: true, c: "g2" }); } y = yy + 58; }
    if (st.done) ans([ws, ws]);
    g.text("floor", 0, y, "");
  },
};
