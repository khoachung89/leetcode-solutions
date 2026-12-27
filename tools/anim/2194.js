const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2194, Cells in a Range on an Excel Sheet. The four corners sit at fixed places in the text, and letters and digits are consecutive character codes. Loop over the columns outside and the rows inside. Viewers play, pause, step or scrub, switch language, change speed and try random ranges of up to 4 columns and 4 rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["B2:D4"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["K1:L2"] },
    ex1: { name: ["Chỉ một hàng", "A single row"], input: ["A1:F1"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(0, 22), b = Math.min(25, a + r(0, 3)), c = r(1, 7), d = Math.min(9, c + r(0, 3)), L = (x) => String.fromCharCode(65 + x); return [L(a) + c + ":" + L(b) + d];
  },
  code: [
    "c1, r1, c2, r2 = s[0], s[1], s[3], s[4]",
    "for c in range(ord(c1), ord(c2) + 1):",
    "    for r in range(ord(r1), ord(r2) + 1):",
    "        result.append(chr(c) + chr(r))",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = s.charCodeAt(0), b = s.charCodeAt(3), c = +s[1], d = +s[4], L = (x) => String.fromCharCode(x), nc = b - a + 1, nr = d - c + 1, answer = [], byRow = [];
    for (let q = c; q <= d; q++) for (let x = a; x <= b; x++) byRow.push(L(x) + q);
    const plain = [...byRow].sort(), same = String(plain) === String(byRow), total = nc * nr;
    push(0, [`Liệt kê mọi ô trong vùng ${s}`, `List every cell in ${s}`], [`Vùng đi từ ô <b>${s.slice(0, 2)}</b> tới ô <b>${s.slice(3)}</b>. Chữ cái là cột, chữ số là hàng.`, `The range runs from cell <b>${s.slice(0, 2)}</b> to cell <b>${s.slice(3)}</b>. The letter is the column, the digit is the row.`], { got: [] });
    push(0, [`Có ${total} ô`, `There ${total === 1 ? "is 1 cell" : `are ${total} cells`}`], ["Thứ tự: hết cột này rồi mới sang cột bên phải, trong mỗi cột đi <b>từ trên xuống</b>.", "The order: finish one column before moving right, and go <b>from top to bottom</b> within a column."], { got: plain });
    push(1, ["Đi từng hàng như đọc sách?", "Row by row, like reading?"], same ? [`Vùng này chỉ có một ${nr === 1 ? "hàng" : "cột"} nên đi kiểu nào cũng ra như nhau. Có nhiều hàng và nhiều cột là <b>sai thứ tự</b>.`, `This range has a single ${nr === 1 ? "row" : "column"}, so both orders agree. With several rows and columns the order would be <b>wrong</b>.`] : [`Ra ${byRow.slice(0, 3).join(", ")}, … nhưng đề cần ${plain.slice(0, 3).join(", ")}, … Đủ ô mà <b>sai thứ tự</b>.`, `That gives ${byRow.slice(0, 3).join(", ")}, … but the task wants ${plain.slice(0, 3).join(", ")}, … The right cells in the <b>wrong order</b>.`], { got: byRow, bad: !same });
    push(1, ["Vòng ngoài là cột, vòng trong là hàng", "Columns outside, rows inside"], ["Chữ cái và chữ số đều có <b>mã liên tiếp</b>, nên lặp được từ chữ này tới chữ kia như lặp số.", "Letters and digits have <b>consecutive codes</b>, so we can loop from one letter to another just like numbers."], { got: [] });
    push(2, ["Lấy bốn góc từ chuỗi", "Read the corners from the text"], [`Khuôn luôn cố định: cột <b>${s[0]}</b> tới <b>${s[3]}</b>, hàng <b>${s[1]}</b> tới <b>${s[4]}</b>.`, `The format never changes: columns <b>${s[0]}</b> to <b>${s[3]}</b>, rows <b>${s[1]}</b> to <b>${s[4]}</b>.`], { got: [], cor: true, lines: [0] });
    for (let x = a; x <= b; x++) {
      const first = answer.length;
      for (let q = c; q <= d; q++) { answer.push(L(x) + q); if (total <= 9) push(2, q === c ? [`Cột ${L(x)}: bắt đầu từ ${L(x)}${q}`, `Column ${L(x)}: start at ${L(x)}${q}`] : [`Xuống ô ${L(x)}${q}`, `Down to ${L(x)}${q}`], q < d ? [`Vẫn ở cột ${L(x)}, còn ${d - q} hàng nữa.`, `Still in column ${L(x)}, ${d - q} more row${es(d - q)} to go.`] : x < b ? [`Hết cột ${L(x)}, sang cột ${L(x + 1)}.`, `Column ${L(x)} is finished, move to column ${L(x + 1)}.`] : ["Đây là ô cuối cùng.", "This is the last cell."], { got: [...answer], now: 1, lines: q === c ? [1, 2, 3] : [2, 3] }); }
      if (total > 9) push(2, [`Cột ${L(x)}: từ hàng ${c} tới hàng ${d}`, `Column ${L(x)}: rows ${c} to ${d}`], [`Thêm ${nr} ô: ${answer.slice(first).join(", ")}.`, `Add ${nr} cell${es(nr)}: ${answer.slice(first).join(", ")}.`], { got: [...answer], now: nr, lines: [1, 2, 3] });
    }
    if (String(answer) !== String(plain)) throw new Error("recorded run differs from sorting the names");
    end([`Đủ <b>${total}</b> ô: ${nc} cột × ${nr} hàng.`, `All <b>${total}</b> cell${es(total)}: ${nc} column${es(nc)} × ${nr} row${es(nr)}.`], ["Mỗi ô ghi một lần: <b>O(số ô)</b>, nhiều nhất 26 × 9 = 234 ô.", "Each cell is written once: <b>O(cells)</b>, at most 26 × 9 = 234."], ["Thứ tự kết quả do <b>vòng lặp nào nằm ngoài</b> quyết định. Đề đòi “theo cột” thì cột ở vòng ngoài.", "The <b>outer loop</b> decides the order of the output. If the task says “by column”, put the columns outside."], { got: answer });
    return { answer, steps, a, b, c, d, s };
  },

  draw(st, g, { a, b, c, d, s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cs = s.split(""); y += 2; chips("s", cs, (v, i) => (i === 2 ? "line" : st.cor ? (i % 3 ? "g3#" : "g1#") : "g0"), { min: 34, size: 18, h: 32 });
    const lo = Math.max(65, a - 1), hi = Math.min(90, b + 1), r0 = Math.max(1, c - 1), r1 = Math.min(9, d + 1), cols = [], rows = []; for (let x = lo; x <= hi; x++) cols.push(x); for (let q = r0; q <= r1; q++) rows.push(q);
    const name = (i, j) => String.fromCharCode(cols[j]) + rows[i], last = st.now ? st.got.slice(-st.now) : [];
    y += 2; table("t", rows.map((_, i) => cols.map((x, j) => (x >= a && x <= b && rows[i] >= c && rows[i] <= d ? name(i, j) : ""))), (v, i, j) => (!v ? "line-" : last.includes(v) ? "g1#" : st.bad ? "g0" : st.got.includes(v) ? "g2#" : "g0"), { top: cols.map((x) => String.fromCharCode(x)), side: rows.map(String), sw: 24, max: 56, h: 32 });
    y += 4; note("n", st.bad ? ["đi theo hàng: sai thứ tự", "row by row: wrong order"] : ["kết quả, theo thứ tự ghi", "the result, in the order written"], { bold: true, c: st.bad ? "red" : "g2" });
    chips("o", answer.map((_, i) => st.got[i] || ""), (v, i) => (!v ? "line~" : st.bad ? (v === answer[i] ? "soft" : "red") : i >= st.got.length - (st.now || 0) ? "g1#" : "g2"), { min: 38 });
    if (st.done) ans(answer.length > 9 ? answer.slice(0, 4).join(", ") + ", …, " + answer.at(-1) : answer.join(", "));
    g.text("floor", 0, y, "");
  },
};
