const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3005, Count Elements With Maximum Frequency. Count how often each value appears, find the highest count, then add up the counts of every value that reaches it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 7, 2, 4, 9, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 3, 1, 4]] },
    ex1: { name: ["Mỗi số một lần", "Each number once"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 5))];
  },
  code: [
    "freq = Counter(nums)",
    "top = max(freq.values())",
    "total = 0",
    "for f in freq.values():",
    "    if f == top:",
    "        total += f",
    "return total",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...new Set(A)], cnt = (v) => A.filter((x) => x === v).length, top = Math.max(...V.map(cnt)), win = V.filter((v) => cnt(v) === top), plain = A.filter((v) => cnt(v) === top).length;
    const list = win.slice(0, 6).join(", ") + (win.length > 6 ? "…" : "");
    push(0, ["Những số xuất hiện nhiều nhất", "The numbers that appear most often"], ["Đếm <b>tổng số phần tử</b> thuộc về các giá trị xuất hiện nhiều nhất.", "Count <b>all the elements</b> whose value appears the most often."], { k: 0 });
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], [`${win.length > 1 ? "Các giá trị" : "Giá trị"} ${list} xuất hiện ${top} lần${win.length > 1 ? " mỗi số" : ""}, gồm <b>${plain}</b> phần tử.`, `${win.length > 1 ? "The values" : "The value"} ${list} appear${win.length > 1 ? "" : "s"} ${top === 1 ? "once" : top + " times"}${win.length > 1 ? " each" : ""}, which makes <b>${plain}</b> element${es(plain)}.`], { k: 0, W0: win });
    push(1, [`Trả về số lần cao nhất, ${top}?`, `Return the highest count, ${top}?`], win.length > 1 ? [`Có <b>${win.length} giá trị</b> cùng đạt mức ${top}, phải cộng hết: ${plain}, không phải ${top}.`, `<b>${win.length} values</b> reach ${top}, and all of them count: ${plain}, not ${top}.`] : ["Chỉ đúng khi một giá trị đứng đầu. <b>Đồng hạng</b> thì phải cộng hết.", "Right only when a single value leads. With <b>a tie</b>, all of them count."], { k: 0 });
    push(1, ["Đếm một lượt, nhớ vào bảng", "Count once and keep a table"], ["Đếm lại cả mảng cho từng phần tử là <b>O(n²)</b>. Bảng đếm chỉ cần <b>một lượt</b>.", "Recounting the array for each element is <b>O(n²)</b>. A table of counts needs <b>one pass</b>."], { k: 0 });
    push(2, ["Bảng đếm còn trống", "The table is empty"], ["Mỗi giá trị sẽ có một cột.", "Each value will get a column."], { k: 0, tb: true, lines: [0] });
    A.forEach((v, i) => { const c = A.slice(0, i + 1).filter((x) => x === v).length; push(2, [`Gặp ${v}: lần ${c === 1 ? "đầu" : "thứ " + c}`, `${v}: seen ${c === 1 ? "once" : c + " times"}`], c === 1 ? [`Số mới, mở cột cho ${v}.`, `A new value, so ${v} gets a column.`] : [`Cột ${v} cao lên ${c}.`, `Column ${v} grows to ${c}.`], { k: i + 1, now: i, tb: true, lines: [0] }); });
    push(2, [`Cột cao nhất: ${top}`, `The tallest column: ${top}`], ["Tìm mức cao nhất trước, rồi mới cộng.", "Find the highest level first, add afterwards."], { k: n, tb: true, top, lines: [1] });
    let answer = 0; for (const v of V) if (cnt(v) === top) answer += cnt(v); if (answer !== plain) throw new Error("wrong total");
    push(2, [win.length > 1 ? `Cộng ${win.length} cột cao ${top}` : `Chỉ một cột cao ${top}`, win.length > 1 ? `Add the ${win.length} columns of height ${top}` : `Just one column of height ${top}`], [`${win.slice(0, 8).map(() => top).join(" + ")}${win.length > 8 ? " + …" : ""}${win.length > 1 ? ` = <b>${answer}</b>` : ""}. Cột thấp hơn bỏ qua.`, `${win.slice(0, 8).map(() => top).join(" + ")}${win.length > 8 ? " + …" : ""}${win.length > 1 ? ` = <b>${answer}</b>` : ""}. Shorter columns are skipped.`], { k: n, tb: true, top, W0: win, lines: [2, 3, 4, 5] });
    end([`Tất cả <b>${answer}</b> phần tử.`, `<b>${answer}</b> element${es(answer)} in all.`], ["Một lượt để đếm, hai lượt ngắn trên bảng: <b>O(n)</b> thời gian và bộ nhớ.", "One pass to count and two short ones over the table: <b>O(n)</b> time and memory."], ["Cứ hỏi “mỗi giá trị có mấy lần?” là dùng <b>bảng đếm</b>. Nhớ xét trường hợp <b>đồng hạng</b>.", "“How many times does each value appear?” calls for a <b>table of counts</b>. Watch for <b>ties</b>."], { k: n, tb: true, top, W0: win, lines: [6] });
    return { answer, steps, A, n, V, top };
  },

  draw(st, g, { A, n, V, top, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const w0 = st.W0 || [], R = cells("a", A, (v, i) => (w0.includes(v) ? "g2#" : i === st.now ? "g1#" : i < st.k ? "soft" : "g0"), { idx: false, max: 46, h: 34 });
    if (st.tb) { y += 8; const m = V.length, c = Math.min(56, (W - 14) / m), hh = 26, base = y + top * hh + 4, X = (j) => W / 2 + (j - (m - 1) / 2) * c, H = V.map(() => 0);
    A.slice(0, st.k).forEach((v, i) => { const j = V.indexOf(v); H[j]++; g.box("u" + i, X(j), base - (H[j] - .5) * hh, c - 10, hh - 3, { t: "", r: 4, c: i === st.now ? "g1" : w0.includes(v) ? "g2" : "g0", fill: i === st.now || w0.includes(v) ? "solid" : "tint", from: [R.X(i), R.y] }); });
    g.line("bs", X(0) - c / 2, base + 1, X(m - 1) + c / 2, base + 1, { c: "line" });
    V.forEach((v, j) => { if (H[j]) { g.text("v" + j, X(j), base + 14, v, { size: 16, bold: true }); g.text("n" + j, X(j), base + 33, `×${H[j]}`, { size: 14, c: w0.includes(v) ? "g2" : "soft", bold: true }); } });
    if (st.top) g.line("tp", X(0) - c / 2, base - top * hh, X(m - 1) + c / 2, base - top * hh, { c: "g1", w: 2, dash: true, layer: 2 });
    y = base + 46; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
