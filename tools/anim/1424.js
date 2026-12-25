const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1424, Diagonal Traverse II. Cells on one diagonal share the same row + column. Drop each value into the bucket with that number, taking the rows from the bottom up, and every bucket fills in reading order by itself. Viewers play, pause, step or scrub, switch language, change speed and try random uneven rows of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3], [4, 5], [6], [7, 8, 9, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
    ex1: { name: ["Chỉ một hàng", "Just one row"], input: [[[1, 2, 3, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let v = 1; return [arr(r(1, 5), () => arr(r(1, 4), () => v++))];
  },
  code: [
    ["xô[0], xô[1], … = rỗng", "bucket[0], bucket[1], … = empty"],
    ["với mỗi hàng i,     từ dưới lên:", "for each row i,     from the bottom up:"],
    ["    với mỗi số ở cột j:     bỏ vào xô[i + j]", "    for the number in each column j:     drop it into bucket[i + j]"],
    ["trả về các xô nối lại theo thứ tự", "return the buckets joined in order"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, B = [], T = []; for (let i = m - 1; i >= 0; i--) A[i].forEach((v, j) => { while (B.length <= i + j) B.push([]); B[i + j].push([i, j]); }); const answer = B.flat().map(([i, j]) => A[i][j]), w = Math.max(...A.map((x) => x.length)), K = answer.length, box = m * w, dg = m + w - 1, sm = m <= 5 && w <= 5 && Math.max(...answer) <= 99, mx = Math.max(...B.map((b) => b.length)), txt = K <= 16 ? answer.join(", ") : "", two = B.find((b) => b.length > 1);
    push(0, ["Đọc theo đường chéo", "Read along the diagonals"], ["Các hàng dài ngắn khác nhau. Đọc từng <b>đường chéo ngược</b>, bắt đầu từ góc trên trái; mỗi đường đọc từ <b>dưới lên</b>.", "Rows may differ in length. Read each <b>anti-diagonal</b>, starting at the top left corner; each one goes <b>from the bottom up</b>."], { cl: 1 });
    push(0, ["Thứ tự cần tìm", "The order we want"], [txt ? `<b>${txt}</b>` : `Đủ ${num(K)} số.`, txt ? `<b>${txt}</b>` : `All ${numE(K)} numbers.`], { cl: 1, or: 1 });
    push(1, ["Dò từng đường chéo?", "Walk every diagonal?"], [box > K ? `Phải ghé cả những ô <b>không có</b>: khung ${m} × ${w} có ${num(box)} ô mà chỉ ${num(K)} ô có số. Một hàng dài 100.000 thì phí vô cùng.` : "Ở đây ô nào cũng có số. Nhưng khi có một hàng dài 100.000 còn các hàng khác ngắn, sẽ phải ghé vô số ô <b>không có</b>.", box > K ? `That visits cells that <b>do not exist</b>: the ${m} × ${w} frame has ${numE(box)} cells but only ${numE(K)} hold a number. With one row of 100,000 this is hugely wasteful.` : "Here every cell holds a number. But with one row of 100,000 and the rest short, most visited cells <b>do not exist</b>."], { hole: 1 });
    push(2, ["Cùng đường chéo thì cùng hàng + cột", "Same diagonal, same row + column"], [`Bỏ mỗi số vào <b>xô số hàng + cột</b>.${sm && two ? ` Ví dụ ${two.map(([i, j]) => A[i][j]).join(", ")} đều vào xô ${two[0][0] + two[0][1]}.` : ""} Đi các hàng <b>từ dưới lên</b> thì trong xô tự đúng thứ tự.`, `Drop each number into the <b>bucket row + column</b>.${sm && two ? ` For example ${two.map(([i, j]) => A[i][j]).join(", ")} all go into bucket ${two[0][0] + two[0][1]}.` : ""} Taking rows <b>from the bottom up</b> puts each bucket in order.`], { cl: 1, k: m, lines: [0] });
    if (sm) for (let i = m - 1; i >= 0; i--) push(2, [`Hàng ${i}: vào xô ${A[i].map((_, j) => i + j).join(", ")}`, `Row ${i}: into bucket${es(A[i].length)} ${A[i].map((_, j) => i + j).join(", ")}`], [A[i].slice(0, 3).map((v, j) => `${v}: ${i} + ${j} = ${i + j}`).join("; ") + (A[i].length > 3 ? "; …" : "."), A[i].slice(0, 3).map((v, j) => `${v}: ${i} + ${j} = ${i + j}`).join("; ") + (A[i].length > 3 ? "; …" : ".")], { cl: 1, k: i, r: i, lines: [1, 2] }); else push(2, ["Chỉ chạm vào ô có thật", "Touch only real cells"], ["Mỗi số vào đúng một xô.", "Each number goes into one bucket."], { lines: [1, 2] });
    push(2, ["Đọc các xô theo thứ tự", "Read the buckets in order"], ["Xô 0, rồi xô 1, xô 2, …; mỗi xô đọc từ trên xuống.", "Bucket 0, then 1, then 2, …; each from top to bottom."], { cl: 1, k: 0, rd: 1, lines: [3] });
    end([txt ? `<b>${txt}</b>` : `Đủ ${num(K)} số.`, txt ? `<b>${txt}</b>` : `All ${numE(K)} numbers.`], ["Mỗi số có thật chạm một lần: <b>O(N)</b>.", "Each real number is touched once: <b>O(N)</b>."], ["Tìm <b>con số chung</b> của các ô cùng nhóm (hàng + cột, hàng − cột) rồi gom theo nó.", "Find the <b>number shared</b> by cells of a group (row + column, row − column) and gather by it."], { cl: 1, k: 0, rd: 1, lines: [3] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], m, w, mx, sm, txt: txt && txt.length <= 34 ? txt : "✓", answer };
  },

  draw(st, g, { A, B, m, w, mx, sm, txt }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const CL = ["g0", "g1", "g2", "g3", "g4", "g0", "g1", "g2", "g3"], u = Math.min(42, (W - 60) / w), h = 34, x0 = W / 2 - (w * u) / 2, X = (j) => x0 + (j + 0.5) * u, y0 = y + 16, Y = (i) => y0 + (i + 0.5) * h; for (let i = 0; i < m; i++) for (let j = 0; j < w; j++) { const has = j < A[i].length; if (!has) { if (st.hole) g.box("h" + i + "_" + j, X(j), Y(i), u - 7, h - 7, { t: "✗", size: 13, r: 6, c: "red", fill: "pane", dash: true }); continue; } const dn = st.k != null && i > st.k && st.r != null, cur = st.r === i; g.box("a" + i + "_" + j, X(j), Y(i), u - 7, h - 7, { t: String(A[i][j]), size: 15, bold: true, r: 6, c: st.cl ? CL[i + j] : "g0", fill: "tint", dim: dn, on: cur });} if (st.or) B.forEach((b, d) => { if (b.length < 2) return; const [p, q] = [b[0], b[b.length - 1]], dx = u, dy = -h; g.line("dg" + d, X(p[1]) - dx * 0.55, Y(p[0]) - dy * 0.55, X(q[1]) + dx * 0.55, Y(q[0]) + dy * 0.55, { c: CL[d], w: 3, arrow: true }); }); y = y0 + m * h + 8; if (st.k != null && (st.r != null || st.rd)) { const D = B.length, v = Math.min(44, (W - 14) / D), xb = W / 2 - (D * v) / 2, hh = 27; B.forEach((b, d) => { g.text("bl" + d, xb + (d + 0.5) * v, y + 8, String(d), { size: 14, bold: true, c: CL[d] }); g.line("bb" + d, xb + d * v + 4, y + 18, xb + (d + 1) * v - 4, y + 18, { c: CL[d], w: 2.4 }); b.forEach(([i, j], p) => { if (i >= st.k) g.box("b" + i + "_" + j, xb + (d + 0.5) * v, y + 34 + p * hh, v - 7, hh - 4, { t: String(A[i][j]), size: 14, bold: true, r: 6, c: CL[d], fill: "tint", on: st.r === i }); }); }); y += 24 + mx * hh + 4; } }
    if (st.done) ans(txt);
    g.text("floor", 0, y, "");
  },
};
