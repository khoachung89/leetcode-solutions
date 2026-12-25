const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2671, Frequency Tracker. Keep the answer ready for every question: how many numbers appear exactly f times. Each number sits in the column of its count; adding moves it one column right, deleting one column left. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["FrequencyTracker", "add", "add", "hasFrequency", "add", "add", "hasFrequency", "deleteOne", "hasFrequency", "deleteOne", "add", "hasFrequency"], [[], [3], [3], [2], [5], [3], [2], [3], [2], [7], [5], [1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["FrequencyTracker", "add", "add", "hasFrequency"], [[], [3], [3], [2]]] },
    ex1: { name: ["Xoá số không có", "Deleting a missing number"], input: [["FrequencyTracker", "deleteOne", "add", "hasFrequency", "deleteOne", "hasFrequency"], [[], [5], [5], [1], [5], [1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = ["FrequencyTracker"], a = [[]]; for (let q = r(6, 10); q--;) { const z = r(0, 9); if (z < 5) { o.push("add"); a.push([r(1, 4)]); } else if (z < 7) { o.push("deleteOne"); a.push([r(1, 4)]); } else { o.push("hasFrequency"); a.push([r(1, 3)]); } } return [o, a];
  },
  code: [
    ["đếm[x]: số lần x có mặt,     có[f]: bao nhiêu số có mặt đúng f lần", "count[x]: times x is stored,     with[f]: how many numbers stored f times"],
    ["add(x):   chuyển x từ cột đếm[x] sang cột đếm[x] + 1", "add(x):   move x from column count[x] to count[x] + 1"],
    ["deleteOne(x):   x không có mặt thì thôi", "deleteOne(x):   nothing to do if x is absent"],
    ["    nếu có:   chuyển x sang cột đếm[x] − 1", "    otherwise:   move x to column count[x] − 1"],
    ["          (chuyển: có[cũ] −= 1,     có[mới] += 1)", "          (moving: with[old] −= 1,     with[new] += 1)"],
    ["hasFrequency(f):   trả về có[f] > 0", "hasFrequency(f):   return with[f] > 0"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(), answer = [], log = []; ops.forEach((op, q) => { const v = args[q][0]; if (!q) { answer.push(null); return; } let x; const o = C.get(v) || 0; if (op === "add") { C.set(v, o + 1); answer.push(null); x = { v, o, w: o + 1 }; } else if (op === "deleteOne") { if (o) { if (o > 1) C.set(v, o - 1); else C.delete(v); } answer.push(null); x = { v, o, w: Math.max(0, o - 1) }; } else { const L = [...C].filter((e) => e[1] === v).map((e) => e[0]); answer.push(L.length > 0); x = { f: v, L }; } if (q <= 12) log.push({ q, op, C: [...C], ...x }); });
    const F = Math.min(7, Math.max(3, ...log.flatMap((l) => [...l.C.map((e) => e[1]), l.f || 0]))), seen = [...new Set(log.flatMap((l) => l.C.map((e) => e[0])))], sm = seen.length <= 7 && log.every((l) => l.C.every((e) => e[1] <= 7) && (l.f || 0) <= 7);
    push(0, ["Có số nào xuất hiện đúng f lần?", "Does any number appear exactly f times?"], ["Được <b>thêm</b> một số, <b>xoá</b> một bản của nó, và <b>hỏi</b> câu trên bất cứ lúc nào.", "You can <b>add</b> a number, <b>delete</b> one copy, and <b>ask</b> this at any time."], { q: 0, C: [] });
    push(0, ["Xoá số không có thì bỏ qua", "Deleting a missing number does nothing"], ["Câu hỏi trả lời <b>có</b> hoặc <b>không</b>.", "A question is answered <b>yes</b> or <b>no</b>."], { q: 0, C: [] });
    push(1, ["Chỉ đếm số lần của từng số?", "Only count each number?"], ["Thêm, xoá thì nhanh. Nhưng mỗi câu hỏi phải <b>xem hết mọi số</b>.", "Adding and deleting are fast. But each question must <b>look at every number</b>."], { q: 0, C: [] });
    push(2, ["Xếp số vào cột theo số lần", "Put numbers in columns by count"], ["Cột f chứa các số có mặt đúng f lần. Chỉ cần nhớ <b>cột đó có mấy số</b>.", "Column f holds the numbers stored exactly f times. Just keep <b>how many are in it</b>."], { q: 0, C: [], lines: [0] });
    log.forEach((l) => push(2, l.op === "add" ? [`Thêm ${num(l.v)}: sang cột ${l.w}`, `Add ${numE(l.v)}: to column ${l.w}`] : l.op === "deleteOne" ? (l.o ? [`Xoá một số ${num(l.v)}: ${l.w ? `về cột ${l.w}` : "biến mất"}`, `Delete one ${numE(l.v)}: ${l.w ? `to column ${l.w}` : "it is gone"}`] : [`Xoá ${num(l.v)}: không có`, `Delete ${numE(l.v)}: absent`]) : [`Có số nào ${l.f} lần? ${l.L.length ? "Có" : "Không"}`, `Any number ${l.f} time${es(l.f)}? ${l.L.length ? "Yes" : "No"}`], l.op === "hasFrequency" ? (l.L.length ? [`Cột ${l.f} đang có <b>${l.L.length}</b> số.`, `Column ${l.f} holds <b>${l.L.length}</b> number${es(l.L.length)}.`] : [`Cột ${l.f} <b>trống</b>.`, `Column ${l.f} is <b>empty</b>.`]) : l.o === 0 && l.op === "deleteOne" ? ["Không làm gì, nếu không số đếm sẽ <b>âm</b>.", "Do nothing, or the counts would go <b>negative</b>."] : [l.o ? `Rời cột ${l.o}. Chỉ <b>hai cột</b> thay đổi.` : "Số mới, vào <b>cột 1</b>.", l.o ? `It leaves column ${l.o}. Only <b>two columns</b> change.` : "A new number, into <b>column 1</b>."], { ...l, lines: l.op === "add" ? [1, 4] : l.op === "deleteOne" ? (l.o ? [2, 3, 4] : [2]) : [5] }));
    end(["Mọi lệnh đã có câu trả lời.", "Every call is answered."], ["Mỗi lệnh chỉ sửa hoặc xem vài ô: <b>O(1)</b>.", "Each call edits or reads a few cells: <b>O(1)</b>."], ["Hỏi nhiều lần một câu? <b>Giữ sẵn đáp án</b> và sửa nó khi dữ liệu đổi.", "The same question again and again? <b>Keep its answer ready</b> and update it."], { q: 99, C: [...C] });
    return { answer, steps, ops, args, answer, F, sm };
  },

  draw(st, g, { ops, args, answer, F, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const cw = Math.min(76, (W - 70) / F), x0 = W / 2 - cw * F / 2 + 28, X = (f) => x0 + cw * (f - 0.5), H = 96, top = y + 8, by = {}; for (const [v, c] of st.C) (by[c] = by[c] || []).push(v); for (let f = 1; f <= F; f++) g.box("col" + f, X(f), top + H / 2, cw - 6, H, { r: 8, c: st.f === f ? (st.L.length ? "g2" : "red") : "soft", fill: "pane", layer: 0, on: st.f === f }); for (const f in by) by[f].sort((a, b) => a - b).forEach((v, i) => { const wide = cw >= 60, bx = X(+f) + (wide ? (i % 2 ? 1 : -1) * 15 * (by[f].length > 1 ? 1 : 0) : 0), yy = top + H - 18 - (wide ? Math.floor(i / 2) : i) * 28; g.box("n" + v, bx, yy, 27, 25, { t: String(v), size: 14, bold: true, r: 12, c: v === st.v ? "g1" : st.f === +f ? "g2" : "g0", on: v === st.v, fill: "tint" }); }); y = top + H + 14; const row = (key, lab, f0, c0) => { g.text(key + "l", x0 - 8, y + 4, g.t(lab), { size: 12, c: "soft", a: "end" }); for (let f = 1; f <= F; f++) f0(f); y += 26; }; row("f", ["số lần f", "times f"], (f) => g.text("tf" + f, X(f), y + 4, String(f), { size: 13, c: "soft" })); row("c", ["có[f]", "with[f]"], (f) => { const k = (by[f] || []).length, tch = st.o !== st.w && (f === st.o || f === st.w); g.box("tc" + f, X(f), y + 4, 34, 24, { t: String(k), size: 14, bold: true, c: st.f === f ? (k ? "g2" : "red") : tch ? "g1" : undefined, on: tch || st.f === f, fill: tch || st.f === f ? "tint" : "pane" }); }); y += 8; const sh = ops.slice(1, 13).map((o, i) => (o === "add" ? `+${args[i + 1][0]}` : o === "deleteOne" ? `−${args[i + 1][0]}` : `${args[i + 1][0]}×?${st.q >= i + 1 ? (answer[i + 1] ? " ✓" : " ✗") : ""}`)); chips("q", sh, (_, i) => (i + 1 === st.q ? "g1!" : i + 1 > st.q ? "-" : ops[i + 1] === "hasFrequency" ? (answer[i + 1] ? "g2" : "red") : ""), { size: 12.5, h: 25, min: 30 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
