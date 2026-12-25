const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4066, Maximum Equal Adjacent Pairs After at Most One Replacement. Replace every copy of one value by another to get as many equal neighbours as possible. Equal pairs always survive, so the best move is the unordered pair of values that sit side by side most often. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 1, 1, 2, 3, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2]] },
    ex1: { name: ["Đổi hết", "Everything equal"], input: [[1, 2, 1, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 4))];
  },
  code: [
    ["sẵn = 0, đếm = {}", "base = 0, count = {}"],
    ["với mỗi hai số kề nhau (a, b):", "for each neighbouring pair (a, b):"],
    ["    a = b: sẵn += 1", "    a = b: base += 1"],
    ["    a ≠ b: đếm[{a, b}] += 1", "    a ≠ b: count[{a, b}] += 1"],
    ["return sẵn + số lớn nhất trong đếm", "return base + the largest count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(), log = []; let base = 0; for (let i = 0; i + 1 < n; i++) { const a = A[i], b = A[i + 1], k = Math.min(a, b) + "," + Math.max(a, b); if (a === b) base++; else C.set(k, (C.get(k) || 0) + 1); if (n < 40) log.push({ i, base, k, C: [...C] }); }
    let top = 0, key = null; C.forEach((v, k) => { if (v > top) { top = v; key = k; } }); const answer = base + top, [x, y] = key ? key.split(",").map(Number) : [A[0], A[0]], B = A.map((v) => (v === y ? x : v));
    push(0, ["Đổi một giá trị thành giá trị khác", "Turn one value into another"], ["Được chọn <b>một lần</b>: mọi số x trong mảng thành y. Muốn có nhiều <b>cặp kề nhau bằng nhau</b> nhất.", "You may choose <b>once</b>: every x in the array becomes y. We want the most <b>equal neighbouring pairs</b>."], { v: A });
    push(0, ["Được nhiều nhất mấy cặp?", "How many equal pairs at most?"], key ? [`Đổi ${num(y)} thành ${num(x)} thì có <b>${num(answer)}</b> cặp.`, `Turning ${numE(y)} into ${numE(x)} gives <b>${numE(answer)}</b> pair${es(answer)}.`] : [`Không cần đổi gì: <b>${num(answer)}</b> cặp.`, `Nothing to change: <b>${numE(answer)}</b> pair${es(answer)}.`], { v: B, was: true });
    push(1, ["Thử mọi cặp x, y rồi đếm lại?", "Try every x, y and recount?"], ["Có tới 100.000 giá trị khác nhau: <b>hàng tỉ</b> cách đổi, mỗi cách lại đếm cả mảng.", "With up to 100,000 different values there are <b>billions</b> of choices, each needing a full recount."], { v: A });
    push(1, ["Đổi có làm mất cặp nào không?", "Can a change break a pair?"], ["Không bao giờ. Hai số kề nhau đang bằng nhau thì <b>cùng đổi hoặc cùng giữ</b>.", "Never. Two equal neighbours <b>change together or stay together</b>."], { v: A, eq: true });
    push(2, ["Đổi x thành y sửa được cặp nào?", "Which pairs does x → y fix?"], ["Chỉ những chỗ x và y <b>đứng cạnh nhau</b>, theo thứ tự nào cũng được. Vậy đếm mỗi bộ đôi đứng cạnh nhau mấy lần.", "Only places where x and y <b>stand side by side</b>, in either order. So count how often each duo is adjacent."], { v: A, lines: [0] });
    log.slice(0, 20).forEach((l) => { const a = A[l.i], b = A[l.i + 1]; push(2, a === b ? [`${a} và ${b}: đã bằng nhau`, `${a} and ${b}: already equal`] : [`${a} và ${b}: thêm vào bộ đôi {${l.k.replace(",", ", ")}}`, `${a} and ${b}: add to the duo {${l.k.replace(",", ", ")}}`], a === b ? [`Cặp này luôn được tính. Sẵn có: <b>${l.base}</b>.`, `This pair always counts. Base: <b>${l.base}</b>.`] : [`Bộ đôi này đã đứng cạnh nhau <b>${l.C.find((q) => q[0] === l.k)[1]}</b> lần.`, `This duo has been adjacent <b>${l.C.find((q) => q[0] === l.k)[1]}</b> time${es(l.C.find((q) => q[0] === l.k)[1])}.`], { v: A, l, lines: [1, a === b ? 2 : 3] }); });
    end([`${base} cặp có sẵn + ${top} = <b>${num(answer)}</b>.`, `${base} already equal + ${top} = <b>${numE(answer)}</b>.`], ["Một lượt đi qua với bảng băm: <b>O(n)</b>.", "One pass with a hash map: <b>O(n)</b>."], ["Hãy xét thao tác <b>tác động gì lên từng cặp</b>, thay vì dựng lại cả mảng.", "Look at <b>what the operation does to each pair</b> instead of rebuilding the array."], { v: B, was: true, l: n < 40 ? { ...log.at(-1), i: -1, best: key } : undefined, lines: [4] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kinds = [...new Set(A)], hue = (v) => "g" + kinds.indexOf(v) % 5, l = st.l, top = 34, n = A.length; y = top; const c = cells("a", st.v, (v, i) => hue(v) + (l && l.i >= 0 && (i === l.i || i === l.i + 1) ? "!" : ""), { idx: false });
    for (let i = 0; i + 1 < n; i++) { const eq = st.v[i] === st.v[i + 1], cur = l && l.i === i; if ((eq && (st.was || st.eq || (l && i <= l.i))) || cur) g.line("p" + i, c.X(i), top, c.X(i + 1), top, { bend: 11, c: eq ? "g2" : "red", w: cur ? 4 : 2.5 }); }
    if (st.was) note("wn", ["cung xanh: cặp bằng nhau sau khi đổi", "green arcs: equal pairs after the change"]);
    if (l) { chips("b", [[`sẵn có ${l.base}`, `already equal ${l.base}`]], () => "g2"); note("cn", ["số lần đứng cạnh nhau của mỗi bộ đôi", "how often each duo is adjacent"]); if (l.C.length) chips("c", l.C.map(([k, v]) => `{${k.replace(",", ", ")}}: ${v}`), (v, i) => (l.C[i][0] === l.best ? "g2!" : l.i >= 0 && l.C[i][0] === l.k && A[l.i] !== A[l.i + 1] ? "red!" : ""), { size: 14 }); else chips("c", [["trống", "empty"]], () => "-"); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
