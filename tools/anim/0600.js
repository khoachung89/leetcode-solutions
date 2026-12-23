const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 600, Non-negative Integers without Consecutive Ones. The bits of n are walked from the top, and every 1 bit releases a whole block of smaller numbers whose size is a Fibonacci number. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a digit dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [37] },
    stop: { name: ["n có hai số 1 liền nhau", "n has two ones in a row"], input: [44] },
    small: { name: ["n = 5", "n = 5"], input: [5] },
  },
  random() { return [5 + Math.floor(Math.random() * 43)]; },
  code: [
    "fib = [1, 2]",
    "for _ in range(2, 32): fib.append(fib[-1] + fib[-2])",
    "count, prev = 0, 0",
    "for k in range(30, -1, -1):",
    "    if n >> k & 1:",
    ["        count += fib[k]    # đặt 0 ở đây, k bit sau tự do", "        count += fib[k]    # put 0 here, k lower bits are free"],
    ["        if prev: return count    # n có 11", "        if prev: return count    # n itself has 11"],
    "        prev = 1",
    "    else:",
    "        prev = 0",
    ["return count + 1    # tính cả n", "return count + 1    # n itself counts too"],
  ],

  record([n]) {
    const steps = [], bits = n.toString(2), m = bits.length, fib = [1, 2], ok = (x) => !(x & x >> 1), P = (v, a, b) => `${v} ${v === 1 ? a : b}`;
    for (let k = 2; k < 32; k++) fib.push(fib[k - 1] + fib[k - 2]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, blocks: [], ...extra });
    const small = n <= 5000, bad = small ? [...Array(n + 1).keys()].find((x) => !ok(x)) : 3;

    // Run first, tell afterwards: the problem part already needs the answer.
    let count = 0, prev = 0, stopped = false;
    const blocks = [], solve = [], calc = () => [{ c: "g0", t: `count <strong>${count}</strong>` }];
    const say = (title, text, extra) => solve.push([title, text, { blocks: blocks.map((b) => ({ ...b })), table: true, calc: calc(), ...extra }]);
    let skipped = m;
    for (let k = m - 1; k >= 0; k--) {
      if (n >> k & 1) {
        const from = Math.floor(n / 2 ** (k + 1)) * 2 ** (k + 1), to = from + 2 ** k - 1, free = P(k, "bit", "bits");
        const pat = bits.slice(0, m - 1 - k) + "0" + "?".repeat(k);
        say([`Bit ${k} là 1: thử đặt 0 vào đây`, `Bit ${k} is 1: put a 0 here`], [k ? `Số có dạng <b>${pat}</b> chắc chắn nhỏ hơn n, nên ${k} bit phía sau <b>tự do</b>. Đó là các số từ ${from} đến ${to}.` : `Chỉ còn đúng một số có dạng này: <b>${pat}</b>, tức là ${from}.`, k ? `Any number shaped <b>${pat}</b> is below n, so the ${free} after it ${k === 1 ? "is" : "are"} <b>free</b>. These are the numbers ${from} to ${to}.` : `Exactly one number has this shape: <b>${pat}</b>, which is ${from}.`], { k, pat, range: [from, to], lines: [3, 4] });
        count += fib[k]; blocks.push({ from, to, k });
        say([`Cộng f(${k}) = ${fib[k]}`, `Add f(${k}) = ${fib[k]}`], [`Trong ${2 ** k} số này có ${fib[k]} số hợp lệ. Tra bảng là biết, <b>không cần duyệt từng số</b>.`, `Of ${2 ** k === 1 ? "this one number" : `these ${2 ** k} numbers`}, ${fib[k]} ${fib[k] === 1 ? "is" : "are"} fine. The table tells us, <b>with no need to visit each</b>.`], { k, pat, fresh: blocks.length - 1, lines: [5] });
        if (prev) {
          stopped = true;
          say(["n có 11, dừng ngay", "n contains 11, stop here"], [`Bit ${k + 1} và bit ${k} của n đều là 1. Mọi số còn lại đều giữ <b>11</b> này nên đều hỏng.`, `Bits ${k + 1} and ${k} of n are both 1. Every number not yet counted keeps this <b>11</b>, so none of them is fine.`], { pair: [k + 1, k], lines: [6] });
          break;
        }
        prev = 1;
      } else {
        prev = 0;
        let e = k;
        while (e > 0 && !(n >> e - 1 & 1)) e--;
        say(k === e ? [`Bit ${k} là 0: đi tiếp`, `Bit ${k} is 0: move on`] : [`Bit ${k} đến bit ${e} là 0: đi tiếp`, `Bits ${k} down to ${e} are 0: move on`], ["Không thể đặt gì nhỏ hơn 0 ở đây. Muốn không vượt n thì phải giữ 0, nên <b>không có khối nào mới</b>.", "Nothing smaller than 0 fits here, and a 1 would go above n. Keep the 0: <b>no new block</b>."], { k, k2: e, lines: [8, 9] });
        k = e;
      }
    }
    if (!stopped) {
      count++; blocks.push({ from: n, to: n, k: -1 });
      say(["Đi hết các bit: cộng chính n", "All bits done: add n itself"], [`n = ${n} cũng không có hai số 1 liền nhau, nên cộng thêm <b>1</b>.`, `n = ${n} has no two ones in a row either, so add <b>1</b> more.`], { fresh: blocks.length - 1, lines: [10] });
    }
    if (small) { let brute = 0; for (let x = 0; x <= n; x++) brute += ok(x); if (brute !== count) throw new Error("recorded run differs from checking every number"); }

    push(0, [`Từ 0 đến ${n}, bao nhiêu số hợp lệ?`, `How many numbers from 0 to ${n}?`], [`Viết mỗi số ở hệ nhị phân. Đếm những số <b>không có hai số 1 đứng cạnh nhau</b>. Ở đây n = ${n} = <b>${bits}</b>.`, `Write each number in binary. Count those with <b>no two 1 bits next to each other</b>. Here n = ${n} = <b>${bits}</b>.`], { plain: true });
    if (bad !== undefined) push(0, [`Ví dụ, ${bad} = ${bad.toString(2)} bị loại`, `For example, ${bad} = ${bad.toString(2)} is out`], [`Các số có <b>11</b> bị làm mờ. Còn lại <b>${count}</b> số có viền đậm: đó là đáp án cần tìm.`, `Numbers that contain <b>11</b> are faded. The <b>${count}</b> with a bold frame remain: that is the answer we want.`], { mark: true });
    push(1, ["Kiểm tra từng số một", "Check the numbers one by one"], [`Với n = ${n} phải xem ${n + 1} số. Nhưng đề cho n tới <b>10⁹</b>: một tỷ lần kiểm tra là quá chậm.`, `For n = ${n} that means ${n + 1} checks. But n may be as large as <b>10⁹</b>, and a billion checks is too slow.`], { mark: true });
    const all = fib[m], over = all - count;
    push(1, [`Đếm mọi dãy ${m} bit?`, `Count every ${m}-bit string?`], [`Có ${all} dãy ${m} bit không chứa 11, nhưng chúng chạy tới ${2 ** m - 1}. ${over ? `Có <b>${over}</b> dãy vượt quá n = ${n}, đếm vậy là <b>thừa</b>.` : "Lần này không dãy nào vượt n, nhưng với n khác thì <b>đếm thừa</b>."}`, `There are ${all} strings of ${m} bits without 11, but they run up to ${2 ** m - 1}. ${over ? `<b>${over}</b> of them ${over === 1 ? "is" : "are"} above n = ${n}, so this <b>counts too many</b>.` : "None is above n this time, but for other n this <b>counts too many</b>."}`], { mark: true, calc: [{ c: "g1", t: [`Mọi dãy ${m} bit: <strong>${all}</strong>`, `All ${m}-bit strings: <strong>${all}</strong>`] }, { c: "g0", t: [`Cần tìm: <strong>${count}</strong>`, `Wanted: <strong>${count}</strong>`] }] });

    push(2, ["Trước hết: khối bit tự do", "First: a block of free bits"], ["f(k) là số dãy k bit không chứa 11. Dãy 3 bit bắt đầu bằng <b>0</b> thì sau đó là dãy 2 bit bất kỳ: có f(2) = 3 dãy.", "f(k) is the number of k-bit strings without 11. If a 3-bit string starts with <b>0</b>, any good 2-bit string may follow: f(2) = 3 of them."], { fib: 1, lines: [0, 1] });
    push(2, ["f(3) = f(2) + f(1): dãy Fibonacci", "f(3) = f(2) + f(1): Fibonacci"], ["Nếu bắt đầu bằng 1 thì bit kế phải là 0, tức <b>10</b>, rồi tới dãy 1 bit: f(1) = 2 dãy. Tổng là 3 + 2 = <b>5</b>.", "If it starts with 1, the next bit must be 0, so <b>10</b>, then a 1-bit string: f(1) = 2 of them. Together 3 + 2 = <b>5</b>."], { fib: 2, lines: [0, 1] });
    push(2, ["Rồi: số nhỏ hơn n rẽ ở đâu?", "Then: where does a smaller number turn?"], ["Đi từ bit cao xuống. Số nhỏ hơn n giống n một đoạn, rồi tại một chỗ <b>n có 1 thì nó có 0</b>. Từ đó các bit sau tự do.", "Go down from the top bit. A number below n copies n for a while, then has <b>0 where n has 1</b>. All bits after that are free."], { table: true, calc: [{ c: "g0", t: "count <strong>0</strong>" }], lines: [2] });
    for (const [a, b, c] of solve) push(2, a, b, c);
    const end = { table: true, blocks: blocks.map((b) => ({ ...b })), end: true, calc: calc() };
    push(3, [`Kết quả: ${count}`, `Result: ${count}`], [`${blocks.map((b) => b.k < 0 ? "1" : fib[b.k]).join(" + ")}${blocks.length > 1 ? ` = <b>${count}</b>` : ""}. Mỗi màu là một khối số được đếm cùng lúc.`, `${blocks.map((b) => b.k < 0 ? "1" : fib[b.k]).join(" + ")}${blocks.length > 1 ? ` = <b>${count}</b>` : ""}. Each colour is one block of numbers counted at once.`], { ...end, lines: [stopped ? 6 : 10] });
    push(3, ["Chi phí", "Cost"], [`Mỗi bit của n xử lý một lần: thời gian <b>O(log n)</b>. Với n = 10⁹ chỉ khoảng 30 bước thay vì một tỷ.`, `Each bit of n is handled once: <b>O(log n)</b> time. For n = 10⁹ that is about 30 steps instead of a billion.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm số không vượt n: đi theo các chữ số của n, và mỗi lần <b>chọn nhỏ hơn</b> thì phần sau tự do, tính sẵn được. Đó là <b>digit DP</b>.", "To count numbers up to n, follow its digits. Each time you <b>go lower</b>, the rest is free and can be precomputed. This is <b>digit DP</b>."], end);
    return { n, m, bits, fib, ok, answer: count, steps };
  },

  draw(st, g, { n, m, bits, fib, ok }) {
    const { W } = g, phone = W < 560, HUE = ["g0", "g1", "g2", "g4"];
    const lab = phone ? 62 : 96, bw = Math.min(phone ? 40 : 62, (W - lab - 6) / m), bh = phone ? 32 : 38, x0 = (W - lab - bw * m) / 2 + lab, BX = (k) => x0 + (m - 1 - k + .5) * bw, yn = 38, yp = yn + bh + 8, yf = yp + bh + 8;
    const y0 = yf + bh / 2 + 30;
    if (st.fib) {
      const list = [["000", 0], ["001", 0], ["010", 0], ["100", 1], ["101", 1]], cw = phone ? 74 : 96, rx = (W - cw * 3) / 2 + (phone ? 0 : 40);
      const row = (r, words) => g.text("fr" + r, phone ? rx : rx - 16, r ? (phone ? 118 : 128) : (phone ? 26 : 50), words, { a: phone ? "start" : "end", c: HUE[r], bold: true, size: 15 });
      row(0, ["0 + dãy 2 bit", "0 + a 2-bit string"]);
      if (st.fib > 1) row(1, ["10 + dãy 1 bit", "10 + a 1-bit string"]);
      list.forEach(([w, r], i) => {
        if (r >= st.fib) return;
        const x = rx + (i - r * 3 + .5) * cw, y = r ? (phone ? 154 : 128) : (phone ? 62 : 50);
        g.box("w" + w, x, y, cw - 8, 40, { t: w, size: 20, c: HUE[r], fill: "tint", on: r === st.fib - 1 });
      });
      const top = 236, cols = Math.min(7, Math.max(6, m + 1)), fw = Math.min(60, (W - 50) / cols), fx = (W - fw * cols) / 2 + 20;
      g.text("fk", fx - 10, top, "k", { a: "end", size: 15, bold: true, c: "ink" });
      g.text("ff", fx - 10, top + 34, "f(k)", { a: "end", size: 15, bold: true, c: "ink" });
      for (let k = 0; k < cols; k++) {
        const known = k < 3 || st.fib > 1, hot = k === 2 || st.fib > 1 && (k === 1 || k === 3);
        g.text("k" + k, fx + (k + .5) * fw, top, String(k), { size: 15 });
        g.box("f" + k, fx + (k + .5) * fw, top + 34, fw - 5, 34, { t: known ? fib[k] : "", size: 18, c: k === 3 && hot ? "red" : k === 2 ? "g0" : hot ? "g1" : "line", on: hot, fill: hot ? "tint" : "pane" });
      }
      g.text("floor", 0, y0, "");
      return;
    }
    // Rows on shared columns: the bits of n, the shape being counted, and f(k) under bit k.
    g.text("ln", x0 - 10, yn, "n", { a: "end", size: 17, bold: true, c: "ink" });
    [...bits].forEach((b, i) => {
      const k = m - 1 - i, at = st.k !== undefined && k <= st.k && k >= (st.k2 ?? st.k), pair = st.pair?.includes(k);
      g.text("bk" + k, BX(k), yn - bh / 2 - 10, String(k), { size: 13, c: at || pair ? "red" : "soft", bold: at });
      g.box("b" + k, BX(k), yn, bw - 5, bh, { t: b, size: 20, c: at || pair ? "red" : "line", on: at || pair, fill: pair ? "tint" : "pane" });
    });
    if (st.table) {
      if (st.pat) {
        g.text("lp", x0 - 10, yp, ["đang đếm", "counting"], { a: "end", size: 14, c: "g3", bold: true });
        [...st.pat].forEach((b, i) => {
          const k = m - 1 - i, turn = k === st.k;
          g.box("p" + k, BX(k), yp, bw - 5, bh, { t: b, size: 19, c: turn ? "red" : k < st.k ? "g3" : "line", fill: k <= st.k ? "tint" : "pane", on: turn, dash: k < st.k });
        });
      }
      g.text("lf", x0 - 10, yf, "f(k)", { a: "end", size: 15, bold: true, c: "ink" });
      for (let k = 0; k < m; k++) {
        const hot = st.k === k && st.fresh !== undefined;
        g.box("f" + k, BX(k), yf, bw - 5, bh, { t: fib[k], size: 17, c: hot ? "red" : "line", on: hot, fill: hot ? "tint" : "pane", r: 14 });
      }
    }
    // All numbers 0..n. A counted block has its own colour; numbers with 11 are faded.
    if (n > 200) { g.text("floor", 0, y0, ""); return; }
    const cols = phone ? 8 : 16, cw = Math.min(phone ? 42 : 54, (W - 4) / cols), ch = phone ? 27 : 32, gx = (W - cw * cols) / 2;
    for (let x = 0; x <= n; x++) {
      const b = st.blocks.findIndex((q) => x >= q.from && x <= q.to), inside = st.range && x >= st.range[0] && x <= st.range[1], good = ok(x), show = b >= 0 && good, marked = st.mark && good;
      const c = show ? HUE[b % 4] : inside ? "g3" : marked ? "ink" : "line";
      g.box("x" + x, gx + (x % cols + .5) * cw, y0 + (Math.floor(x / cols) + .5) * ch, cw - 4, ch - 4, { t: x, size: 14, c, fill: show ? "tint" : inside ? "tint" : "pane", on: show && b === st.fresh || marked, edge: show ? 2 : 1, dash: inside && !show, dim: !good && !inside && (st.mark || b >= 0 || st.end || st.pair) ? .35 : 0 });
    }
    const words = st.plain ? [`Các số từ 0 đến ${n}`, `The numbers 0 to ${n}`] : ["Mờ: có 11, không đếm", "Faded: contains 11, not counted"];
    g.text("cap", W / 2, y0 - 14, st.range ? st.range[0] === st.range[1] ? [`Số ${st.range[0]}`, `Number ${st.range[0]}`] : [`Khối ${st.range[0]} đến ${st.range[1]}`, `Block ${st.range[0]} to ${st.range[1]}`] : words, { size: 14, c: st.range ? "g3" : "soft", bold: !!st.range });
  },
};
