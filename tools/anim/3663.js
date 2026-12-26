const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3663, Find The Least Frequent Digit. Count how often each digit appears, then scan the digits from 0 to 9, skipping those that never appear. Replacing the best only when the count is strictly smaller makes ties go to the smaller digit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 5 to 8 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [73372554] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1553322] },
    ex1: { name: ["Các chữ số đều hòa", "All digits tie"], input: [9988] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(10000, 99999999)];
  },
  code: [
    "freq = [0] * 10",
    "for ch in str(n):",
    "    freq[int(ch)] += 1",
    "best = -1",
    "for d in range(10):",
    "    if freq[d] > 0 and (best == -1 or freq[d] < freq[best]):",
    "        best = d",
    "return best",
  ],

  record([N]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(N)].map(Number), C = Array(10).fill(0); D.forEach((d) => C[d]++);
    const answer = [...new Set(D)].sort((a, b) => D.filter((x) => x === a).length - D.filter((x) => x === b).length || a - b)[0], zero = C.indexOf(0), low = C[answer], ties = C.map((c, d) => d).filter((d) => C[d] === low), Z = Array(10).fill("");
    const times = (c) => (c === 1 ? "once" : c === 2 ? "twice" : `${c} times`);
    push(0, ["Chữ số nào xuất hiện ít nhất?", "Which digit appears least often?"], ["Chỉ xét các chữ số <b>có mặt</b> trong n. Nếu hòa thì chọn chữ số <b>nhỏ hơn</b>.", "Only digits that <b>are in</b> n count. On a tie, take the <b>smaller</b> digit."], { C: Z, d: -1 });
    push(0, [`Đáp án: chữ số ${answer}`, `The answer: digit ${answer}`], [`Chữ số <b>${answer}</b> có mặt ${low} lần, ít nhất.${ties.length > 1 ? ` Hòa với ${ties.slice(1).join(", ")}, và ${answer} nhỏ nhất.` : ""}`, `Digit <b>${answer}</b> appears ${times(low)}, the fewest.${ties.length > 1 ? ` It ties with ${ties.slice(1).join(", ")}, and ${answer} is the smallest.` : ""}`], { C: Z, d: -1, win: answer });
    push(1, zero < 0 ? ["Lấy ô nhỏ nhất trong bảng đếm?", "Take the smallest count?"] : [`Lấy ô nhỏ nhất: chữ số ${zero}?`, `Take the smallest count: digit ${zero}?`], zero < 0 ? ["Lần này đúng, vì cả 10 chữ số đều có mặt. Thiếu một chữ số là sai ngay.", "It works here because all 10 digits appear. With one missing, it goes wrong."] : [`Số lần của ${zero} là 0, nhỏ nhất thật, nhưng ${zero} <b>không hề có</b> trong ${N}.`, `Digit ${zero} has count 0, the smallest indeed, but it is <b>not in</b> ${N} at all.`], { C, d: -1, bad: zero });
    push(1, ["Bỏ qua ô 0, duyệt từ nhỏ tới lớn", "Skip zeros, scan from small to large"], ["Chỉ đổi khi số lần <b>nhỏ hơn hẳn</b>. Khi hòa thì giữ nguyên, tức là giữ chữ số nhỏ hơn.", "Switch only when the count is <b>strictly smaller</b>. On a tie nothing changes, so the smaller digit stays."], { C: Z, d: -1 });
    push(2, ["Đếm từng chữ số", "Count every digit"], [`Đi qua ${D.length} chữ số của ${N}, cộng vào đúng ô.`, `Go through the ${D.length} digit${es(D.length)} of ${N}, adding to the right cell.`], { C, d: -1, all: true, lines: [0, 1, 2, 3] });
    let best = -1;
    for (let d = 0; d < 10; d++) { if (!C[d]) { let e = d; while (e < 9 && !C[e + 1]) e++; const one = e === d; push(2, one ? [`Chữ số ${d}: không có mặt`, `Digit ${d}: not there`] : [`Chữ số ${d} đến ${e}: không có mặt`, `Digits ${d} to ${e}: not there`], ["Số lần bằng 0, bỏ qua.", "The count is 0, so skip."], { C, d, e, best, lines: [4, 5] }); d = e; continue; }
    const old = best, up = best < 0 || C[d] < C[best]; if (up) best = d; push(2, [`Chữ số ${d}: ${C[d]} lần`, `Digit ${d}: ${times(C[d])}`], old < 0 ? [`Chữ số đầu tiên có mặt, tạm giữ <b>${d}</b>.`, `The first digit that appears, so keep <b>${d}</b> for now.`] : up ? [`${C[d]} < ${C[old]}, đổi sang <b>${d}</b>.`, `${C[d]} < ${C[old]}, so switch to <b>${d}</b>.`] : C[d] === C[old] ? [`Hòa với ${old}. Giữ <b>${old}</b> vì nhỏ hơn.`, `A tie with ${old}. Keep <b>${old}</b>, the smaller one.`] : [`${C[d]} > ${C[old]}, giữ <b>${old}</b>.`, `${C[d]} > ${C[old]}, so keep <b>${old}</b>.`], { C, d, e: d, best, lines: up ? [4, 5, 6] : [4, 5] }); }
    if (best !== answer) throw new Error("recorded run differs from sorting");
    end([`Chữ số ít gặp nhất: <b>${answer}</b>.`, `The least frequent digit: <b>${answer}</b>.`], ["Đi qua mỗi chữ số một lần rồi xem 10 ô: <b>O(số chữ số)</b>. Bộ nhớ: 10 ô.", "One pass over the digits, then 10 cells: <b>O(number of digits)</b>. Memory: 10 cells."], ["Tìm ít nhất trong bảng đếm thì phải <b>bỏ các ô 0</b>. Luật hòa có thể gói vào <b>thứ tự duyệt</b> và dấu so sánh.", "When looking for the least in a count table, <b>skip the zeros</b>. A tie rule can live in the <b>scan order</b> and the comparison."], { C, d: 10, win: answer, best: -1, lines: [7] });
    return { answer, steps, D };
  },

  draw(st, g, { D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h1", ["số n", "the number n"], { size: 13.5 });
    cells("n", D, (v) => (st.win === v ? "g2#" : st.d >= 0 && st.d < 10 && v === st.d ? "g1#" : st.all ? "g0#" : "g0"), { idx: false, max: 40 });
    y += 6;
    table("t", [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], st.C], (v, i, j) => (st.win === j && (i === 0 || v !== "") ? "g2#" : st.bad === j ? "red#" : j >= st.d && j <= st.e && st.d >= 0 ? (st.C[j] ? "g1#" : "red") : st.best === j ? "g2" : i === 0 ? "line" : v === "" ? "line~" : v === 0 ? "line-" : "g0"), { side: [["chữ số", "digit"], ["số lần", "count"]], sw: 50, h: 34, max: 40 });
    y += 4;
    if (st.done) ans(String(answer)); else note("b", st.best >= 0 ? [`đang giữ: chữ số ${st.best}, ${st.C[st.best]} lần`, `keeping: digit ${st.best}, count ${st.C[st.best]}`] : [" ", " "], { size: 15, bold: true, c: "g2" });
    g.text("floor", 0, y, "");
  },
};
