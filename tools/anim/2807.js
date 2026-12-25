const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2807, Insert Greatest Common Divisors in Linked List. Splice one node between each pair of neighbours. Remember the next node before linking, then jump straight to it, so a freshly inserted node is never used as a neighbour. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 18, 27, 45, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[18, 6, 10, 3]] },
    ex1: { name: ["Chỉ một nút", "A single node"], input: [[7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(2, 60))];
  },
  code: [
    ["nút = đầu danh sách", "node = head"],
    ["chừng nào nút còn nút kế tiếp:", "while node has a next node:"],
    ["    kế = nút kế tiếp          (nhớ lại trước khi nối)", "    nxt = next node          (remember it before linking)"],
    ["    mới = nút mang ƯCLN(nút, kế),     mới trỏ tới kế,     nút trỏ tới mới", "    new = node with gcd(node, nxt),     new points to nxt,     node points to new"],
    ["    nút = kế          (nhảy qua nút vừa chèn)", "    node = nxt          (jump past the new node)"],
    ["trả về đầu danh sách", "return the head"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7 && A.every((v) => v < 1000), eu = (a, b) => { const q = [[a, b]]; while (b) { [a, b] = [b, a % b]; q.push([a, b]); } return q; }, Z = []; for (let i = 0; i + 1 < n; i++) { const q = eu(A[i], A[i + 1]); Z.push(q.at(-1)[0]); } const answer = []; A.forEach((v, i) => { answer.push(v); if (i + 1 < n) answer.push(Z[i]); });
    push(0, ["Chèn ước chung lớn nhất vào giữa", "Insert the greatest common divisor"], ["Giữa mỗi cặp nút kề nhau, thêm một nút mang <b>ƯCLN</b> của hai nút đó.", "Between every pair of neighbours add a node holding their <b>greatest common divisor</b>."], { k: 0 });
    push(0, n > 1 ? [`Thêm ${num(n - 1)} nút mới`, `${numE(n - 1)} new node${es(n - 1)}`] : ["Không có cặp nào", "There is no pair"], [`Danh sách dài <b>${num(answer.length)}</b> nút.`, `The list now has <b>${numE(answer.length)}</b> node${es(answer.length)}.`], { k: n - 1 });
    push(1, ["Chèn xong rồi đi sang nút kế tiếp?", "Insert, then step to the next node?"], ["Nút kế tiếp giờ là <b>nút vừa chèn</b>: sẽ chèn mãi không dừng.", "The next node is now <b>the one just inserted</b>: we would insert forever."], { k: 0 });
    push(2, ["Nhớ nút kế trước khi nối", "Remember the next node first"], ["Chỉ sửa <b>hai mũi tên</b>, không phải dời nút nào.", "Only <b>two arrows</b> change; no node moves."], { k: 0, at: 0, lines: [0] });
    if (sm) for (let i = 0; i + 1 < n; i++) { const q = eu(A[i], A[i + 1]), t = q.map((e) => `(${e[0]}, ${e[1]})`).join(" → "); push(2, [`ƯCLN(${A[i]}, ${A[i + 1]}) = ${Z[i]}`, `gcd(${A[i]}, ${A[i + 1]}) = ${Z[i]}`], [`Euclid: ${t}.`, `Euclid: ${t}.`], { k: i, at: i, lines: [1, 2] }); push(2, [`Nối ${A[i]} → ${Z[i]} → ${A[i + 1]}`, `Link ${A[i]} → ${Z[i]} → ${A[i + 1]}`], [`Rồi <b>nhảy thẳng</b> tới ${A[i + 1]}.`, `Then <b>jump straight</b> to ${A[i + 1]}.`], { k: i + 1, nw: i, at: i + 1, lines: [3, 4] }); } if (!sm || n < 2) push(2, n > 1 ? ["Làm cho từng cặp", "Do it for every pair"] : ["Không có nút kế tiếp: dừng", "No next node: stop"], n > 1 ? ["Mỗi lần chèn chỉ tốn O(1).", "Each insertion costs O(1)."] : ["Danh sách giữ nguyên.", "The list stays as it is."], { k: 0, lines: [1] });
    end([`Danh sách dài <b>${num(answer.length)}</b> nút.`, `The list has <b>${numE(answer.length)}</b> node${es(answer.length)}.`], ["Mỗi cặp một lần Euclid: <b>O(n log V)</b>.", "One Euclid run per pair: <b>O(n log V)</b>."], ["Chèn vào danh sách liên kết: <b>nhớ nút kế, nối, rồi nhảy qua</b>.", "Inserting into a linked list: <b>remember next, link, jump past</b>."], { k: n - 1, lines: [5] });
    return { answer, steps, A, Z, sm, n, out: num(answer.length), outE: numE(answer.length), one: answer.length === 1 };
  },

  draw(st, g, { A, Z, sm, n, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const u = Math.min(68, (W - 10) / n), b = Math.min(38, u * 0.6), X = (i) => W / 2 + (i + 0.5 - n / 2) * u, y1 = y + 20, y2 = y1 + 66; A.forEach((v, i) => g.box("n" + i, X(i), y2, b, b, { t: String(v), size: 15, bold: true, r: 8, ...look(st.at === i ? "g1!" : st.at != null && i === st.at + 1 && st.nw == null ? "g0!" : st.done ? "g2" : "") })); for (let i = 0; i + 1 < n; i++) { const mx = (X(i) + X(i + 1)) / 2, c = st.nw === i ? "g2" : "soft", w = st.nw === i ? 2.8 : 2; if (i < st.k) { g.box("z" + i, mx, y1, b, b - 6, { t: String(Z[i]), size: 14, bold: true, r: 8, ...look(st.nw === i ? "g2!" : "g2") }); g.line("u" + i, X(i) + 4, y2 - b / 2 - 2, mx - 7, y1 + b / 2 - 1, { c, w, arrow: true }); g.line("d" + i, mx + 7, y1 + b / 2 - 1, X(i + 1) - 4, y2 - b / 2 - 2, { c, w, arrow: true }); } else g.line("e" + i, X(i) + b / 2 + 1, y2, X(i + 1) - b / 2 - 1, y2, { c: "soft", w: 2, arrow: true }); } y = y2 + b / 2 + 14; if (st.at != null) note("nn", ["cam: nút hiện tại; xanh: nút kế đã nhớ", "orange: current node; blue: remembered next"], { size: 12.5 }); }
    if (st.done) ans([`${out} nút`, `${outE} node${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
