const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2570, Merge Two 2D Arrays by Summing Values. Both lists are already sorted by id, so walk them with two pointers like the merge step of merge sort: take the smaller id, and when the ids are equal add the values and move both. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of sorted lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [2, 3], [4, 5]], [[1, 4], [3, 2], [4, 1]]] },
    ex1: { name: ["Không có id chung", "No shared id"], input: [[[2, 4], [3, 6], [5, 5]], [[1, 3], [4, 3]]] },
    ex2: { name: ["Một danh sách hết sớm", "One list runs out early"], input: [[[1, 5]], [[1, 2], [3, 7], [6, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = () => { let id = 0; return arr(r(2, 4), () => [(id += r(1, 3)), r(1, 9)]); }; return [L(), L()];
  },
  code: [
    "while i < len(A) or j < len(B):",
    "    if j == len(B) or (i < len(A) and A[i][0] < B[j][0]):",
    "        result.append(A[i]);  i += 1",
    "    elif i == len(A) or B[j][0] < A[i][0]:",
    "        result.append(B[j]);  j += 1",
    "    else:",
    "        result.append([A[i][0], A[i][1] + B[j][1]])",
    "        i += 1;  j += 1",
    "return result",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], S = []; let i = 0, j = 0; while (i < A.length || j < B.length) { const a = A[i], b = B[j], q = { i, j, a, b }; if (!b || (a && a[0] < b[0])) { q.k = 0; answer.push([...a]); i++; } else if (!a || b[0] < a[0]) { q.k = 1; answer.push([...b]); j++; } else { q.k = 2; answer.push([a[0], a[1] + b[1]]); i++; j++; } q.ni = i; q.nj = j; q.r = answer.length; S.push(q); }
    const M = {}; for (const [d, v] of [...A, ...B]) M[d] = (M[d] || 0) + v; if (JSON.stringify(Object.keys(M).map((d) => [+d, M[d]])) !== JSON.stringify(answer)) throw new Error("recorded run differs from adding up in a map");
    const tot = A.length + B.length, dup = tot - answer.length, big = tot > 14;
    push(0, ["Gộp hai danh sách theo id", "Merge two lists by id"], ["Mỗi cột là một cặp: <b>id</b> ở trên, giá trị ở dưới. Hai danh sách đều xếp tăng theo id. id có ở cả hai thì <b>cộng giá trị</b>.", "Each column is a pair: the <b>id</b> on top, its value below. Both lists are sorted by id. If an id is in both, <b>add the values</b>."], { i: 0, j: 0, r: 0 });
    push(0, [`Kết quả có ${answer.length} id`, `The result has ${answer.length} id${es(answer.length)}`], [dup ? `${dup} id có ở cả hai danh sách nên được cộng lại.` : "Không id nào trùng, nên không phải cộng gì.", dup ? `${dup} id${es(dup)} ${dup === 1 ? "is" : "are"} in both lists, so the values are added.` : "No id is shared, so nothing is added."], { i: 0, j: 0, r: answer.length });
    push(1, ["Nối lại rồi sắp xếp?", "Join them and sort?"], dup ? [`Nối lại được ${tot} cặp, trong khi đáp án chỉ có <b>${answer.length}</b>: id trùng vẫn nằm hai lần. Và còn tốn công sắp xếp thứ vốn <b>đã có thứ tự</b>.`, `Joining gives ${tot} pairs, but the answer has only <b>${answer.length}</b>: shared ids still appear twice. It also sorts things that were <b>already in order</b>.`] : [`Ở đây được đúng ${tot} cặp, vì không có id trùng. Nhưng như vậy là sắp xếp lại thứ vốn <b>đã có thứ tự</b>.`, `Here it gives the right ${tot} pairs, as no id is shared. But it sorts things that were <b>already in order</b>.`], { i: 0, j: 0, r: 0 });
    push(1, ["Chỉ cần so hai cặp đứng đầu", "Just compare the two front pairs"], ["id nhỏ nhất còn lại luôn đứng đầu một trong hai danh sách. Lấy nó; nếu hai đầu <b>bằng nhau</b> thì gộp lại và tiến cả hai.", "The smallest id left is always at the front of one list. Take it; if both fronts are <b>equal</b>, combine them and move on in both."], { i: 0, j: 0, r: 0, fr: 1 });
    if (big) push(2, ["Trộn hết hai danh sách", "Merge both lists to the end"], [`${tot} cặp.`, `${tot} pairs.`], { i: 0, j: 0, r: 0, lines: [0, 1, 2, 3, 4, 5, 6, 7] });
    else { push(2, ["Hai con trỏ ở đầu hai danh sách", "Both pointers start at the front"], ["Kết quả còn trống.", "The result is empty."], { i: 0, j: 0, r: 0, fr: 1, lines: [0] });
    S.forEach((q) => { const [a, b] = [q.a, q.b], w = q.k ? b : a; push(2, q.k === 2 ? [`id ${a[0]} có ở cả hai: cộng lại`, `id ${a[0]} is in both: add`] : !a || !b ? [`Danh sách ${a ? 2 : 1} đã hết: lấy id ${w[0]}`, `List ${a ? 2 : 1} is used up: take id ${w[0]}`] : [`${Math.min(a[0], b[0])} < ${Math.max(a[0], b[0])}: lấy từ danh sách ${q.k + 1}`, `${Math.min(a[0], b[0])} < ${Math.max(a[0], b[0])}: take from list ${q.k + 1}`], q.k === 2 ? [`${a[1]} + ${b[1]} = <b>${a[1] + b[1]}</b>. Tiến <b>cả hai</b> con trỏ.`, `${a[1]} + ${b[1]} = <b>${a[1] + b[1]}</b>. Move <b>both</b> pointers.`] : !a || !b ? ["Không còn gì để so, chép thẳng sang.", "Nothing left to compare with, so copy it over."] : [`id ${w[0]} không có ở danh sách kia, giữ nguyên giá trị ${w[1]}.`, `id ${w[0]} is not in the other list, so its value stays ${w[1]}.`], { i: q.i, j: q.j, r: q.r, k: q.k, lines: q.k === 2 ? [5, 6, 7] : q.k ? [3, 4] : [1, 2] }); }); }
    end([`Đã gộp thành <b>${answer.length}</b> cặp, xếp theo id.`, `Merged into <b>${answer.length}</b> pair${es(answer.length)}, sorted by id.`], ["Mỗi cặp lấy ra một lần: <b>O(n + m)</b>, không cần sắp xếp.", "Each pair is taken once: <b>O(n + m)</b>, with no sorting."], ["Hai danh sách <b>đã có thứ tự</b>? Nghĩ tới hai con trỏ và bước trộn, như bài 0021 và 0088.", "Two lists <b>already in order</b>? Think of two pointers and merging, as in problems 0021 and 0088."], { i: A.length, j: B.length, r: answer.length, lines: [8] });
    return { answer, steps, A, B, big };
  },

  draw(st, g, { A, B, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (big) note("b", ["(danh sách dài quá, không vẽ)", "(the lists are too long to draw)"]); else {
      const m = Math.max(A.length, B.length, answer.length), sd = ["id", ["giá trị", "value"]], mx = Math.min(46, (W - 70) / m);
      const show = (k, L, p, on, name) => { note("n" + k, name, { size: 13.5 }); table(k, [L.map((q) => String(q[0])), L.map((q) => String(q[1]))], (v, i, c) => (c < p ? "line-" : c === p && (on || st.fr) ? (on ? "g1#" : "g1") : i ? "line" : "g0"), { side: sd, sw: 54, h: 32, max: mx }); y += 4; };
      show("a", A, st.i, st.k === 0 || st.k === 2, ["danh sách 1", "list 1"]);
      show("b", B, st.j, st.k === 1 || st.k === 2, ["danh sách 2", "list 2"]);
      note("nr", ["kết quả", "result"], { size: 13.5, bold: true, c: "g2" });
      table("r", [0, 1].map((e) => answer.map((q, c) => (c < st.r ? String(q[e]) : ""))), (v, i, c) => (c >= st.r ? "line-" : c === st.r - 1 && st.k !== undefined ? "g2#" : "g2"), { side: sd, sw: 54, h: 32, max: mx });
    }
    if (st.done) ans([`${answer.length} cặp`, `${answer.length} pair${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
