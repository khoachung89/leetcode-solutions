const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2, Add Two Numbers. Two linked lists of digits line up column by column, and a carry walks from one column to the next while the sum list grows node by node. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 3], [5, 6, 4]] },
    uneven: { name: ["Dài ngắn khác nhau", "Different lengths"], input: [[9, 9, 9, 9], [9, 9]] },
    extra: { name: ["Dư số nhớ", "A leftover carry"], input: [[5], [5]] },
  },
  random() {
    const make = () => { const n = 1 + Math.floor(Math.random() * 5), a = Array.from({ length: n }, () => Math.floor(Math.random() * 10)); if (n > 1 && !a[n - 1]) a[n - 1] = 1 + Math.floor(Math.random() * 9); return a; };
    return [make(), make()];
  },
  code: [
    "dummy = tail = ListNode()",
    "carry = 0",
    "while l1 or l2 or carry:",
    "    total = carry",
    "    if l1: total += l1.val; l1 = l1.next",
    "    if l2: total += l2.val; l2 = l2.next",
    "    carry, digit = divmod(total, 10)",
    "    tail.next = ListNode(digit)",
    "    tail = tail.next",
    "return dummy.next",
  ],

  record([a, b]) {
    const steps = [], num = (x) => [...x].reverse().join(""), goal = [...(BigInt(num(a)) + BigInt(num(b))).toString()].reverse().map(Number);
    const cols = Math.max(a.length, b.length), out = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: [...out], col: null, carry: null, ...extra });

    push(0, ["Hai số nằm trong danh sách", "Two numbers stored as lists"], [`Mỗi nút giữ một chữ số, và <b>hàng đơn vị đứng đầu</b>. Vậy ${a.join(" → ")} nghĩa là số ${num(a)}.`, `Each node holds one digit, with the <b>ones digit first</b>. So ${a.join(" → ")} means the number ${num(a)}.`]);
    push(0, ["Lật lại để đọc như thường", "Flip them to read as usual"], [`Viết theo thứ tự quen thuộc, đề bài là phép cộng <b>${num(a)} + ${num(b)}</b>.`, `Written the usual way, the task is simply <b>${num(a)} + ${num(b)}</b>.`], { paper: true });
    push(0, ["Trả về cũng là danh sách", "The answer is a list too"], [`Tổng là <b>${num(goal)}</b>. Phải trả về ở cùng dạng, hàng đơn vị trước: <b>${goal.join(" → ")}</b>.`, `The sum is <b>${num(goal)}</b>. Return it in the same form, ones first: <b>${goal.join(" → ")}</b>.`], { out: goal });

    push(1, ["Cách dễ nghĩ: đổi ra số", "The obvious way: make numbers"], [`Ghép danh sách thành ${num(a)} và ${num(b)}, cộng lại, rồi tách ${num(goal)} thành từng nút. Với số nhỏ thế này thì chạy đúng.`, `Turn the lists into ${num(a)} and ${num(b)}, add, then split ${num(goal)} into nodes. For numbers this small it works.`], { paper: true, out: goal });
    push(1, ["Số dài thì không chứa nổi", "Long numbers do not fit"], ["Danh sách có thể dài <b>100 chữ số</b>. Kiểu số nguyên 64 bit chỉ chứa được tới 19 chữ số, nên phép cộng sẽ <b>tràn</b>.", "A list may have <b>100 digits</b>. A 64-bit integer holds at most 19, so the addition would <b>overflow</b>."], { bars: true });

    push(2, ["Nhớ lại phép cộng trên giấy", "Remember adding on paper"], ["Trên giấy, ta không cần biết cả số. Ta cộng <b>từng cột</b>, từ hàng đơn vị ở bên phải, và nhớ sang cột kế.", "On paper we never need the whole number. We add <b>one column at a time</b>, from the ones on the right, and carry to the next."], { paper: true, col: 0 });
    push(2, ["Danh sách đã xếp sẵn đúng chiều", "The lists already face the right way"], ["Hàng đơn vị nằm ngay ở <b>đầu danh sách</b>. Đi từ đầu tới cuối chính là thứ tự cộng trên giấy. Cột đầu tiên có số nhớ là 0.", "The ones digit sits right at the <b>head</b>. Walking from head to tail is exactly the paper order. The first column has carry 0."], { col: 0, carry: [0, 0], lines: [0, 1] });
    let carry = 0, i = 0;
    while (i < a.length || i < b.length || carry) {
      const x = a[i], y = b[i], total = carry + (x ?? 0) + (y ?? 0), digit = total % 10, next = Math.floor(total / 10);
      const sum = `${x ?? 0} + ${y ?? 0} + ${carry} = ${total}`, calc = [{ t: [`${x ?? 0} + ${y ?? 0} + nhớ ${carry} = <strong>${total}</strong>`, `${x ?? 0} + ${y ?? 0} + carry ${carry} = <strong>${total}</strong>`], c: "red" }];
      if (i >= cols) push(2, ["Hết nút, nhưng vẫn còn nhớ 1", "No nodes left, but a carry of 1"], [`Cả hai danh sách đã hết. Nếu dừng ở đây, ta mất chữ số cao nhất. Vì vậy vòng lặp còn chạy khi <b>carry khác 0</b>.`, `Both lists are finished. Stopping here would lose the top digit. That is why the loop also runs while <b>carry is not 0</b>.`], { col: i, carry: [i, carry], calc, lines: [2, 3] });
      else {
        const gone = x === undefined ? 1 : y === undefined ? 2 : 0;
        push(2, [`Cột ${i + 1}: cộng lại`, `Column ${i + 1}: add`], gone ? [`Danh sách ${gone} đã hết, coi như <b>0</b>. Cộng với chữ số kia và số nhớ: ${sum}.`, `List ${gone} has ended, so it counts as <b>0</b>. Add the other digit and the carry: ${sum}.`] : [`Hai chữ số cộng với số nhớ: <b>${sum}</b>.`, `The two digits plus the carry: <b>${sum}</b>.`], { col: i, carry: [i, carry], calc, lines: gone === 1 ? [2, 3, 5] : gone === 2 ? [2, 3, 4] : [2, 3, 4, 5] });
      }
      out.push(digit);
      push(2, [`Viết ${digit}, nhớ ${next}`, `Write ${digit}, carry ${next}`], next ? [`${total} có hai chữ số. Hàng đơn vị <b>${digit}</b> thành nút mới, số <b>1</b> bước sang cột kế.`, `${total} has two digits. Its ones digit <b>${digit}</b> becomes a new node, and the <b>1</b> steps over to the next column.`] : [`${total} chỉ có một chữ số: gắn nút <b>${digit}</b> vào đuôi. Không có gì để nhớ.`, `${total} has a single digit: attach the node <b>${digit}</b> at the tail. There is nothing to carry.`], { col: i, carry: [i + 1, next], fresh: i, calc: [{ t: [`${total} → viết <strong>${digit}</strong>, nhớ <strong>${next}</strong>`, `${total} → write <strong>${digit}</strong>, carry <strong>${next}</strong>`], c: "g2" }], lines: [6, 7, 8] });
      carry = next; i++;
    }
    push(2, ["Hết nút, hết nhớ: dừng", "No nodes, no carry: stop"], ["Hai danh sách đều hết và số nhớ là 0. Bỏ nút giả D, kết quả bắt đầu ở <b>dummy.next</b>.", "Both lists are finished and the carry is 0. Skip the dummy node D: the result starts at <b>dummy.next</b>."], { lines: [2, 9] });
    if (out.join() !== goal.join()) throw new Error("recorded run differs from adding as big integers");
    push(3, ["Kiểm tra lại", "Check it"], [`${num(a)} + ${num(b)} = <b>${num(out)}</b>. Danh sách trả về: <b>${out.join(" → ")}</b>.`, `${num(a)} + ${num(b)} = <b>${num(out)}</b>. Returned list: <b>${out.join(" → ")}</b>.`], { paper: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi cột làm một lần: thời gian <b>O(max(m, n))</b>, với m và n là độ dài hai danh sách. Ngoài danh sách kết quả chỉ cần một số nhớ: <b>O(1)</b>.", "Each column is handled once: <b>O(max(m, n))</b> time, where m and n are the list lengths. Besides the result list we keep only a carry: <b>O(1)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Số quá lớn thì <b>làm từng chữ số</b> và mang theo số nhớ. Coi danh sách đã hết là 0, và đừng quên số nhớ cuối cùng.", "When a number is too big, <b>work digit by digit</b> and take the carry along. Treat a finished list as 0, and do not forget the last carry."]);
    return { a, b, answer: out, steps, size: Math.max(cols + 1, goal.length) };
  },

  draw(s, g, { a, b, size }) {
    const { W } = g, side = W < 500 ? 62 : 110;
    if (s.bars) {
      const left = Math.max(0, (W - 800) / 2), w = W - 2 * left, u = w / 100;
      [[19, "g2", 50, ["Số nguyên 64 bit: tối đa 19 chữ số", "64-bit integer: at most 19 digits"]], [100, "red", 130, ["Một danh sách: tới 100 chữ số", "One list: up to 100 digits"]]].forEach(([n, c, y, words], k) => {
        g.text("bt" + k, left, y - 26, words, { a: "start", c, bold: true, size: 15 });
        for (let i = 0; i < n; i++) g.box(`u${k}-${i}`, left + (i + .5) * u, y, u - 1, 26, { c, fill: k && i >= 19 ? "solid" : "tint", r: 1 });
      });
      g.line("lim", left + 19 * u, 66, left + 19 * u, 92, { c: "ink", dash: true, layer: 2 });
      g.line("lim2", left + 19 * u, 114, left + 19 * u, 152, { c: "ink", w: 3, layer: 2 });
      g.text("over", left + 59.5 * u, 164, ["phần này không có chỗ chứa", "no room for this part"], { c: "red", size: 14 });
      return;
    }
    const p = Math.min(118, (W - side) / (size + .3)), c = Math.min(58, p * .7), x0 = (W - side - p * (size - .3)) / 2 + side + p * .2;
    const X = (i) => x0 + (s.paper ? size - 1 - i : i) * p, Y = { carry: 30, a: 58 + c / 2, b: 80 + c * 1.5 };
    Y.sum = Y.b + c + 34;
    const label = Math.max(2, x0 - p / 2 - side + 6), names = { carry: ["nhớ", "carry"], a: ["số 1", "list 1"], b: ["số 2", "list 2"], sum: ["tổng", "sum"] };
    for (const k of ["a", "b"]) g.text("l" + k, label, Y[k], names[k], { a: "start", c: k === "a" ? "g0" : "g1", bold: true });
    if (s.carry) g.text("lc", label, Y.carry, names.carry, { a: "start", c: "g3", bold: true });
    const showSum = s.out.length || s.part === 2;
    if (showSum) {
      if (!s.paper && s.part === 2) g.box("dummy", label + 16, Y.sum, 30, 30, { t: "D", r: 15, dash: true, size: 14 }), g.text("ls", label, Y.sum + 32, names.sum, { a: "start", c: "g2", bold: true });
      else g.text("ls", label, Y.sum, names.sum, { a: "start", c: "g2", bold: true });
    }
    g.line("rule", x0 - p * .45, Y.b + c / 2 + 16, x0 + (size - .55) * p, Y.b + c / 2 + 16, { c: "line" });
    if (s.col !== null) g.box("band", X(s.col), (6 + Y.sum + c / 2 + 9) / 2, c + Math.min(14, p * .24), Y.sum + c / 2 + 3, { layer: 0, c: "red", fill: "none", edge: 2, r: 10 });
    const row = (key, list, y, color) => list.forEach((d, i) => {
      const done = s.part === 2 && !s.paper && key !== "s" && s.col !== null && i < s.col;
      g.box(key + i, X(i), y, c, c, { t: String(d), size: Math.min(23, c * .5), r: s.paper ? 6 : c / 2, c: color, fill: "tint", on: s.col === i || s.fresh === i && key === "s", dim: done && .5, from: key === "s" ? [X(i), Y.b] : undefined });
      if (!s.paper && i + 1 < list.length) g.line(key + "-" + i, X(i) + c / 2 + 1, y, X(i + 1) - c / 2 - 2, y, { arrow: true, c: color, w: 2, dim: done });
    });
    row("a", a, Y.a, "g0"); row("b", b, Y.b, "g1"); row("s", s.out, Y.sum, "g2");
    if (!s.paper && s.part === 2 && s.out.length) g.line("sd", label + 32, Y.sum, X(0) - c / 2 - 2, Y.sum, { arrow: true, c: "g2" });
    if (s.part === 2 && s.col !== null && !s.paper) for (const [k, list] of [["a", a], ["b", b]]) if (s.col >= list.length) g.box("z" + k, X(s.col), Y[k], c, c, { t: "0", size: Math.min(23, c * .5), r: c / 2, dash: true, fill: "none", ink: "soft" });
    if (s.carry && s.carry[0] < size) g.box("carry", X(s.carry[0]), Y.carry, 30, 28, { t: String(s.carry[1]), size: 16, c: "g3", fill: s.carry[1] ? "solid" : "tint" });
    if (s.paper) { g.text("plus", X(size - 1) - (size > Math.max(a.length, b.length) ? 0 : p), Y.b, "+", { c: "ink", size: 22 }); }
    g.text("floor", 0, Y.sum + 44, "");
  },
};
