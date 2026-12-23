const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 546, Remove Boxes. Coloured boxes wait, slide next to a later box of the same colour and are taken together for a squared score, with the options of each state compared in a small table. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like an interval dynamic programming visualizer.",
  limit: 250,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 2, 2, 3, 4, 3, 1]] },
    zigzag: { name: ["Xen kẽ hai màu", "Two colours alternating"], input: [[1, 2, 1, 2, 1]] },
    same: { name: ["Một màu", "One colour"], input: [[1, 1, 1]] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 4), k = 2 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * k))]; },
  code: [
    ["def best(l, r, k):  # k hộp cùng màu đã dính bên trái l", "def best(l, r, k):  # k equal boxes already glued left of l"],
    "    if l > r: return 0",
    "    while l < r and boxes[l + 1] == boxes[l]:",
    "        l += 1; k += 1",
    ["    # cách 1: lấy ngay", "    # option 1: take them now"],
    "    res = (k + 1) ** 2 + best(l + 1, r, 0)",
    ["    # cách 2: dọn đoạn giữa, chờ gộp với m", "    # option 2: clear the middle, join box m"],
    "    for m in range(l + 2, r + 1):",
    "        if boxes[m] == boxes[l] != boxes[m - 1]:",
    "            res = max(res, best(l + 1, m - 1, 0)",
    "                           + best(m, r, k + 1))",
    "    return res",
  ],

  record([boxes]) {
    const n = boxes.length, steps = [], memo = new Map();
    let states = 0;
    const best = (l, r, k) => {
      if (l > r) return 0;
      while (l < r && boxes[l + 1] === boxes[l]) { l++; k++; }
      const key = (l * n + r) * n + k, old = memo.get(key);
      if (old) return old;
      states++;
      let res = (k + 1) ** 2 + best(l + 1, r, 0);
      for (let m = l + 2; m <= r; m++) if (boxes[m] === boxes[l] && boxes[m - 1] !== boxes[m]) res = Math.max(res, best(l + 1, m - 1, 0) + best(m, r, k + 1));
      memo.set(key, res);
      return res;
    };
    const top = best(0, n - 1, 0), P = (x) => `${x} point${x === 1 ? "" : "s"}`;
    // Where each box stands now, and which are gone.
    const at = boxes.map((_, i) => i), gone = boxes.map(() => false);
    let score = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: [...at], gone: [...gone], ...extra });
    const calc = () => [{ c: "g2", t: [`điểm: <strong>${score}</strong>`, `score: <strong>${score}</strong>`] }];

    const same = {};
    boxes.forEach((c, i) => { (same[c] ??= []).push(i); });
    const apart = Object.values(same).filter((x) => x.at(-1) - x[0] >= x.length), most = (apart.length ? apart : Object.values(same)).reduce((a, b) => b.length > a.length ? b : a), t = most.length, C = boxes[most[0]];
    push(0, ["Lấy hộp, được bình phương", "Take boxes, score squares"], ["Mỗi lượt lấy một đoạn hộp <b>liền nhau cùng màu</b>. Lấy t hộp thì được <b>t × t</b> điểm. Các hộp còn lại dồn lại sát nhau.", "Each turn, take a run of <b>touching boxes of one colour</b>. Taking t boxes scores <b>t × t</b>. The rest close the gap."]);
    push(0, [`Ở đây nhiều nhất là ${top} điểm`, `Here the best is ${P(top)}`], [`Cần thứ tự lấy cho tổng điểm lớn nhất. Vì là bình phương, <b>gộp càng nhiều càng lời</b>: 3 hộp một lần được 9, lấy lẻ chỉ được 3.`, `Find the order with the largest total. Because of the square, <b>bigger groups pay more</b>: 3 boxes at once score 9, one by one only 3.`]);

    // Largest group first.
    let row = [...boxes], ids = boxes.map((_, i) => i), greedy = 0;
    const turn = [];
    const took = [];
    while (row.length) {
      let bi = 0, bl = 0;
      for (let i = 0, j; i < row.length; i = j) { for (j = i; j < row.length && row[j] === row[i]; j++); if (j - i > bl) { bi = i; bl = j - i; } }
      greedy += bl * bl; took.push(bl);
      row.splice(bi, bl);
      for (const i of ids.splice(bi, bl)) turn[i] = took.length;
    }
    const sums = took.length > 9 ? `${took.slice(0, 6).map((x) => x + "²").join(" + ")} + …` : took.map((x) => x + "²").join(" + ");
    push(1, ["Lấy đoạn dài nhất trước?", "Longest run first?"], greedy < top
      ? [`Lấy đoạn dài nhất trước cho ${sums} = <b>${greedy}</b>, thua <b>${top}</b>. Nó dọn sai thứ tự nên có những hộp cùng màu không kịp gặp nhau.`, `Taking the longest run first gives ${sums} = <b>${greedy}</b>, short of <b>${top}</b>. It clears in the wrong order, so some equal boxes never meet.`]
      : [`Lấy đoạn dài nhất trước cho ${sums} = <b>${greedy}</b>. Lần này trùng với tốt nhất, nhưng với hàng khác cách này có thể thua.`, `Taking the longest run first gives ${sums} = <b>${greedy}</b>. It ties with the best this time, but it can lose on other rows.`], { turn, calc: [{ c: "g1", t: [`tham lam: <strong>${greedy}</strong>`, `greedy: <strong>${greedy}</strong>`] }, { c: "g2", t: [`tốt nhất: <strong>${top}</strong>`, `best: <strong>${top}</strong>`] }] });
    push(1, ["Xét riêng từng đoạn thì thiếu", "A segment alone is not enough"], t > 1
      ? [`Muốn tính điểm cho đoạn l..r thì phải biết hộp <b>bên ngoài</b> nữa: ${t} hộp màu ${C} lấy lẻ được ${t}, gộp được thì là <b>${t * t}</b>. Chỉ nhớ l và r là chưa đủ.`, `To score a segment l..r we also need boxes <b>outside</b> it: the ${t} boxes of colour ${C} score ${t} one by one, but <b>${t * t}</b> together. Remembering only l and r is not enough.`]
      : ["Muốn tính điểm cho đoạn l..r thì phải biết hộp cùng màu <b>bên ngoài</b> nữa, vì chúng có thể gộp lại. Chỉ nhớ l và r là chưa đủ.", "To score a segment l..r we also need equal boxes <b>outside</b> it, since they may join. Remembering only l and r is not enough."], { link: most });

    push(2, ["Mang theo số hộp đang chờ", "Carry the waiting boxes along"], ["Thêm một con số: <b>best(l, r, k)</b> là điểm cao nhất của đoạn l..r khi có <b>k hộp cùng màu</b> với hộp l đang dính sẵn bên trái nó.", "Add one number: <b>best(l, r, k)</b> is the best score of l..r when <b>k boxes of the same colour</b> as box l are already glued to its left."], { state: [0, n - 1, 0], range: [0, n - 1], lines: [0, 1] });
    push(2, ["Hộp đầu chỉ có hai số phận", "The first box has two fates"], ["<b>Lấy ngay</b> cùng k hộp đang dính. Hoặc <b>chờ</b>: dọn sạch đoạn giữa để nó chạm vào một hộp cùng màu phía sau, và k tăng lên.", "<b>Take it now</b> with its k glued boxes. Or <b>wait</b>: clear what lies between, so it touches a later box of its colour and k grows."], { state: [0, n - 1, 0], range: [0, n - 1], group: [0], lines: [4, 5, 6, 7, 8, 9, 10] });

    // Walk down the best choices. Each state shows the real value of every option.
    const walk = (l, r, k, group) => {
      if (l > r) return;
      group = [...group, l];
      let grown = 0;
      while (l < r && boxes[l + 1] === boxes[l]) { l++; k++; grown++; group.push(l); }
      const rest = best(l + 1, r, 0), options = [{ m: null, a: (k + 1) ** 2, b: rest, v: (k + 1) ** 2 + rest }];
      for (let m = l + 2; m <= r; m++) if (boxes[m] === boxes[l] && boxes[m - 1] !== boxes[m]) { const a = best(l + 1, m - 1, 0), b = best(m, r, k + 1); options.push({ m, a, b, v: a + b }); }
      const v = Math.max(...options.map((o) => o.v)), pick = options.findIndex((o) => o.v === v), o = options[pick], view = { state: [l, r, k], range: [Math.min(...group.map((i) => at[i])), r], group: [...group] };
      const pre = grown ? [`Các hộp cùng màu liền nhau được dồn thành một nhóm. `, `Touching boxes of one colour join into one group. `] : ["", ""];
      if (options.length > 1) push(2, o.m === null ? [`Nhóm màu ${boxes[l]}: lấy ngay`, `Colour ${boxes[l]}: take it now`] : [`Nhóm màu ${boxes[l]}: chờ hộp ${o.m}`, `Colour ${boxes[l]}: wait for box ${o.m}`], o.m === null
        ? [`${pre[0]}So ${options.length} cách, lấy ngay cho <b>${v}</b> điểm, không cách nào hơn.`, `${pre[1]}Of ${options.length} options, taking it now gives <b>${P(v)}</b>, and nothing beats that.`]
        : [`${pre[0]}So ${options.length} cách, tốt nhất là dọn đoạn giữa rồi gộp với hộp ${o.m}: <b>${v}</b> điểm.`, `${pre[1]}Of ${options.length} options, the best is to clear the middle and join box ${o.m}: <b>${P(v)}</b>.`],
        { ...view, options: options.map((x) => ({ ...x })), pick, link: o.m === null ? null : [l, o.m], lines: [2, 3, 4, 5, 6, 7, 8, 9, 10], calc: calc() });
      if (o.m === null) {
        const size = group.length, pts = size * size;
        if (size !== k + 1) throw new Error("group size differs from k + 1");
        score += pts;
        push(2, [`Lấy ${size} hộp màu ${boxes[l]}: +${pts}`, `Take ${size} of colour ${boxes[l]}: +${pts}`], options.length > 1 ? [`${size} × ${size} = <b>${pts}</b> điểm.`, `${size} × ${size} = <b>${P(pts)}</b>.`] : [`${pre[0]}Trong đoạn đang xét không còn hộp nào cùng màu để chờ, nên lấy luôn: ${size} × ${size} = <b>${pts}</b>.`, `${pre[1]}No later box of this colour is left in the segment, so take ${size === 1 ? "it" : "them"}: ${size} × ${size} = <b>${pts}</b>.`], { ...view, taking: true, lines: [2, 3, 4, 5], calc: calc() });
        for (const i of group) gone[i] = true;
        walk(l + 1, r, 0, []);
      } else {
        walk(l + 1, o.m - 1, 0, []);
        group.forEach((i, q) => { at[i] = o.m - group.length + q; });
        push(2, ["Đoạn giữa đã trống", "The middle is clear"], [`${group.length === 1 ? "Hộp đang chờ" : `${group.length} hộp đang chờ`} trượt tới, dính vào hộp ${o.m}. Giờ <b>k = ${k + 1}</b>.`, `The ${group.length === 1 ? "waiting box slides" : `${group.length} waiting boxes slide`} over and touch${group.length === 1 ? "es" : ""} box ${o.m}. Now <b>k = ${k + 1}</b>.`], { state: [o.m, r, k + 1], range: [at[group[0]], r], group: [...group, o.m], lines: [9, 10], calc: calc() });
        walk(o.m, r, k + 1, group);
      }
    };
    walk(0, n - 1, 0, []);
    if (score !== top) throw new Error("the replay does not reach the best score");
    boxes.forEach((_, i) => { at[i] = i; gone[i] = false; });
    push(3, ["Đáp án", "Answer"], [`Tổng điểm lớn nhất là <b>${top}</b>. Đây là hàng ban đầu.`, `The largest total is <b>${top}</b>. This is the original row.`], { lines: [11] });
    push(3, ["Chi phí", "Cost"], [`Ở đây chỉ gặp <b>${states}</b> trạng thái (l, r, k) khác nhau. Xấu nhất là O(n³) trạng thái, mỗi cái O(n) cách: <b>O(n⁴)</b>, với n ≤ 100. Bộ nhớ O(n³).`, `Only <b>${states}</b> distinct state${states === 1 ? "" : "s"} (l, r, k) came up here. At worst there are O(n³) states with O(n) options: <b>O(n⁴)</b>, with n ≤ 100. Memory is O(n³).`]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi quy hoạch động theo đoạn bị sai vì kết quả còn phụ thuộc bên ngoài, hãy <b>thêm đúng thông tin bị thiếu</b> vào trạng thái.", "When an interval dynamic program fails because the result depends on the outside, <b>add exactly the missing information</b> to the state."]);
    return { answer: top, steps, n, boxes, options: Math.max(1, ...steps.map((s) => Math.min(4, s.options?.length || 0))) };
  },

  draw(st, g, { n, boxes, options }) {
    const { W } = g, wide = W > 600, pitch = Math.min(wide ? 74 : 52, (W - 4) / n), c = pitch - Math.max(3, pitch * .1), x0 = (W - pitch * n) / 2, X = (p) => x0 + (p + .5) * pitch, y = 64 + c / 2, color = (i) => "g" + (boxes[i] - 1) % 5;
    const sy = y + c / 2 + 48;
    for (let i = 0; i < n; i++) g.text("i" + i, X(i), y + c / 2 + 16, i, { size: 13 });
    if (st.range && st.range[0] <= st.range[1]) {
      const [a, b] = st.range;
      g.box("range", (X(a) + X(b)) / 2, y, (b - a + 1) * pitch + 1, c + 8, { r: 10, c: "ink", fill: "none", edge: 2, dash: true, layer: 0 });
    }
    boxes.forEach((v, i) => {
      const inGroup = st.group?.includes(i), outside = st.state && !st.gone[i] && !inGroup && (st.at[i] < st.range[0] || st.at[i] > st.range[1]);
      if (st.gone[i]) return;
      g.box("b" + i, X(st.at[i]), y, c, c, { t: v, size: c * .48, c: color(i), fill: st.taking && inGroup ? "solid" : "tint", on: inGroup, edge: 1.5, pop: inGroup, dim: outside && .4 });
    });
    if (st.turn) {
      st.turn.forEach((k, i) => g.text("t" + i, X(i), y - c / 2 - 16, k, { size: 17, bold: true, c: "red" }));
      g.text("tl", W / 2, sy, ["số đỏ: lượt lấy hộp đó", "red number: the turn that takes the box"], { size: 15 });
    }
    if (st.link) st.link.slice(1).forEach((b, q) => { const a = st.link[q], far = X(st.at[b]) - X(st.at[a]); g.line(`a${q}`, X(st.at[a]), y - c / 2 - 6, X(st.at[b]), y - c / 2 - 6, { bend: Math.min(38, far * .2 + 6), c: "red", w: 3, arrow: st.options && true, layer: 2 }); });
    if (st.state) g.text("state", W / 2, sy, `best(l = ${st.state[0]}, r = ${st.state[1]}, k = ${st.state[2]})`, { size: wide ? 18 : 16, bold: true, c: "ink" });
    if (st.options) {
      // Keep the chosen option among the four shown.
      const order = st.options.map((_, i) => i), show = order.length <= 4 ? order : [...order.filter((i) => i !== st.pick).slice(0, 3), st.pick].sort((a, b) => a - b);
      const w = Math.min(W - 4, 620), h = 32;
      show.forEach((q, i) => {
        const o = st.options[q], on = q === st.pick, oy = sy + 32 + i * (h + 6), left = W / 2 - w / 2;
        g.box("o" + i, W / 2, oy, w, h, { r: 8, c: on ? "red" : "line", fill: on ? "tint" : "pane", on });
        g.text("on" + i, left + 12, oy, o.m === null ? ["lấy ngay", "take now"] : [`chờ hộp ${o.m}`, `wait for ${o.m}`], { a: "start", size: 15, c: "ink", bold: on });
        g.text("os" + i, left + w - 12, oy, (o.m === null ? [`nhóm ${o.a} + sau ${o.b} = ${o.v}`, `group ${o.a} + rest ${o.b} = ${o.v}`] : [`giữa ${o.a} + sau ${o.b} = ${o.v}`, `middle ${o.a} + rest ${o.b} = ${o.v}`]), { a: "end", size: 15, c: on ? "red" : "soft", bold: on });
      });
    }
    g.text("floor", 0, sy + 32 + options * 38 - 22, "");
  },
};
