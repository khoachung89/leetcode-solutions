const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3217, Delete Nodes From Linked List Present in Array. Put the banned values in a set, start from a dummy node before the head and always look at the next node. If its value is banned, link past it and look again without moving. Viewers play, pause, step or scrub, switch language, change speed and try random a short list and a few banned values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 7], [5, 1, 2, 7, 4, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], [1, 2, 3, 4, 5]] },
    ex1: { name: ["Không nút nào bị xoá", "No node is removed"], input: [[5], [1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 3), () => r(1, 6)); const h = arr(r(3, 7), () => r(1, 7)); if (h.every((v) => a.includes(v))) h[r(0, h.length - 1)] = 8; return [[...new Set(a)], h];
  },
  code: [
    ["đưa các giá trị cần xoá vào một tập hợp", "put the values to remove into a set"],
    ["đặt một nút giả trước đầu danh sách,     trước = nút giả", "put a dummy node before the head,     prev = dummy"],
    ["khi sau nút trước vẫn còn nút:", "while there is a node after prev:"],
    ["    giá trị của nó có trong tập:   nối trước sang nút kế sau nữa", "    its value is in the set:   link prev to the one after it"],
    ["    không có:   trước = nút đó", "    otherwise:   prev = that node"],
    ["trả về nút đứng sau nút giả", "return the node after the dummy"],
  ],

  record([A, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = new Set(A), n = L.length, sm = n <= 7 && A.length <= 7, answer = L.filter((v) => !S.has(v)), dead = [], T = []; let p = -1; for (let i = 0; i < n; i++) { const rm = S.has(L[i]); const o = { p, i, rm, X: [...dead] }; if (rm) { if (sm) { dead.push(i); o.X = [...dead]; } } else p = i; if (sm) T.push(o); }
    push(0, ["Xoá các nút có giá trị bị cấm", "Remove the nodes with banned values"], ["Xoá mọi nút có giá trị <b>nằm trong mảng</b>, giữ nguyên thứ tự các nút khác.", "Remove every node whose value <b>is in the array</b>; the others keep their order."], {});
    push(0, [`Còn lại ${num(answer.length)} nút`, `${numE(answer.length)} node${es(answer.length)} stay`], ["Các nút bị xoá được nối vòng qua.", "Removed nodes are linked past."], { X: sm ? [...dead] : [] });
    push(1, ["Mỗi nút lại dò cả mảng?", "Search the whole array for each node?"], ["Tốn <b>O(n · m)</b>, tới 10 tỉ phép so sánh.", "That is <b>O(n · m)</b>, up to 10 billion comparisons."], {});
    push(2, ["Dùng tập hợp và một nút giả", "Use a set and a dummy node"], ["Tập hợp tra trong <b>O(1)</b>. Nhờ nút giả, xoá nút đầu <b>cũng như xoá nút khác</b>.", "A set answers in <b>O(1)</b>. With the dummy, removing the head <b>is like any other</b>."], { p: -1, X: [], lines: [0, 1] });
    T.forEach((t) => push(2, t.rm ? [`${L[t.i]} có trong tập: nối vòng qua`, `${L[t.i]} is in the set: link past it`] : [`${L[t.i]} không có trong tập: giữ`, `${L[t.i]} is not in the set: keep it`], t.rm ? ["Nút trước <b>đứng yên</b>, vì nút kế tiếp cũng cần xét.", "prev <b>stays put</b>, since the next node must be checked too."] : ["Nút trước <b>tiến lên</b> nút này.", "prev <b>moves on</b> to this node."], { ...t, lines: [2, t.rm ? 3 : 4] })); if (!sm) push(2, ["Đi một lượt qua danh sách", "One walk along the list"], ["Mỗi nút tra tập hợp một lần.", "One lookup per node."], { lines: [2, 3, 4] });
    end([sm ? `Còn lại: <b>${answer.join(" → ")}</b>.` : `Còn lại <b>${num(answer.length)}</b> nút.`, sm ? `What stays: <b>${answer.join(" → ")}</b>.` : `<b>${numE(answer.length)}</b> nodes stay.`], ["Dựng tập rồi đi một lượt: <b>O(n + m)</b>.", "Build the set, then one walk: <b>O(n + m)</b>."], ["Có thể phải xoá nút đầu? Hãy đặt một <b>nút giả</b> phía trước.", "Might the head be removed? Put a <b>dummy node</b> in front."], { X: sm ? [...dead] : [], lines: [5] });
    return { answer, steps, A, L, n, sm };
  },

  draw(st, g, { A, L, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const u = Math.min(56, (W - 14) / (n + 1)), b = Math.min(38, u - 12), X = (i) => W / 2 + (i + 1 - n / 2) * u, X0 = new Set(st.X || []), dm = st.p != null; note("sn", ["cần xoá:", "to remove:"], { size: 13 }); chips("s", A, (v) => (st.rm != null && L[st.i] === v ? "red!" : "red"), { min: 30 }); y += 40; const yy = y + b / 2; if (dm) g.box("d", X(-1), yy, b, b, { t: "●", size: 13, r: 8, ...look("soft" + (st.p === -1 ? "!" : "~")) }); L.forEach((v, i) => g.box("n" + i, X(i), yy, b, b, { t: v, size: 17, bold: true, r: 8, ...look(X0.has(i) ? (i === st.i ? "red!" : "red-") : i === st.i ? "g2!" : st.done ? "g2" : "g0") })); let last = dm ? -1 : null; for (let i = 0; i < n; i++) { if (X0.has(i)) { continue; } if (last != null) { const k = i - last; if (k === 1) g.line("e" + i, X(last) + b / 2 + 1, yy, X(i) - b / 2 - 1, yy, { c: "g0", w: 2.2, arrow: true }); else g.line("e" + i, X(last) + 6, yy - b / 2 - 1, X(i) - 6, yy - b / 2 - 1, { c: "g1", w: 2.4, arrow: true, bend: 12 + 4 * k, layer: 2 }); } last = i; } y = yy + b / 2 + 6; if (dm) { g.text("pt", X(st.p), y + 10, ["trước", "prev"], { size: 13, bold: true, c: "g1" }); y += 24; } }
    if (st.done) ans([`còn ${answer.length} nút`, `${answer.length} node${answer.length === 1 ? "" : "s"} left`]);
    g.text("floor", 0, y, "");
  },
};
