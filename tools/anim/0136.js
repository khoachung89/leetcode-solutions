const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 136, Single Number. XOR flips bits on and off, so every pair cancels itself and only the lone number is left. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 2, 1, 2]] },
    long: { name: ["Bảy số", "Seven numbers"], input: [[6, 3, 9, 6, 13, 3, 9]] },
    one: { name: ["Một số", "One number"], input: [[5]] },
  },
  random() {
    const pool = Array.from({ length: 16 }, (_, k) => k).sort(() => Math.random() - .5).slice(0, 3 + Math.floor(Math.random() * 2));
    return [[pool[0], ...pool.slice(1), ...pool.slice(1)].sort(() => Math.random() - .5)];
  },
  code: [
    "result = 0",
    "for x in nums:",
    "    result ^= x",
    "return result",
  ],

  record([nums]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const lone = nums.findIndex((v, k) => nums.indexOf(v) === k && nums.lastIndexOf(v) === k), L = show(nums[lone]);
    const pairs = nums.map((v, k) => [k, nums.indexOf(v, k + 1)]).filter(([, b]) => b >= 0);

    push(0, ["Số nào đứng một mình?", "Which number is alone?"], [`Mảng có ${n} số. Mọi số đều xuất hiện <b>đúng hai lần</b>, trừ một số chỉ xuất hiện <b>một lần</b>. Tìm số đó.`, `The array holds ${n} number${n === 1 ? "" : "s"}. Each appears <b>exactly twice</b>, except one that appears <b>once</b>. Find it.`]);
    push(0, [`Ở đây là ${L}`, `Here it is ${L}`], pairs.length ? [`Các số khác đều có đôi. Riêng <b>${L}</b> thì không.`, `All the others come in pairs. Only <b>${L}</b> does not.`] : [`Mảng chỉ có một số, nên đó chính là <b>${L}</b>.`, `There is only one number, so it is <b>${L}</b>.`], { pairs, lone });

    push(1, ["Ghi lại các số đã gặp?", "Write down what we have seen?"], ["Dùng một tập hợp thì nhanh, nhưng tốn <b>O(n) bộ nhớ</b>. Đề chỉ cho phép <b>O(1)</b>.", "A set is fast, but takes <b>O(n) memory</b>. The problem allows only <b>O(1)</b>."], { set: [...new Set(nums)] });
    push(1, ["Cần một phép tính tự triệt tiêu", "We need something that cancels out"], ["Phép <b>XOR</b> so từng bit: khác nhau thì ra 1, giống nhau thì ra 0. Vì vậy <b>a XOR a = 0</b>, còn <b>a XOR 0 = a</b>.", "<b>XOR</b> compares bit by bit: different gives 1, equal gives 0. So <b>a XOR a = 0</b>, and <b>a XOR 0 = a</b>."], { values: [6, 6, 0] });
    push(1, ["Hãy nghĩ tới công tắc đèn", "Think of light switches"], ["Mỗi bit 1 là một lần <b>bấm công tắc</b>. Bấm hai lần thì đèn trở về như cũ, dù giữa hai lần đó có chuyện gì.", "Each 1 bit is one <b>press of a switch</b>. Press twice and the light is back where it was, whatever happened in between."], { pairs, lone });

    let result = 0;
    push(2, ["Bắt đầu với mọi đèn tắt", "Start with every light off"], ["<b>result</b> = 0. Ta sẽ XOR lần lượt từng số vào đây.", "<b>result</b> = 0. We will XOR every number into it, one by one."], { i: -1, before: 0, after: 0, lines: [0] });
    for (let i = 0; i < n; i++) {
      const x = nums[i], before = result, again = nums.indexOf(x) < i;
      result ^= x;
      push(2, [`${show(before)} XOR ${show(x)} = ${show(result)}`, `${show(before)} XOR ${show(x)} = ${show(result)}`], x === 0 ? ["Số 0 không có bit 1 nào, nên <b>không đèn nào đổi</b>.", "Zero has no 1 bits, so <b>no light changes</b>."] : again ? [`Gặp ${show(x)} lần thứ hai: các đèn nó đã bấm giờ <b>được bấm trả lại</b>.`, `The second ${show(x)}: the lights it pressed before are now <b>pressed back</b>.`] : [`Mỗi bit 1 của ${show(x)} làm <b>một đèn đổi trạng thái</b>.`, `Each 1 bit of ${show(x)} <b>flips one light</b>.`], { i, before, x, after: result, lines: [1, 2] });
    }
    if (result !== nums[lone]) throw new Error("recorded run differs from counting");

    push(3, ["Xong", "Done"], [`Mọi cặp đã tự triệt tiêu, còn lại <b>${show(result)}</b>.`, `Every pair has cancelled itself, leaving <b>${show(result)}</b>.`], { pairs, lone, lines: [3] });
    push(3, ["Vì sao thứ tự không quan trọng?", "Why does the order not matter?"], ["XOR đổi chỗ thoải mái, giống như phép cộng. Có thể coi như các cặp <b>đứng cạnh nhau</b>, mỗi cặp ra 0.", "XOR can be reordered freely, just like addition. Picture the pairs <b>standing together</b>, each giving 0."], { pairs, lone, grouped: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi số được tính một lần: thời gian <b>O(n)</b>. Chỉ giữ một số: bộ nhớ <b>O(1)</b>.", "Each number is used once: <b>O(n)</b> time. Only one number is kept: <b>O(1)</b> memory."], { pairs, lone, grouped: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi các thứ <b>đi theo cặp</b> và chỉ một thứ lẻ, hãy nghĩ tới XOR. Nó xóa từng cặp mà không cần nhớ gì.", "When things <b>come in pairs</b> and one is odd, think of XOR. It wipes out pairs without remembering anything."], { pairs, lone, grouped: true });
    return { nums, answer: result, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, pitch = Math.min(80, (W - 4) / n), c = Math.min(56, pitch - 5), y = 88, show = (v) => String(v).replace("-", "−");
    const order = st.grouped ? [...st.pairs.flat(), st.lone] : nums.map((_, k) => k), X = (k) => W / 2 + (order.indexOf(k) - (n - 1) / 2) * pitch;
    nums.forEach((v, k) => {
      const alone = st.lone === k, now = st.i === k, used = st.i !== undefined && k < st.i;
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: Math.min(25, c * .46), c: alone ? "g2" : now ? "red" : "line", fill: alone || now ? "tint" : "pane", on: alone || now, pop: alone || now, dim: used && .45 });
    });
    (st.pairs || []).forEach(([a, b], k) => g.line("p" + a, X(a), y - c / 2 - 5, X(b), y - c / 2 - 5, { bend: Math.min(36, 6 + Math.abs(X(b) - X(a)) / 9), c: ["g0", "g1", "g3", "g4"][k % 4], w: 3 }));
    if (st.grouped) st.pairs.forEach(([a, b], k) => g.text("z" + a, (X(a) + X(b)) / 2, y + c / 2 + 20, "0", { size: 18, bold: true, c: ["g0", "g1", "g3", "g4"][k % 4] }));
    if (st.set) {
      g.text("sl", W / 2, y + c / 2 + 34, ["tập hợp phụ: thêm O(n) bộ nhớ", "extra set: O(n) more memory"], { c: "red", bold: true, size: 15 });
      st.set.forEach((v, k) => g.box("s" + v, W / 2 + (k - (st.set.length - 1) / 2) * Math.min(56, pitch), y + c / 2 + 70, Math.min(48, pitch - 6), 36, { t: show(v), c: "red", fill: "tint", r: 18, size: 16 }));
    }

    // Three rows of bits: the running result, the number coming in, and the new result.
    const top = y + c / 2 + 44, bits = Math.max(4, ...nums.map((v) => Math.min(32, (v < 0 ? v >>> 0 : v).toString(2).length))), cell = Math.min(46, (W - 130) / bits), Z = (b) => W / 2 + 34 + ((bits - 1) / 2 - b) * cell;
    const on = (v, b) => v >>> b & 1;
    if (st.before !== undefined || st.values) {
      const start = st.i === -1, rows = st.values ? st.values.map((v, k) => ({ v, name: k === 2 ? "XOR" : String(v) }))
        : start ? [{ v: 0, name: "result" }] : [{ v: st.before, name: ["trước", "before"] }, { v: st.x, name: `x = ${show(st.x)}` }, { v: st.after, name: "result" }];
      rows.forEach(({ v, name }, r) => {
        const yy = top + (start ? 2 : r) * 46 + (!start && r === 2 ? 10 : 0), last = r === rows.length - 1;
        g.text((st.values ? "tn" : "rn") + (start ? 2 : r), Z(bits - 1) - cell / 2 - 12, yy, name, { a: "end", size: 16, c: last ? "g2" : r === 1 ? "red" : "soft", bold: last });
        for (let b = 0; b < bits; b++) {
          const lit = on(v, b), flip = !st.values && last && !start && on(st.x, b);
          g.box(`${st.values ? "t" : "b"}${start ? 2 : r}-${b}`, Z(b), yy, cell - 6, 36, { t: String(lit), size: 18, c: lit ? last ? "g2" : r === 1 && rows.length > 1 ? "red" : "g0" : "line", fill: lit ? "tint" : "pane", on: flip, r: 8 });
        }
      });
      if (!start) g.line("bar", Z(bits - 1) - cell / 2, top + 74, Z(0) + cell / 2, top + 74, { w: 2 });
    }
    g.text("floor", 0, top + 112, "");
  },
};
