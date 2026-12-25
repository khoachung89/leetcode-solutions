const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3484, Design Spreadsheet. A spreadsheet looks like a grid, but every call touches one cell by its name, so a plain dictionary is enough. Missing names read as 0 and a formula is cut at its plus sign. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Spreadsheet", "getValue", "setCell", "setCell", "getValue", "resetCell", "getValue", "setCell", "getValue"], [[3], ["=5+7"], ["A1", 10], ["C2", 15], ["=A1+C2"], ["A1"], ["=A1+C2"], ["C2", 4], ["=C2+B3"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["Spreadsheet", "getValue", "setCell", "getValue", "setCell", "getValue", "resetCell", "getValue"], [[3], ["=5+7"], ["A1", 10], ["=A1+6"], ["B2", 15], ["=A1+B2"], ["A1"], ["=A1+B2"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = ["Spreadsheet"], a = [[3]], c = () => "ABCD"[r(0, 3)] + r(1, 3); for (let q = r(6, 9); q--;) { const z = r(0, 5); if (z < 3) { o.push("setCell"); a.push([c(), r(1, 20)]); } else if (z < 4) { o.push("resetCell"); a.push([c()]); } else { o.push("getValue"); a.push(["=" + c() + "+" + (r(0, 2) ? c() : r(1, 9))]); } } return [o, a];
  },
  code: [
    ["ô = từ điển rỗng", "cells = empty dictionary"],
    ["setCell(tên, giá trị):   ô[tên] = giá trị", "setCell(name, value):   cells[name] = value"],
    ["resetCell(tên):   xóa tên khỏi từ điển", "resetCell(name):   remove name from the dictionary"],
    ["getValue(\"=X+Y\"):   bỏ dấu =,   tách tại dấu +", "getValue(\"=X+Y\"):   drop the =,   split at the +"],
    ["    phần bắt đầu bằng chữ cái:   tra từ điển,   không có thì là 0", "    a part starting with a letter:   look it up,   missing means 0"],
    ["    phần bắt đầu bằng chữ số:   là một số", "    a part starting with a digit:   it is a number"],
    ["    trả về tổng hai phần", "    return the sum of the two"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(), answer = [], log = [], rows = args[0][0], val = (t) => (/^[A-Z]/.test(t) ? C.get(t) || 0 : Number(t)); ops.forEach((op, q) => { const v = args[q]; let x = null; if (!q) { answer.push(null); return; } if (op === "setCell") { const old = C.get(v[0]); C.set(v[0], v[1]); answer.push(null); x = { n: v[0], v: v[1], old }; } else if (op === "resetCell") { x = { n: v[0], had: C.get(v[0]) }; C.delete(v[0]); answer.push(null); } else { const [a, b] = v[0].slice(1).split("+"), s = val(a) + val(b); answer.push(s); x = { a, b, va: val(a), vb: val(b), s, ma: /^[A-Z]/.test(a) && !C.has(a), mb: /^[A-Z]/.test(b) && !C.has(b) }; } if (q <= 12) log.push({ q, op, C: [...C].slice(0, 12), ...x }); }); const nm = (t) => /^[A-Z]/.test(t);
    push(0, ["Một bảng tính nhỏ", "A tiny spreadsheet"], [`26 cột, ${num(rows)} hàng. Có thể <b>ghi một ô, xóa về 0, và tính “=X+Y”</b>.`, `26 columns, ${numE(rows)} row${es(rows)}. You can <b>set a cell, reset it to 0, and evaluate “=X+Y”</b>.`], { q: 0, C: [] });
    push(0, ["X và Y là gì?", "What are X and Y?"], ["Mỗi bên là <b>tên ô</b> như B7, hoặc <b>một số</b>.", "Each is either <b>a cell name</b> such as B7 or <b>a number</b>."], { q: 0, C: [] });
    push(1, ["Tạo cả một bảng lớn?", "Build the whole grid?"], ["Được, nhưng tốn chỗ cho <b>26.000 ô</b> mà phần lớn không ai đụng tới.", "It works, but it stores <b>26,000 cells</b> that mostly nobody touches."], { q: 0, C: [] });
    push(2, ["Tên ô là chìa khóa", "The cell name is the key"], ["Mỗi lệnh chỉ đụng tới ô <b>theo tên</b>. Một từ điển là đủ, không có tên thì coi là 0.", "Each call reaches cells <b>by name</b>. A dictionary is enough; a missing name means 0."], { q: 0, C: [], lines: [0] });
    log.forEach((l) => push(2, l.op === "setCell" ? [`${l.n} = ${num(l.v)}`, `${l.n} = ${numE(l.v)}`] : l.op === "resetCell" ? [`Xóa ${l.n}`, `Reset ${l.n}`] : [`=${l.a}+${l.b} → ${num(l.s)}`, `=${l.a}+${l.b} → ${numE(l.s)}`], l.op === "setCell" ? (l.old == null ? ["Thêm <b>một mục mới</b> vào từ điển.", "Add <b>a new entry</b> to the dictionary."] : [`Ghi đè giá trị cũ là ${num(l.old)}.`, `Overwrite the old value ${numE(l.old)}.`]) : l.op === "resetCell" ? (l.had == null ? ["Ô này chưa từng ghi, không có gì để xóa.", "It was never set, so there is nothing to remove."] : ["Chỉ cần <b>bỏ mục đó ra</b>. Từ nay đọc sẽ được 0.", "Just <b>drop the entry</b>. From now on it reads as 0."]) : [`${l.a} là ${nm(l.a) ? (l.ma ? "ô trống: 0" : num(l.va)) : "số"}, ${l.b} là ${nm(l.b) ? (l.mb ? "ô trống: 0" : num(l.vb)) : "số"}. Tổng là <b>${num(l.s)}</b>.`, `${l.a} is ${nm(l.a) ? (l.ma ? "an empty cell: 0" : numE(l.va)) : "a number"}, ${l.b} is ${nm(l.b) ? (l.mb ? "an empty cell: 0" : numE(l.vb)) : "a number"}. The sum is <b>${numE(l.s)}</b>.`], { ...l, lines: l.op === "setCell" ? [1] : l.op === "resetCell" ? [2] : nm(l.a) && nm(l.b) ? [3, 4, 6] : nm(l.a) || nm(l.b) ? [3, 4, 5, 6] : [3, 5, 6] }));
    end(["Mọi lệnh đã có câu trả lời.", "Every call is answered."], ["Mỗi lệnh <b>O(1)</b>. Bộ nhớ chỉ theo số ô <b>đã ghi</b>.", "Each call is <b>O(1)</b>. Memory grows only with cells <b>actually set</b>."], ["Chọn cấu trúc theo <b>các thao tác được hỏi</b>, không theo hình dạng dữ liệu.", "Choose the structure by <b>the operations asked</b>, not by how the data looks."], { q: 99, C: [...C].slice(0, 12) });
    return { answer, steps, ops, args };
  },

  draw(st, g, { ops, args, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const D = new Map(st.C), names = [...new Set([...args.slice(1).flatMap((v) => (typeof v[0] === "string" ? v[0].match(/[A-Z]\d+/g) || [] : []))])], cols = [...new Set(["A", "B", "C", "D", ...names.map((x) => x[0])])].sort().slice(0, 6), rw = [...new Set([1, 2, 3, ...names.map((x) => +x.slice(1))])].sort((a, b) => a - b).slice(0, 5), use = [st.a, st.b];
    table("t", rw.map((q) => cols.map((c) => (D.has(c + q) ? D.get(c + q) : ""))), (v, i, j) => { const nm = cols[j] + rw[i]; return st.op === "getValue" && use.includes(nm) ? (D.has(nm) ? "g2!" : "red~!") : st.op === "setCell" && st.n === nm ? "g1!" : st.op === "resetCell" && st.n === nm ? "red~!" : v !== "" ? "g0" : ""; }, { top: cols, side: rw.map(String), sw: 30, max: 54, h: 32, size: 16 });
    note("dn", ["từ điển:", "the dictionary:"], { size: 13 }); chips("d", st.C.length ? st.C.map(([k, v]) => `${k}: ${v}`) : [["trống", "empty"]], (_, i) => (!st.C.length ? "-" : st.op === "setCell" && st.C[i][0] === st.n ? "g1!" : st.op === "getValue" && use.includes(st.C[i][0]) ? "g2!" : "g0"), { size: 14, h: 28 });
    note("cn", ["các lệnh:", "the calls:"], { size: 13 }); chips("c", ops.slice(1, 13).map((o, i) => { const v = args[i + 1], dn = st.q >= i + 1; return o === "setCell" ? [`ghi ${v[0]} = ${v[1]}`, `set ${v[0]} = ${v[1]}`] : o === "resetCell" ? [`xóa ${v[0]}`, `reset ${v[0]}`] : [`${v[0]}${dn ? ` → ${answer[i + 1]}` : ""}`, `${v[0]}${dn ? ` → ${answer[i + 1]}` : ""}`]; }), (_, i) => (i + 1 === st.q ? "g3!" : st.q > i + 1 ? "g3" : "-"), { size: 13, h: 26 });
    g.text("floor", 0, y, "");
  },
};
