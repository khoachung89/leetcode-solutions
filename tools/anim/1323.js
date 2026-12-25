const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1323, Maximum 69 Number. Turning the leftmost six into a nine gains the most. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a greedy place value visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9669] },
    last: { name: ["Số 6 ở cuối", "A six at the end"], input: [9996] },
    none: { name: ["Toàn số 9", "All nines"], input: [9999] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [+Array.from({ length: 3 + f(2) }, () => "69"[f(2)]).join("")]; },
  code: [
    "place, best, n = 1, -1, num",
    "while n:",
    "    if n % 10 == 6:",
    "        best = place",
    "    n //= 10",
    "    place *= 10",
    "return num + 3 * best if best > 0 else num",
  ],

  record([num]) {
    const s = String(num), L = s.length, steps = [], vi = (v) => v.toLocaleString("vi-VN"), en = (v) => v.toLocaleString("en-US");
    // Reference answer: try changing every digit in turn.
    const plain = Math.max(num, ...[...s].map((c, i) => +(s.slice(0, i) + (c === "6" ? "9" : "6") + s.slice(i + 1)))), hit = s.indexOf("6");
    let best = -1;
    const calc = () => [{ c: "g2", t: [`best <strong>${best < 0 ? "−1" : vi(best)}</strong>`, `best <strong>${best < 0 ? "−1" : en(best)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, mark: -1, ...extra });

    push(0, ["Đổi nhiều nhất một chữ số", "Change at most one digit"], [`Số <b>${num}</b> chỉ gồm 6 và 9. Được đổi một chữ số: 6 thành 9 hoặc 9 thành 6. Làm cho số <b>lớn nhất</b>.`, `<b>${num}</b> has only 6s and 9s. You may flip one digit, 6 to 9 or 9 to 6. Make it <b>as large as possible</b>.`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], hit < 0 ? ["Toàn số 9 rồi, không đổi gì.", "It is all nines, so change nothing."] : ["Đổi số 6 bên trái nhất.", "Flip the leftmost 6."], { flip: hit });
    push(1, ["Thử đổi từng chữ số?", "Try flipping each digit?"], [`Chỉ ${L} cách nên cũng nhanh. Nhưng nhìn kỹ thì không cần thử.`, `There are only ${L} way${L === 1 ? "" : "s"}, so it is fast. Yet a closer look saves the trying.`]);
    push(1, ["6 thành 9 là cộng 3 ở hàng đó", "6 to 9 adds 3 at that place"], ["Hàng càng cao thì lời càng nhiều: <b>300 hơn 30 hơn 3</b>. Vậy đổi <b>số 6 ở hàng cao nhất</b>.", "The higher the place, the more you gain: <b>300 beats 30 beats 3</b>. So flip <b>the 6 in the highest place</b>."], { gain: true });

    push(2, ["Đọc từ hàng đơn vị", "Read from the ones"], ["best nhớ hàng của số 6 gặp sau cùng.", "best remembers the place of the last 6 met."], { calc: calc(), lines: [0] });
    for (let k = 0, place = 1; k < L; k++, place *= 10) { const i = L - 1 - k, six = s[i] === "6"; if (six) best = place; push(2, [`Hàng ${vi(place)}: chữ số ${s[i]}`, `Place ${en(place)}: digit ${s[i]}`], six ? [`Số 6 ở hàng cao hơn: best = <b>${vi(place)}</b>.`, `A 6 in a higher place: best = <b>${en(place)}</b>.`] : ["Số 9 thì để yên.", "Leave a 9 alone."], { i, mark: best > 0 ? L - String(best).length : -1, calc: calc(), lines: six ? [1, 2, 3, 4, 5] : [1, 2, 4, 5] }); }
    const answer = best > 0 ? num + 3 * best : num;
    push(2, best > 0 ? [`${num} + 3 × ${vi(best)} = ${answer}`, `${num} + 3 × ${en(best)} = ${answer}`] : ["Không có số 6 nào", "There is no 6"], best > 0 ? ["Đúng bằng đổi số 6 đó thành 9.", "The same as turning that 6 into a 9."] : ["Giữ nguyên số ban đầu.", "Keep the number as it is."], { flip: hit, calc: calc(), lines: [6] });
    if (answer !== plain) throw new Error("recorded run differs from trying every flip");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { flip: hit, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ số một bước: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "One step per digit: <b>O(log n)</b> time, <b>O(1)</b> memory."], { flip: hit });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn số lớn nhất thì <b>ưu tiên hàng cao nhất</b>. Python viết gọn: str(num).replace(\"6\", \"9\", 1). Bài 670 cũng tham lam như vậy.", "To make a number large, <b>favour the highest place</b>. In Python: str(num).replace(\"6\", \"9\", 1). 670 is greedy in the same way."], { flip: hit });
    return { s, L, answer, steps };
  },

  draw(st, g, { s, L }) {
    const { W } = g, p = Math.min(84, (W - 12) / Math.max(L, 4)), c = p - 10, y = 34 + c / 2, y2 = y + c + 66, X = (i) => W / 2 + (i - (L - 1) / 2) * p, pw = (i) => 10 ** (L - 1 - i);
    [...s].forEach((ch, i) => { const six = ch === "6", w = String(pw(i)).length, m = st.mark === i || st.flip === i; g.text("p" + i, X(i), 13, [pw(i).toLocaleString("vi-VN"), pw(i).toLocaleString("en-US")], { size: Math.min(15, (p - 4) / (w + 1) * 1.8), c: "soft" }); g.box("d" + i, X(i), y, c, c, { t: ch, size: c * .52, bold: true, c: m ? "g2" : six ? "g1" : "g0", fill: six ? "tint" : "pane", on: st.i === i || (m && st.i === undefined) }); if (st.gain && six) { const t = `+${3 * pw(i)}`; g.text("g" + i, X(i), y + c / 2 + 22, t, { size: Math.min(20, (p - 4) / t.length * 1.7), bold: true, c: "g2" }); } });
    if (st.mark >= 0) g.text("b", X(st.mark), y + c / 2 + 22, "best", { size: 17, bold: true, c: "g2" });
    if (st.flip !== undefined) { [...s].forEach((ch, i) => { const f = st.flip === i; g.box("r" + i, X(i), y2, c, c, { t: f ? "9" : ch, size: c * .52, bold: true, c: f ? "g2" : "g0", fill: f ? "tint" : "pane", on: f }); }); if (st.flip >= 0) g.line("dn", X(st.flip), y + c / 2 + 8, X(st.flip), y2 - c / 2 - 10, { arrow: true, c: "g2", w: 3 }); }
    g.text("floor", 0, y2 + c / 2 + 10, "");
  },
};
