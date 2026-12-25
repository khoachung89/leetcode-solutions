const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4136, Minimum Operations to Make Array Palindromic. Mirror positions force two values to become one, so values gather into groups and each successful union costs exactly one operation. Colours show the groups growing. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 3, 1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 3, 1, 4]] },
    ex1: { name: ["Một lần sửa hai cặp", "One change fixes two pairs"], input: [[1, 2, 2, 1, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 6))];
  },
  code: [
    ["mỗi giá trị là một nhóm riêng", "each value is its own group"],
    ["thao_tác = 0", "ops = 0"],
    ["với mỗi cặp đối xứng (i, n−1−i):", "for each mirror pair (i, n−1−i):"],
    ["    a = nhóm(nums[i]), b = nhóm(nums[n−1−i])", "    a = group(nums[i]), b = group(nums[n−1−i])"],
    ["    nếu a ≠ b: gộp a và b, thao_tác += 1", "    if a ≠ b: merge a and b, ops += 1"],
    ["return thao_tác", "return ops"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...new Set(A)], G = {}; V.forEach((v, k) => { G[v] = k; }); let answer = 0, wrong = 0; const log = [];
    for (let i = 0; i < n >> 1; i++) { const a = A[i], b = A[n - 1 - i], ga = G[a], gb = G[b], join = ga !== gb; if (a !== b) wrong++; const was = n < 20 ? { ...G } : 0; if (join) { answer++; for (const v of V) if (G[v] === gb) G[v] = ga; } log.push({ i, a, b, join, was, G: n < 20 ? { ...G } : 0, ops: answer }); }
    const start = {}; V.forEach((v, k) => { start[v] = k; }); const last = n < 20 ? { ...G } : start, fixed = A.map((v) => V[G[v]]);
    push(0, ["Đổi mọi chỗ có x thành y", "Turn every x into y"], ["Một thao tác chọn giá trị x và đổi <b>tất cả</b> số x thành y. Hai ô cùng màu đối xứng nhau qua giữa mảng.", "One operation picks a value x and turns <b>every</b> x into y. Two cells of one colour mirror each other."], { mir: true });
    push(0, ["Để mảng đối xứng cần mấy lần?", "How many to make it a palindrome?"], [`Ít nhất <b>${answer}</b> lần. Mảng cuối: ${fixed.length > 12 ? "…" : fixed.join(" ")}.`, `At least <b>${answer}</b>. The final array: ${fixed.length > 12 ? "…" : fixed.join(" ")}.`], { mir: true, fin: fixed });
    push(1, ["Đếm số cặp đối xứng lệch nhau?", "Count the mismatched pairs?"], wrong > answer ? [`Có <b>${wrong}</b> cặp lệch, nhưng một lần đổi sửa được nhiều cặp cùng lúc. Chỉ cần <b>${answer}</b>.`, `<b>${wrong}</b> pairs mismatch, but one change can fix several at once. Only <b>${answer}</b> ${answer === 1 ? "is" : "are"} needed.`] : ["Ở đây tình cờ đúng. Nhưng với 1 2 2 1 2 1 có 2 cặp lệch, mà đổi hết 1 thành 2 là xong: <b>chỉ 1 lần</b>.", "It happens to work here. But 1 2 2 1 2 1 has 2 mismatched pairs, and turning every 1 into 2 fixes both: <b>just 1 change</b>."], { bad: true });
    push(1, ["Mô phỏng từng lần đổi?", "Simulate the changes?"], ["Mỗi lần đổi đụng tới mọi chỗ có số đó, nên vừa <b>chậm</b> vừa dễ đếm sai khi cặp khác bị ảnh hưởng.", "Each change touches every copy of the number, so it is <b>slow</b> and easy to miscount as other pairs shift."], {});
    push(2, ["Nghĩ theo giá trị, không theo vị trí", "Think in values, not positions"], ["Một cặp đối xứng (a, b) nói: <b>a và b cuối cùng phải là một</b>. Vậy a và b vào chung một nhóm.", "A mirror pair (a, b) says: <b>a and b must end up the same</b>. So a and b go into one group."], { G: start });
    push(2, ["Lúc đầu mỗi giá trị một nhóm", "At first every value is alone"], ["Nhóm có c giá trị cần đúng <b>c − 1</b> lần đổi. Đó cũng là số lần gộp thành công.", "A group of c values needs exactly <b>c − 1</b> changes. That is also the number of successful merges."], { G: start, lines: [0, 1] });
    log.forEach((l) => push(2, l.a === l.b ? [`Cặp (${l.a}, ${l.b}): đã bằng nhau`, `Pair (${l.a}, ${l.b}): already equal`] : l.join ? [`Cặp (${l.a}, ${l.b}): gộp hai nhóm`, `Pair (${l.a}, ${l.b}): merge two groups`] : [`Cặp (${l.a}, ${l.b}): đã chung nhóm`, `Pair (${l.a}, ${l.b}): same group already`], l.join ? [`Nhóm của ${l.a} và nhóm của ${l.b} nhập làm một, tốn 1 thao tác. Tới giờ: <b>${l.ops}</b>.`, `The groups of ${l.a} and ${l.b} become one, costing 1 operation. So far: <b>${l.ops}</b>.`] : [`Không tốn gì thêm. Tới giờ: <b>${l.ops}</b>.`, `Nothing more to pay. So far: <b>${l.ops}</b>.`], { i: l.i, G: l.G, ops: l.ops, lines: l.join ? [2, 3, 4] : [2, 3] }));
    end([`Cần ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Mỗi cặp một lần tìm và gộp nhóm bằng Union-Find: gần như <b>O(n)</b>.", "One find and one merge per pair with union-find: practically <b>O(n)</b>."], ["Khi luật nói hai thứ “phải thành một”, hãy <b>gom nhóm</b>. Số lần gộp thành công chính là chi phí.", "When a rule says two things “must become one”, <b>build groups</b>. The successful merges are the cost."], { G: last, fin: fixed, lines: [5] });
    return { answer, steps, A, V, n };
  },

  draw(st, g, { A, V, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.i !== undefined, j = n - 1 - st.i, mir = (i) => Math.min(i, n - 1 - i);
    cells("a", A, (v, i) => (st.mir ? (n % 2 && i === n >> 1 ? "" : "g" + mir(i) % 5) : st.bad ? (v !== A[n - 1 - i] ? "red!" : "") : st.G ? "g" + st.G[v] % 5 + (run && (i === st.i || i === j) ? "!" : run && mir(i) > st.i ? "-" : "") : ""), { idx: false });
    if (st.fin) { note("fc", ["sau khi đổi", "after the changes"]); cells("f", st.fin, () => "g2", { idx: false, h: 34 }); }
    if (st.G && !st.fin) { note("gc", ["các nhóm giá trị phải thành một", "groups of values that must become one"]); const ids = [...new Set(V.map((v) => st.G[v]))]; chips("g", ids.map((k) => `{${V.filter((v) => st.G[v] === k).join(", ")}}`), (v, q) => "g" + ids[q] % 5 + (run && ids[q] === st.G[A[st.i]] ? "!" : "")); }
    if (run) chips("o", [[`thao tác: ${st.ops}`, `operations: ${st.ops}`]], () => "g2");
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
