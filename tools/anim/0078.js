const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 78, Subsets. The list of subsets starts with the empty one and doubles with every number, as each subset sends a copy across with the new number filled into its slot. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ba số", "Three numbers"], input: [[1, 2, 3]] },
    four: { name: ["Bốn số", "Four numbers"], input: [[5, -3, 0, 9]] },
    one: { name: ["Một số", "One number"], input: [[0]] },
  },
  random() {
    const pool = Array.from({ length: 19 }, (_, i) => i - 9), n = 2 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0])];
  },
  code: [
    ["result = [[]]  # chỉ có tập rỗng", "result = [[]]  # only the empty set"],
    "for x in nums:",
    ["    m = len(result)  # số tập đang có", "    m = len(result)  # subsets so far"],
    "    for i in range(m):",
    ["        # bản sao của tập i, thêm x", "        # a copy of subset i, plus x"],
    "        result.append(result[i] + [x])",
    ["    # giờ có 2 * m tập", "    # now there are 2 * m"],
    "return result",
  ],

  record([nums]) {
    const n = nums.length, total = 2 ** n, steps = [], s = (x) => x === 1 ? "" : "s", show = (v) => String(v).replace("-", "−"), num = (x, l) => x.toLocaleString(l ? "en" : "vi"), set = (a) => `[${a.map(show).join(", ")}]`;
    const result = [[]];
    // m: subsets in the left column; have: how many exist; round: index of the number being added.
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    push(0, ["Liệt kê mọi tập con", "List every subset"], [`Cho ${n} số khác nhau. Hãy trả về <b>mọi cách chọn ra một số phần tử</b>, kể cả không chọn gì và chọn tất cả.`, `Given ${n} different number${s(n)}, return <b>every possible selection</b>, including taking none and taking all.`], { view: "nums" });
    push(0, [`Có ${num(total, 0)} tập con`, `There are ${num(total, 1)} subsets`], [`Mỗi số chỉ có hai khả năng: <b>có mặt hoặc không</b>. ${n} số thì được ${n > 1 ? `${n <= 6 ? Array(n).fill(2).join(" × ") : `2 mũ ${n}`} = ` : ""}<b>${num(total, 0)}</b> tập.`, `Each number has two options: <b>in or out</b>. ${n} number${s(n)} give${n === 1 ? "s" : ""} ${n > 1 ? `${n <= 6 ? Array(n).fill(2).join(" × ") : `2 to the power ${n}`} = ` : ""}<b>${num(total, 1)}</b> subsets.`], { view: "list", m: total / 2, have: total, round: n });

    // Runs of neighbours: use these numbers when they miss something, else 1, 2, 3.
    const toy = n === 3 ? nums : [1, 2, 3];
    push(1, ["Hai vòng for lấy từng đoạn?", "Two loops over start and end?"], [`${n === 3 ? "" : `Thử với ${set(toy)}. `}Chọn đầu và cuối chỉ được các đoạn <b>liền nhau</b>: 6 đoạn và tập rỗng. Bỏ sót <b>${set([toy[0], toy[2]])}</b>, vì nó nhảy qua ${show(toy[1])}.`, `${n === 3 ? "" : `Try ${set(toy)}. `}Choosing a start and an end gives only <b>neighbouring</b> runs: 6 runs plus the empty set. It misses <b>${set([toy[0], toy[2]])}</b>, which skips ${show(toy[1])}.`], { view: "runs", toy });
    push(1, ["Thêm số nào cũng được thì trùng", "Adding any number makes repeats"], [`Từ mỗi tập, thêm một số bất kỳ chưa có. Khi đó ${set(toy.slice(0, 2))} được tạo ra <b>hai lần</b>. Tập có 10 số bị tạo ra 10! = 3.628.800 lần.`, `From each subset, add any number not in it. Then ${set(toy.slice(0, 2))} is built <b>twice</b>. A subset of 10 numbers is built 10! = 3,628,800 times.`], { view: "twice", toy });

    push(2, ["Xét từng số một", "Take the numbers one at a time"], ["Giả sử đã có mọi tập con của các số trước. Khi có thêm số x, mỗi tập cũ cho ra hai tập: <b>giữ nguyên</b>, và <b>bản sao có thêm x</b>.", "Suppose we already have all subsets of the earlier numbers. With a new number x, each old subset gives two: <b>itself</b>, and <b>a copy with x added</b>."], { view: "list", m: 1, have: 1, round: 0, lines: [1] });
    push(2, ["Khởi đầu: chỉ có tập rỗng", "Start: only the empty subset"], ["Khi chưa xét số nào, có đúng một cách chọn: <b>không chọn gì</b>. Các ô trống là chỗ cho từng số.", "Before looking at any number there is exactly one choice: <b>take nothing</b>. The empty slots are places for the numbers."], { view: "list", m: 1, have: 1, round: 0, lines: [0] });
    nums.forEach((x, r) => {
      const m = result.length, X = show(x);
      if (r) push(2, [`Số tiếp theo: ${X}`, `Next number: ${X}`], [`Đang có <b>${m}</b> tập, chưa tập nào có ${X}. Tất cả sẽ được giữ lại.`, `There are <b>${m}</b> subsets so far, none with ${X}. All of them stay.`], { view: "list", m, have: m, round: r, lines: [1, 2] });
      const each = m <= 2 ? m : 1;
      for (let i = 0; i < m; i++) result.push([...result[i], x]);
      for (let i = 0; i < each; i++) push(2, [`${set(result[i])} thêm ${X}`, `${set(result[i])} plus ${X}`], i || r ? [`Bản sao là <b>${set(result[m + i])}</b>. Tập gốc vẫn còn nguyên ở bên trái.`, `The copy is <b>${set(result[m + i])}</b>. The original stays as it was on the left.`] : [`Chép tập rỗng rồi điền ${X}: được <b>${set(result[m])}</b>. Tập rỗng vẫn còn, là trường hợp không lấy ${X}.`, `Copy the empty subset and fill in ${X}: we get <b>${set(result[m])}</b>. The empty one remains, as the case without ${X}.`], { view: "list", m, have: m + i + 1, round: r, fresh: [m + i], lines: [3, 4, 5] });
      if (each < m) push(2, [`Làm y như vậy với ${m - each} tập còn lại`, `The same for the other ${m - each}`], [`Mỗi tập cũ có một bản sao thêm ${X}. Từ ${num(m, 0)} tập thành <b>${num(2 * m, 0)}</b>.`, `Every old subset has a copy with ${X}. From ${num(m, 1)} subsets to <b>${num(2 * m, 1)}</b>.`], { view: "list", m, have: 2 * m, round: r, fresh: Array.from({ length: Math.min(m, 32) - each }, (_, k) => m + each + k), lines: [3, 4, 5, 6] });
    });
    if (result.length !== total || new Set(result.map(String)).size !== total) throw new Error("wrong number of subsets");
    const end = { view: "list", m: total / 2, have: total, round: n };
    push(3, [`Xong: ${num(total, 0)} tập, không trùng`, `Done: ${num(total, 1)} subsets, no repeats`], [`Cột phải đều có ${show(nums[n - 1])}, cột trái đều không, nên hai cột không thể trùng nhau. Lập luận này đúng ở <b>mọi vòng</b>.`, `The right column always has ${show(nums[n - 1])} and the left never does, so the two cannot share a subset. The same holds in <b>every round</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Có 2ⁿ tập, chép mỗi tập mất nhiều nhất O(n): thời gian và bộ nhớ cho kết quả đều <b>O(n · 2ⁿ)</b>. Với n = 10 là 1024 tập.", "There are 2ⁿ subsets and copying one takes at most O(n): time and output memory are both <b>O(n · 2ⁿ)</b>. For n = 10 that is 1024 subsets."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp “mọi cách chọn”, hãy nghĩ: phần tử này <b>lấy hay không lấy</b>? Mỗi phần tử làm số đáp án tăng gấp đôi.", "For “every selection”, ask of each element: <b>take it or not</b>? Every element doubles the number of answers."], end);
    return { nums, n, total, result, answer: result, steps };
  },

  draw(st, g, { nums, n, result }) {
    const { W } = g, phone = W < 500, COL = ["g0", "g1", "g3", "g4", "g2"], show = (v) => String(v).replace("-", "−");
    // A subset is a frame with one slot per number: filled when the number is in.
    const chip = (key, x, y, set, all, q, o = {}) => {
      const w = q * all.length + 8;
      g.box(key + "f", x, y, w, q + 6, { c: o.c || "line", fill: "pane", on: o.on, dash: o.dash, r: 8, from: o.from });
      all.forEach((v, k) => { const px = x + (k - (all.length - 1) / 2) * q, inn = set.includes(v); if (inn || o.empty !== false) g.box(`${key}s${k}`, px, y, q - 4, q - 4, { t: inn ? show(v) : "", size: Math.max(13.5, q * .5), c: inn ? COL[k % 5] : "line", fill: inn ? "tint" : "none", dash: !inn, bold: inn, on: inn && o.new === k, r: 5, from: o.from && [o.from[0] + px - x, o.from[1]] }); });
    };
    const c = phone ? 38 : 48;
    if (st.view === "nums" || st.view === "list") {
      const big = st.view === "nums" ? phone ? 60 : 80 : c, y = st.view === "nums" ? 90 : c / 2 + 25, lx = W / 2 - big * n / 2 - 12;
      g.text("nt", st.view === "nums" ? W / 2 : lx, st.view === "nums" ? 22 : y, "nums", { size: 16, bold: true, c: "ink", a: st.view === "nums" ? "middle" : "end" });
      nums.forEach((v, k) => {
        const now = st.part === 2 && st.round === k, done = st.view === "list" && k < st.round;
        g.box("num" + k, W / 2 + (k - (n - 1) / 2) * big, y, big - 6, big - 6, { t: show(v), size: big * .42, bold: true, c: st.view === "nums" || done || now ? COL[k % 5] : "line", fill: st.view === "nums" || done || now ? "tint" : "pane", on: now, dim: st.view === "list" && st.part === 2 && k > st.round });
        if (now) g.text("x", W / 2 + (k - (n - 1) / 2) * big, 12, "x", { c: COL[k % 5], bold: true, size: 16 });
      });
      if (st.view === "nums") { g.text("q", W / 2, 158, ["mỗi số: lấy hay không lấy?", "each number: take it or not?"], { size: phone ? 17 : 20, c: "ink" }); return; }
    }
    if (st.view === "list") {
      const rows = Math.max(1, 2 ** (n - 1)), rh = phone ? Math.min(46, 256 / rows) : Math.min(58, 300 / rows), q = Math.min(rh - 8, (W / 2 - 46) / n, phone ? 34 : 46), w = q * n + 8, off = Math.min(W / 2 - w / 2 - 4, w / 2 + (phone ? 34 : 90)), top = c + 78, idx = !phone;
      const place = (i) => [W / 2 + (i < st.m ? -off : off), top + rh / 2 + (i < st.m ? i : i - st.m) * rh], x = nums[Math.min(st.round, n - 1)], last = COL[Math.min(st.round, n - 1) % 5];
      g.text("hl", W / 2 - off, top - 18, st.have > st.m || st.part !== 2 ? [`không có ${show(x)}`, `without ${show(x)}`] : [`đang có: ${st.m}`, `so far: ${st.m}`], { size: 15, bold: true, c: "ink" });
      if (st.have > st.m) g.text("hr", W / 2 + off, top - 18, [`có thêm ${show(x)}`, `with ${show(x)}`], { size: 15, bold: true, c: last });
      result.slice(0, st.have).forEach((set, i) => {
        const [px, py] = place(i), hot = st.fresh?.includes(i), r = i >= st.m;
        chip("k" + i, px, py, set, nums, q, { on: hot, c: hot ? "red" : "line", new: hot ? st.round : undefined, from: r && hot ? place(i - st.m) : undefined });
        if (idx) g.text("ix" + i, r ? px + w / 2 + 16 : px - w / 2 - 16, py, String(i), { size: 14 });
        if (r) { const [ax] = place(i - st.m); g.line("a" + i, ax + w / 2 + 4, py, px - w / 2 - 5, py, { arrow: true, c: hot ? "red" : last, w: hot ? 3 : 2, dim: st.part === 2 && !hot }); if (!phone && hot) g.text("p" + i, W / 2, py - 14, [`thêm ${show(x)}`, `add ${show(x)}`], { c: "red", bold: true, size: 15 }); }
      });
      g.text("floor", 0, top + rows * rh, "");
      return;
    }
    const toy = st.toy, q = phone ? 32 : 42;
    if (st.view === "runs") {
      const list = [[], [0], [1], [2], [0, 1], [1, 2], [0, 1, 2], [0, 2]], cw = Math.min(W / 2 - 4, q * 3 + 60), rh = q + 20;
      list.forEach((ix, i) => {
        const x = W / 2 + (i % 2 ? 1 : -1) * cw / 2, y = 34 + Math.floor(i / 2) * rh, miss = i === 7;
        chip("r" + i, x, y, ix.map((k) => toy[k]), toy, q, { on: miss, dash: miss, c: miss ? "red" : "line" });
        if (miss) g.text("miss", x, y + q / 2 + 18, ["bị bỏ sót", "missed"], { c: "red", bold: true, size: 16 });
      });
      return;
    }
    // Two different routes to the same subset.
    const xs = [W / 2 - (phone ? 105 : 190), W / 2 + (phone ? 105 : 190)], ys = [32, 122, 232], h = q / 2 + 6;
    chip("w0", W / 2, ys[0], [], toy, q);
    chip("wa", xs[0], ys[1], [toy[0]], toy, q);
    chip("wb", xs[1], ys[1], [toy[1]], toy, q);
    chip("wc", W / 2, ys[2], toy.slice(0, 2), toy, q, { on: true, c: "red" });
    xs.forEach((x, k) => {
      const dir = k ? 1 : -1, bx = W / 2 + dir * 24;
      g.line("u" + k, bx, ys[0] + h, x - dir * 10, ys[1] - h, { arrow: true, c: COL[k], w: 3 });
      g.line("v" + k, x - dir * 10, ys[1] + h, bx, ys[2] - h - 2, { arrow: true, c: COL[1 - k], w: 3 });
      g.text("ut" + k, (bx + x) / 2 + dir * (phone ? 34 : 58), (ys[0] + ys[1]) / 2 - 12, [`thêm ${show(toy[k])}`, `add ${show(toy[k])}`], { c: COL[k], bold: true, size: 17 });
      g.text("vt" + k, (bx + x) / 2 + dir * (phone ? 34 : 58), (ys[1] + ys[2]) / 2 + 8, [`thêm ${show(toy[1 - k])}`, `add ${show(toy[1 - k])}`], { c: COL[1 - k], bold: true, size: 17 });
    });
    g.text("wt", W / 2, ys[2] + h + 18, ["hai đường, cùng một tập", "two routes, the same subset"], { c: "red", bold: true, size: 16 });
  },
};
