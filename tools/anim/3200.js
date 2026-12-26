const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3200, Maximum Height of a Triangle. Once the colour of the first row is chosen every other row is forced, so there are only two triangles to build. Build both row by row and keep the taller. Viewers play, pause, step or scrub, switch language, change speed and try random counts of 1 to 14 balls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 4] },
    ex1: { name: ["Một màu quá ít", "Too few of one colour"], input: [10, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 14), r(1, 14)];
  },
  code: [
    "def build(first, second):",
    "    have, h = [first, second], 0",
    "    while have[h % 2] >= h + 1:",
    "        have[h % 2] -= h + 1",
    "        h += 1",
    "    return h",
    "return max(build(red, blue), build(blue, red))",
  ],

  record([R, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [["đỏ", "red"], ["xanh", "blue"]], build = (f) => { const have = [R, B], S = [[...have]]; let h = 0; while (have[(h + f) % 2] >= h + 1) { have[(h + f) % 2] -= h + 1; h++; S.push([...have]); } return { h, S }; };
    const T = [build(0), build(1)], hs = T.map((t) => t.h), answer = Math.max(...hs), w = hs[0] >= hs[1] ? 0 : 1;
    let plain = 0; for (let h = 1; h < 30; h++) { let o = 0, e = 0; for (let k = 1; k <= h; k++) k % 2 ? (o += k) : (e += k); if ((o <= R && e <= B) || (o <= B && e <= R)) plain = h; } if (plain !== answer) throw new Error("differs from the row sums");
    let tot = 0; while ((tot + 1) * (tot + 2) / 2 <= R + B) tot++;
    const big = R > B ? 0 : 1, bad = R !== B && hs[big] < answer, full = { a: hs[0], b: hs[1] };
    push(0, [`${R} bi đỏ, ${B} bi xanh`, `${R} red, ${B} blue`], ["Hàng k có k viên <b>cùng màu</b>, hai hàng liền nhau <b>khác màu</b>. Xếp được tam giác cao mấy hàng?", "Row k has k balls of <b>one colour</b>, and touching rows <b>differ</b>. How many rows can the triangle have?"], { a: 0, b: 0 });
    push(0, [`Cao nhất ${answer} hàng`, `The tallest has ${answer} row${es(answer)}`], hs[0] === hs[1] ? ["Bắt đầu bằng màu nào cũng cao như nhau.", "Either starting colour gives the same height."] : [`Hàng đầu màu <b>${N[w][0]}</b>.`, `The first row is <b>${N[w][1]}</b>.`], { a: w ? 0 : hs[0], b: w ? hs[1] : 0, win: 1 });
    push(1, bad ? [`Màu nhiều hơn đi trước? Chỉ được ${hs[big]}`, `Start with the larger pile? Only ${hs[big]}`] : tot > answer ? [`Chỉ nhìn tổng số bi? ${tot} là quá cao`, `Just look at the total? ${tot} is too high`] : ["Chọn đại một màu đi trước?", "Pick any colour to start?"], bad ? [`Có nhiều bi <b>${N[big][0]}</b> hơn, nhưng để nó đi trước thì tam giác <b>thấp hơn</b>. Đoán màu là không chắc.`, `There are more <b>${N[big][1]}</b> balls, yet starting with them gives a <b>lower</b> triangle. Guessing is not safe.`] : tot > answer ? [`${R + B} viên đủ cho ${tot} hàng nếu bỏ qua màu, nhưng <b>màu phải xen kẽ</b> nên không được.`, `${R + B} balls would fill ${tot} row${es(tot)} without colours, but the colours <b>must alternate</b>.`] : ["Chọn sai màu có thể làm tam giác thấp đi, mà nhìn số bi thì <b>khó đoán</b>.", "The wrong choice may lower the triangle, and the counts alone <b>do not tell</b> which it is."], bad ? { a: big ? 0 : hs[0], b: big ? hs[1] : 0, miss: big + 1 } : { a: 0, b: 0 });
    push(1, ["Chỉ có hai cách tô", "There are only two colourings"], ["Màu hàng 1 đã chọn thì hàng 1, 3, 5… cùng màu đó, hàng 2, 4, 6… màu kia. Vậy <b>thử cả hai</b>.", "Once row 1 is chosen, rows 1, 3, 5… share its colour and rows 2, 4, 6… take the other. So <b>try both</b>."], { a: 0, b: 0 });
    T.forEach((t, f) => { for (let h = 0; h <= t.h; h++) { const c = (h + f) % 2, have = t.S[h][c], ok = h < t.h, s = (x) => (f ? { a: hs[0], b: x } : { a: x, b: 0 });
      push(2, ok ? [`Hàng ${h + 1}: dùng ${h + 1} viên ${N[c][0]}`, `Row ${h + 1}: use ${h + 1} ${N[c][1]}`] : [`Hàng ${h + 1}: thiếu bi ${N[c][0]}, dừng ở ${h}`, `Row ${h + 1}: short of ${N[c][1]}, stop at ${h}`], ok ? [`${h ? "" : `<b>Bắt đầu bằng ${N[f][0]}.</b> `}Có ${have}, còn lại ${have - h - 1}.`, `${h ? "" : `<b>Starting with ${N[f][1]}.</b> `}There ${have === 1 ? "was" : "were"} ${have}, now ${have - h - 1} left.`] : [`Cần ${h + 1} viên mà chỉ còn <b>${have}</b>.`, `It needs ${h + 1} but only <b>${have}</b> ${have === 1 ? "is" : "are"} left.`], { ...s(ok ? h + 1 : h), now: f + 1, miss: ok ? 0 : f + 1, lines: ok ? [2, 3, 4] : [2, 5] }); } });
    end([hs[0] === hs[1] ? `Hai cách đều cao <b>${answer}</b>.` : `So ${hs[0]} với ${hs[1]}: cao nhất là <b>${answer}</b>.`, hs[0] === hs[1] ? `Both ways reach <b>${answer}</b>.` : `Between ${hs[0]} and ${hs[1]}, the taller is <b>${answer}</b>.`], ["Cao h hàng tốn khoảng h²/2 viên, nên chỉ lặp cỡ <b>√(đỏ + xanh)</b> lần.", "Height h uses about h²/2 balls, so the loop runs about <b>√(red + blue)</b> times."], ["Khi một lựa chọn đầu tiên <b>ép buộc</b> mọi thứ sau đó, hãy thử hết các lựa chọn đầu rồi mô phỏng.", "When one first choice <b>forces</b> everything after it, try each first choice and simulate."], { ...full, win: 1, lines: [6] });
    return { answer, steps, T, hs, R, B };
  },

  draw(st, g, { T, hs, R, B, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pw = (W - 12) / 2, mx = Math.max(...hs) + 1, d = Math.min(26, (pw - 6) / mx), top = 34, C = ["red", "g0"];
    [0, 1].forEach((f) => { const cx = f ? W - pw / 2 - 2 : pw / 2 + 2, h = f ? st.b : st.a, S = T[f].S, best = st.win && h === answer, idle = st.now && st.now !== f + 1;
    g.text("t" + f, cx, 12, f ? ["xanh trước", "blue first"] : ["đỏ trước", "red first"], { size: 14.5, bold: true, c: C[f] });
    for (let k = 0; k < h; k++) for (let j = 0; j <= k; j++) g.box(`b${f}_${k}_${j}`, cx + (j - k / 2) * d, top + (k + .5) * d, d - 2, d - 2, { t: "", r: d / 2, c: C[(k + f) % 2], fill: "solid" });
    if (st.miss === f + 1) { const c = (h + f) % 2, hv = S[h][c]; for (let j = 0; j <= h; j++) g.box(`b${f}_${h}_${j}`, cx + (j - h / 2) * d, top + (h + .5) * d, d - 2, d - 2, { t: "", r: d / 2, c: C[c], fill: j < hv ? "tint" : "none", dash: j >= hv }); }
    const yy = top + mx * d + 18; [0, 1].forEach((c) => { g.box(`l${f}${c}`, cx + (c ? 28 : -28), yy, 48, 26, { t: S[h][c], size: 15, bold: true, r: 13, c: C[c], fill: "tint", ink: "ink" }); });
    g.text("ll" + f, cx, yy + 24, ["bi còn lại", "balls left"], { size: 12.5 });
    g.text("h" + f, cx, yy + 47, h || st.now === f + 1 ? [`cao ${h}`, `height ${h}`] : "", { size: 16, bold: true, c: best ? "g2" : "ink" }); });
    y = top + mx * d + 84; if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
