const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 80, Remove Duplicates from Sorted Array II. A reader walks through the array and a writer keeps a number unless the one two places back in the kept part is the same. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 2, 2, 2, 2, 3]] },
    pairs: { name: ["Mỗi số nhiều nhất hai lần", "At most two of each"], input: [[1, 2, 2, 5, 7, 7]] },
    same: { name: ["Toàn số giống nhau", "All equal"], input: [[4, 4, 4, 4, 4]] },
  },
  random() {
    let v = Math.floor(Math.random() * 5) - 2;
    return [Array.from({ length: 5 + Math.floor(Math.random() * 5) }, () => v += Math.random() < .68 ? 0 : 1 + Math.floor(Math.random() * 3))];
  },
  code: [
    ["k = 0  # nums[:k] là phần giữ lại", "k = 0  # nums[:k] is the kept part"],
    "for x in nums:",
    ["    # bản thứ ba khi số cách hai ô cũng là x", "    # a third copy if two places back is also x"],
    "    if k < 2 or x != nums[k - 2]:",
    "        nums[k] = x",
    "        k += 1",
    "return k",
  ],

  record([input]) {
    // A written number is a copy: it gets its own id and flies out of the cell it was read from.
    const n = input.length, steps = [], show = (v) => String(v).replace("-", "−"), kept = [], pl = (x, w) => `${x} ${w}${x === 1 ? "" : "s"}`;
    const want = input.filter((v, i) => input.slice(0, i).filter((w) => w === v).length < 2), extra = n - want.length;
    const push = (part, title, text, more = {}) => steps.push({ part, title, text, kept: kept.map((x) => ({ ...x })), ...more });
    const third = input.map((v, i) => i > 1 && input[i - 1] === v && input[i - 2] === v);

    push(0, ["Mỗi số giữ nhiều nhất hai lần", "Keep each number at most twice"], [`Mảng ${n} số, <b>đã sắp xếp</b>. Số nào xuất hiện từ ba lần trở lên thì chỉ giữ hai bản.`, `An array of ${pl(n, "number")} in <b>sorted order</b>. A number that appears three times or more keeps only two copies.`]);
    push(0, extra ? [`Ở đây phải bỏ ${extra} số`, `Here ${pl(extra, "number")} must go`] : ["Ở đây không phải bỏ số nào", "Here nothing has to go"], [`Kết quả: <b>${want.map(show).join(", ")}</b>, trả về <b>${want.length}</b>. Chúng phải nằm ở đầu mảng, theo thứ tự cũ.`, `The result is <b>${want.map(show).join(", ")}</b>, and we return <b>${want.length}</b>. They must stand at the front, in the old order.`], { cross: third });
    const f = third.indexOf(true);
    push(1, ["Xóa một số rồi dồn mảng?", "Delete one, then close the gap?"], f >= 0 ? [`Xóa bản thứ ba của ${show(input[f])} thì ${n - f - 1} số phía sau phải <b>dịch sang trái</b>. Bỏ nhiều số là dịch rất nhiều lần: <b>O(n²)</b>.`, `Delete the third ${show(input[f])} and the ${pl(n - f - 1, "number")} behind it must <b>move left</b>. With many deletions that is <b>O(n²)</b> work.`] : ["Mỗi lần xóa, mọi số phía sau phải <b>dịch sang trái</b>. Nếu phải bỏ nhiều số thì tốn <b>O(n²)</b>.", "Each deletion makes every number behind it <b>move left</b>. With many deletions that is <b>O(n²)</b> work."], { shift: f >= 0 ? f : undefined });
    push(1, ["Chỉ so với số vừa giữ?", "Compare with the last one kept?"], ["Ở bài 26 thì đủ. Còn ở đây, bằng số vừa giữ mới chỉ là <b>bản thứ hai</b>, vẫn được giữ. Phải biết đã có mấy bản rồi.", "That was enough in problem 26. Here, being equal to the last one may be just <b>the second copy</b>, which is allowed. We must know how many copies we have."]);

    push(2, ["Nhìn lại hai ô là đủ", "Looking two back is enough"], ["Phần đã giữ cũng được sắp xếp. Nếu số <b>cách chỗ ghi hai ô</b> bằng x, thì ô ở giữa cũng bằng x: đã đủ hai bản.", "The kept part is sorted too. If the number <b>two places before</b> the writing spot equals x, the one between them does as well: we already have two."], { idea: true, lines: [2, 3] });
    push(2, ["Hai con trỏ: đọc và ghi", "Two pointers: read and write"], ["<b>i</b> đọc lần lượt từng số x. <b>k</b> là ô sẽ ghi. Các ô trước k là phần giữ lại. Hai hàng này thật ra là <b>cùng một mảng</b>, tách ra cho dễ nhìn.", "<b>i</b> reads each number x in turn. <b>k</b> is the cell to write next. The cells before k are the kept part. The two rows are really <b>one array</b>, drawn apart to see it better."], { i: 0, lines: [0, 1] });
    for (let i = 0; i < n; i++) {
      const x = input[i], k = kept.length, back = k >= 2 ? kept[k - 2].v : undefined, take = back !== x;
      if (take) {
        kept.push({ v: x, from: i });
        push(2, k < 2 ? [`x = ${show(x)}: giữ luôn`, `x = ${show(x)}: keep it at once`] : [`x = ${show(x)}: được giữ`, `x = ${show(x)}: keep it`],
          k < 2 ? [`Mới giữ ${k} số thì chưa thể có bản thứ ba. Ghi vào ô ${k}, k thành <b>${k + 1}</b>.`, `With ${k} kept so far there cannot be a third copy. Write it into cell ${k}; k becomes <b>${k + 1}</b>.`]
            : [`Ô ${k - 2} giữ ${show(back)}, <b>khác ${show(x)}</b>, nên đây ${kept[k - 1].v === x ? "là bản thứ hai" : "là bản đầu tiên"}. Ghi vào ô ${k}, k thành <b>${k + 1}</b>.`, `Cell ${k - 2} holds ${show(back)}, <b>not ${show(x)}</b>, so this is the ${kept[k - 1].v === x ? "second" : "first"} copy. Write it into cell ${k}; k becomes <b>${k + 1}</b>.`],
          { i, wrote: k, look: k >= 2 ? k - 2 : undefined, ok: true, lines: [1, 3, 4, 5] });
      } else push(2, [`x = ${show(x)}: thừa, bỏ qua`, `x = ${show(x)}: one too many, skip`], [`Ô ${k - 2} cũng giữ <b>${show(x)}</b>, nên đã có đủ hai bản. Không ghi gì, k vẫn là ${k}.`, `Cell ${k - 2} holds <b>${show(x)}</b> too, so we already have two copies. Write nothing; k stays ${k}.`], { i, look: k - 2, ok: false, lines: [1, 3] });
    }
    const answer = kept.map((x) => x.v);
    if (answer.join() !== want.join()) throw new Error("differs from counting copies");
    push(3, [`Trả về k = ${kept.length}`, `Return k = ${kept.length}`], [`${kept.length} ô đầu là <b>${answer.map(show).join(", ")}</b>. Các ô phía sau chứa gì cũng được.`, `The first ${kept.length === 1 ? "cell holds" : `${kept.length} cells hold`} <b>${answer.map(show).join(", ")}</b>. What sits behind them does not matter.`], { end: true, lines: [6] });
    push(3, ["Có ghi đè số chưa đọc không?", "Can we overwrite unread numbers?"], ["Không. Mỗi số đọc vào ghi ra nhiều nhất một số, nên <b>k không bao giờ vượt i</b>. Vì vậy có thể ghi thẳng vào mảng cũ.", "No. Each number read writes at most one, so <b>k never gets ahead of i</b>. That is why we may write into the same array."], { end: true });
    push(3, ["Chi phí", "Cost"], ["Đọc mỗi số một lần: thời gian <b>O(n)</b>. Chỉ thêm vài biến: bộ nhớ <b>O(1)</b>.", "Each number is read once: <b>O(n)</b> time. Just a few variables: <b>O(1)</b> memory."], { end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn giữ nhiều nhất <b>m</b> bản trong mảng đã sắp xếp? So x với <b>nums[k − m]</b>. Bài 26 là m = 1, bài này là m = 2.", "To keep at most <b>m</b> copies in a sorted array, compare x with <b>nums[k − m]</b>. Problem 26 is m = 1; this one is m = 2."], { end: true });
    return { input, n, answer, steps };
  },

  // The array as it was read is drawn above; below it, the same array as it is being written.
  draw(st, g, { input, n }) {
    const { W } = g, side = W >= 640, lab = side ? 120 : 0, pitch = Math.min(84, (W - lab * 2 - 4) / Math.max(n, 5)), c = Math.min(58, pitch - 5), X = (i) => W / 2 + (i - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−");
    const y = 66 + c / 2, y2 = y + c + 72, k = st.kept.length, two = st.part >= 2 && !st.idea, size = Math.min(26, c * .48), ends = X(0) - c / 2;
    if (!st.idea) {
      input.forEach((v, i) => {
        const now = st.i === i, past = st.end || st.i !== undefined && (i < st.i), bad = st.cross?.[i] || st.shift === i;
        g.box("r" + i, X(i), y, c, c, { t: show(v), size, c: now || bad ? "red" : "line", fill: now || bad ? "tint" : "pane", on: now || bad, dash: bad, dim: past && .4 });
        if (!two) g.text("ri" + i, X(i), y + c / 2 + 14, i, { size: 14 });
        if (st.cross?.[i]) g.text("x" + i, X(i), y - c / 2 - 14, ["bỏ", "drop"], { size: 14, c: "red", bold: true });
        if (st.shift !== undefined && i > st.shift) g.line("m" + i, X(i), y - c / 2 - 6, X(i - 1) + 4, y - c / 2 - 8, { bend: -10, arrow: true, c: "red" });
      });
    }
    if (two) {
      if (side) { g.text("lr", ends - 14, y, ["đọc", "read"], { a: "end", size: 16, c: "red", bold: true }); g.text("lw", ends - 14, y2, ["ghi", "write"], { a: "end", size: 16, c: "g2", bold: true }); }
      if (st.i !== undefined) g.tag("i", X(st.i), y - c / 2 - 6, y - c / 2 - 34, ["i đọc x", "i reads x"], "red");
      for (let i = 0; i < n; i++) { g.box("s" + i, X(i), y2, c, c, { layer: 0, dash: true, fill: "none" }); g.text("si" + i, X(i), y2 + c / 2 + 14, i, { size: 14, c: i < k ? "g2" : "soft" }); }
      st.kept.forEach((q, i) => {
        const look = st.look === i, wrote = st.wrote === i;
        g.box("w" + i, X(i), y2, c, c, { t: show(q.v), size, c: look && !st.ok ? "red" : look ? "g1" : "g2", fill: "tint", on: look || wrote || st.end, from: [X(q.from), y] });
      });
      // What x is compared with.
      if (st.look !== undefined) {
        g.line("cmp", X(st.i), y + c / 2 + 4, X(st.look), y2 - c / 2 - 5, { c: st.ok ? "g1" : "red", w: 3, dash: true });
        const mx = (X(st.i) + X(st.look)) / 2, right = mx < W - 90;
        g.box("sign", mx, (y + y2) / 2, 30, 30, { t: st.ok ? "≠" : "=", size: 20, c: st.ok ? "g1" : "red", fill: "solid", r: 15, layer: 2 });
        g.text("back", right ? mx + 24 : mx - 24, (y + y2) / 2, ["cách hai ô", "two back"], { a: right ? "start" : "end", size: 14, c: st.ok ? "g1" : "red", bold: true });
      }
      if (k < n && !st.end) {
        const kk = k;
        g.tag("k", X(kk), y2 + c / 2 + 26, y2 + c / 2 + 48, ["k ghi", "k writes"], "g0");
      } else g.text("kend", W / 2, y2 + c / 2 + 42, [`giữ lại k = ${k} số`, `kept: k = ${k}`], { size: 17, bold: true, c: "g2" });
    }
    if (st.idea) {
      // The argument on four cells with letters: x, x, then the writing spot.
      const p = side ? 110 : 76, b = side ? 74 : 56, iy = 118, IX = (q) => W / 2 + (q - 1.5) * p;
      ["…", "x", "x", "?"].forEach((v, q) => { g.box("id" + q, IX(q), iy, b, b, { t: v, size: 24, c: q === 3 ? "g0" : q ? "g2" : "line", fill: q === 3 ? "none" : q ? "tint" : "pane", dash: q === 3, on: !!q }); g.text("in" + q, IX(q), iy + b / 2 + 16, ["", "k − 2", "k − 1", "k"][q], { size: 15 }); });
      g.line("ic", IX(3), iy - b / 2 - 6, IX(1), iy - b / 2 - 6, { bend: side ? -26 : -20, arrow: true, c: "red", w: 3 });
      g.text("it", IX(2), iy - b / 2 - (side ? 48 : 42), ["cách hai ô: bằng x?", "two back: equal to x?"], { size: 15, c: "red", bold: true });
      g.text("ib", W / 2, iy + b / 2 + 52, ["Hai đầu cùng là x thì ở giữa cũng là x", "x two back means x in between as well"], { size: 15, c: "g2", bold: true });
    }
    g.text("floor", 0, y2 + c / 2 + 52, "");
  },
};
