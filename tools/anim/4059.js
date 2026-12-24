const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4059, Lexicographically Largest Power Array. Numbers stand as columns of bits, and from the highest bit down the columns split into blocks only where they must. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a radix sort visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[11, 1, 6, 9, 13]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 7]] },
    two: { name: ["Hai nhóm", "Two groups"], input: [[4, 12, 3, 5, 9, 2]] },
  },
  random() {
    return [Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 16))];
  },
  code: [
    ["blocks = [nums]                     # trong khối xếp tự do", "blocks = [nums]                     # free order inside a block"],
    ["for b in range(14, -1, -1):         # bit cao trước", "for b in range(14, -1, -1):         # high bits first"],
    "    length = 0",
    "    for block in blocks:",
    "        with_bit = [x for x in block if x >> b & 1]",
    "        length += len(with_bit)",
    ["        if with_bit == block: continue   # đi tiếp", "        if with_bit == block: continue   # go on"],
    ["        split block: with_bit first      # buộc phải tách", "        split block: with_bit first      # forced"],
    "        break",
    "    power.append(length)",
  ],

  record([nums]) {
    const n = nums.length, steps = [], bits = Math.max(1, Math.max(...nums).toString(2).length), all = nums.map((_, i) => i), len = (order, b) => { let k = 0; while (k < n && nums[order[k]] >> b & 1) k++; return k; }, power = (order) => Array.from({ length: 15 }, (_, q) => len(order, 14 - q)), es = (x) => (x === 1 ? "" : "s");
    let blocks = [all];
    const answer = [], rounds = [];
    for (let b = 14; b >= 0; b--) {
      let length = 0, at = -1, cut = null;
      const before = blocks;
      for (let q = 0; q < blocks.length; q++) {
        const on = blocks[q].filter((i) => nums[i] >> b & 1);
        length += on.length;
        if (on.length === blocks[q].length) continue;
        at = q;
        if (on.length) { cut = [on, blocks[q].filter((i) => !(nums[i] >> b & 1))]; blocks = [...blocks.slice(0, q), ...cut, ...blocks.slice(q + 1)]; }
        break;
      }
      answer.push(length);
      if (b < bits) rounds.push({ b, length, at, cut, before, after: blocks });
    }
    const best = blocks.flat(), cmp = (a, b) => { const q = a.findIndex((x, i) => x !== b[i]); return q < 0 ? 0 : a[q] - b[q]; };
    if (JSON.stringify(power(best)) !== JSON.stringify(answer)) throw new Error("the blocks do not give the counted lengths");
    if (n <= 6) { const go = (got, left) => { if (!left.length) { if (cmp(power(got), answer) > 0) throw new Error("a better order exists"); return; } left.forEach((x, i) => go([...got, x], [...left.slice(0, i), ...left.slice(i + 1)])); }; go([], all); }
    const cut = (p) => p.slice(15 - bits), row = (order) => cut(power(order)), list = (order) => order.length > 8 ? "…" : order.map((i) => nums[i]).join(", "), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 30) steps.push({ part, title, text, blocks: [all], known: bits, ...extra }); }, desc = [...all].sort((a, b) => nums[b] - nums[a]), D = row(desc), A = row(best), F = row(all);

    push(0, ["Mỗi bit đo một đoạn đầu", "Each bit measures a front part"], [`Mỗi cột là một số, mỗi hàng là một bit. Với từng bit, đếm từ trái sang xem <b>bao nhiêu số liên tiếp có bit đó</b>. Thứ tự này cho ${F.join(", ")}.${bits < 15 ? ` ${15 - bits} bit cao hơn đều là 0.` : ""}`, `Each column is a number, each row a bit. For every bit, count from the left <b>how many numbers in a row have it</b>. This order gives ${F.join(", ")}.${bits < 15 ? ` The ${15 - bits} higher bit${es(15 - bits)} are all 0.` : ""}`], { order: all, all: true });
    push(0, ["Xếp lại để dãy độ dài lớn nhất", "Reorder for the largest list"], [`So hai dãy từ bit cao xuống, chỗ khác nhau đầu tiên quyết định. Tốt nhất ở đây là <b>${A.join(", ")}</b>, với thứ tự ${list(best)}.`, `Lists are compared from the high bit down, and the first difference decides. The best here is <b>${A.join(", ")}</b>, with the order ${list(best)}.`], { order: best, all: true });
    push(1, ["Cứ sắp giảm dần?", "Just sort from large to small?"], cmp(power(desc), answer) < 0 ? [`Giảm dần cho ${D.join(", ")}, thua ${A.join(", ")} ở bit ${bits - 1 - D.findIndex((x, i) => x !== A[i])}. Số lớn hơn đứng trước có khi <b>chặn ngang</b> đoạn đầu của một bit thấp.`, `Large to small gives ${D.join(", ")}, which loses to ${A.join(", ")} at bit ${bits - 1 - D.findIndex((x, i) => x !== A[i])}. A larger number in front can <b>cut short</b> the front part of a lower bit.`] : [`Ở đây sắp giảm dần <b>tình cờ</b> cũng cho ${D.join(", ")}. Nhưng với 13, 11, 9, 6, 1 thì đặt 1 trước 6 mới tốt hơn, vì 1 có bit 0.`, `Here large to small <b>happens</b> to give ${D.join(", ")} too. But for 13, 11, 9, 6, 1 it is better to put 1 before 6, because 1 has bit 0.`], { order: desc, all: true, wrong: cmp(power(desc), answer) < 0 });
    let ways = 1; for (let i = 2; i <= Math.min(n, 12); i++) ways *= i;
    push(1, ["Thử mọi thứ tự?", "Try every order?"], [`${n} số có ${ways} thứ tự. Với 50.000 số thì con số đó dài hơn <b>200.000 chữ số</b>.`, `${n} number${es(n)} have ${ways} order${es(ways)}. For 50,000 numbers that count has over <b>200,000 digits</b>.`], { order: all, all: true });
    push(2, ["Ý chính: chỉ chốt điều buộc phải chốt", "Key idea: decide only what you must"], ["Đi từ bit cao xuống. Lúc đầu tất cả nằm trong <b>một khối</b>, xếp sao cũng được. Mỗi bit chỉ tách khối khi cần, để dành mọi lựa chọn còn lại cho các bit sau.", "Go from the high bit down. At first all numbers are in <b>one block</b>, in any order. Each bit splits a block only when it must, leaving every other choice open for later bits."], { known: 0, lines: [0, 1] });
    let done = 0;
    for (const e of rounds) {
      done++;
      const base = { bit: e.b, known: done, blocks: e.after, length: e.length }, title = [`Bit ${e.b}: dài ${e.length}`, `Bit ${e.b}: length ${e.length}`], pass = e.at < 0 ? e.before.length : e.at, through = pass ? [`Đi xuyên ${pass} khối đầu vì số nào cũng có bit ${e.b}. `, `Pass through the first ${pass === 1 ? "block" : pass + " blocks"}, where every number has bit ${e.b}. `] : ["", ""];
      if (e.at < 0) push(2, title, ["Mọi số đều có bit này, nên đoạn đầu dài bằng cả mảng. Không phải tách gì.", "Every number has this bit, so the front part is the whole array. Nothing to split."], { ...base, lines: [2, 3, 4, 5, 6, 9] });
      else if (e.cut) push(2, title, [`${through[0]}Tới khối ${list(e.before[e.at])}: đưa <b>${list(e.cut[0])}</b> lên trước vì có bit ${e.b}, còn ${list(e.cut[1])} ra sau. Khối bị tách đôi.`, `${through[1]}In the block ${list(e.before[e.at])}, <b>${list(e.cut[0])}</b> must go first because of bit ${e.b}, and ${list(e.cut[1])} after. The block splits in two.`], { ...base, split: e.at, lines: [2, 3, 4, 5, 7, 8, 9] });
      else push(2, title, [`${through[0]}Khối ${list(e.before[e.at])} không số nào có bit ${e.b}, nên đoạn đầu <b>dừng ở đây</b>. Không cần tách.`, `${through[1]}No number in the block ${list(e.before[e.at])} has bit ${e.b}, so the front part <b>stops here</b>. No split is needed.`], { ...base, lines: [2, 3, 4, 5, 8, 9] });
    }
    const end = { order: best, all: true };
    push(3, [`Kết quả: ${bits < 15 ? "…, " : ""}${A.join(", ")}`, `Result: ${bits < 15 ? "…, " : ""}${A.join(", ")}`], [`Thứ tự ${list(best)} đạt dãy độ dài lớn nhất.${bits < 15 ? ` Thêm ${15 - bits} số 0 ở đầu cho các bit cao.` : ""}`, `The order ${list(best)} reaches the largest list.${bits < 15 ? ` Put ${15 - bits} zero${es(15 - bits)} in front for the higher bits.` : ""}`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi bit đi qua mỗi số nhiều nhất một lần: thời gian <b>O(15·n)</b>, bộ nhớ O(n).", "Each bit looks at each number at most once: <b>O(15·n)</b> time and O(n) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tối ưu theo thứ tự từ điển thì làm từng vị trí, nhưng hãy <b>giữ lại mọi phương án còn hòa</b>. Ở đây các khối chính là cách ghi gọn mọi thứ tự còn tốt nhất.", "To optimise from left to right, handle one position at a time but <b>keep every option that is still tied</b>. Here the blocks are a short way to write all orders that are still best."], end);
    return { nums, n, bits, answer, steps };
  },

  draw(st, g, { nums, n, bits }) {
    const { W } = g, side = W >= 640, lab = side ? 70 : 42, res = side ? 80 : 48, sets = st.order ? [st.order] : st.blocks, gap = st.order ? 0 : side ? 16 : 9, c = Math.min(side ? 74 : 46, (W - lab - res - gap * (n - 1)) / n), wide = n * c + (sets.length - 1) * gap, x0 = W / 2 - (wide + lab + res) / 2 + lab, h = side ? 34 : 30, y0 = 26, yB = y0 + 42, X = [], flat = [];
    let x = x0;
    sets.forEach((b, q) => { const a = x; b.forEach((i) => { X[i] = x + c / 2; flat.push(i); x += c; }); if (!st.order) g.box("B" + b[0] + "-" + b.length, (a + x) / 2, (y0 + yB + (bits - 1) * h) / 2, x - a + 2, yB - y0 + (bits - 1) * h + 38, { layer: 0, c: q % 2 ? "g3" : "g0", fill: "none", edge: 2, dash: true, r: 9 }); x += gap; });
    const far = x0 + wide + 12, lens = (b) => { let k = 0; while (k < n && nums[flat[k]] >> b & 1) k++; return k; };
    nums.forEach((v, i) => g.box("n" + i, X[i], y0, c - 8, 32, { t: v, size: Math.min(19, c * .42), bold: true, c: "line" }));
    for (let r = 0; r < bits; r++) {
      const b = bits - 1 - r, y = yB + r * h, now = st.bit === b, shown = r < st.known, k = lens(b);
      g.text("l" + b, x0 - 10, y, `bit ${b}`, { a: "end", size: 14, bold: now, c: now ? "red" : "soft" });
      flat.forEach((i, q) => {
        const one = nums[i] >> b & 1, front = shown && q < k && (st.all || now);
        g.box(`b${i}-${b}`, X[i], y, c - 10, h - 6, { t: one, size: 16, c: front ? (st.wrong ? "red" : "g2") : one ? "g0" : "line", fill: front ? "solid" : one ? "tint" : "pane", on: false, dim: st.bit !== undefined && !now && .5 });
      });
      if (shown) g.box("k" + b, far + (res - 20) / 2, y, res - 14, h - 6, { t: k, size: 17, bold: true, c: st.wrong ? "red" : "g2", fill: now || st.all ? "tint" : "pane", on: now });
    }
    g.text("kh", far + (res - 20) / 2, y0, ["dài", "length"], { size: 14, bold: true, c: st.wrong ? "red" : "g2" });
    const y = yB + bits * h + 14;
    g.text("cap", W / 2, y, st.order ? ["đậm: đoạn đầu có bit của hàng đó", "solid: the front part that has the row's bit"] : ["khung nét đứt: khối, bên trong xếp tự do", "dashed frame: a block, free order inside"], { size: 14 });
    g.text("floor", 0, y + 2, "");
  },
};
