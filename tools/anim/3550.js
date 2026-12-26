const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3550, Smallest Index With Digit Sum Equal to Index. Walk from the left, add up the digits of each number and stop at the first index equal to that sum. The first match is the smallest index. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 12, 30, 11, 22, 14]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2]] },
    ex1: { name: ["Không có", "No match"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7); return [arr(n, (i) => (Math.random() < .25 && i ? i + 9 * r(0, 4) : r(1, 60)))];
  },
  code: [
    "for i, x in enumerate(nums):",
    "    s = 0",
    "    while x > 0:",
    "        s += x % 10",
    "        x //= 10",
    "    if s == i:",
    "        return i",
    "return -1",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, dg = A.map((x) => String(x).split("").map(Number)), D = A.map((x) => { let s = 0; while (x > 0) { s += x % 10; x = Math.floor(x / 10); } return s; });
    const answer = dg.findIndex((d, i) => d.reduce((a, b) => a + b, 0) === i);
    if (D.findIndex((s, i) => s === i) !== answer) throw new Error("two digit sums differ");
    const nv = A.findIndex((x, i) => x === i), last = D.map((s, i) => (s === i ? i : -1)).reduce((a, b) => Math.max(a, b), -1), ex = (i) => dg[i].join(" + "), an = String(answer).replace("-", "−"), nvs = String(nv).replace("-", "−");
    push(0, ["Tổng chữ số bằng đúng chỉ số", "A digit sum equal to the index"], ["Tìm chỉ số i <b>nhỏ nhất</b> mà các chữ số của nums[i] cộng lại đúng bằng i. Không có thì trả về −1.", "Find the <b>smallest</b> index i where the digits of nums[i] add up to exactly i. If there is none, return −1."], { k: -1 });
    push(0, [`Đáp án: ${an}`, `The answer: ${an}`], answer < 0 ? ["Không chỉ số nào khớp với tổng chữ số của nó.", "No index matches its digit sum."] : [`Ở chỉ số ${answer} là số ${A[answer]}, có tổng chữ số <b>${dg[answer].length > 1 ? ex(answer) + " = " : ""}${answer}</b>.`, `Index ${answer} holds ${A[answer]}, whose digit sum is <b>${dg[answer].length > 1 ? ex(answer) + " = " : ""}${answer}</b>.`], { k: -1, hit: answer });
    push(1, ["So thẳng số đó với chỉ số?", "Compare the number itself with the index?"], nv === answer ? [`Ở ví dụ này kết quả tình cờ cũng là ${nvs}. Nhưng số 11 ở chỉ số 2 phải được tính, dù 11 ≠ 2.`, `Here that happens to give ${nvs} too. But an 11 at index 2 must count, even though 11 ≠ 2.`] : [`Cách đó trả về <b>${nvs}</b>, sai. ${answer >= 0 ? `Nó bỏ qua số ${A[answer]}: ${A[answer]} ≠ ${answer}, nhưng tổng chữ số thì khớp.` : ""}`, `That returns <b>${nvs}</b>, which is wrong. ${answer >= 0 ? `It skips ${A[answer]}: ${A[answer]} ≠ ${answer}, but the digit sum does match.` : ""}`], { k: -1, raw: nv === answer ? -1 : answer });
    push(1, ["Bóc từng chữ số, đi từ trái sang", "Peel off the digits, going from the left"], ["Lấy chữ số cuối bằng x % 10, rồi bỏ nó đi bằng x // 10. Đi từ trái nên chỗ khớp <b>đầu tiên</b> cũng là chỉ số nhỏ nhất.", "Take the last digit with x % 10, then drop it with x // 10. Going from the left, the <b>first</b> match is also the smallest index."], { k: -1 });
    const stop = answer < 0 ? n - 1 : answer; for (let i = 0; i <= stop; i++) { const ok = D[i] === i; push(2, [`i = ${i}: tổng ${D[i]} ${ok ? "=" : "≠"} ${i}`, `i = ${i}: sum ${D[i]} ${ok ? "=" : "≠"} ${i}`], [`${dg[i].length > 1 ? `Số ${A[i]}: ${ex(i)} = ${D[i]}. ` : `Số ${A[i]} chỉ có một chữ số. `}${ok ? "<b>Khớp, dừng ngay</b>." : "Không khớp, đi tiếp."}`, `${dg[i].length > 1 ? `The number ${A[i]}: ${ex(i)} = ${D[i]}. ` : `The number ${A[i]} has a single digit. `}${ok ? "<b>A match, stop here</b>." : "No match, move on."}`], { k: i, show: 1, lines: ok ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5] }); }
    if (answer < 0) push(2, ["Hết mảng, không chỗ nào khớp", "The array is used up, no match"], ["Trả về <b>−1</b>.", "Return <b>−1</b>."], { k: n, lines: [7] });
    end([answer < 0 ? "Không có chỉ số nào: <b>−1</b>." : `Chỉ số nhỏ nhất là <b>${answer}</b>.${last > answer ? ` Chỉ số ${last} cũng khớp, nhưng lớn hơn.` : ""}`, answer < 0 ? "No such index: <b>−1</b>." : `The smallest index is <b>${answer}</b>.${last > answer ? ` Index ${last} matches too, but it is larger.` : ""}`], ["Mỗi số có nhiều nhất 4 chữ số, nên cả mảng chỉ tốn <b>O(n)</b>.", "Each number has at most 4 digits, so the whole array takes <b>O(n)</b>."], ["Cần cái <b>nhỏ nhất, đầu tiên</b>? Duyệt theo thứ tự và dừng ở chỗ khớp đầu tiên. Cặp <b>% 10</b> và <b>// 10</b> bóc được mọi chữ số.", "Need the <b>smallest or first</b> one? Scan in order and stop at the first match. The pair <b>% 10</b> and <b>// 10</b> peels off every digit."], { k: stop + (answer < 0 ? 1 : 0) });
    return { answer, steps, A, D, dg, an };
  },

  draw(st, g, { A, D, dg, an, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const n = A.length, sw = 76, win = (j) => (st.done || st.hit !== undefined) && j === answer, sum = (j) => j <= st.k || st.hit === j || st.raw === j;
    const T = table("t", [A, D.map((d, j) => (sum(j) ? d : ""))], (v, i, j) => (st.raw === j ? (i ? "g2" : "red") : win(j) || (j === st.k && D[j] === j) ? "g2#" : j === st.k ? "g1!" : j < st.k ? "line" : i ? "line~" : "g0"), { top: A.map((_, j) => j), side: [["số", "number"], ["tổng chữ số", "digit sum"]], sw, max: 50, h: 38, size: 18 });
    if (st.show) { const d = dg[st.k], ok = D[st.k] === st.k, c = ok ? "g2" : "g1"; y += 10; const p = 40, tot = d.length * p + 40, x0 = W / 2 - tot / 2; d.forEach((v, i) => { g.box("d" + i, x0 + (i + .5) * p - 6, y + 18, 28, 32, { t: v, size: 18, bold: true, r: 6, c, from: [T.X(st.k), T.Y(0)] }); g.text("o" + i, x0 + (i + 1) * p - 6, y + 18, i < d.length - 1 ? "+" : "=", { size: 17, bold: true }); }); g.text("s", x0 + tot - 24, y + 18, D[st.k], { size: 20, bold: true, c }); y += 42; note("cmp", ok ? [`bằng chỉ số ${st.k}`, `equal to the index ${st.k}`] : [`khác chỉ số ${st.k}`, `different from the index ${st.k}`], { size: 15, bold: true, c: ok ? "g2" : "red" }); }
    if (st.done) { y += 6; ans(an); }
    g.text("floor", 0, y, "");
  },
};
