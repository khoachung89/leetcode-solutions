const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2363, Merge Similar Items. Use an array indexed by value. Adding each weight to its slot merges equal values, and reading the slots from left to right gives sorted order for free. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short item lists with values from 1 to 8.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1], [4, 5], [3, 8]], [[3, 1], [1, 5]]] },
    ex1: { name: ["Không trùng giá trị nào", "No value in common"], input: [[[8, 2], [7, 3]], [[5, 4]]] },
    ex2: { name: ["Một món mỗi bên", "One item each"], input: [[[5, 1]], [[5, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = () => [1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - .5).slice(0, r(1, 4)).map((v) => [v, r(1, 9)]); return [f(), f()];
  },
  code: [
    "weight = [0] * 1001",
    "for value, w in items1:",
    "    weight[value] += w",
    "for value, w in items2:",
    "    weight[value] += w",
    "return [[v, weight[v]]",
    "        for v in range(1, 1001) if weight[v] > 0]",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const all = [...A, ...B], M = Math.max(...all.map((e) => e[0])), big = all.length > 12 || M > 9, w = Array(M + 1).fill(0), snap = () => w.slice(1), na = A.length;
    const plain = []; for (const [v, x] of all) { const e = plain.find((q) => q[0] === v); if (e) e[1] += x; else plain.push([v, x]); } plain.sort((a, b) => a[0] - b[0]);
    const twice = plain.find(([v]) => all.filter((e) => e[0] === v).length > 1), rows = plain.length, show = (L) => L.slice(0, 5).map((e) => `[${e[0]}, ${e[1]}]`).join(", ") + (L.length > 5 ? ", …" : ""), raw = show(all), sorted = all.every((e, i) => !i || all[i - 1][0] <= e[0]);
    push(0, ["Gộp hai danh sách món đồ", "Merge two lists of items"], ["Mỗi món là [giá trị, khối lượng]. Món <b>cùng giá trị</b> thì cộng khối lượng lại. Kết quả xếp theo giá trị <b>tăng dần</b>.", "Each item is [value, weight]. Items with the <b>same value</b> get their weights added. The result is sorted by <b>increasing value</b>."], { q: -1 });
    push(0, [`Kết quả có ${rows} dòng`, `The result has ${rows} row${es(rows)}`], [`${show(plain)}.`, `${show(plain)}.`], { q: -1, res: true });
    push(1, ["Cứ nối hai danh sách lại?", "Just join the two lists?"], twice ? [`Được ${raw}: giá trị ${twice[0]} xuất hiện <b>hai lần</b>, mà cũng không có gì bảo đảm đúng thứ tự.`, `That gives ${raw}: value ${twice[0]} appears <b>twice</b>, and nothing puts the values in order.`] : sorted ? [`Được ${raw}: lần này tình cờ đúng. Nhưng gặp giá trị trùng thì phải cộng lại, và không phải lúc nào cũng <b>đúng thứ tự sẵn</b>.`, `That gives ${raw}: right this time, by luck. But repeated values would have to be added, and the order is <b>not always right already</b>.`] : [`Được ${raw}: lần này không trùng, nhưng <b>chưa xếp theo giá trị</b>. Gặp giá trị trùng thì còn phải cộng lại.`, `That gives ${raw}: nothing repeats this time, but it is <b>not sorted by value</b>. Repeated values would still have to be added.`], { q: -1, dup: twice ? twice[0] : 0 });
    push(1, ["Mỗi giá trị một ngăn", "One slot for every value"], ["Giá trị chỉ từ 1 đến 1000, nên lập sẵn một mảng ngăn đánh số theo giá trị. Bỏ vào ngăn là <b>tự gộp</b>, đọc từ trái sang là <b>tự xếp thứ tự</b>.", "Values only go from 1 to 1000, so prepare an array of slots numbered by value. Dropping into a slot <b>merges</b>, and reading left to right <b>sorts</b>."], { q: -1 });
    push(2, ["Mọi ngăn bắt đầu từ 0", "Every slot starts at 0"], [big ? "Chưa bỏ món nào vào." : `Ví dụ này chỉ cần các ngăn từ 1 đến ${M}.`, big ? "Nothing has been dropped in yet." : M === 1 ? "This example only needs slot 1." : `This example only needs slots 1 to ${M}.`], { q: -1, w: snap(), lines: [0] });
    all.forEach(([v, x], q) => { const o = w[v]; w[v] += x; if (!big) push(2, o ? [`Ngăn ${v}: ${o} + ${x} = ${w[v]}`, `Slot ${v}: ${o} + ${x} = ${w[v]}`] : [`Ngăn ${v} nhận khối lượng ${x}`, `Slot ${v} receives weight ${x}`], o ? ["Giá trị này đã có, khối lượng <b>cộng dồn</b>.", "This value was there already, so the weights <b>add up</b>."] : [`Món thứ ${(q < na ? q : q - na) + 1} của danh sách ${q < na ? 1 : 2}. Giá trị này chưa có.`, `Item ${(q < na ? q : q - na) + 1} of list ${q < na ? 1 : 2}. This value is new.`], { q, v, w: snap(), lines: q < na ? [1, 2] : [3, 4] }); });
    if (big) push(2, ["Bỏ từng món vào ngăn", "Drop every item into its slot"], ["Cùng giá trị thì cộng dồn.", "Equal values add up."], { q: -1, w: snap(), lines: [1, 2, 3, 4] });
    const answer = []; for (let v = 1; v <= M; v++) if (w[v]) answer.push([v, w[v]]);
    push(2, ["Đọc các ngăn từ trái sang phải", "Read the slots from left to right"], ["Ngăn bằng 0 là không có món nào, bỏ qua. Khối lượng luôn dương nên không nhầm được.", "A slot at 0 holds no item, so skip it. Weights are always positive, so there is no confusion."], { q: all.length, w: snap(), read: true, res: true, lines: [5, 6] });
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from merging and sorting");
    end([`${rows} giá trị khác nhau: ${show(answer)}.`, `${rows} different value${es(rows)}: ${show(answer)}.`], ["Bỏ vào ngăn tốn <b>O(n + m)</b>, đọc 1000 ngăn là một số cố định. Bộ nhớ cũng 1000 ngăn.", "Filling the slots takes <b>O(n + m)</b>, and reading 1000 slots is a fixed cost. Memory is 1000 slots."], ["Khóa là số nguyên trong <b>miền nhỏ</b>: dùng mảng đếm, vừa gộp vừa sắp xếp. Miền lớn thì dùng bảng băm rồi sắp xếp.", "Keys are whole numbers in a <b>small range</b>: a counting array merges and sorts at once. For a large range, use a hash table and then sort."], { q: all.length, w: snap(), read: true, res: true });
    return { answer, steps, A, B, M, na };
  },

  draw(st, g, { A, B, M, na, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const side = [["giá trị", "value"], ["khối lượng", "weight"]].map((p) => g.t(p)), list = (k, L, off, words) => { note(k + "l", words, { size: 13.5 }); table(k, [L.map((e) => String(e[0])), L.map((e) => String(e[1]))], (v, i, j) => { const q = off + j; return q === st.q ? (i ? "g1" : "g1#") : st.dup === L[j][0] ? "red" : q < st.q ? "line-" : i ? "line" : "g0"; }, { side, sw: 82, max: 46, h: 30 }); };
    list("a", A, 0, ["danh sách 1", "list 1"]); y += 2; list("b", B, na, ["danh sách 2", "list 2"]); y += 6;
    if (st.w && !st.done) { note("wl", ["các ngăn, đánh số theo giá trị", "slots, numbered by value"], { size: 13.5 }); table("w", [st.w.map((_, i) => String(i + 1)), st.w.map(String)], (v, i, j) => (st.read ? (st.w[j] ? (i ? "g2#" : "g2") : "line-") : j + 1 === st.v ? (i ? "g1#" : "g1") : i && st.w[j] ? "g2" : "line"), { side: [["ngăn", "slot"], ["tổng", "total"]].map((p) => g.t(p)), sw: 46, max: 40, h: 30 }); y += 4; }
    if (st.res) { note("rl", ["kết quả", "the result"], { size: 13.5 }); chips("r", answer.slice(0, 12).map((e) => `[${e[0]}, ${e[1]}]`), () => (st.done ? "g2#" : "g2"), { min: 58 }); }
    g.text("floor", 0, y, "");
  },
};
