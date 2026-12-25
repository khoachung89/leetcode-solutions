const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 823, Binary Trees With Factors. A tree is a root plus a left tree and a right tree whose roots multiply to it. Children are always smaller, so go through the numbers in increasing order and multiply counts already known. Viewers play, pause, step or scrub, switch language, change speed and try random up to seven numbers with many products among them.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 2, 6, 3, 4, 18]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 5, 10]] },
    ex1: { name: ["Không số nào là tích", "No number is a product"], input: [[3, 5, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = [2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 18, 20, 24, 36], s = new Set(), n = r(1, 7); while (s.size < n) s.add(p[r(0, p.length - 1)]); return [[...s]];
  },
  code: [
    ["xếp các số tăng dần", "sort the numbers ascending"],
    ["với từng số v:", "for each number v:"],
    ["    cây[v] = 1     (cây chỉ có một nút)", "    trees[v] = 1     (a tree of one node)"],
    ["    với từng a < v mà v chia hết cho a:", "    for each a < v that divides v:"],
    ["        b = v / a có trong mảng:     cây[v] += cây[a] × cây[b]", "        b = v / a is in the array:     trees[v] += trees[a] × trees[b]"],
    ["trả về tổng, lấy dư cho 10⁹ + 7", "return the sum, modulo 10⁹ + 7"],
  ],

  record([A0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007n, A = [...A0].sort((a, b) => a - b), n = A.length, T = new Map(), U = new Map(), S = [], sm = n <= 8 && A[n - 1] < 1000; let sum = 0n, su = 0n; A.forEach((v, i) => { let t = 1n, u = 1n; const q = []; for (let j = 0; j < i; j++) { const a = A[j]; if (v % a === 0 && T.has(v / a)) { const b = v / a, x = T.get(a) * T.get(b); t += x; if (a <= b) u += U.get(a) * U.get(b); if (sm) q.push([a, b, Number(x)]); } } t %= MD; T.set(v, t); U.set(v, u); sum += t; su += u; if (sm) S.push({ i, v, q, t: Number(t), sum: Number(sum) }); }); const answer = Number(sum % MD), W9 = A.map((v) => Number(T.get(v))), sn = Number(su % MD), cs = S.reduce((a, s) => Math.max(a, s.q.length + 1), 1), big = sum >= MD;
    push(0, ["Đếm cây có cha bằng tích hai con", "Count trees whose parents are products"], [`Có các số ${sm ? `<b>${A.join(", ")}</b>` : "khác nhau"}, mỗi số dùng bao nhiêu lần cũng được. Nút nào có con thì có <b>đúng hai con</b> và bằng <b>tích của chúng</b>. Có bao nhiêu cây?`, `Given ${sm ? `<b>${A.join(", ")}</b>` : "distinct numbers"}, each usable any number of times. A node with children has <b>exactly two</b> and equals <b>their product</b>. How many trees are there?`], { k: 0 });
    push(0, [`Có ${num(answer)} cây`, `${numE(answer)} tree${es(answer)}`], big ? ["Kết quả đã lấy dư cho 1.000.000.007.", "Taken modulo 1,000,000,007."] : ["Hàng dưới của bảng là số cây có gốc là từng số.", "The lower row counts the trees with each number as the root."], { k: n });
    push(1, ["Đếm mỗi cặp con một lần?", "Count each pair of children once?"], sum !== su ? [`Chỉ xét con nhỏ bên trái thì ra ${num(sn)}. Nhưng con trái 2, con phải 3 <b>khác với</b> con trái 3, con phải 2. Còn vẽ ra từng cây thì số cây tăng quá nhanh.`, `With the smaller child always on the left you get ${numE(sn)}. But left 2, right 3 <b>differs from</b> left 3, right 2. And drawing each tree is hopeless, the count explodes.`] : ["Ở đây không ảnh hưởng, nhưng con trái 2, con phải 3 <b>khác với</b> con trái 3, con phải 2. Còn vẽ ra từng cây thì số cây tăng quá nhanh.", "No harm here, but left 2, right 3 <b>differs from</b> left 3, right 2. And drawing each tree is hopeless, the count explodes."], { k: 0 });
    push(2, ["Chọn gốc rồi chọn hai cây con", "Pick the root, then the two subtrees"], ["Gốc v với hai con a và b, a × b = v. Cây trái chọn tùy ý, cây phải chọn tùy ý, nên có <b>cây[a] × cây[b]</b> cách. Con luôn <b>nhỏ hơn cha</b>, vậy đi từ số nhỏ lên là đủ.", "A root v with children a and b, a × b = v. The left tree is free, the right tree is free: <b>trees[a] × trees[b]</b> ways. Children are <b>smaller than the parent</b>, so go from small to large."], { k: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Gốc ${t.v}: ${num(t.t)} cây`, `Root ${t.v}: ${numE(t.t)} tree${es(t.t)}`], t.q.length ? [`1 + ${t.q.map((x) => x[2]).join(" + ")} = <b>${t.t}</b>. Mỗi hình là một cách chọn hai con.`, `1 + ${t.q.map((x) => x[2]).join(" + ")} = <b>${t.t}</b>. Each picture is one choice of children.`] : ["Không tách được thành tích của hai số trong mảng, chỉ có cây một nút.", "It is no product of two given numbers, just the single node."], { k: t.i + 1, cur: t.i, v: t.v, q: t.q, lines: t.q.length ? [1, 2, 3, 4] : [1, 2] })); else push(2, ["Từ số nhỏ lên số lớn", "From small to large"], [`${num(n)} số.`, `${numE(n)} numbers.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Tổng: <b>${num(answer)}</b> cây.`, `In total <b>${numE(answer)}</b> tree${es(answer)}.`], ["Mỗi số thử mọi số nhỏ hơn làm con trái: <b>O(n²)</b>.", "Each number tries all smaller ones as left child: <b>O(n²)</b>."], ["Đếm cấu trúc lồng nhau: <b>cố định gốc</b>, các phần bên dưới độc lập thì <b>nhân số cách lại</b>.", "To count nested structures, <b>fix the root</b>; independent parts below <b>multiply</b>."], { k: n });
    return { answer, steps, A: sm ? A : [], W9: sm ? W9 : [], cs, sm, answer };
  },

  draw(st, g, { A, W9, cs, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { table("t", [A.map(String), W9.map((v, i) => (i < st.k ? String(v) : ""))], (v, r, i) => (st.cur === i ? "g1!" : st.q && st.q.some((x) => x[0] === A[i]) ? "g0" : r && i < st.k ? "g2" : ""), { side: [["số", "value"], ["số cây", "trees"]], sw: 54, max: 44, h: 28 }); y += 12; const cw = 74, per = Math.max(1, Math.min(cs, Math.floor((W - 8) / cw))), rows = Math.ceil(cs / per), y0 = y; if (st.v) { const it = [null, ...st.q]; it.forEach((x, i) => { const a = Math.floor(i / per), m = Math.min(per, it.length - a * per), cx = W / 2 + ((i % per) - (m - 1) / 2) * cw, cy = y0 + 18 + a * 98; if (x) [[x[0], -17, "g0"], [x[1], 17, "g3"]].forEach(([v, dx, c], k) => { g.line("l" + i + "_" + k, cx, cy, cx + dx, cy + 38, { c: "soft", w: 2 }); g.box("c" + i + "_" + k, cx + dx, cy + 38, 28, 28, { t: String(v), size: 13.5, bold: true, r: 14, c, fill: "tint" }); }); g.box("r" + i, cx, cy, 30, 30, { t: String(st.v), size: 14, bold: true, r: 15, c: "g1", fill: "tint" }); g.text("w" + i, cx, cy + 64, x ? `${W9[A.indexOf(x[0])]} × ${W9[A.indexOf(x[1])]} = ${x[2]}` : "1", { size: 13, bold: true, c: "g2" }); }); } else g.text("no", W / 2, y0 + 40, ["cây[v] = 1 + tổng của cây[a] × cây[b]", "trees[v] = 1 + sum of trees[a] × trees[b]"], { size: 13, c: "soft" }); y = y0 + rows * 98 + 2; }
    if (st.done) ans([`${answer} cây`, `${answer} tree${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
