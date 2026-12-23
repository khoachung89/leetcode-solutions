const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 233, Number of Digit One. One decimal position at a time turns through full cycles of 0 to 9 and one last unfinished cycle, and the numbers that show a 1 there are counted in blocks. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a digit counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2104] },
    small: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [13] },
    big: { name: ["Số rất lớn", "A huge number"], input: [824883294] },
  },
  random() { return [Math.floor(Math.random() * 10 ** (2 + Math.floor(Math.random() * 3))) + 1]; },
  code: [
    "total, m = 0, 1",
    "while m <= n:",
    "    high = n // (m * 10)",
    "    cur = (n // m) % 10",
    "    low = n % m",
    ["    total += high * m         # các vòng đủ", "    total += high * m         # full cycles"],
    ["    if cur > 1:               # vòng cuối", "    if cur > 1:               # last cycle"],
    "        total += m",
    "    elif cur == 1:",
    "        total += low + 1",
    "    m *= 10",
    "return total",
  ],

  record([n]) {
    const steps = [], F = (x) => [x.toLocaleString("vi-VN"), x.toLocaleString("en-US")], digits = String(n), D = digits.length, ones = (x) => (String(x).match(/1/g) || []).length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, got: {}, ...extra });
    // How many numbers in 0..n hold at least one 1: all of them minus those written without any 1.
    let clean = 0, free = true;
    for (let i = 0; i < D && free; i++) { const d = Number(digits[i]), rest = 9 ** (D - 1 - i); clean += (d > 1 ? d - 1 : d) * rest; if (d === 1) free = false; }
    const having = n + 1 - (clean + (free ? 1 : 0));

    const log = [];
    let total = 0;
    for (let m = 1, p = 0; m <= n; m *= 10, p++) {
      const high = Math.floor(n / (m * 10)), cur = Math.floor(n / m) % 10, low = n % m, full = high * m, extra = cur > 1 ? m : cur === 1 ? low + 1 : 0;
      log.push({ m, p, high, cur, low, full, extra, before: total });
      total += full + extra;
    }
    if (n <= 3000) { let c = 0; for (let x = 0; x <= n; x++) c += ones(x); if (c !== total) throw new Error("the formula differs from plain counting"); }
    const N = F(n), A = F(total), H = F(having), names = [["hàng đơn vị", "the units"], ["hàng chục", "the tens"], ["hàng trăm", "the hundreds"], ["hàng nghìn", "the thousands"]], place = (p) => names[p] || [`hàng 10^${p}`, `the 10^${p} place`];

    push(0, ["Viết hết các số, đếm chữ số 1", "Write every number, count the 1s"], [`Viết mọi số từ 0 tới <b>${N[0]}</b>. Chữ số 1 xuất hiện tất cả bao nhiêu lần?`, `Write down every number from 0 to <b>${N[1]}</b>. How many times does the digit 1 appear?`], { list: true });
    push(0, [`Ở đây có ${A[0]} lần`, `Here it appears ${total === 1 ? "once" : `${A[1]} times`}`], n >= 11 ? [`Con số nhỏ dưới mỗi ô là số chữ số 1 của nó. Lưu ý: số 11 được tính <b>hai lần</b>.`, `The small number under a cell counts its 1s. Note that 11 counts <b>twice</b>.`] : n ? ["Con số nhỏ dưới ô là số chữ số 1 trong số đó.", "The small number under a cell counts its 1s."] : ["Chỉ có số 0, không có chữ số 1 nào.", "There is only the number 0, and it has no 1."], { list: true, count: true });
    push(1, ["Đếm số nào có chữ số 1?", "Count the numbers that hold a 1?"], having !== total ? [`Có ${H[0]} số chứa chữ số 1, nhưng đáp án là <b>${A[0]}</b>. Những số như 11 có <b>nhiều chữ số 1</b>, đếm theo số sẽ bị thiếu.`, `${H[1]} numbers hold a 1, but the answer is <b>${A[1]}</b>. Numbers such as 11 have <b>several 1s</b>, so counting numbers misses some.`] : ["Với n nhỏ thế này thì vẫn đúng. Nhưng từ số 11 trở đi, có số chứa <b>nhiều chữ số 1</b>, nên đếm theo số sẽ bị thiếu.", "For such a small n that still works. But from 11 on, some numbers hold <b>several 1s</b>, so counting numbers misses some."], { list: true, count: true, twice: true });
    push(1, ["Đi qua từng số thì quá lâu", "Visiting every number takes too long"], [`Ở đây phải xem ${F(n + 1)[0]} số. Nhưng n có thể tới 1 tỷ, tức là khoảng <b>9 tỷ chữ số</b> phải xem.`, `Here that means looking at ${F(n + 1)[1]} number${n ? "s" : ""}. But n can be a billion, which means about <b>9 billion digits</b> to look at.`], { list: true });

    push(2, ["Đếm theo cột, không theo số", "Count by column, not by number"], ["Mỗi chữ số 1 nằm ở <b>đúng một hàng</b>: đơn vị, chục, trăm... Đếm riêng từng hàng rồi cộng lại là đủ, không sót, không trùng.", "Every written 1 sits in <b>exactly one place</b>: units, tens, hundreds... Count each place on its own and add. Nothing is missed or counted twice."], { digits: true, lines: [0] });
    push(2, ["Mỗi hàng quay như đồng hồ công tơ", "Each place turns like an odometer"], ["Khi đếm lên, chữ số ở một hàng quay 0, 1, 2... 9 rồi lặp lại. Mỗi chữ số đứng yên <b>m số liền nhau</b>, m là giá trị của hàng (1, 10, 100...).", "While counting up, the digit in a place turns 0, 1, 2... 9 and repeats. Each digit stays for <b>m numbers in a row</b>, where m is the place value (1, 10, 100...)."], { digits: true, wheel: true, lines: [2, 3, 4] });
    const got = {};
    if (!log.length) push(2, ["Không có hàng nào để đếm", "No place to count"], ["n = 0 nên m = 1 đã lớn hơn n. Vòng lặp không chạy lần nào.", "n = 0, so m = 1 is already larger than n. The loop never runs."], { digits: true, lines: [0, 1] });
    for (const e of log) {
      const h = F(e.high), m = F(e.m), ful = F(e.full), ex = F(e.extra), low = F(e.low), nm = place(e.p), calc = (t) => [{ c: "g0", t: [`bên trái: <strong>${h[0]}</strong>`, `left: <strong>${h[1]}</strong>`] }, { c: "red", t: [`tại đây: <strong>${e.cur}</strong>`, `here: <strong>${e.cur}</strong>`] }, { c: "g1", t: [`bên phải: <strong>${low[0]}</strong>`, `right: <strong>${low[1]}</strong>`] }, { c: "g2", t: [`tổng: <strong>${F(t)[0]}</strong>`, `total: <strong>${F(t)[1]}</strong>`] }];
      push(2, [`Xét ${nm[0]}: các vòng đủ`, `Look at ${nm[1]}: full cycles`], e.high ? [`Phần bên trái là ${h[0]}, nên hàng này đã quay đủ <b>${h[0]} vòng</b>. Mỗi vòng có ${m[0]} số mang chữ số 1 ở đây: ${h[0]} × ${m[0]} = <b>${ful[0]}</b>.`, `The part on the left is ${h[1]}, so this place has made <b>${h[1]} full turn${e.high === 1 ? "" : "s"}</b>. Each has ${m[1]} number${e.m === 1 ? "" : "s"} with a 1 here: ${h[1]} × ${m[1]} = <b>${ful[1]}</b>.`] : ["Bên trái không còn chữ số nào, nên hàng này <b>chưa quay đủ vòng nào</b>. Phần này góp 0.", "There is nothing to the left, so this place has <b>not finished a single turn</b>. This part adds 0."], { digits: true, e, stage: 1, got: { ...got }, calc: calc(e.before + e.full), lines: [1, 2, 3, 4, 5] });
      got[e.p] = e.full + e.extra;
      push(2, e.cur > 1 ? [`Vòng cuối dừng ở ${e.cur}: qua hết đoạn 1`, `The last cycle stops at ${e.cur}: past the 1s`] : e.cur === 1 ? ["Vòng cuối dừng ở 1: chỉ được một phần", "The last cycle stops at 1: only a part"] : ["Vòng cuối dừng ở 0: chưa tới đoạn 1", "The last cycle stops at 0: before the 1s"], e.cur > 1 ? [`${e.cur} lớn hơn 1, nên cả đoạn số 1 đã đi qua: thêm ${e.m === 1 ? "" : "trọn "}<b>${m[0]}</b>. Hàng này góp ${ful[0]} + ${ex[0]} = <b>${F(e.full + e.extra)[0]}</b>.`, `${e.cur} is more than 1, so the whole block of 1s is behind us: add ${e.m === 1 ? "" : "all "}<b>${m[1]}</b>. This place gives ${ful[1]} + ${ex[1]} = <b>${F(e.full + e.extra)[1]}</b>.`] : e.cur === 1 ? [`Đang ở giữa đoạn số 1. Phần bên phải chạy từ 0 tới ${low[0]}, tức là <b>${ex[0]} số</b>. Hàng này góp ${ful[0]} + ${ex[0]} = <b>${F(e.full + e.extra)[0]}</b>.`, `We are inside the block of 1s. The part on the right runs from 0 to ${low[1]}, which is <b>${ex[1]} number${e.extra === 1 ? "" : "s"}</b>. This place gives ${ful[1]} + ${ex[1]} = <b>${F(e.full + e.extra)[1]}</b>.`] : [`Đoạn số 1 còn ở phía trước, nên không thêm gì. Hàng này góp <b>${ful[0]}</b>.`, `The block of 1s is still ahead, so nothing is added. This place gives <b>${ful[1]}</b>.`], { digits: true, e, stage: 2, got: { ...got }, calc: calc(e.before + e.full + e.extra), lines: e.cur > 1 ? [6, 7, 10] : e.cur === 1 ? [6, 8, 9, 10] : [6, 8, 10] });
    }
    const look = { digits: true, got: { ...got }, done: true, total };
    push(3, [`Kết quả: ${A[0]}`, `Result: ${A[1]}`], log.length > 1 ? [`Cộng phần của ${log.length} hàng lại: <b>${A[0]}</b> chữ số 1.${log.length < 6 ? ` ${log.map((e) => F(e.full + e.extra)[0]).join(" + ")}.` : ""}`, `Add up the ${log.length} places: <b>${A[1]}</b> ones.${log.length < 6 ? ` ${log.map((e) => F(e.full + e.extra)[1]).join(" + ")}.` : ""}`] : [`Chỉ ${n ? "có một hàng" : "có số 0"}: đáp án là <b>${A[0]}</b>.`, `There is ${n ? "a single place" : "only the number 0"}: the answer is <b>${A[1]}</b>.`], { ...look, lines: [11] });
    push(3, ["Chi phí", "Cost"], [`Mỗi hàng chỉ tính vài phép: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>. Với n = 1 tỷ chỉ cần 10 lượt, thay vì xem 1 tỷ số.`, `Each place takes a few operations: <b>O(log n)</b> time and <b>O(1)</b> memory. For n = 1 billion that is 10 rounds instead of a billion numbers.`], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm trên mọi số từ 0 tới n? Hãy <b>tách theo từng hàng chữ số</b>: bên trái cho biết bao nhiêu vòng đủ, bên phải cho biết đang ở đâu trong vòng cuối.", "Counting over all numbers from 0 to n? <b>Take one digit place at a time</b>: the left part tells how many full turns, the right part how far into the last one."], look);
    return { n, digits, D, answer: total, steps, F, ones };
  },

  draw(st, g, { n, digits, D, F, ones }) {
    const { W } = g, side = W >= 700;
    if (st.list) {
      // The first numbers, and n itself after a gap.
      const cols = side ? 12 : 8, c = Math.min(side ? 66 : 44, (W - 4) / cols), span = Math.ceil((D * 9.5 + 8) / c), most = cols * 4, cells = n + 1 <= most ? [...Array(n + 1).keys()] : [...Array(most - 1 - span).keys(), "…", n], rh = side ? 60 : 56, x0 = (W - c * cols) / 2;
      cells.forEach((v, q) => {
        const wide = v === n && n + 1 > most ? span : 1, x = x0 + (q % cols + wide / 2) * c, y = 22 + Math.floor(q / cols) * rh, k = v === "…" ? 0 : ones(v), twice = st.twice && k > 1, long = String(v).length;
        g.box("n" + q, x, y, wide * c - 5, 34, { t: v === "…" ? v : String(v), size: Math.min(18, (wide * c - 6) / Math.max(long, 2) * 1.65), c: twice ? "red" : k && st.count ? "g2" : "line", fill: k && st.count ? "tint" : "pane", on: twice || k && st.count, edge: v === "…" ? 0 : 1 });
        if (st.count && k) g.text("k" + q, x, y + 26, String(k), { size: 14, bold: true, c: twice ? "red" : "g2" });
      });
      g.text("floor", 0, side ? 262 : 262, "");
      return;
    }
    const c = Math.min(side ? 92 : 72, (W - 4) / D), x0 = (W - c * D) / 2, X = (p) => x0 + (D - 1 - p + .5) * c, y = 24, e = st.e, sup = "⁰¹²³⁴⁵⁶⁷⁸⁹", cw = Math.min(c - 6, 52);
    [...digits].forEach((ch, i) => {
      const p = D - 1 - i, here = e && p === e.p, left = e && p > e.p, right = e && p < e.p, color = here ? "red" : left ? "g0" : right ? "g1" : "ink";
      g.box("d" + p, X(p), y, cw, 38, { t: ch, size: 23, bold: true, c: color, fill: here || left || right ? "tint" : "pane", on: here, pop: here });
      g.text("m" + p, X(p), y + 32, p < 4 && c > 38 || p < 3 ? String(10 ** p) : "10" + sup[p], { size: 14, c: here ? "red" : "soft" });
    });
    // What each place gave, under its digit when the number fits there.
    const fits = Math.max(...Object.values(st.got).map((v) => F(v)[0].length), 1) * 8.4 < c;
    for (const [p, v] of Object.entries(st.got)) g.text("g" + p, X(p), y + 54, fits ? F(v) : "✓", { size: 16, bold: true, c: "g2" });
    const bw = Math.min(side ? 56 : 34, (W - 4) / 10), l = (W - bw * 10) / 2, BX = (d) => l + (d + .5) * bw, y1 = y + 116, y2 = y1 + 84, bh = 34;
    g.text("floor", 0, y2 + 46, "");
    if (st.done) { g.box("total", W / 2, y1 + 6, Math.max(150, F(st.total)[0].length * 14 + 60), 48, { t: ["= " + F(st.total)[0], "= " + F(st.total)[1]], size: 24, c: "g2", fill: "solid" }); return; }
    if (st.wheel) {
      for (let d = 0; d < 10; d++) g.box("a" + d, BX(d), y1, bw - 3, bh, { t: String(d), size: 17, c: d === 1 ? "g2" : "line", fill: d === 1 ? "tint" : "pane", on: d === 1 });
      g.text("ca", W / 2, y1 - 30, ["một vòng: mỗi ô là m số liền nhau", "one cycle: each cell is m numbers in a row"], { size: 15, c: "ink" });
      g.line("turn", BX(9), y1 + bh / 2 + 3, BX(0), y1 + bh / 2 + 3, { bend: 20, arrow: true, c: "soft" });
      g.text("tt", W / 2, y1 + bh / 2 + 42, ["hết 9 thì quay lại 0", "after 9 it goes back to 0"], { size: 14 });
      return;
    }
    if (!e) { g.text("hint", W / 2, y1 - 14, ["số nhỏ là giá trị m của mỗi hàng", "the small numbers are the place values m"], { size: 14 }); return; }
    const H = F(e.high), M = F(e.m), E = F(e.extra), last = st.stage === 2;
    g.text("ca", W / 2, y1 - 30, e.high ? [`${H[0]} vòng đủ, mỗi ô ${M[0]} số`, `${H[1]} full cycle${e.high === 1 ? "" : "s"}, each cell is ${M[1]} number${e.m === 1 ? "" : "s"}`] : ["chưa có vòng đủ nào", "no full cycle yet"], { size: 15, c: last ? "soft" : "ink", bold: !last });
    for (let d = 0; d < 10; d++) g.box("a" + d, BX(d), y1, bw - 3, bh, { t: String(d), size: 17, c: d === 1 && e.high ? "g2" : "line", fill: !e.high ? "none" : d === 1 ? "solid" : "pane", dash: !e.high, dim: !e.high ? .4 : last && .6 });
    if (!last) return;
    g.text("cb", W / 2, y2 - 30, [`vòng cuối, dừng ở n: thêm ${E[0]}`, `last cycle, stops at n: add ${E[1]}`], { size: 15, bold: true, c: "ink" });
    for (let d = 0; d < 10; d++) {
      const one = d === 1, passed = d < e.cur, here = d === e.cur, w = bw - 3;
      g.box("b" + d, BX(d), y2, w, bh, { c: here ? "red" : one && passed ? "g2" : "line", fill: passed ? one ? "solid" : "pane" : "none", on: here, dash: !passed && !here, t: here ? "" : String(d), size: 17, dim: !passed && !here && .55 });
      if (here) {
        // The part of this block that n has reached, never drawn thinner than a sliver.
        const part = Math.max(.12, (e.low + 1) / e.m), pw = (w - 6) * part;
        g.box("part", BX(d) - (w - 6) / 2 + pw / 2, y2, pw, bh - 6, { c: one ? "g2" : "line", fill: "solid", r: 2, edge: 0 });
        g.text("dg", BX(d), y2, String(d), { size: 17, c: "ink", bold: true });
        g.tag("n", BX(d), y2 + bh / 2 + 3, y2 + bh / 2 + 26, ["n ở đây", "n is here"]);
      }
    }
  },
};
