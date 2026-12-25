const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 50, Pow(x, n). The binary digits of n are read from right to left while x is squared again and again, and the powers under a 1 drop into a bar until their exponents add up to n. Viewers play, pause, step or scrub, switch language, change speed and try random inputs. It reads like a binary exponentiation visualizer.",
  samples: {
    main: { name: ["2 mũ 13", "2 to the 13"], input: [2, 13] },
    minus: { name: ["Số mũ âm", "Negative exponent"], input: [2, -10] },
    real: { name: ["Số thập phân", "Decimal x"], input: [1.5, 21] },
  },
  random() {
    const xs = [2, 3, -2, .5, 1.5, 5, -3, 1.1];
    return [xs[Math.floor(Math.random() * xs.length)], Math.random() < .3 ? -1 - Math.floor(Math.random() * 15) : 2 + Math.floor(Math.random() * 30)];
  },
  // Floating point: both sides are compared to nine digits.
  expected: (c) => Number(c.output.toPrecision(9)),
  code: [
    "def myPow(x, n):",
    "    if n < 0:",
    "        x, n = 1 / x, -n",
    "    result = 1.0",
    "    while n:",
    ["        if n & 1:        # bit cuối là 1", "        if n & 1:        # the last bit is 1"],
    "            result *= x",
    "        x *= x           # x, x², x⁴, x⁸, ...",
    ["        n >>= 1          # bỏ bit cuối", "        n >>= 1          # drop the last bit"],
    "    return result",
  ],

  sup: (k) => String(k).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]),
  fmt(v) {
    if (!isFinite(v)) return v > 0 ? "∞" : "−∞";
    const s = Number.isInteger(v) && Math.abs(v) < 1e8 ? String(v) : v && (Math.abs(v) >= 1e7 || Math.abs(v) < 1e-3) ? v.toExponential(2) : String(Number(v.toPrecision(5)));
    return s.replace(/-/g, "−").replace("e+", "e");
  },

  record([x0, n0]) {
    const { sup, fmt } = this, steps = [], neg = n0 < 0, n = Math.abs(n0), base = neg ? 1 / x0 : x0, s = (k) => k === 1 ? "" : "s", num = (v, k) => v.toLocaleString(k ? "en" : "vi");
    const eq = (v) => (Number(fmt(v).replace(/−/g, "-")) === v || !isFinite(v) ? "= " : "≈ ") + fmt(v);
    const bits = n ? [...n.toString(2)].reverse().map(Number) : [], pows = [], used = [];
    const show0 = fmt(x0), par = x0 < 0 ? `(${show0})` : show0;
    let result = 1, p = base, left = n, open = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, used: [...used], open, calc: part === 2 ? [{ c: "g2", t: `result ${eq(result)}` }, { c: "g0", t: `n = ${num(left, 1).replace(/,/g, " ")}${left ? ` = ${left.toString(2)}₂` : ""}` }] : undefined, ...extra });

    // The answer, computed the same way as the code, for the first scene.
    let answer = 1;
    for (let q = base, r = n; r; r = Math.floor(r / 2)) { if (r % 2) answer *= q; q *= q; }
    if (n <= 1000) {
      let slow = 1;
      for (let k = 0; k < n; k++) slow *= base;
      if (Math.abs(slow - answer) > 1e-9 * Math.abs(slow)) throw new Error("differs from repeated multiplication");
    }
    push(0, [`Tính x mũ n`, "Compute x to the power n"], n ? [`Ở đây x = <b>${show0}</b>, n = <b>${fmt(n0)}</b>. ${neg ? `Số mũ âm nghĩa là <b>1 chia cho</b> ${par}${sup(n)}.` : `Tức là nhân ${n} số ${show0} với nhau.`} Không được dùng hàm lũy thừa có sẵn.`, `Here x = <b>${show0}</b> and n = <b>${fmt(n0)}</b>. ${neg ? `A negative exponent means <b>1 divided by</b> ${par}${sup(n)}.` : n === 1 ? `That is just ${show0} itself.` : `That is ${n} copies of ${show0} multiplied together.`} The built-in power function is not allowed.`]
      : [`Ở đây x = <b>${show0}</b>, n = <b>0</b>. Số nào mũ 0 cũng được tính là <b>1</b>.`, `Here x = <b>${show0}</b> and n = <b>0</b>. Anything to the power 0 counts as <b>1</b>.`], { units: true });
    push(0, [`Đáp án: ${fmt(answer)}`, `The answer: ${fmt(answer)}`], [`${par}${sup(n0)} ${eq(answer)}. Khó ở chỗ n có thể lớn tới <b>hơn 2 tỉ</b>.`, `${par}${sup(n0)} ${eq(answer)}. The hard part: n can be <b>over 2 billion</b>.`], { units: true });
    push(1, ["Nhân từng cái một?", "Multiply one by one?"], [`${n > 1 ? `Ở đây mất <b>${num(n - 1, 0)}</b> phép nhân. ` : "Ở đây thì xong ngay. "}Nhưng với n = 2.147.483.647 là hơn <b>2 tỉ</b> phép nhân: quá chậm.`, `${n > 1 ? `Here that is <b>${num(n - 1, 1)}</b> multiplication${s(n - 1)}. ` : "Here it is instant. "}But n = 2,147,483,647 needs over <b>2 billion</b>: far too slow.`], { units: true, chain: true });
    push(1, ["Cẩn thận khi đổi dấu n", "Careful when flipping the sign of n"], ["n nhỏ nhất là −2.147.483.648. Đổi dấu thì <b>không vừa số nguyên 32 bit</b>. Trong C# hay Java phải dùng kiểu long, Python thì không sao.", "The smallest n is −2,147,483,648. Its opposite <b>does not fit in 32 bits</b>. In C# or Java use a long; Python has no such problem."], { units: true, limit: true });

    push(2, ["Bình phương thì đi rất nhanh", "Squaring moves very fast"], ["x² · x² = x⁴, rồi x⁴ · x⁴ = x⁸. Mỗi lần bình phương, số mũ <b>gấp đôi</b>: chỉ 30 lần là vượt 1 tỉ.", "x² · x² = x⁴, then x⁴ · x⁴ = x⁸. Each squaring <b>doubles</b> the exponent: 30 of them pass 1 billion."], { lines: [7], ladder: true });
    if (neg) push(2, ["Số mũ âm: đổi x thành 1/x", "Negative exponent: turn x into 1/x"], [`x = 1 / ${par} ${eq(base)}, n = ${n}. Từ đây chỉ còn số mũ dương.`, `x = 1 / ${par} ${eq(base)}, n = ${n}. From here on the exponent is positive.`], { lines: [1, 2] });
    const parts = bits.map((b, k) => b ? 2 ** k : 0).filter(Boolean).reverse();
    if (n) push(2, ["Viết n dưới dạng nhị phân", "Write n in binary"], [`${num(n, 0)} = <b>${n.toString(2)}₂</b>${n < 1000 ? ` = ${parts.join(" + ")}` : ""}. Vậy chỉ cần nhân các lũy thừa nằm ở <b>bit 1</b>${n < 1000 ? `: ${parts.map((k) => "x" + sup(k)).join(" · ")}` : ""}.`, `${num(n, 1)} = <b>${n.toString(2)}₂</b>${n < 1000 ? ` = ${parts.join(" + ")}` : ""}. So multiply only the powers under a <b>1 bit</b>${n < 1000 ? `: ${parts.map((k) => "x" + sup(k)).join(" · ")}` : ""}.`], { bits: true, lines: [3] });
    else push(2, ["n = 0: vòng lặp không chạy", "n = 0: the loop never runs"], ["result bắt đầu bằng <b>1</b> và được trả về luôn.", "result starts at <b>1</b> and is returned straight away."], { lines: [3, 4, 9] });
    bits.forEach((b, k) => {
      const e = 2 ** k, name = "x" + sup(e);
      pows.push(p); open = k + 1;
      if (b) { result *= p; used.push(k); }
      const sum = used.map((q) => 2 ** q).join(" + "), total = used.reduce((t, q) => t + 2 ** q, 0);
      push(2, b ? [`Bit ${k} là 1: nhân ${name}`, `Bit ${k} is 1: multiply by ${name}`] : [`Bit ${k} là 0: bỏ qua ${name}`, `Bit ${k} is 0: skip ${name}`], b ? [`result nhân thêm ${fmt(p)}, thành <b>${fmt(result)}</b>. Số mũ đã gom: ${used.length > 1 && n < 1000 ? `${sum} = ` : ""}<b>${num(total, 0)}</b> trên ${num(n, 0)}.`, `result is multiplied by ${fmt(p)} and becomes <b>${fmt(result)}</b>. Exponent collected: ${used.length > 1 && n < 1000 ? `${sum} = ` : ""}<b>${num(total, 1)}</b> of ${num(n, 1)}.`]
        : [`Tổng tạo thành ${num(n, 0)} không cần ${num(e, 0)}, nên result giữ nguyên. Nhưng vẫn phải bình phương tiếp để tới lũy thừa sau.`, `The sum for ${num(n, 1)} does not use ${num(e, 1)}, so result stays. We still square on to reach the next power.`], { bits: true, k, lines: b ? [4, 5, 6] : [4, 5] });
      p *= p; left = Math.floor(left / 2);
      if (k < bits.length - 1) { open = k + 2; push(2, [`Bình phương: ${name} thành x${sup(2 * e)}`, `Square: ${name} becomes x${sup(2 * e)}`], [`${fmt(pows[k])} · ${fmt(pows[k])} ${eq(p)}. Bỏ bit vừa xét, sang bit bên trái.`, `${fmt(pows[k])} · ${fmt(pows[k])} ${eq(p)}. Drop the bit just read and move left.`], { bits: true, sq: k, lines: [7, 8] }); }
      else push(2, ["Hết bit: n = 0", "No bits left: n = 0"], [`Bỏ bit cuối cùng thì n = 0 và vòng lặp dừng. Đã gom đủ số mũ <b>${num(n, 0)}</b>.`, `Dropping the last bit makes n = 0 and the loop stops. The full exponent <b>${num(n, 1)}</b> is collected.`], { bits: true, all: true, lines: [4, 7, 8] });
    });
    if (result !== answer && !(isNaN(result) && isNaN(answer))) throw new Error("two runs differ");
    push(3, ["Xong", "Done"], [`${par}${sup(n0)} ${eq(answer)}${n ? `, sau <b>${bits.length}</b> vòng lặp thay vì ${num(n, 0)}` : ""}.`, `${par}${sup(n0)} ${eq(answer)}${n ? `, after <b>${bits.length}</b> loop round${s(bits.length)} instead of ${num(n, 1)}` : ""}.`], { bits: n > 0, all: true, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vòng bỏ một bit của n, nên có khoảng log₂ n vòng: thời gian <b>O(log n)</b>, bộ nhớ O(1). Với n hơn 2 tỉ, chỉ khoảng <b>31 vòng</b>.", "Each round drops one bit of n, so there are about log₂ n rounds: <b>O(log n)</b> time, O(1) memory. For n over 2 billion that is about <b>31 rounds</b>."], { bits: n > 0, all: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Mọi số mũ đều là tổng của các số 1, 2, 4, 8… Chỉ cần <b>bình phương liên tiếp</b> và nhặt đúng những cái cần. Cách này cũng dùng cho lũy thừa ma trận.", "Every exponent is a sum of 1, 2, 4, 8… So <b>keep squaring</b> and pick the powers you need. The same trick works for powers of matrices."], { bits: n > 0, all: true });
    return { n, bits, pows, base, x0, answer: Number(answer.toPrecision(9)), steps };
  },

  draw(st, g, { n, bits, pows, base, x0 }) {
    const { W } = g, { sup, fmt } = PROBLEM, phone = W < 500, B = bits.length, pitch = Math.min(phone ? 76 : 150, (W - 4) / Math.max(1, B)), w = pitch - (phone ? 7 : 22), X = (k) => W / 2 + ((B - 1) / 2 - k) * pitch;
    const by = phone ? 50 : 56, bs = phone ? 36 : 46, py = by + (phone ? 88 : 100), ph = phone ? 50 : 60, sy = py + (phone ? 112 : 122), sh = phone ? 36 : 44, sw = Math.min(W - 6, 760), x1 = W / 2 - sw / 2, u = sw / Math.max(1, n);
    if (st.bits && B) {
      g.text("bn", W / 2, 14, [`n = ${n}, viết theo bit`, `n = ${n}, as bits`], { size: 16, bold: true, c: "ink" });
      bits.forEach((b, k) => {
        const hot = k === st.k, done = st.all || k < st.open - 1 || st.sq === k, have = k < st.open;
        g.box("b" + k, X(k), by, bs, bs, { t: `${b}`, size: phone ? 20 : 25, bold: true, c: hot ? "red" : b ? "g0" : "line", fill: b ? "tint" : "pane", ink: b ? "ink" : "soft", on: hot, dim: done && !hot && !st.all && .55 });
        g.text("bw" + k, X(k), by + bs / 2 + 14, `${2 ** k}`, { size: 15, bold: !!b, c: b ? "g0" : "soft" });
        g.box("p" + k, X(k), py, w, ph, { c: hot ? "red" : have ? b ? "g2" : "line" : "line", fill: have && b ? "tint" : have ? "pane" : "none", on: hot, dash: !have });
        g.text("pn" + k, X(k), py - ph * .2, "x" + sup(2 ** k), { size: phone ? 17 : 21, bold: true, c: have ? "ink" : "soft" });
        if (have) g.text("pv" + k, X(k), py + ph * .24, fmt(pows[k] ?? base), { size: phone ? 13 : 16, c: b ? "ink" : "soft" });
      });
      if (st.sq !== undefined) {
        const a = X(st.sq), b = X(st.sq + 1);
        g.line("sq", a, py + ph / 2 + 3, b, py + ph / 2 + 4, { bend: 12, arrow: true, c: "red", w: 3 });
        g.text("sqt", Math.max(46, Math.min(W - 46, (a + b) / 2)), py + ph / 2 + 25, ["bình phương", "square"], { size: 15, c: "red", bold: true });
      }
    }
    if (st.ladder) {
      const cols = phone ? 4 : 6, lp = Math.min(150, W / cols), hx = (k) => W / 2 + (k - (cols - 1) / 2) * lp;
      for (let k = 0; k < cols; k++) {
        g.box("ld" + k, hx(k), 110, phone ? 52 : 70, phone ? 46 : 56, { t: "x" + sup(2 ** k), size: phone ? 20 : 25, bold: true, c: "g2", fill: "tint" });
        g.text("lt" + k, hx(k), 156, k ? [`${k} lần nhân`, `${k} step${k === 1 ? "" : "s"}`] : ["có sẵn", "given"], { size: phone ? 14 : 16 });
        if (k) g.line("ll" + k, hx(k - 1) + 8, 110 - (phone ? 28 : 33), hx(k) - 8, 110 - (phone ? 28 : 33), { bend: 14, arrow: true, c: "red", w: 2.5 });
      }
      g.text("lh", W / 2, 34, ["mỗi mũi tên: nhân với chính nó", "each arrow: multiply by itself"], { size: 16, c: "red", bold: true });
    }
    // The bar holds n copies of x. First one by one, then in blocks of 1, 2, 4, 8.
    if (st.units && n) {
      const per = n <= 40 ? Math.min(n, phone ? 8 : 16) : 0, cell = phone ? 40 : 56, rows = per ? Math.ceil(n / per) : 0, uy = 48;
      for (let k = 0; k < (per ? n : 0); k++) {
        const r = Math.floor(k / per), inRow = Math.min(per, n - r * per), cx = W / 2 + (k % per - (inRow - 1) / 2) * cell, cy = uy + r * (phone ? 50 : 60);
        g.box("u" + k, cx, cy, cell - 13, cell - 13, { t: fmt(x0), size: fmt(x0).length > 3 ? 13 : phone ? 15 : 19, c: st.chain ? "red" : "line", fill: st.chain ? "tint" : "pane" });
        if (k % per) g.text("ux" + k, cx - cell / 2, cy, "·", { size: 20, bold: true, c: "ink" });
      }
      const ty = uy + rows * (phone ? 50 : 60) + 6;
      if (!st.limit) g.text("un", W / 2, ty, st.chain && n > 1 ? [`${n - 1} dấu nhân`, `${n - 1} multiplication${n === 2 ? "" : "s"}`] : [`${n} thừa số`, `${n} factor${n === 1 ? "" : "s"}`], { size: 16, c: st.chain ? "red" : "soft", bold: st.chain });
      else g.text("un", W / 2, ty, ["32 bit: từ −2147483648 tới 2147483647", "32 bits: −2147483648 to 2147483647"], { size: phone ? 15 : 17, c: "red", bold: true });
    }
    if (st.bits && B) {
      g.box("bar", W / 2, sy, sw, sh, { dash: true, fill: "none", layer: 0, r: 4 });
      let from = 0;
      for (const k of st.used) {
        const size = 2 ** k * u, hot = k === st.k;
        g.box("blk" + k, x1 + from + size / 2, sy, Math.max(2, size - 2), sh - 6, { t: size > 9 ? size > 34 ? "x" + sup(2 ** k) : `${2 ** k}` : "", size: size < 20 ? 13 : 17, bold: true, c: hot ? "red" : "g2", fill: "tint", on: hot, r: 3, from: [X(k), py] });
        from += size;
      }
      const sum = st.used.reduce((t, k) => t + 2 ** k, 0);
      g.text("bt", W / 2, sy + sh / 2 + 17, [`số mũ đã gom: ${sum} / ${n}`, `exponent collected: ${sum} / ${n}`], { size: 16, c: sum === n ? "g2" : "soft", bold: sum === n });
    }
    if (!n && !st.ladder) g.text("zero", W / 2, 100, `x${sup(0)} = 1`, { size: 30, bold: true, c: "ink" });
    g.text("floor", 0, B ? sy + sh / 2 + 17 : 170, "");
  },
};
