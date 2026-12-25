const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 868, Binary Gap. Remember where the last 1 was, and each new 1 gives a distance. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2197] },
    small: { name: ["Số 22", "The number 22"], input: [22] },
    one: { name: ["Chỉ có một bit 1", "A single 1"], input: [8] },
  },
  random() { return [1 + Math.floor(Math.random() * [60, 1000, 8000][Math.floor(Math.random() * 3)])]; },
  code: [
    "best, last, pos = 0, -1, 0",
    "while n > 0:",
    "    if n & 1:",
    "        if last >= 0: best = max(best, pos - last)",
    "        last = pos",
    "    n >>= 1; pos += 1",
    "return best",
  ],

  record([n]) {
    const bits = n.toString(2), L = bits.length, ones = [...bits].reverse().map((b, i) => b === "1" ? i : -1).filter((i) => i >= 0), steps = [], arcs = [];
    // Reference answer: the longest run of zeros between ones, plus one.
    const plain = ones.length < 2 ? 0 : Math.max(...bits.replace(/0+$/, "").split("1").slice(1, -1).map((z) => z.length)) + 1;
    let best = 0, last = -1, pair;
    const calc = () => [{ c: "g2", t: [`xa nhất <strong>${best}</strong>`, `largest <strong>${best}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, arcs: arcs.map((a) => [...a]), pair, ...extra });

    push(0, ["Hai bit 1 kề nhau cách xa nhất", "The widest step between ones"], [`Viết ${n} dạng nhị phân: <b>${bits}</b>. Với hai số 1 <b>kề nhau</b> (giữa chúng chỉ có số 0), khoảng cách lớn nhất là bao nhiêu?`, `Write ${n} in binary: <b>${bits}</b>. Between two <b>neighbouring</b> ones (only zeros in between), what is the largest distance?`]);
    const top = ones.findIndex((o, i) => i && o - ones[i - 1] === plain);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], plain ? ["Tính theo số bước, không phải số lượng số 0.", "Counted in steps, not in zeros."] : ["Chỉ có một số 1 nên không có khoảng cách nào.", "There is only one 1, so no distance."], { pair: plain ? [ones[top - 1], ones[top]] : undefined });
    push(1, ["Đổi sang chuỗi rồi ghi mọi vị trí?", "Make a string and list every place?"], ["Đúng, nhưng phải <b>tạo chuỗi và danh sách</b>, trong khi chỉ cần một biến.", "Right, but it <b>builds a string and a list</b> where one variable is enough."]);
    push(1, ["Chỉ nhớ số 1 gần nhất", "Remember only the last 1"], ["Đọc từ bit bên phải. Gặp số 1 mới thì <b>lấy vị trí này trừ vị trí số 1 trước</b>.", "Read from the right. At each new 1, <b>subtract the place of the previous 1</b>."]);

    push(2, ["Bắt đầu từ bit cuối", "Start at the last bit"], ["Chưa gặp số 1 nào.", "No 1 seen yet."], { pos: 0, calc: calc(), lines: [0] });
    ones.forEach((p) => {
      if (last < 0) { last = p; push(2, [`Vị trí ${p}: số 1 đầu tiên`, `Place ${p}: the first 1`], [`${p ? "Bỏ qua các số 0. " : ""}Nhớ lại vị trí này.`, `${p ? "Skip the zeros. " : ""}Remember this place.`], { pos: p, calc: calc(), lines: p ? [1, 2, 4, 5] : [1, 2, 4] }); return; }
      const d = p - last, better = d > best;
      arcs.push([last, p]);
      if (better) { best = d; pair = [last, p]; }
      push(2, [`Vị trí ${p}: cách số 1 trước ${d}`, `Place ${p}: ${d} from the last 1`], [`${p} − ${last} = ${d}. ${better ? "<b>Xa nhất tới giờ.</b>" : "Không xa hơn."}`, `${p} − ${last} = ${d}. ${better ? "<b>The largest so far.</b>" : "Not larger."}`], { pos: p, calc: calc(), lines: [1, 2, 3, 4, 5] });
      last = p;
    });
    if (best !== plain) throw new Error("recorded run differs from counting zeros");

    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bit một bước: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "One step per bit: <b>O(log n)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần khoảng cách giữa các thứ giống nhau liên tiếp? Chỉ cần nhớ <b>vị trí lần gặp trước</b>. <b>n &amp; 1</b> đọc bit cuối, <b>n &gt;&gt;= 1</b> bỏ nó đi.", "For distances between consecutive hits, remember just <b>the previous place</b>. <b>n &amp; 1</b> reads the last bit, <b>n &gt;&gt;= 1</b> drops it."]);
    return { bits, L, answer: best, steps };
  },

  draw(st, g, { bits, L }) {
    const { W } = g, p = Math.min(56, (W - 14) / Math.max(L, 5)), c = p - Math.min(7, p * .15), y = 112, X = (pos) => W / 2 + ((L - 1) / 2 - pos) * p;
    [...bits].forEach((b, i) => { const pos = L - 1 - i, now = st.pos === pos, in2 = st.pair?.includes(pos), dead = st.pos !== undefined && pos > st.pos; g.box("b" + pos, X(pos), y, c, c, { t: b, size: c * .52, c: in2 ? "g2" : b === "1" ? "g1" : "g0", fill: b === "1" ? "tint" : "pane", on: now || in2 && st.pos === undefined, dim: dead && .45 }); g.text("p" + pos, X(pos), y + c / 2 + 14, String(pos), { size: Math.min(14, p * .42), c: "soft" }); });
    const arc = (key, [a, b], win) => { const h = Math.min(44, 16 + (b - a) * p * .22); g.line(key, X(b), y - c / 2 - 6, X(a), y - c / 2 - 6, { bend: h, c: win ? "g2" : "soft", w: win ? 4 : 2, dim: !win && .7 }); if (win) g.text("d", (X(a) + X(b)) / 2, Math.max(12, y - c / 2 - 6 - h - 16), String(b - a), { size: 18, bold: true, c: "g2" }); };
    const same = (a) => st.pair && a[0] === st.pair[0];
    st.arcs.forEach((a) => arc("a" + a[0], a, same(a)));
    if (st.pair && !st.arcs.some(same)) arc("a" + st.pair[0], st.pair, true);
    if (st.pos !== undefined) g.tag("pos", X(st.pos), y + c / 2 + 26, y + c / 2 + 46, "pos", "g0");
    g.text("floor", 0, y + c / 2 + 62, "");
  },
};
