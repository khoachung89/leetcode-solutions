const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4119, Minimum Set Bits in a Valid Integer. Blocks give the AND of every window, then a grid of bit masks is flooded one bit at a time to find which numbers touch every window. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a sum over subsets visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[11, 7, 15, 13, 14], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 7, 3], 2] },
    zero: { name: ["Không có đáp án", "No answer"], input: [[6, 5, 11, 12], 2] },
  },
  random() {
    const R = () => Math.floor(Math.random() * 16), n = 4 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => R() | R() || 5), 2 + Math.floor(Math.random() * 2)];
  },
  code: [
    ["pre[i] &= pre[i-1]        # trong từng khối dài k", "pre[i] &= pre[i-1]        # inside each block of k"],
    ["suf[i] &= suf[i+1]        # ngược từ cuối khối", "suf[i] &= suf[i+1]        # back from the block's end"],
    "xs = {suf[i] & pre[i + k - 1] for i in range(n - k + 1)}",
    "if 0 in xs: return -1",
    ["has[x] = 1 for x in xs", "has[x] = 1 for x in xs"],
    "for b in range(bits):",
    "    for i in range(1 << bits):",
    ["        if has[i]: has[i | 1 << b] = 1   # lan thêm bit b", "        if has[i]: has[i | 1 << b] = 1   # spread to bit b"],
    "for y in range(1, full + 1):",
    ["    if not has[full ^ y]:                # y hợp lệ", "    if not has[full ^ y]:                # y is valid"],
    "        best = min(best, popcount(y))",
    "return best",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], pre = [...nums], suf = [...nums], es = (x) => (x === 1 ? "" : "s");
    for (let i = 1; i < n; i++) if (i % k) pre[i] &= pre[i - 1];
    for (let i = n - 2; i >= 0; i--) if ((i + 1) % k) suf[i] &= suf[i + 1];
    const and = Array.from({ length: n - k + 1 }, (_, i) => suf[i] & pre[i + k - 1]), xs = [...new Set(and)], dead = xs.includes(0), bits = Math.max(1, Math.max(...xs).toString(2).length), size = 1 << bits, full = size - 1, small = bits <= 4 && n <= 12;
    and.forEach((x, i) => { if (x !== nums.slice(i, i + k).reduce((a, b) => a & b)) throw new Error("block AND is wrong"); });
    const wide = Math.max(bits, Math.max(...nums).toString(2).length), bin = (x, w = wide) => x.toString(2).padStart(w, "0"), ones = (x) => { let c = 0; for (; x; x &= x - 1) c++; return c; };
    let has = new Uint8Array(size), answer = -1, good = 0;
    xs.forEach((x) => { has[x] = 1; });
    const start = small ? [...has] : [], waves = [];
    for (let b = 0; b < bits; b++) { const add = []; for (let i = 0; i < size; i++) if (has[i] && !(i >> b & 1) && !has[i | 1 << b]) { has[i | 1 << b] = 1; if (small) add.push([i, i | 1 << b]); } waves.push({ add, has: small ? [...has] : [] }); }
    if (!dead) for (let y = 1; y <= full; y++) if (!has[full ^ y] && (answer < 0 || ones(y) < answer)) { answer = ones(y); good = y; }
    if (small && !dead) for (let y = 1; y <= full; y++) if (xs.every((x) => x & y) !== !has[full ^ y]) throw new Error("the grid is wrong about " + y);
    const push = (part, title, text, extra = {}) => { if (small || part !== 2 || steps.length < 30) steps.push({ part, title, text, ...extra }); }, row = { scene: "row" }, grid = { scene: "grid" }, hits = { scene: "hits", y: dead ? 0 : good };

    push(0, [`AND của mỗi ${k} số liền nhau`, `The AND of every ${k} neighbours`], [`Mỗi cửa sổ ${k} số được gộp bằng phép AND: một bit chỉ còn là 1 khi <b>mọi số trong cửa sổ</b> đều có bit đó. Ở đây có ${and.length} cửa sổ.`, `Each window of ${k} number${es(k)} is combined with AND: a bit stays 1 only when <b>every number in the window</b> has it. There ${and.length === 1 ? "is 1 window" : `are ${and.length} windows`} here.`], { ...row, and: and.length });
    push(0, ["Tìm y chạm vào mọi kết quả", "Find a y that touches them all"], dead ? ["y phải có <b>ít nhất một bit chung</b> với từng kết quả. Ở đây có một kết quả bằng 0, chẳng có bit nào để chung, nên trả về <b>-1</b>.", "y must <b>share at least one bit</b> with each result. Here one result is 0, which has no bit to share, so the answer is <b>-1</b>."] : [`y phải có <b>ít nhất một bit chung</b> với từng kết quả, và dùng càng ít bit 1 càng tốt. Ở đây y = ${bin(good, bits)} dùng <b>${answer}</b> bit.`, `y must <b>share at least one bit</b> with each result, using as few 1 bits as possible. Here y = ${bin(good, bits)} uses <b>${answer}</b> bit${es(answer)}.`], hits);
    push(1, ["AND không trừ ra được", "AND cannot be undone"], ["Với tổng, trượt cửa sổ thì trừ số cũ, cộng số mới. Với AND, bit đã mất thì <b>không biết do ai làm mất</b>, nên không bỏ số cũ ra được.", "With a sum, sliding the window subtracts the old number and adds the new one. With AND, once a bit is gone we <b>cannot tell who removed it</b>, so the old number cannot be taken out."], { ...row, win: 0 });
    push(1, ["Thử từng y với từng cửa sổ?", "Try each y on each window?"], ["Số tới 100.000 cần 17 bit, tức 131.072 giá trị y. Nhân với 100.000 cửa sổ là <b>13 tỉ</b> lần so. Quá chậm.", "Numbers up to 100,000 need 17 bits, so 131,072 values of y. Times 100,000 windows that is <b>13 billion</b> checks. Too slow."], hits);

    push(2, [`Cắt mảng thành khối dài ${k}`, `Cut the array into blocks of ${k}`], ["Trong mỗi khối, hàng <b>pre</b> gộp AND từ đầu khối tới, hàng <b>suf</b> gộp AND từ cuối khối về.", "Inside each block, the row <b>pre</b> collects the AND from the block's start, and the row <b>suf</b> collects it back from the block's end."], { ...row, blocks: true, lines: [0, 1] });
    for (let i = 0; i < Math.min(and.length, 6); i++) push(2, [`Cửa sổ ${i + 1}: ${bin(and[i])}`, `Window ${i + 1}: ${bin(and[i])}`], i % k ? [`Cửa sổ này là <b>đuôi</b> của một khối nối với <b>đầu</b> của khối sau: ${bin(suf[i])} & ${bin(pre[i + k - 1])} = <b>${bin(and[i])}</b>. Chỉ một phép tính.`, `This window is the <b>tail</b> of one block plus the <b>head</b> of the next: ${bin(suf[i])} & ${bin(pre[i + k - 1])} = <b>${bin(and[i])}</b>. Just one operation.`] : [`Cửa sổ này trùng đúng một khối, nên suf ở đầu và pre ở cuối đều là <b>${bin(and[i])}</b>.`, `This window is exactly one block, so suf at its start and pre at its end are both <b>${bin(and[i])}</b>.`], { ...row, blocks: true, win: i, and: i + 1, lines: [2] });
    if (dead) push(2, ["Có kết quả bằng 0", "One result is 0"], ["Không y nào chung bit với 0. Dừng luôn, trả về <b>-1</b>.", "No y shares a bit with 0. Stop here and return <b>-1</b>."], { ...row, and: and.length, zero: true, lines: [3] });
    else {
      push(2, ["Ý chính: khi nào y hỏng?", "Key idea: when does y fail?"], ["y hỏng khi có một kết quả không chung bit nào với nó, tức kết quả đó <b>nằm gọn trong những bit y bỏ trống</b>. Vậy ta cần biết: mỗi bộ bit m có chứa trọn kết quả nào không?", "y fails when some result shares no bit with it, meaning the result <b>fits inside the bits y leaves out</b>. So we need to know: does each set of bits m contain a whole result?"], { ...grid, has: start.map(() => 0), lines: [8, 9] });
      push(2, ["Đánh dấu các kết quả", "Mark the results"], [`Mỗi ô là một bộ bit m. Các ô đậm là chính những kết quả AND: ${xs.slice(0, 5).map((x) => bin(x, bits)).join(", ")}${xs.length > 5 ? ", …" : ""}.`, `Each box is a set of bits m. The solid ones are the AND results themselves: ${xs.slice(0, 5).map((x) => bin(x, bits)).join(", ")}${xs.length > 5 ? ", …" : ""}.`], { ...grid, has: start, lines: [4] });
      waves.forEach(({ add, has }, b) => push(2, [`Lan theo bit ${b}`, `Spread along bit ${b}`], add.length ? [`Ô nào đã đánh dấu thì ô có thêm bit ${b} cũng <b>chứa trọn</b> kết quả đó. Lan thêm được ${add.length} ô.`, `If a box is marked, the box with bit ${b} added <b>contains</b> that result too. This marks ${add.length} more box${add.length === 1 ? "" : "es"}.`] : [`Mọi ô có thêm bit ${b} đều đã được đánh dấu rồi. Không có gì mới.`, `Every box with bit ${b} added is already marked. Nothing new.`], { ...grid, has, add, lines: [5, 6, 7] }));
      const free = small ? waves[bits - 1].has.map((h, m) => h ? -1 : m).filter((m) => m >= 0) : [];
      push(2, ["Ô trống cho ta các y hợp lệ", "Empty boxes give the valid y"], [`Ô trống m không chứa kết quả nào. Lật ngược các bit của m ra <b>y</b>, và y chắc chắn chạm mọi kết quả. Còn ${free.length} ô như vậy.`, `An empty box m contains no result. Flip its bits to get <b>y</b>, which is sure to touch every result. There ${free.length === 1 ? "is 1 such box" : `are ${free.length} such boxes`}.`], { ...grid, has: waves[bits - 1].has, read: true, lines: [8, 9] });
      push(2, [`Ít bit nhất: ${answer}`, `Fewest bits: ${answer}`], [`Trong các y đó, chọn cái ít bit 1 nhất: y = ${bin(good, bits)} với <b>${answer}</b> bit.`, `Among those y, take one with the fewest 1 bits: y = ${bin(good, bits)} with <b>${answer}</b> bit${es(answer)}.`], { ...grid, has: waves[bits - 1].has, read: true, best: full ^ good, lines: [10, 11] });
    }
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], dead ? ["Có cửa sổ không còn bit nào chung, nên không tồn tại y.", "One window has no common bit left, so no y exists."] : [`y = ${bin(good, bits)} có bit chung với mọi kết quả, và không số nào ít bit hơn làm được.`, `y = ${bin(good, bits)} shares a bit with every result, and nothing with fewer bits can.`], hits);
    push(3, ["Chi phí", "Cost"], ["Tính các cửa sổ mất O(n). Lan qua 17 bit trên 131.072 ô mất khoảng 2 triệu bước. Tổng <b>O(n + B·2^B)</b>, bộ nhớ O(n + 2^B), với B là số bit.", "The windows take O(n). Spreading over 17 bits and 131,072 boxes takes about 2 million steps. In total <b>O(n + B·2^B)</b> time and O(n + 2^B) memory, where B is the number of bits."], hits);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi “có bit chung không” thì lật lại thành “<b>có nằm gọn trong phần bù không</b>”. Câu hỏi tập con đó trả lời được cho mọi bộ bit bằng cách <b>lan từng bit một</b>.", "Turn “do they share a bit” into “<b>does it fit inside the complement</b>”. That subset question can be answered for all sets of bits by <b>spreading one bit at a time</b>."], hits);
    return { nums, k, n, pre, suf, and, xs, bits, full, wide, bin, ones, dead, answer, steps };
  },

  draw(st, g, { nums, k, n, pre, suf, and, xs, bits, full, bin, ones }) {
    const { W } = g, side = W >= 640;
    if (st.scene === "row") {
      const lab = side ? 80 : 44, c = Math.min(side ? 96 : 60, (W - lab - 4) / n), x0 = (W - lab - n * c) / 2 + lab, X = (i) => x0 + (i + .5) * c, h = side ? 38 : 34, size = Math.min(18, (c - 8) / (bin(0).length * .56)), y0 = 34, inWin = (i) => st.win !== undefined && i >= st.win && i < st.win + k;
      const cell = (key, i, y, v, o) => g.box(key + i, X(i), y, c - 6, h - 6, { t: bin(v), size, ...o });
      nums.forEach((v, i) => { g.text("d" + i, X(i), y0 - h / 2 - 8, v, { size: 14 }); cell("n", i, y0, v, { c: inWin(i) ? "g3" : "line", fill: inWin(i) ? "tint" : "pane", on: inWin(i) }); });
      if (st.blocks) {
        for (let b = 0; b * k < n; b++) { const e = Math.min(n, (b + 1) * k) - 1; g.box("B" + b, (X(b * k) + X(e)) / 2, y0 + h * 1.5 + 5, (e - b * k + 1) * c - 1, h * 2 + 8, { layer: 0, c: "g" + b % 2, fill: "none", edge: 1.5, dash: true }); }
        [["pre", pre, 1], ["suf", suf, 2]].forEach(([name, list, r]) => {
          g.text(name, x0 - 8, y0 + h * r + 5, name, { a: "end", size: 14 });
          list.forEach((v, i) => { const use = r === 1 ? i === st.win + k - 1 : i === st.win; cell(name, i, y0 + h * r + 5, v, { c: use ? "g3" : "g" + Math.floor(i / k) % 2, fill: use ? "solid" : "pane", on: use }); });
        });
      }
      const y = y0 + h * 3 + 40, w = Math.min(c * 1.25, (W - 10) / and.length);
      if (st.and) {
        g.text("al", W / 2, y - h / 2 - 12, ["AND của từng cửa sổ", "the AND of each window"], { size: 14 });
        and.slice(0, st.and).forEach((x, i) => g.box("x" + i, W / 2 + (i - (and.length - 1) / 2) * w, y, w - 8, h - 4, { t: bin(x), size: Math.min(18, (w - 12) / (bin(0).length * .56)), c: st.zero && !x ? "red" : "g1", fill: "tint", on: st.win === i || st.zero && !x, bold: st.win === i }));
      }
      g.text("floor", 0, y + h / 2, "");
      return;
    }
    if (st.scene === "hits") {
      const c = Math.min(side ? 52 : 44, (W - 110) / bits), h = Math.min(40, side ? 40 : 36), x0 = W / 2 - bits * c / 2 + 20, X = (b) => x0 + (bits - 1 - b + .5) * c, col = st.y ? "g2" : "red";
      g.text("yl", x0 - 12, 24, "y", { a: "end", size: 18, bold: true, c: col });
      for (let b = 0; b < bits; b++) { const on = st.y >> b & 1; g.box("y" + b, X(b), 24, c - 6, h - 6, { t: st.y ? on : "?", size: 18, c: on ? "g2" : "line", fill: on ? "solid" : "pane" }); }
      xs.slice(0, 6).forEach((x, r) => {
        const y = 24 + (r + 1) * h + 12;
        g.text("xl" + r, x0 - 12, y, x, { a: "end", size: 16, c: x ? "g1" : "red", bold: !x });
        for (let b = 0; b < bits; b++) { const on = x >> b & 1, both = on && st.y >> b & 1; g.box(`h${r}-${b}`, X(b), y, c - 6, h - 6, { t: on, size: 18, c: both ? "g2" : on ? "g1" : x ? "line" : "red", fill: on ? "tint" : "pane", on: both, dash: !x }); }
      });
      const y = 24 + (Math.min(6, xs.length) + 1) * h + 26;
      g.text("hl", W / 2, y, st.y ? ["viền xanh: bit chung với y", "green frame: a bit shared with y"] : ["0 không có bit nào để chung", "0 has no bit to share"], { size: 14, c: col });
      return;
    }
    const cols = bits < 2 ? 2 : 4, cw = Math.min(side ? 150 : 96, (W - 4) / cols), ch = side ? 58 : 54, rows = (full + 1) / cols, X = (m) => W / 2 + (m % cols - (cols - 1) / 2) * cw, Y = (m) => 34 + Math.floor(m / cols) * ch;
    for (let m = 0; m <= full; m++) {
      const src = st.has[m] && xs.includes(m), fresh = st.add?.some((a) => a[1] === m), free = st.read && !st.has[m], best = st.best === m, y = full ^ m;
      g.box("m" + m, X(m), Y(m), cw - 14, ch - 16, { c: best || free ? "g2" : fresh ? "red" : st.has[m] ? "g1" : "line", fill: src ? "solid" : best || st.has[m] ? "tint" : "pane", on: best || fresh, dim: st.read && !free && .5 });
      g.text("t" + m, X(m), Y(m) - (free ? 9 : 0), bin(m, bits), { size: 17, c: src ? "bg" : free ? "soft" : "ink" });
      if (free) g.text("yy" + m, X(m), Y(m) + 9, `y ${bin(y, bits)}: ${ones(y)}`, { size: 14, bold: true, c: "g2" });
    }
    (st.add || []).forEach(([a, b]) => { const across = Math.floor(a / cols) === Math.floor(b / cols), far = across ? b - a > 1 : b - a > cols, h = (ch - 16) / 2, w = (cw - 14) / 2; if (across && !far) g.line(`l${a}-${b}`, X(a) + w, Y(a), X(b) - w - 2, Y(b), { c: "red", arrow: true, layer: 2 }); else if (across) g.line(`l${a}-${b}`, X(a), Y(a) - h, X(b), Y(b) - h - 1, { c: "red", arrow: true, bend: 9, layer: 2 }); else if (!far) g.line(`l${a}-${b}`, X(a), Y(a) + h, X(b), Y(b) - h - 2, { c: "red", arrow: true, layer: 2 }); else g.line(`l${a}-${b}`, X(a) + w, Y(a), X(b) + w + 1, Y(b), { c: "red", arrow: true, bend: 9, layer: 2 }); });
    const y = 34 + rows * ch;
    g.text("gl", W / 2, y, st.read ? ["xanh: ô trống, y và số bit 1 của y", "green: empty boxes, y and how many 1 bits it has"] : ["đậm: kết quả AND, nhạt: chứa trọn một kết quả", "solid: AND results, light: contains one"], { size: side ? 14 : 13 });
  },
};
