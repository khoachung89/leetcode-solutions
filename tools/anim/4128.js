const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4128, Weighted Range Sum Queries. The weight 1, 2, 3 splits into the index minus a constant, so two Fenwick trees answer every weighted sum. Viewers play, pause, step or scrub, switch language, change speed and try random queries. It reads like a Fenwick tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5], [[2, 0, 2], [1, 2, 6], [2, 1, 3], [2, 3, 4]]] },
    leet: { name: ["Ví dụ thứ ba", "Third example"], input: [[2, 3, 3, 6], [[2, 0, 3], [2, 3, 3], [1, 3, 4], [2, 0, 3], [2, 1, 3]]] },
    long: { name: ["Bảy số", "Seven numbers"], input: [[4, 1, 3, 2, 5, 1, 2], [[2, 2, 6], [1, 4, 1], [2, 2, 6]]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), n = 5 + R(3), ask = () => { const l = R(n - 1); return [2, l, l + 1 + R(n - l - 1)]; };
    return [Array.from({ length: n }, () => 1 + R(9)), [ask(), [1, R(n), 1 + R(9)], ask(), R(2) ? ask() : [1, R(n), 1 + R(9)]]];
  },
  code: [
    ["add(plain, i, v)                  # cây của nums[i]", "add(plain, i, v)                  # tree of nums[i]"],
    ["add(weighted, i, i * v)           # cây của i * nums[i]", "add(weighted, i, i * v)           # tree of i * nums[i]"],
    "for t, x, y in queries:",
    ["    if t == 1:                    # gán a[x] = y", "    if t == 1:                    # set a[x] = y"],
    "        delta = y - a[x]; a[x] = y",
    "        add(plain, x, delta)",
    "        add(weighted, x, x * delta)",
    ["    else:                         # tổng đoạn x..y", "    else:                         # sum over x..y"],
    "        s = prefix(plain, y + 1) - prefix(plain, x)",
    "        w = prefix(weighted, y + 1) - prefix(weighted, x)",
    "        answers.append(w - (x - 1) * s)",
  ],

  record([nums, queries]) {
    const n = nums.length, a = [...nums], steps = [], P = Array(n + 1).fill(0), Q = Array(n + 1).fill(0), answer = [], done = [];
    const add = (t, i, d) => { const hit = []; for (i++; i <= n; i += i & -i) { t[i] += d; hit.push(i); } return hit; }, read = (i) => { const hit = []; for (; i > 0; i -= i & -i) hit.push(i); return hit; };
    nums.forEach((v, i) => { add(P, i, v); add(Q, i, i * v); });
    const big = n > 12, push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...(big ? {} : { a: [...a], P: [...P], Q: [...Q] }), done: big ? [] : [...done], ...extra });
    const slow = (l, r) => a.reduce((s, v, i) => i < l || i > r ? s : s + v * (i - l + 1), 0), terms = (l, r) => r - l > 6 ? `${a[l]}·1 + ${a[l + 1]}·2 + … + ${a[r]}·${r - l + 1}` : a.slice(l, r + 1).map((v, k) => `${v}·${k + 1}`).join(" + ");
    const kq = queries.findIndex((q) => q[0] === 2), [l0, r0] = kq < 0 ? [0, n - 1] : queries[kq].slice(1), late = queries.filter((q) => q[0] === 2 && q[2] > q[1]).sort((p, q) => q[1] - p[1])[0], show = late?.[1] ? late.slice(1) : [Math.min(1, n - 1), n - 1], neg = (x) => x < 0 ? `(${x})` : `${x}`;

    push(0, ["Tổng có hệ số 1, 2, 3…", "A sum with weights 1, 2, 3…"], [`Hỏi đoạn từ ${l0} đến ${r0}: số đầu đoạn nhân 1, số kế nhân 2, cứ thế tăng dần. Kết quả: ${terms(l0, r0)} = <b>${slow(l0, r0)}</b>.`, `Ask for positions ${l0} to ${r0}: the first number counts once, the next twice, and so on. The result: ${terms(l0, r0)} = <b>${slow(l0, r0)}</b>.`], { range: [l0, r0], weight: true });
    push(0, ["Giữa chừng số bị đổi", "Numbers change along the way"], ["Có hai loại lệnh, xử lý lần lượt: <b>hỏi tổng</b> của một đoạn, hoặc <b>gán lại</b> một số. Lệnh hỏi phải thấy giá trị mới nhất.", "Two kinds of command come one after another: <b>ask</b> for the sum of a range, or <b>set</b> a number. Each question must see the latest values."]);
    push(1, ["Cứ cộng lại từ đầu?", "Just add it up each time?"], ["100.000 lệnh, mỗi lệnh đi qua tới 100.000 số: <b>10 tỉ</b> phép tính. Quá chậm.", "100,000 commands, each walking over up to 100,000 numbers: <b>10 billion</b> steps. Too slow."], { range: [0, n - 1], weight: true });
    push(1, ["Nhân sẵn hệ số cũng không được", "Multiplying in advance fails too"], n > 1 ? [`Hệ số tùy đoạn bắt đầu ở đâu. Số ${a[show[1]]} ở vị trí ${show[1]} nhân ${show[1] - show[0] + 1} khi đoạn bắt đầu ở ${show[0]}, nhưng nhân ${show[1] + 1} khi bắt đầu ở 0. Không có sẵn một tích nào dùng chung.`, `The weight depends on where the range starts. The ${a[show[1]]} at position ${show[1]} counts ${show[1] - show[0] + 1}× when the range starts at ${show[0]}, but ${show[1] + 1}× when it starts at 0. No single product fits all.`] : ["Hệ số tùy đoạn bắt đầu ở đâu, nên với mảng dài hơn, không có sẵn một tích nào dùng chung.", "The weight depends on where the range starts, so on a longer array no single product fits all."], { range: show, weight: true, zero: true });
    push(2, ["Ý chính: tách hệ số làm hai", "Key idea: split the weight in two"], [`Hệ số ở vị trí i là <b>i − (l − 1)</b>. Phần <b>i</b> không đổi, tính sẵn được. Phần <b>l − 1</b> giống nhau cho cả đoạn, để ra ngoài: ở đây là ${show[0] - 1}.`, `The weight at position i is <b>i − (l − 1)</b>. The part <b>i</b> never changes, so it can be prepared. The part <b>l − 1</b> is the same for the whole range and moves outside: here it is ${show[0] - 1}.`], { range: show, split: true });
    push(2, ["Hai cây Fenwick", "Two Fenwick trees"], ["Cần hai tổng của đoạn: tổng <b>nums[i]</b> và tổng <b>i · nums[i]</b>. Mỗi loại một cây. Mỗi ô giữ sẵn tổng của những cột nằm ngay dưới nó.", "We need two sums over the range: of <b>nums[i]</b> and of <b>i · nums[i]</b>. One tree for each. Every box holds the sum of the columns it spans."], { tree: true, lines: [0, 1] });

    queries.forEach(([t, x, y], k) => {
      const now = k;
      if (t === 1) {
        const old = a[x], d = y - old, sign = (v) => v < 0 ? `${v}` : `+${v}`;
        a[x] = y;
        const hit = add(P, x, d); add(Q, x, x * d);
        done.push(null);
        if (!big) push(2, [`Gán vị trí ${x}: ${old} → ${y}`, `Set position ${x}: ${old} → ${y}`], d ? [`Chênh lệch là ${sign(d)}. Chỉ những ô <b>phủ lên cột ${x}</b> phải sửa: cây đầu ${sign(d)}, cây sau ${x} × ${neg(d)} = ${sign(x * d)}.`, `The difference is ${sign(d)}. Only boxes <b>covering column ${x}</b> change: the first tree by ${sign(d)}, the second by ${x} × ${neg(d)} = ${sign(x * d)}.`] : ["Giá trị không đổi, chênh lệch 0 nên hai cây giữ nguyên.", "The value stays the same, so with a difference of 0 both trees stay too."], { now, tree: true, set: x, hit, lines: [3, 4, 5, 6] });
        return;
      }
      const up = read(y + 1), down = read(x), both = up.filter((i) => down.includes(i)), sum = (T, list) => list.reduce((s, i) => s + T[i], 0), s = sum(P, up) - sum(P, down), w = sum(Q, up) - sum(Q, down), res = w - (x - 1) * s;
      if (res !== slow(x, y)) throw new Error("trees differ from adding directly");
      if (!big) push(2, [`Hỏi đoạn ${x} đến ${y}`, `Ask for ${x} to ${y}`], x ? [`Tổng tới ${y} trừ tổng trước ${x}. Đọc từ cây: <b>S = ${s}</b> và <b>W = ${w}</b>.${both.length ? " Ô có ở cả hai tổng thì triệt tiêu." : ""}`, `The sum up to ${y} minus the sum before ${x}. The trees give <b>S = ${s}</b> and <b>W = ${w}</b>.${both.length ? " A box in both sums cancels out." : ""}`] : [`Đoạn bắt đầu từ 0 nên chỉ cần tổng tới ${y}. Đọc từ cây: <b>S = ${s}</b> và <b>W = ${w}</b>.`, `The range starts at 0, so only the sum up to ${y} is needed. The trees give <b>S = ${s}</b> and <b>W = ${w}</b>.`], { now, tree: true, range: [x, y], up, down, calc: [{ c: "g0", t: `S = <strong>${s}</strong>` }, { c: "g1", t: `W = <strong>${w}</strong>` }], lines: [7, 8, 9] });
      done.push(res); answer.push(res);
      if (!big) push(2, [`Kết quả: ${res}`, `Result: ${res}`], [`W − (l − 1)·S = ${w} − ${neg(x - 1)} × ${s} = <b>${res}</b>. Cộng tay cũng vậy: ${terms(x, y)}.`, `W − (l − 1)·S = ${w} − ${neg(x - 1)} × ${s} = <b>${res}</b>. Adding by hand agrees: ${terms(x, y)}.`], { now, tree: true, range: [x, y], weight: true, calc: [{ c: "g0", t: `S = <strong>${s}</strong>` }, { c: "g1", t: `W = <strong>${w}</strong>` }, { c: "g2", t: `<strong>${res}</strong>` }], lines: [10] });
    });
    push(3, ["Xong mọi lệnh", "Every command is done"], answer.length ? [`Các câu hỏi trả về <b>[${answer.slice(0, 8).join(", ")}${answer.length > 8 ? ", …" : ""}]</b>.`, `The questions return <b>[${answer.slice(0, 8).join(", ")}${answer.length > 8 ? ", …" : ""}]</b>.`] : ["Không có câu hỏi nào, nên kết quả là danh sách rỗng.", "There were no questions, so the result is an empty list."], { tree: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi lệnh chỉ chạm khoảng log n ô trong mỗi cây: tổng <b>O((n + q) log n)</b> thời gian, <b>O(n)</b> bộ nhớ.", "Each command touches about log n boxes in each tree: <b>O((n + q) log n)</b> time in total and <b>O(n)</b> memory."], { tree: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hệ số vừa phụ thuộc vị trí, vừa phụ thuộc câu hỏi thì hãy <b>tách ra</b>: phần theo vị trí tính sẵn trong cây, phần theo câu hỏi nhân sau cùng.", "When a weight depends on both the position and the question, <b>split it</b>: keep the position part in a tree, and multiply by the question part at the end."], { tree: true });
    return { n, queries, answer, steps, levels: Math.floor(Math.log2(n)) + 1 };
  },

  draw(st, g, { n, queries, levels }) {
    const { W } = g, side = W >= 640, per = Math.min(queries.length, Math.floor(W / (side ? 170 : 104))), qw = Math.min(side ? 170 : 130, W / per), qr = Math.ceil(queries.length / per);
    queries.forEach(([t, x, y], k) => {
      const r = Math.floor(k / per), len = Math.min(per, queries.length - r * per), now = st.now === k, res = st.done[k], words = t === 1 ? [`gán ${x} := ${y}`, `set ${x} := ${y}`] : [`hỏi ${x}..${y}${res !== undefined ? ` = ${res}` : ""}`, `ask ${x}..${y}${res !== undefined ? ` = ${res}` : ""}`];
      g.box("q" + k, W / 2 + (k % per - (len - 1) / 2) * qw, 16 + r * 32, qw - 6, 27, { t: words, size: Math.min(15, (qw - 10) / (g.t(words).length * .52)), c: now ? "red" : "line", on: now, fill: now ? "tint" : "pane", bold: now, dim: !now && res === undefined && .65 });
    });
    const lab = side ? 90 : 62, c = Math.min(side ? 84 : 52, (W - lab - 6) / n), x0 = (W - lab - n * c) / 2 + lab, X = (i) => x0 + (i + .5) * c, y0 = qr * 32 + 36, ch = side ? 42 : 36, on = (i) => st.range && i >= st.range[0] && i <= st.range[1], lx = x0 - 10;
    st.a.forEach((v, i) => {
      g.text("i" + i, X(i), y0 - ch / 2 - 9, i, { size: 13 });
      const set = st.set === i;
      g.box("a" + i, X(i), y0, c - 6, ch - 4, { t: v, size: Math.min(20, c / (String(v).length * .62)), c: set ? "red" : on(i) ? "g2" : "line", fill: set || on(i) ? "tint" : "pane", on: set || on(i), dim: st.range && !on(i) && .5 });
    });
    g.text("la", lx, y0, "nums", { a: "end", size: 14 });
    let y1 = y0 + ch + 2;
    const row = (key, y, name, f, col, all) => { g.text(key + "l", lx, y, name, { a: "end", size: 14, c: col }); for (let i = 0; i < n; i++) if (all || on(i)) g.box(key + i, X(i), y, c - 6, 28, { t: f(i), size: 16, c: col, fill: "none", dash: true, edge: 1 }); };
    if (st.weight) row("w", y1, ["nhân", "times"], (i) => "×" + (i - st.range[0] + 1), "g2");
    if (st.zero) row("z", y1 + 40, ["từ 0", "from 0"], (i) => "×" + (i + 1), "g3", true);
    if (st.split) {
      row("p", y1, "i", (i) => i, "g0", true);
      row("m", y1 + 34, "l − 1", () => st.range[0] - 1, "g1");
      row("w", y1 + 78, ["nhân", "times"], (i) => "×" + (i - st.range[0] + 1), "g2");
      g.line("sum", x0, y1 + 56, x0 + n * c, y1 + 56, { c: "soft", w: 1.5 });
    }
    y1 += 34;
    const lh = side ? 32 : 29, th = levels * lh + 26;
    if (st.tree) [["P", "g0", ["S: tổng nums[i]", "S: sum of nums[i]"]], ["Q", "g1", ["W: tổng i · nums[i]", "W: sum of i · nums[i]"]]].forEach(([k, col, name], q) => {
      const top = y1 + q * (th + 10);
      g.text("n" + k, x0 + n * c / 2, top, name, { size: 14, bold: true, c: col });
      for (let i = 1; i <= n; i++) {
        const low = i & -i, lv = Math.log2(low), y = top + 24 + lv * lh, up = st.up?.includes(i), down = st.down?.includes(i), hit = st.hit?.includes(i), v = st[k][i];
        g.box(k + i, (X(i - low) + X(i - 1)) / 2, y, low * c - 6, lh - 5, { t: v, size: Math.min(16, (low * c - 8) / (String(v).length * .58)), c: hit ? "red" : up && down ? "soft" : down ? "red" : col, fill: hit || up || down ? "tint" : "pane", on: hit || up !== down, dash: up && down, dim: (st.up || st.hit) && !hit && !up && !down && .45 });
      }
    });
    const y2 = y1 + 2 * (th + 10) + 6;
    if (st.up) { g.text("k1", W / 2 - 10, y2, ["viền màu: cộng", "colour: added"], { a: "end", size: 14, c: "g2" }); g.text("k2", W / 2 + 10, y2, ["viền đỏ: trừ", "red: subtracted"], { a: "start", size: 14, c: "red" }); }
    else if (st.hit) g.text("k1", W / 2, y2, ["đỏ: ô phải sửa", "red: boxes that change"], { size: 14, c: "red" });
    g.text("floor", 0, y2, "");
  },
};
