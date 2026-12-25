const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4103, Remove Elements by Type and Color. Blocks of one type and colour vanish as soon as a full group stands together, and what remains closes up. The order of removals never matters, so a stack of runs settles it in one pass. Viewers play, pause, step or scrub, switch language, change speed and try random rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 1, 0, 2, 0], [1, 2, 2, 1, 3, 1], [3, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 0], [5, 3, 3, 5], [2, 2]] },
    ex1: { name: ["Bị kẹt", "Stuck"], input: [[0, 1, 0, 1], [1, 2, 1, 2], [2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const g = [r(1, 3), r(1, 2)], t = [], c = []; const put = (d) => { const a = r(0, 1), b = r(1, 2); for (let k = 0; k < g[a]; k++) { t.push(a); c.push(b); if (d && r(0, 2) === 0) put(d - 1); } }; put(2); if (t.length < 5) put(1); t.length = c.length = Math.min(9, t.length); if (r(0, 3) === 0) c[r(0, c.length - 1)] = 3; return [t, c, g];
  },
  code: [
    ["ngăn = []            # mỗi khối: (loại, màu, số lượng)", "stack = []           # each run: (type, colour, length)"],
    ["với mỗi phần tử (loại, màu):", "for each element (type, colour):"],
    ["    giống khối trên đỉnh: số lượng += 1", "    same as the top run: length += 1"],
    ["    khác: đẩy một khối mới, số lượng 1", "    different: push a new run of length 1"],
    ["    đủ groupSize[loại]: lấy khối ra", "    length = groupSize[type]: pop the run"],
    ["return ngăn rỗng", "return the stack is empty"],
  ],

  record([T, C, G]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, st = [], log = [], cn = [...new Set(C)], nm = (t) => (t < 26 ? String.fromCharCode(65 + t) : String(t)); T.forEach((t, i) => { const top = st.at(-1), join = top && top.t === t && top.c === C[i]; if (join) top.len++; else st.push({ t, c: C[i], len: 1, id: i }); const pic = n < 30 ? st.map((x) => ({ ...x })) : 0, full = st.at(-1).len === G[t]; if (full) st.pop(); log.push({ i, join, full, pic, aft: n < 30 ? st.map((x) => ({ ...x })) : 0 }); });
    const answer = !st.length, W1 = answer ? ["<b>Có</b>, xóa được hết.", "<b>Yes</b>, everything can be removed."] : ["<b>Không</b>, sẽ còn sót lại.", "<b>No</b>, something is left over."]; const kinds = [...new Set(T)].sort((a, b) => a - b);
    push(0, ["Đủ nhóm thì xóa được", "A full group can be removed"], ["Chữ là <b>loại</b>, màu nền là <b>màu</b>. Đủ số lượng phần tử <b>cùng loại, cùng màu, đứng liền nhau</b> thì xóa cả nhóm, rồi hàng khép lại.", "The letter is the <b>type</b>, the shade is the <b>colour</b>. Enough elements of <b>one type and colour side by side</b> are removed, then the row closes up."], {});
    push(0, ["Có xóa hết được không?", "Can the whole row go?"], W1, {});
    push(1, ["Phải chọn thứ tự xóa cho khéo?", "Must we choose the order cleverly?"], ["Nghe có vẻ phải thử <b>mọi thứ tự</b>. Nhưng hai nhóm không chồng lên nhau thì xóa nhóm nào trước cũng thế; chồng lên nhau thì chúng giống hệt nhau.", "It sounds like trying <b>every order</b>. But groups that do not overlap can go in any order, and groups that overlap are made of identical elements."], {});
    push(1, ["Đếm mỗi loại có đủ bội số?", "Just count each kind?"], ["Đủ số lượng vẫn chưa chắc: A B A B có 2 chữ A và 2 chữ B, nhóm cần 2, mà <b>không nhóm nào đứng liền nhau</b>.", "Enough elements is not enough: A B A B has 2 As and 2 Bs with groups of 2, yet <b>no group stands together</b>."], {});
    push(2, ["Đủ là xóa ngay, dùng ngăn xếp", "Remove at once, with a stack"], ["Vì thứ tự không quan trọng, cứ <b>vừa đủ nhóm là xóa</b>. Khối nằm dưới lộ ra và có thể lớn tiếp.", "Since order does not matter, <b>remove a group the moment it is full</b>. The run below is exposed and may keep growing."], { s: [], i: -1, lines: [0] });
    log.forEach((l) => { const t = T[l.i], a = nm(t), len = l.pic ? l.pic.at(-1).len : 0; push(2, l.join ? [`${a} nhập vào khối trên đỉnh: ${len}/${G[t]}`, `${a} joins the top run: ${len}/${G[t]}`] : [`${a}: khối mới, 1/${G[t]}`, `${a}: a new run, 1/${G[t]}`], l.join ? [`Cùng loại, cùng màu với khối trên đỉnh.${l.full ? " <b>Đủ nhóm!</b>" : " Chưa đủ, chờ thêm."}`, `Same type and colour as the top run.${l.full ? " <b>A full group!</b>" : " Not full yet, wait."}`] : [`Khác với khối trên đỉnh, nên đặt lên trên.${l.full ? " <b>Đủ nhóm!</b>" : ""}`, `Different from the top run, so it goes on top.${l.full ? " <b>A full group!</b>" : ""}`], { s: l.pic, i: l.i, lines: [1, l.join ? 2 : 3] }); if (l.full) push(2, [`Xóa nhóm ${a}`, `Remove the group of ${a}`], [l.aft && l.aft.length ? `Khối ${nm(l.aft.at(-1).t)} (${l.aft.at(-1).len}/${G[l.aft.at(-1).t]}) lại nằm trên đỉnh.` : "Ngăn xếp trống.", l.aft && l.aft.length ? `The run of ${nm(l.aft.at(-1).t)} (${l.aft.at(-1).len}/${G[l.aft.at(-1).t]}) is on top again.` : "The stack is empty."], { s: l.aft, i: l.i, lines: [4] }); });
    end([answer ? "Ngăn xếp trống: <b>true</b>." : "Ngăn xếp còn khối chưa đủ: <b>false</b>.", answer ? "The stack is empty: <b>true</b>." : "Unfinished runs remain: <b>false</b>."], ["Mỗi phần tử vào ngăn xếp một lần và ra một lần: <b>O(n)</b>.", "Each element enters and leaves the stack once: <b>O(n)</b>."], ["Trước khi thử mọi thứ tự, hãy hỏi <b>thứ tự có làm đổi kết quả không</b>. Nếu không, cứ làm ngay khi có thể.", "Before trying every order, ask <b>whether order changes the result</b>. If not, act as soon as you can."], { s: n < 30 ? st : [], i: n, lines: [5] });
    return { answer, steps, T, C, G, cn, kinds, n };
  },

  draw(st, g, { T, C, G, cn, kinds, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const nm = (t) => String.fromCharCode(65 + t), hue = (c) => "g" + cn.indexOf(c) % 5;
    chips("g", kinds.map((t) => [`${nm(t)}: nhóm ${G[t]}`, `${nm(t)}: group of ${G[t]}`]), () => "", { size: 14 }); y += 4;
    cells("a", T.map(nm), (v, i) => hue(C[i]) + (st.s && i === st.i ? "!" : st.s && i < st.i && !st.done ? "-" : ""), { idx: false });
    if (st.s) { note("sn", ["ngăn xếp, đỉnh ở trên cùng", "the stack, top first"]); const h = 32, base = y; const list = [...st.s].reverse(); list.forEach((q, r) => { const w = Math.min(40, (W - 120) / Math.max(...G)); for (let k = 0; k < G[q.t]; k++) g.box("s" + q.id + "_" + k, W / 2 - 24 + (k - (G[q.t] - 1) / 2) * w, base + 18 + r * h, w - 4, h - 5, { t: k < q.len ? nm(q.t) : "", size: 15, bold: true, r: 6, ...look(hue(q.c) + (k < q.len ? "" : "~-")) }); g.text("t" + q.id, W / 2 + 60, base + 18 + r * h, `${q.len}/${G[q.t]}`, { size: 14, bold: true, a: "start" }); }); if (!list.length) g.text("em", W / 2, base + 18, ["trống", "empty"], { size: 14 }); y = base + Math.max(1, list.length) * h + 8; }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
