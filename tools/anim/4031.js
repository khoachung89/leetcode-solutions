const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4031, Find All Numbers Disappeared in an Array II. Tick every number that appears, then read the number line once from left to right: a missing number opens a stretch, and the next ticked one closes it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 7, 3], 1, 12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5], 2, 3] },
    ex1: { name: ["Thiếu cả đoạn", "All of it is missing"], input: [[1, 1], 5, 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 6), b = a + r(0, 9); return [arr(r(1, 9), () => r(1, 16)), a, b];
  },
  code: [
    ["có = bảng đánh dấu, có[x] = đúng với mỗi x trong nums", "seen = table of marks, seen[x] = true for each x in nums"],
    ["x = lower", "x = lower"],
    ["khi x ≤ upper:", "while x ≤ upper:"],
    ["    nếu có[x]:   x += 1, đi tiếp", "    if seen[x]:   x += 1, continue"],
    ["    đầu = x", "    begin = x"],
    ["    khi x ≤ upper và chưa có[x]:   x += 1", "    while x ≤ upper and not seen[x]:   x += 1"],
    ["    thêm [đầu, x − 1] vào đáp án", "    append [begin, x − 1] to the answer"],
    ["return đáp án", "return answer"],
  ],

  record([A, lo, hi]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const has = new Set(A), N = Array.from({ length: Math.min(hi - lo + 1, 400) }, (_, i) => lo + i), answer = []; let x = lo; while (x <= hi) { if (has.has(x)) { x++; continue; } const b = x; while (x <= hi && !has.has(x)) x++; answer.push([b, x - 1]); }
    const show = answer.length ? answer.slice(0, 8).map((t) => `[${t.join(", ")}]`).join(", ") : "[]", out = [...new Set(A.filter((v) => v < lo || v > hi))], dup = A.length > has.size, inside = N.filter((v) => has.has(v)), c = answer.length;
    push(0, [`Số nào từ ${lo} đến ${num(hi)} bị thiếu?`, `Which numbers from ${lo} to ${numE(hi)} are missing?`], ["Mảng cho biết những số <b>có mặt</b>. Ta cần những số còn lại trong đoạn.", "The array tells which numbers <b>are present</b>. We want the others in the range."], {});
    push(0, ["Gom các số thiếu thành đoạn", "Group the missing numbers"], [c ? `Các số thiếu liền nhau viết gọn thành [đầu, cuối]: <b>${show}</b>.` : "Không thiếu số nào, nên đáp án là danh sách <b>rỗng</b>.", c ? `Neighbouring missing numbers are written as [first, last]: <b>${show}</b>.` : "Nothing is missing, so the answer is an <b>empty</b> list."], { tick: true, upto: c });
    push(1, ["Tìm từng số trong mảng?", "Look for each number in the array?"], ["100.000 số trong đoạn, mỗi số dò cả mảng 100.000 phần tử: <b>10 tỉ</b> lần so sánh.", "100,000 numbers in the range, each searched in an array of 100,000: <b>10 billion</b> comparisons."], {});
    push(1, ["Số trùng và số ở ngoài", "Repeats and outsiders"], [`Mảng ${dup ? "có số <b>lặp lại</b>" : "có thể có số <b>lặp lại</b>"} và ${out.length ? `có số <b>nằm ngoài đoạn</b> (${out.join(", ")})` : "có thể có số <b>nằm ngoài đoạn</b>"}. Đánh dấu thì cả hai đều vô hại.`, `The array ${dup ? "has <b>repeats</b>" : "may have <b>repeats</b>"} and ${out.length ? `has numbers <b>outside the range</b> (${out.join(", ")})` : "may have numbers <b>outside the range</b>"}. With marks, both are harmless.`], { out: true });
    push(2, ["Đánh dấu số có mặt", "Tick the numbers present"], [inside.length ? `Đi qua mảng một lần, đánh dấu ${inside.slice(0, 12).join(", ")}. Sau đó hỏi số nào cũng trả lời ngay.` : "Đi qua mảng một lần. Không số nào rơi vào đoạn, nên không có dấu nào.", inside.length ? `One pass over the array ticks ${inside.slice(0, 12).join(", ")}. After that, any number is answered at once.` : "One pass over the array. No number falls in the range, so nothing is ticked."], { tick: true, upto: 0, lines: [0] });
    let p = lo; answer.slice(0, 8).forEach(([b, e], i) => { if (p < b) push(2, [`Đi qua ${p === b - 1 ? `số ${p}` : `${p} đến ${b - 1}`}`, `Pass ${p === b - 1 ? p : `${p} to ${b - 1}`}`], ["Đã có dấu, <b>đi tiếp</b>.", "Ticked already, <b>move on</b>."], { tick: true, upto: i, at: [p, b - 1], lines: [2, 3] }); push(2, [`Đoạn thiếu [${b}, ${num(e)}]`, `Missing stretch [${b}, ${numE(e)}]`], [`Mở đoạn ở <b>${b}</b>, kéo tới khi ${e < hi ? `gặp số ${e + 1} có dấu` : "hết đoạn cần xét"}: đóng ở <b>${num(e)}</b>.`, `Open at <b>${b}</b> and stretch until ${e < hi ? `${e + 1}, which is ticked` : "the range ends"}: close at <b>${numE(e)}</b>.`], { tick: true, upto: i + 1, cur: i, lines: [2, 4, 5, 6] }); p = e + 1; });
    if (p <= hi && c < 9) push(2, [`Đi qua ${p === hi ? `số ${p}` : `${p} đến ${hi}`}`, `Pass ${p === hi ? p : `${p} to ${hi}`}`], ["Đều đã có dấu. <b>Hết đoạn</b>.", "All ticked. <b>The range is over</b>."], { tick: true, upto: c, at: [p, hi], lines: [2, 3] });
    end([c ? `Các đoạn thiếu: <b>${show}</b>.` : "Không thiếu số nào: <b>[]</b>.", c ? `Missing stretches: <b>${show}</b>.` : "Nothing is missing: <b>[]</b>."], ["Một lượt đánh dấu, một lượt đọc: khoảng <b>200.000</b> bước.", "One pass to tick, one pass to read: about <b>200,000</b> steps."], ["Giá trị nhỏ thì dùng <b>bảng đánh dấu</b>, khỏi cần sắp xếp hay tìm kiếm.", "When values are small, use <b>a table of marks</b> instead of sorting or searching."], { tick: true, upto: c, lines: [7] });
    return { answer, steps, A, lo, hi, N };
  },

  draw(st, g, { A, lo, hi, N, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("an", ["mảng", "array"]); chips("a", A, (v) => (st.out && (v < lo || v > hi) ? "red~" : st.tick && v >= lo && v <= hi ? "g0" : ""));
    note("nn", [`các số từ ${lo} đến ${hi}`, `the numbers ${lo} to ${hi}`]);
    const done = answer.slice(0, st.upto || 0), hit = (v) => done.findIndex(([a, b]) => v >= a && v <= b), per = 7;
    for (let i = 0; i < N.length; i += per) { const row = N.slice(i, i + per); while (row.length < per && N.length > per) row.push(""); cells("n" + i, row, (v) => { if (v === "") return "-"; const h = hit(v), seen = st.tick && A.includes(v); return h >= 0 ? (st.done || h === st.cur ? "g1!" : "g1") : seen ? (st.at && v >= st.at[0] && v <= st.at[1] ? "g0!" : "g0") : st.tick ? "~" : ""; }, { idx: false, max: 42, h: 32, size: 16 }); y -= 4; }
    y += 6; if (st.tick) note("lg", ["xanh: có mặt, cam: đoạn thiếu", "blue: present, orange: missing stretch"]);
    if (done.length) chips("r", done.map((t) => `[${t.join(", ")}]`), (v, i) => (i === st.cur ? "g1!" : "g1"));
    if (st.done) ans(answer.length ? [`${answer.length} đoạn thiếu`, `${answer.length} missing stretch${answer.length === 1 ? "" : "es"}`] : ["không thiếu số nào", "nothing is missing"]);
    g.text("floor", 0, y, "");
  },
};
