const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 67, Add Binary. Two binary strings line up column by column; every pair of ones in a column becomes a single carried one in the next column to the left. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1011", "1110"] },
    ripple: { name: ["Số nhớ chạy suốt", "The carry runs all the way"], input: ["11111", "1"] },
    calm: { name: ["Không có nhớ", "No carry"], input: ["1010", "101"] },
  },
  random() {
    const make = () => { const n = 1 + Math.floor(Math.random() * 7); return n === 1 ? String(Math.floor(Math.random() * 2)) : "1" + Array.from({ length: n - 1 }, () => Math.random() < .6 ? 1 : 0).join(""); };
    return [make(), make()];
  },
  code: [
    "i, j, carry = len(a) - 1, len(b) - 1, 0",
    "out = []",
    "while i >= 0 or j >= 0 or carry:",
    "    total = carry",
    "    if i >= 0: total += int(a[i]); i -= 1",
    "    if j >= 0: total += int(b[j]); j -= 1",
    ["    # mỗi cặp số 1 thành một số nhớ", "    # each pair of ones becomes one carry"],
    "    out.append(str(total % 2))",
    "    carry = total // 2",
    "return \"\".join(reversed(out))",
  ],

  record([a, b]) {
    // Column 0 is the rightmost one.
    const steps = [], out = [], A = [...a].reverse().map(Number), B = [...b].reverse().map(Number), cols = Math.max(A.length, B.length);
    const na = BigInt("0b" + a), nb = BigInt("0b" + b), goal = (na + nb).toString(2);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: [...out], col: null, carry: null, ...extra });
    const weigh = (s) => [...s].map((c, k) => c === "1" ? String(2n ** BigInt(s.length - 1 - k)) : "").filter(Boolean).join(" + ") || "0";
    const same = (s, n) => weigh(s) === String(n) ? `${s} = <b>${n}</b>` : `${s} = ${weigh(s)} = <b>${n}</b>`;

    push(0, ["Cộng hai số nhị phân", "Add two binary numbers"], [`Hai số được viết thành chuỗi chỉ gồm 0 và 1: <b>${a}</b> và <b>${b}</b>. Hãy trả về tổng, cũng ở dạng nhị phân.`, `Two numbers are written as strings of 0s and 1s: <b>${a}</b> and <b>${b}</b>. Return their sum, also in binary.`]);
    push(0, ["Mỗi cột đáng giá gấp đôi", "Each column is worth double"], [`Từ phải sang trái, các cột đáng giá 1, 2, 4, 8… Vậy ${same(a, na)} và ${same(b, nb)}.`, `From right to left the columns are worth 1, 2, 4, 8… So ${same(a, na)} and ${same(b, nb)}.`], { weights: true });
    push(0, ["Kết quả mong muốn", "What we want"], [`${na} + ${nb} = ${na + nb}, viết ở dạng nhị phân là <b>${goal}</b>.`, `${na} + ${nb} = ${na + nb}, which is <b>${goal}</b> in binary.`], { weights: true, sum: [...goal].reverse().map(Number) });

    push(1, ["Đổi ra số nguyên rồi cộng?", "Turn them into integers first?"], ["Mỗi chuỗi có thể dài tới <b>10 000 chữ số</b>. Số nguyên 64 bit có dấu chỉ chứa được 63 chữ số nhị phân, nên sẽ <b>tràn</b>.", "Each string may have <b>10,000 digits</b>. A signed 64-bit integer holds only 63 binary digits, so it would <b>overflow</b>."], { bars: true });
    const rough = Array.from({ length: cols }, (_, k) => (A[k] ?? 0) + (B[k] ?? 0)), twos = rough.filter((x) => x === 2).length, shown = [...rough].reverse().join("");
    push(1, ["Cộng riêng từng cột?", "Add each column on its own?"], twos ? [`Ta được <b>${shown}</b>. Đó không phải số nhị phân: có ${twos} cột bằng 2, mà nhị phân <b>không có chữ số 2</b>.`, `That gives <b>${shown}</b>, which is not binary: ${twos} column${twos === 1 ? " holds" : "s hold"} a 2, and binary <b>has no digit 2</b>.`]
      : [`Ở đây ta được <b>${shown}</b>, may mắn là đúng, vì không cột nào có hai số 1. Gặp 1 + 1 = 2 thì hỏng: nhị phân <b>không có chữ số 2</b>.`, `Here that gives <b>${shown}</b>, which happens to be right, as no column has two 1s. But 1 + 1 = 2 would break it: binary <b>has no digit 2</b>.`], { rough });

    push(2, ["Hai số 1 đổi lấy một số 1 bên trái", "Trade two 1s for one 1 on the left"], ["Cột bên trái đáng giá gấp đôi, nên <b>một cặp số 1</b> ở cột này bằng đúng <b>một số 1</b> ở cột kế bên trái. Đó là số nhớ.", "The column on the left is worth double, so <b>a pair of 1s</b> here equals exactly <b>one 1</b> in the next column to the left. That is the carry."], { weights: true, trade: true });
    push(2, ["Chỉ có bốn trường hợp", "Only four cases"], ["Cột có tối đa ba số 1: của a, của b và số nhớ. <b>Mỗi cặp thì nhớ</b> sang trái, <b>số 1 lẻ ra thì viết</b> xuống.", "A column holds at most three 1s: from a, from b and the carry. <b>A pair is carried</b> to the left, <b>a single leftover 1 is written</b> down."], { cards: true });
    push(2, ["Bắt đầu ở cột phải cùng", "Start at the rightmost column"], ["Số nhớ luôn đi sang trái, nên phải cộng <b>từ phải sang trái</b>. Cột đầu tiên có số nhớ là 0.", "Carries always move left, so we must add <b>from right to left</b>. The first column has carry 0."], { cards: true, col: 0, carry: [0, 0], lines: [0, 1] });
    let carry = 0;
    for (let k = 0; k < cols || carry; k++) {
      const x = A[k], y = B[k], total = carry + (x ?? 0) + (y ?? 0), bit = total % 2, next = total >> 1, now = { cards: true, col: k, total };
      const sum = (nho) => `${x ?? 0} + ${y ?? 0} + ${nho} ${carry} = <strong>${total}</strong>`, calc = [{ t: [sum("nhớ"), sum("carry")], c: "red" }];
      if (k >= cols) push(2, ["Hết chữ số, nhưng còn nhớ 1", "No digits left, but a carry of 1"], ["Dừng ở đây là mất chữ số cao nhất. Vì vậy vòng lặp vẫn chạy khi <b>carry khác 0</b>.", "Stopping here would lose the top digit. That is why the loop also runs while <b>carry is not 0</b>."], { ...now, carry: [k, carry], calc, lines: [2, 3] });
      else {
        const gone = x === undefined ? "a" : y === undefined ? "b" : "", ones = [`Cột này có ${total ? `<b>${total}</b>` : "<b>không</b>"} số 1${total ? "" : " nào"}`, `This column has <b>${["no", "one", "two", "three"][total]}</b> ${total === 1 ? "1" : "1s"}`];
        push(2, [`Cột ${k + 1}: có mấy số 1?`, `Column ${k + 1}: how many 1s?`], [`${gone ? `Chuỗi ${gone} đã hết, coi như 0. ` : ""}${ones[0]}${carry ? ", tính cả số nhớ" : ""}.`, `${gone ? `String ${gone} has ended, so it counts as 0. ` : ""}${ones[1]}${carry ? ", counting the carry" : ""}.`], { ...now, carry: [k, carry], calc, lines: gone === "a" ? [2, 3, 5] : gone === "b" ? [2, 3, 4] : [2, 3, 4, 5] });
      }
      out.push(bit);
      push(2, [`Viết ${bit}, nhớ ${next}`, `Write ${bit}, carry ${next}`], [
        ["Không có số 1 nào: viết <b>0</b>, không nhớ gì.", "There are no 1s: write <b>0</b>, carry nothing."],
        ["Một số 1 lẻ, không thành cặp: viết <b>1</b>, không nhớ gì.", "A single 1 has no partner: write <b>1</b>, carry nothing."],
        ["Vừa đúng một cặp: số nhớ <b>1</b> bước sang trái, cột này còn <b>0</b>.", "Exactly one pair: a carry of <b>1</b> steps to the left, and <b>0</b> stays here."],
        ["Một cặp và một số 1 lẻ: nhớ <b>1</b> sang trái, viết <b>1</b> ở đây.", "One pair and one leftover: carry <b>1</b> to the left, write <b>1</b> here."],
      ][total], { ...now, carry: [k + 1, next], fresh: k, calc: [{ t: [`${total} % 2 = <strong>${bit}</strong>: viết`, `${total} % 2 = <strong>${bit}</strong>: write`], c: "g2" }, { t: [`${total} // 2 = <strong>${next}</strong>: nhớ`, `${total} // 2 = <strong>${next}</strong>: carry`], c: "g3" }], lines: [6, 7, 8] });
      carry = next;
    }
    const answer = [...out].reverse().join("");
    if (answer !== goal) throw new Error("recorded run differs from adding as big integers");
    if (out.length > 1) push(2, ["Đảo ngược danh sách out", "Reverse the list out"], [`Ta ghi từ phải sang trái, nên out bắt đầu bằng chữ số <b>thấp nhất</b>. Đảo lại để được <b>${answer}</b>.`, `We wrote from right to left, so out starts with the <b>lowest</b> digit. Reverse it to get <b>${answer}</b>.`], { flip: true, lines: [9] });
    else push(2, ["Hết chữ số, hết nhớ: dừng", "No digits, no carry: stop"], [`Danh sách out chỉ có một chữ số, đảo lại vẫn là <b>${answer}</b>.`, `The list out has a single digit, so reversing it still gives <b>${answer}</b>.`], { flip: true, lines: [9] });
    const end = { flip: true };
    push(3, ["Kiểm tra lại", "Check it"], [`Trả về <b>${answer}</b>. Đúng là ${na} + ${nb} = <b>${na + nb}</b>.`, `Return <b>${answer}</b>. Indeed ${na} + ${nb} = <b>${na + nb}</b>.`], { ...end, weights: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi cột làm đúng một lần: thời gian <b>O(max(m, n))</b>, với m và n là độ dài hai chuỗi. Kết quả cũng chiếm <b>O(max(m, n))</b> bộ nhớ.", "Each column is handled once: <b>O(max(m, n))</b> time, where m and n are the string lengths. The result takes <b>O(max(m, n))</b> memory too."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cộng như trên giấy, ở cơ số 2: <b>viết total % 2, nhớ total // 2</b>. Chuỗi đã hết coi như 0, và đừng quên số nhớ cuối cùng.", "Add as on paper, in base 2: <b>write total % 2, carry total // 2</b>. A finished string counts as 0, and never forget the last carry."], end);
    return { A, B, answer, steps, size: Math.max(cols, goal.length) };
  },

  draw(s, g, { A, B, size }) {
    const { W } = g, wide = W >= 700, side = wide ? 74 : 56;
    if (s.bars) {
      const left = Math.max(2, (W - 900) / 2), w = W - 2 * left, u = Math.max(3, w * 63 / 10000);
      g.text("bt0", left, 24, ["Số nguyên 64 bit: 63 chữ số", "64-bit integer: 63 digits"], { a: "start", c: "g2", bold: true });
      g.box("bar0", left + u / 2, 52, u, 28, { c: "g2", fill: "solid", r: 1 });
      g.text("bt1", left, 100, ["Một chuỗi: tới 10 000 chữ số", "One string: up to 10,000 digits"], { a: "start", c: "red", bold: true });
      g.box("bar1", left + w / 2, 128, w, 28, { c: "red", fill: "tint", r: 1 });
      g.box("bar2", left + u / 2, 128, u, 28, { c: "g2", fill: "solid", r: 1, layer: 2 });
      g.text("bt2", left + w / 2, 166, ["vẽ đúng tỉ lệ: chỉ mẩu ngoài cùng bên trái là vừa", "to scale: only the sliver at the far left fits"], { size: 14 });
      return;
    }
    const cardsW = wide ? 330 : 0, area = W - cardsW - (wide ? 30 : 0), p = Math.min(wide ? 80 : 52, (area - side - 4) / size), c = Math.min(wide ? 58 : 40, p - 5);
    const shift = ((s.part === 2 ? area : W) - side - p * size) / 2, x0 = shift + side, X = (k) => x0 + (size - .5 - k) * p, size0 = Math.min(24, c * .52);
    const Y = { carry: 20, a: 48 + c / 2 }; Y.b = Y.a + c + 8; Y.rule = Y.b + c / 2 + 8; Y.sum = Y.rule + c / 2 + 9;
    const label = (key, y, words, color) => g.text("l" + key, shift + side - 10, y, words, { a: "end", c: color, bold: true, size: 15 });
    label("a", Y.a, "a", "g0"); label("b", Y.b, "+  b", "g1");
    if (s.carry) label("c", Y.carry, ["nhớ", "carry"], "g3");
    if (s.weights) {
      label("w", Y.carry, ["giá trị", "worth"], "soft");
      for (let k = 0; k < size; k++) g.text("w" + k, X(k), Y.carry, String(2 ** k), { size: Math.min(16, Math.max(13, p * .4)), c: "ink" });
    }
    g.line("rule", x0, Y.rule, x0 + size * p, Y.rule, { c: "soft" });
    if (s.col !== null) g.box("band", X(s.col), (2 + Y.sum + c / 2 + 4) / 2, p - 1, Y.sum + c / 2 + 2, { layer: 0, c: "red", fill: "none", edge: 2, r: 8 });
    const row = (key, list, y, color) => list.forEach((d, k) => g.box(key + k, X(k), y, c, c, { t: String(d), size: size0, c: d ? color : "line", fill: d ? "tint" : "pane", bold: !!d, on: s.col === k && !!d, dim: s.col !== null && k < s.col && .5 }));
    row("a", A, Y.a, "g0"); row("b", B, Y.b, "g1");
    if (s.col !== null) for (const [key, list] of [["a", A], ["b", B]]) if (s.col >= list.length) g.box("z" + key, X(s.col), Y[key], c, c, { t: "0", size: size0, dash: true, fill: "none", ink: "soft" });
    if (s.carry && s.carry[0] < size) g.box("carry", X(s.carry[0]), Y.carry, Math.min(32, c), 28, { t: String(s.carry[1]), size: 16, c: "g3", fill: s.carry[1] ? "solid" : "pane" });
    const bits = s.sum || s.out;
    if (s.rough) {
      label("r", Y.sum, ["tổng", "sum"], "red");
      s.rough.forEach((d, k) => g.box("r" + k, X(k), Y.sum, c, c, { t: String(d), size: size0, c: d > 1 ? "red" : "line", fill: d > 1 ? "tint" : "pane", on: d > 1, bold: d > 1 }));
    } else if (bits.length || s.part === 2) label("s", Y.sum, ["tổng", "sum"], "g2");
    bits.forEach((d, k) => g.box("s" + k, X(k), Y.sum, c, c, { t: String(d), size: size0, c: "g2", fill: d ? "tint" : "pane", bold: !!d, on: s.fresh === k, from: [X(k), Y.b] }));

    // The list out, in the order in which it is filled; the last step turns it around.
    const strip = Y.sum + c / 2 + (wide ? 44 : 26), low = s.part >= 2 && s.out.length;
    if (low) {
      const q = Math.min(38, p), m = Math.min(30, q - 4), len = s.out.length;
      label("o", strip, "out", "g2");
      s.out.forEach((d, k) => g.box("o" + k, x0 + (s.flip ? len - .5 - k : k + .5) * q, strip, m, m, { t: String(d), size: Math.min(16, m * .55), r: m / 2, c: "g2", fill: d ? "tint" : "pane", on: s.fresh === k }));
      g.text("on", x0 + 2, strip + m / 2 + 13, s.flip ? ["đã đảo ngược", "reversed"] : ["thứ tự ghi vào →", "order of writing →"], { a: "start", size: 14 });
    }

    // The trade: two ones in the column worth 1 are one in the column worth 2.
    if (s.trade) {
      const mid = wide ? W - cardsW / 2 : W / 2, y = wide ? 100 : strip + 50, w = 126, far = 86;
      [[-1, 2, "g3"], [1, 1, "line"]].forEach(([d, worth, color]) => {
        g.box("tr" + worth, mid + d * far, y, w, 92, { layer: 0, fill: "none", c: color });
        g.text("tt" + worth, mid + d * far, y - 28, [`cột giá trị ${worth}`, `column worth ${worth}`], { size: 14, c: "ink" });
        for (let k = 0; k < 3 - worth; k++) g.box(`td${worth}-${k}`, mid + d * far + (worth === 1 ? (k - .5) * 36 : 0), y + 2, 30, 28, { t: "1", size: 16, c: "g3", fill: worth === 2 ? "solid" : "tint", on: worth === 1 });
        g.text("tv" + worth, mid + d * far, y + 32, worth === 1 ? "1 + 1 = 2" : "2", { size: 14, c: "g3", bold: true });
      });
      g.line("tl", mid + far - 40, y + 2, mid - far + 24, y + 2, { arrow: true, c: "g3", w: 3, layer: 1 });
    }

    // Four cases of a column: its ones, what is written, what is carried.
    if (s.cards) {
      const cw = wide ? 156 : Math.min(100, (W - 4) / 4), ch = 98, top = wide ? 30 : strip + 48, left = wide ? W - cardsW : (W - cw * 4) / 2;
      for (let q = 0; q < 4; q++) {
        const cx = left + (wide ? q % 2 + .5 : q + .5) * (wide ? cw + 9 : cw), cy = top + ch / 2 + (wide ? Math.floor(q / 2) * (ch + 9) : 0), now = s.total === q, off = s.total !== undefined && !now, dim = off && .5;
        g.box("k" + q, cx, cy, cw - 5, ch, { layer: 0, c: now ? "red" : "line", on: now, fill: now ? "pane" : "none", dim });
        g.text("kt" + q, cx, cy - 36, [q ? `${q} số 1` : "không số 1", q === 1 ? "one 1" : q ? `${["", "", "two", "three"][q]} 1s` : "no 1s"], { c: now ? "red" : "ink", bold: true, size: 14, dim });
        const at = (k) => q === 1 ? 0 : q === 2 ? (k - .5) * 20 : k < 2 ? k * 20 - 23 : 25;
        for (let k = 0; k < q; k++) g.box(`kd${q}-${k}`, cx + at(k), cy - 11, 14, 14, { r: 7, layer: 1, c: q > 1 && k < 2 ? "g3" : "g2", fill: "solid", dim });
        if (q > 1) g.box("kp" + q, cx + (at(0) + at(1)) / 2, cy - 11, 42, 22, { r: 11, c: "g3", fill: "none", dash: true, edge: 2, dim });
        g.text("kw" + q, cx, cy + 15, [`viết ${q % 2}`, `write ${q % 2}`], { c: "g2", size: 14, bold: now, dim });
        g.text("kc" + q, cx, cy + 35, [`nhớ ${q >> 1}`, `carry ${q >> 1}`], { c: q > 1 ? "g3" : "soft", size: 14, bold: now, dim });
      }
    }
    g.text("floor", 0, strip + 20, "");
  },
};
