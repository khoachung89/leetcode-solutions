const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 42, Trapping Rain Water. Water fills the dips between bars as two pointers walk in from both ends. Viewers play, pause, step or scrub, switch language, change speed and try random bars. It reads like a two pointer algorithm visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]] },
    deep: { name: ["Hố sâu", "A deep pit"], input: [[4, 2, 0, 3, 2, 5]] },
    none: { name: ["Không đọng nước", "No water"], input: [[1, 2, 3, 4, 2]] },
  },
  random() {
    return [Array.from({ length: 6 + Math.floor(Math.random() * 6) }, () => Math.floor(Math.random() * 6))];
  },
  code: [
    "left, right = 0, len(height) - 1",
    "left_max = right_max = water = 0",
    "while left < right:",
    "    if height[left] < height[right]:",
    "        left_max = max(left_max, height[left])",
    "        water += left_max - height[left]",
    "        left += 1",
    "    else:",
    "        right_max = max(right_max, height[right])",
    "        water += right_max - height[right]",
    "        right -= 1",
    "return water",
  ],

  record([h]) {
    const n = h.length, steps = [], L = [], R = [];
    h.forEach((v, i) => { L[i] = Math.max(v, L[i - 1] ?? 0); });
    for (let i = n - 1; i >= 0; i--) R[i] = Math.max(h[i], R[i + 1] ?? 0);
    const full = h.map((v, i) => Math.min(L[i], R[i]) - v), total = full.reduce((a, b) => a + b, 0), none = h.map(() => 0);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, fill: none, ...extra });

    push(0, ["Mưa xuống, nước đọng lại bao nhiêu?", "How much rain stays?"], [`${n} cột đứng sát nhau, mỗi cột rộng 1. Nước chảy tràn ra hai đầu, chỉ đọng ở <b>chỗ trũng giữa các cột</b>.`, `${n} bars stand side by side, each 1 wide. Water runs off both ends and stays only in the <b>dips between bars</b>.`]);
    push(0, total ? [`Ở đây đọng ${total} đơn vị`, `Here ${total} unit${total === 1 ? " stays" : "s stay"}`] : ["Ở đây không đọng nước", "Here nothing stays"], total ? [`Đếm các ô xanh: tổng cộng <b>${total}</b>.`, `Count the blue squares: <b>${total}</b> in all.`] : ["Không có chỗ trũng nào kẹp giữa hai cột cao hơn.", "No dip sits between two taller bars."], { fill: full });

    const deep = full.indexOf(Math.max(...full)), l = L.indexOf(L[deep]), r = h.lastIndexOf(R[deep]);
    push(1, ["Xét riêng một cột", "Look at one bar"], [`Trên cột ${deep}, mực nước bị giữ bởi bên <b>thấp hơn</b> trong hai bức tường: cao nhất bên trái là ${L[deep]}, cao nhất bên phải là ${R[deep]}. Nước = min(${L[deep]}, ${R[deep]}) − ${h[deep]} = <b>${full[deep]}</b>.`, `Above bar ${deep}, the water level is held by the <b>lower</b> of two walls: the tallest on the left is ${L[deep]}, on the right ${R[deep]}. Water = min(${L[deep]}, ${R[deep]}) − ${h[deep]} = <b>${full[deep]}</b>.`], { fill: full.map((v, i) => i === deep ? v : 0), at: deep, walls: [l, r] });
    push(1, ["Cột nào cũng phải nhìn hai phía", "Every bar must look both ways"], [`Nếu mỗi cột tự quét cả hàng thì tốn <b>O(n²)</b>. Ghi sẵn hai mảng “cao nhất” thì nhanh, nhưng tốn thêm <b>O(n) bộ nhớ</b>.`, `If each bar scans the whole row, that is <b>O(n²)</b>. Two saved arrays of “tallest so far” are fast but take <b>O(n) extra memory</b>.`], { fill: full, rays: true });
    push(1, ["Có cần biết cả hai bức tường?", "Do we need both walls?"], ["Không. Chỉ cần biết chắc <b>bên nào thấp hơn</b>. Nếu bên kia đã có một cột cao hơn, thì bên này quyết định mực nước.", "No. We only need to be sure <b>which side is lower</b>. If the other side already has something taller, this side decides the level."]);

    let left = 0, right = n - 1, lm = 0, rm = 0, water = 0;
    const fill = [...none], done = [];
    const now = () => ({ left, right, lm, rm, fill: [...fill], done: [...done], calc: [{ c: "g1", t: `left_max <strong>${lm}</strong>` }, { c: "g3", t: `right_max <strong>${rm}</strong>` }, { c: "g0", t: [`nước <strong>${water}</strong>`, `water <strong>${water}</strong>`] }] });
    push(2, ["Hai con trỏ ở hai đầu", "Two pointers at the ends"], ["<b>left</b> đi từ trái, <b>right</b> đi từ phải. Mỗi bên nhớ cột cao nhất mình đã gặp.", "<b>left</b> starts on the left, <b>right</b> on the right. Each remembers the tallest bar it has met."], { ...now(), lines: [0, 1] });
    while (left < right) {
      const isLeft = h[left] < h[right], i = isLeft ? left : right, a = h[left], b = h[right], side = isLeft ? ["trái", "left"] : ["phải", "right"];
      if (isLeft) lm = Math.max(lm, h[i]); else rm = Math.max(rm, h[i]);
      const top = isLeft ? lm : rm, got = top - h[i], name = isLeft ? "left_max" : "right_max";
      fill[i] = got; water += got; done.push(i);
      const cmp = isLeft ? `${a} < ${b}` : `${a} ≥ ${b}`, H = isLeft ? `${a} &lt; ${b}` : `${a} ≥ ${b}`;
      push(2, [`${cmp}: xử lý bên ${side[0]}`, `${cmp}: settle the ${side[1]}`], got
        ? [`${H} nên mực nước ở cột ${i} do ${name} = ${top} quyết định. Đọng ${top} − ${h[i]} = <b>${got}</b>.`, `${H}, so the level at bar ${i} is set by ${name} = ${top}. It holds ${top} − ${h[i]} = <b>${got}</b>.`]
        : [`${H} nên xét cột ${i}. Nó cao bằng ${name} = ${top}, nước tràn hết: <b>0</b>.`, `${H}, so settle bar ${i}. It is as tall as ${name} = ${top}, so nothing stays: <b>0</b>.`], { ...now(), at: i, side: isLeft ? "l" : "r", lines: isLeft ? [2, 3, 4, 5, 6] : [2, 7, 8, 9, 10] });
      if (isLeft) left++; else right--;
    }
    if (n > 1) push(2, ["Hai con trỏ gặp nhau", "The pointers meet"], [`Chúng gặp nhau ở cột ${left}, một cột cao nhất. Trên nó không thể có nước, nên dừng.`, `They meet at bar ${left}, a tallest bar. No water can stand on it, so stop.`], { ...now(), lines: [2] });
    if (water !== total) throw new Error("recorded run differs from the two-array formula");
    const look = { fill: [...fill] };
    push(3, ["Xong", "Done"], [`Tổng lượng nước: <b>${water}</b>.`, `Total water: <b>${water}</b>.`], { ...look, lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bước xử lý xong một cột: thời gian <b>O(n)</b>. Chỉ dùng vài biến: bộ nhớ <b>O(1)</b>.", "Each step settles one bar: <b>O(n)</b> time. Just a few variables: <b>O(1)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi kết quả phụ thuộc vào <b>bên nhỏ hơn</b> trong hai phía, hãy cho con trỏ ở phía nhỏ hơn đi trước: phía đó đã đủ thông tin.", "When a result depends on the <b>smaller of two sides</b>, move the pointer on the smaller side first: that side already knows enough."], look);
    return { h, n, answer: water, steps };
  },

  draw(st, g, { h, n }) {
    const { W } = g, cw = Math.min(74, (W - 4) / Math.max(n, 1)), high = Math.max(...h, 1), unit = Math.min(46, Math.max(4, 190 / high)), base = 24 + high * unit, x0 = (W - cw * n) / 2, X = (i) => x0 + (i + .5) * cw;
    g.line("ground", x0 - 2, base + 1, x0 + cw * n + 2, base + 1, { c: "ink", w: 2 });
    h.forEach((v, i) => {
      const at = st.at === i, wall = st.walls?.includes(i), settled = st.done?.includes(i), w = st.fill[i];
      g.box("w" + i, X(i), base - v * unit - w * unit / 2, cw - 1, w * unit, { r: 0, c: "g0", fill: w ? "tint" : "none", edge: w ? 1 : 0, layer: 0, from: [X(i), base - v * unit] });
      for (let k = 1; k < w && unit > 12; k++) g.line(`d${i}-${k}`, X(i) - cw / 2, base - (v + k) * unit, X(i) + cw / 2, base - (v + k) * unit, { c: "g0", w: 1, dim: true, layer: 1 });
      g.box("b" + i, X(i), base - v * unit / 2, cw - 3, v * unit, { r: 3, c: at ? "red" : wall ? "g1" : "soft", fill: at || wall ? "tint" : "pane", on: at || wall, dim: st.done && !settled && !at && i !== st.left && i !== st.right && .55, edge: v ? 1 : 0 });
      g.text("h" + i, X(i), base + 14, String(v), { size: 15, c: at ? "red" : "ink", bold: at });
      if (w) g.text("a" + i, X(i), base - (v + w / 2) * unit, String(w), { size: Math.min(18, cw * .5), c: "g0", bold: true });
    });
    if (st.walls) {
      const y = base - (h[st.at] + st.fill[st.at]) * unit;
      g.line("lv", X(st.walls[0]), y, X(st.walls[1]), y, { c: "g0", w: 3, dash: true, layer: 2 });
    }
    // For every bar, the tallest wall on its left (inclusive) and on its right.
    if (st.rays) h.forEach((v, i) => {
      const l = Math.max(...h.slice(0, i + 1)), r = Math.max(...h.slice(i));
      g.line("wl" + i, X(i) - cw / 2, base - l * unit - 2, X(i) + cw / 2, base - l * unit - 2, { c: "g1", w: 3, layer: 2 });
      g.line("wr" + i, X(i) - cw / 2, base - r * unit + 2, X(i) + cw / 2, base - r * unit + 2, { c: "g3", w: 3, layer: 2 });
    });
    if (st.rays) {
      g.text("kl", W / 2 - 12, base + 40, ["cao nhất bên trái", "tallest on the left"], { a: "end", c: "g1", bold: true });
      g.text("kr", W / 2 + 12, base + 40, ["cao nhất bên phải", "tallest on the right"], { a: "start", c: "g3", bold: true });
    }
    if (st.left !== undefined) {
      const ly = base - st.lm * unit, ry = base - st.rm * unit;
      if (st.lm) g.line("lm", x0, ly, X(st.left) + cw / 2, ly, { c: "g1", w: 3, dash: true, layer: 2 });
      if (st.rm) g.line("rm", X(st.right) - cw / 2, ry, x0 + cw * n, ry, { c: "g3", w: 3, dash: true, layer: 2 });
      g.tag("L", X(st.left), base + 24, base + 46, "left", "g1");
      g.tag("R", X(st.right), base + 24, base + 66, "right", "g3");
    }
    g.text("floor", 0, base + 66, "");
  },
};
