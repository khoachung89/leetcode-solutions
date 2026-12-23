const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 312, Burst Balloons. Balloons float in a row while an interval table fills up, each time choosing the balloon that bursts last between two walls, and the best order is then played for real. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like an interval dynamic programming visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 5, 8]] },
    three: { name: ["3 quả bóng", "3 balloons"], input: [[2, 7, 4]] },
    small: { name: ["Quả bé ở giữa", "Small ones inside"], input: [[9, 1, 2, 6]] },
  },
  random() {
    return [Array.from({ length: 3 + Math.floor(Math.random() * 2) }, () => 1 + Math.floor(Math.random() * 9))];
  },
  code: [
    ["vals = [1] + nums + [1]    # hai quả ảo ở hai đầu", "vals = [1] + nums + [1]    # two virtual balloons"],
    "m = len(vals)",
    "dp = [[0] * m for _ in range(m)]",
    "for gap in range(2, m):",
    "    for l in range(m - gap):",
    "        r = l + gap",
    ["        for k in range(l + 1, r):    # k nổ CUỐI CÙNG", "        for k in range(l + 1, r):    # k bursts LAST"],
    "            coins = dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r]",
    "            dp[l][r] = max(dp[l][r], coins)",
    "return dp[0][m - 1]",
  ],

  record([nums]) {
    const n = nums.length, vals = [1, ...nums, 1], m = n + 2, steps = [], dp = vals.map(() => Array(m).fill(0)), pick = vals.map(() => Array(m).fill(0)), table = {};
    const real = Array.from({ length: n }, (_, i) => i + 1);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, left: real, table: { ...table }, ...extra });
    // Really bursts a list of balloons in order and returns the coins of every burst.
    const near = (left, i) => { const p = left.indexOf(i); return [left[p - 1] ?? 0, left[p + 1] ?? m - 1]; };
    const play = (v, order) => { let left = v.map((_, i) => i); const at = (p) => p < 0 || p >= left.length ? 1 : v[left[p]]; return order.map((i) => { const p = left.indexOf(i), c = at(p - 1) * v[i] * at(p + 1); left = left.filter((x) => x !== i); return c; }); };
    const sum = (x) => x.reduce((a, b) => a + b, 0);
    const greedy = (v) => { let left = [...v], total = 0; while (left.length) { const gain = left.map((x, i) => (left[i - 1] ?? 1) * x * (left[i + 1] ?? 1)), i = gain.indexOf(Math.max(...gain)); total += gain[i]; left.splice(i, 1); } return total; };
    const best = (v) => { const a = [1, ...v, 1], d = a.map(() => Array(a.length).fill(0)); for (let gap = 2; gap < a.length; gap++) for (let l = 0; l + gap < a.length; l++) for (let k = l + 1; k < l + gap; k++) d[l][l + gap] = Math.max(d[l][l + gap], d[l][k] + a[l] * a[k] * a[l + gap] + d[k][l + gap]); return d[0][a.length - 1]; };
    const times = (l, k, r) => `${vals[l]} × ${vals[k]} × ${vals[r]}`, name = (i) => `<b>${vals[i]}</b>`;

    const mid = Math.max(1, Math.ceil(n / 2)), [ml, mr] = near(real, mid);
    push(0, ["Nổ bóng để lấy tiền", "Burst balloons for coins"], ["Nổ một quả thì được <b>tích</b> của số trên nó và số trên hai quả đang đứng cạnh nó. Đầu hàng không có quả nào thì tính là 1.", "Bursting a balloon pays the <b>product</b> of its number and the numbers of its two current neighbours. A missing neighbour counts as 1."]);
    push(0, [`Ví dụ: nổ quả ${vals[mid]}`, `Example: burst the ${vals[mid]}`], [`Được ${times(ml, mid, mr)} = <b>${vals[ml] * vals[mid] * vals[mr]}</b> xu. Sau đó hai bên <b>dồn lại</b> và trở thành hàng xóm mới của nhau.`, `That pays ${times(ml, mid, mr)} = <b>${vals[ml] * vals[mid] * vals[mr]}</b> coins. Then the two sides <b>close up</b> and become new neighbours.`], { hot: mid, near: [ml, mr], ends: true });
    const plain = sum(play(nums, nums.map((_, i) => i))), top = best(nums), poor = greedy(nums);
    push(0, ["Thứ tự nào được nhiều nhất?", "Which order pays the most?"], [`Phải nổ hết cả ${n} quả. Nổ lần lượt từ trái sang phải được ${plain} xu, thứ tự khác có thể được số khác. Hãy tìm <b>tổng lớn nhất</b>.`, `All ${n} must go. Bursting from left to right pays ${plain}, and another order may pay differently. Find the <b>largest total</b>.`]);

    push(1, ["Luôn nổ quả lời nhất?", "Always take the best burst?"], poor < top
      ? [`Mỗi lượt chọn quả được nhiều xu nhất ngay lúc đó: tổng <b>${poor}</b>. Nhưng có cách được <b>${top}</b>. Tham lam nổ mất những số lớn quá sớm.`, `Each turn, take the burst that pays most right now: total <b>${poor}</b>. Yet <b>${top}</b> is possible. Greed can burst good neighbours too early.`]
      : [`Với hàng này, tham lam được ${poor} và đó tình cờ là tốt nhất. Nhưng với [3, 1, 5, 8] nó chỉ được <b>${greedy([3, 1, 5, 8])}</b>, trong khi tốt nhất là <b>${best([3, 1, 5, 8])}</b>.`, `On this row greed gets ${poor}, which happens to be the best. But on [3, 1, 5, 8] it gets only <b>${greedy([3, 1, 5, 8])}</b> while <b>${best([3, 1, 5, 8])}</b> is possible.`]);
    push(1, ["Chia đôi theo quả nổ đầu tiên?", "Split at the first burst?"], n > 2
      ? [`Nổ ${name(mid)} trước thì ${name(ml)} và ${name(mr)} chạm nhau. Tiền của bên trái giờ <b>phụ thuộc bên phải</b>, nên không giải riêng từng bên được.`, `Burst ${name(mid)} first and ${name(ml)} meets ${name(mr)}. What the left side pays now <b>depends on the right</b>, so the two sides cannot be solved apart.`]
      : ["Nổ một quả thì hai bên nó dồn lại và chạm nhau. Tiền của bên trái giờ <b>phụ thuộc bên phải</b>, nên không giải riêng từng bên được.", "After a burst its two sides close up and touch. What the left side pays now <b>depends on the right</b>, so they cannot be solved apart."], { left: n > 2 ? real.filter((i) => i !== mid) : real, touch: n > 2 ? [ml, mr] : [] });

    push(2, ["Hỏi ngược lại: quả nào nổ cuối?", "Turn it around: which is last?"], [`Nếu ${name(mid)} nổ <b>cuối cùng</b>, nó đứng đó như bức tường ngăn hai bên suốt quá trình. Hai bên không bao giờ chạm nhau: <b>hai bài toán riêng</b>.`, `If ${name(mid)} bursts <b>last</b>, it stands like a wall between the two sides all along. They never touch: <b>two separate problems</b>.`], { wall: mid, ends: true });
    push(2, ["Hai quả ảo và một cái bảng", "Two virtual balloons, one table"], ["Thêm số 1 ở hai đầu. <b>dp[l][r]</b> là số xu nhiều nhất khi nổ hết những quả <b>nằm giữa</b> l và r, còn l và r thì đứng yên.", "Add a 1 at both ends. <b>dp[l][r]</b> is the most coins from bursting everything <b>strictly between</b> l and r, while l and r stay."], { ends: true, grid: true, lines: [0, 1, 2] });

    for (let l = 0; l + 2 < m; l++) { dp[l][l + 2] = vals[l] * vals[l + 1] * vals[l + 2]; pick[l][l + 2] = l + 1; table[`${l},${l + 2}`] = dp[l][l + 2]; }
    push(2, ["Chỉ có một quả ở giữa", "One balloon in between"], [`Khoảng cách 2: không có gì để chọn. Ví dụ dp[0][2] = ${times(0, 1, 2)} = <b>${dp[0][2]}</b>. Điền được ${n === 1 ? "ô duy nhất" : `cả đường chéo ${n} ô`}.`, `Gap 2: there is nothing to choose. For example dp[0][2] = ${times(0, 1, 2)} = <b>${dp[0][2]}</b>. That fills ${n === 1 ? "the only cell" : `the whole diagonal of ${n} cells`}.`], { ends: true, grid: true, span: [0, 2], k: 1, cell: "diag", lines: [3, 4, 5, 6, 7, 8] });
    for (let gap = 3; gap < m; gap++) for (let l = 0; l + gap < m; l++) {
      const r = l + gap;
      for (let k = l + 1; k < r; k++) {
        const mult = vals[l] * vals[k] * vals[r], coins = dp[l][k] + mult + dp[k][r], first = k === l + 1, better = first || coins > dp[l][r];
        if (better) { dp[l][r] = coins; pick[l][r] = k; }
        table[`${l},${r}`] = dp[l][r];
        const last = k === r - 1;
        push(2, [`Giữa ${l} và ${r}: quả ${vals[k]} nổ cuối`, `Between ${l} and ${r}: the ${vals[k]} goes last`], [
          `Lúc nó nổ chỉ còn hai tường ${vals[l]} và ${vals[r]}: được ${times(l, k, r)} = ${mult}. Cộng hai bên thành <b>${coins}</b>. ${last ? `Xong ô này: dp[${l}][${r}] = <b>${dp[l][r]}</b>.` : first ? "Tạm ghi vào bảng." : better ? "Tốt hơn, ghi lại." : `Không hơn ${dp[l][r]}, bỏ qua.`}`,
          `When it bursts only the walls ${vals[l]} and ${vals[r]} are left: ${times(l, k, r)} = ${mult}. With both sides that is <b>${coins}</b>. ${last ? `Cell finished: dp[${l}][${r}] = <b>${dp[l][r]}</b>.` : first ? "Write it down for now." : better ? "Better, so keep it." : `Not above ${dp[l][r]}, so skip it.`}`,
        ], { ends: true, grid: true, span: [l, r], k, cell: `${l},${r}`, sides: [dp[l][k], dp[k][r]], lines: [6, 7, 8], calc: [{ c: "g0", t: [`Trái: <strong>${dp[l][k]}</strong>`, `Left: <strong>${dp[l][k]}</strong>`] }, { c: "red", t: `${times(l, k, r)} = <strong>${mult}</strong>` }, { c: "g2", t: [`Phải: <strong>${dp[k][r]}</strong>`, `Right: <strong>${dp[k][r]}</strong>`] }] });
      }
    }
    const answer = dp[0][m - 1], order = [];
    const walk = (l, r) => { if (r - l < 2) return; const k = pick[l][r]; walk(l, k); walk(k, r); order.push(k); };
    walk(0, m - 1);
    let left = [...real], total = 0;
    if (n > 1) push(2, ["Lần ngược ra thứ tự nổ", "Read the order back"], [`Mỗi ô nhớ quả nổ cuối của nó. Quả nổ cuối của cả hàng là ${name(pick[0][m - 1])}. Mọi quả ở hai bên nó đi trước. Hãy <b>nổ thật</b> để kiểm tra.`, `Every cell remembers its last balloon. For the whole row it is ${name(pick[0][m - 1])}, so everything beside it goes earlier. Let us <b>really burst them</b> to check.`], { ends: true, grid: true, wall: pick[0][m - 1], lines: [9] });
    order.forEach((i, t) => {
      const [a, b] = near(left, i), c = vals[a] * vals[i] * vals[b];
      total += c;
      push(2, [`Lượt ${t + 1}: nổ quả ${vals[i]}`, `Turn ${t + 1}: burst the ${vals[i]}`], [`Hai hàng xóm lúc này là ${vals[a]} và ${vals[b]}: được ${times(a, i, b)} = <b>${c}</b> xu. Tổng: <b>${total}</b>.`, `Its neighbours right now are ${vals[a]} and ${vals[b]}: ${times(a, i, b)} = <b>${c}</b> coins. Total: <b>${total}</b>.`], { left: [...left], ends: true, grid: true, hot: i, near: [a, b], lines: [9] });
      left = left.filter((x) => x !== i);
    });
    if (total !== answer || sum(play(nums, order.map((i) => i - 1))) !== answer) throw new Error("replaying the order gives another total");

    const look = { left: [], grid: true, cell: `0,${m - 1}`, order };
    push(3, [`Nhiều nhất là ${answer} xu`, `The most is ${answer} coins`], n > 1 ? [`Nổ theo thứ tự <b>${order.map((i) => vals[i]).join(", ")}</b> được đúng số trong ô dp[0][${m - 1}].`, `Bursting in the order <b>${order.map((i) => vals[i]).join(", ")}</b> earns exactly the number in cell dp[0][${m - 1}].`] : [`Chỉ có một quả nên không phải chọn thứ tự.`, `With a single balloon there is no order to choose.`], look);
    push(3, ["Chi phí", "Cost"], ["Có O(n²) khoảng, mỗi khoảng thử O(n) quả nổ cuối: <b>O(n³)</b> thời gian, <b>O(n²)</b> bộ nhớ. Thử mọi thứ tự thì phải xét n! cách.", "There are O(n²) intervals, each trying O(n) last balloons: <b>O(n³)</b> time and <b>O(n²)</b> memory. Trying every order would mean n! of them."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi bước đầu tiên làm hai bên dính vào nhau, hãy thử <b>chọn bước cuối cùng</b>. Quả còn đứng đến cuối là bức tường tách bài toán làm hai.", "When the first move glues the two sides together, try <b>choosing the last move</b> instead. Whatever stands to the end is the wall that splits the problem."], look);
    return { vals, n, m, answer, steps };
  },

  draw(st, g, { vals, n, m }) {
    const { W } = g, phone = W < 500, side = W >= 900, top = Math.max(...vals), cw = phone ? 62 : 76, ch = phone ? 34 : side ? 54 : 42, head = phone ? 46 : 58, tw = head + n * (cw + 4);
    const areaW = side ? W - tw - 60 : W, pitch = Math.min(phone ? 60 : 110, (areaW - 6) / m), big = Math.min(phone ? 54 : side ? 100 : 80, pitch - 4), cy = big / 2 + 26, rope = cy + big / 2 + 22, cx = side && !st.grid ? W / 2 : areaW / 2;
    const shown = [0, ...st.left, m - 1], closed = st.left.length < n, spot = (i) => cx + ((closed ? shown.indexOf(i) - (shown.length - 1) / 2 : i - (m - 1) / 2)) * pitch;
    const size = (i) => big * (.62 + .38 * vals[i] / top);
    // The two sides around the balloon that goes last.
    const zone = (key, a, b, c, words, empty) => {
      if (b - a < 2) return void (words && g.text(key + "t", (spot(a) + spot(b)) / 2, rope + 36, empty, { c, bold: true, size: 14 }));
      const x1 = spot(a + 1) - pitch / 2 + 2, x2 = spot(b - 1) + pitch / 2 - 2;
      g.box(key, (x1 + x2) / 2, (rope + 26) / 2, x2 - x1, rope + 18, { layer: 0, c, fill: "tint", r: 12, edge: 1.5 });
      if (words) g.text(key + "t", (x1 + x2) / 2, rope + 36, words, { c, bold: true, size: 14 });
    };
    if (st.wall !== undefined) {
      zone("zl", 0, st.wall, "g0", ["bên trái", "left side"], ["", ""]);
      zone("zr", st.wall, m - 1, "g2", ["bên phải", "right side"], ["", ""]);
    } else if (st.sides) {
      zone("zl", st.span[0], st.k, "g0", `+${st.sides[0]}`, "+0");
      zone("zr", st.k, st.span[1], "g2", `+${st.sides[1]}`, "+0");
    }
    for (const i of shown) {
      const ghost = i === 0 || i === m - 1;
      if (ghost && !st.ends) continue;
      const hot = i === st.hot || i === st.k || i === st.wall || st.touch?.includes(i), edge = st.span?.includes(i) || st.near?.includes(i), d = size(i), x = spot(i), c = hot ? "red" : edge ? "g3" : ghost ? "soft" : "g1", gone = st.span && i > st.span[0] && i < st.span[1] && !hot, out = st.span && (i < st.span[0] || i > st.span[1]);
      g.line("r" + i, x, cy + d / 2, x, rope, { c, w: 1.5, dim: gone || out });
      g.box("b" + i, x, cy, d, d, { t: vals[i], size: Math.min(phone ? 19 : 26, d * .5), r: d / 2, c, fill: hot ? "solid" : ghost ? "pane" : "tint", dash: ghost || gone, on: hot || edge, dim: out ? .3 : gone ? .55 : false, layer: 1 });
      g.text("i" + i, x, rope + 10, i, { size: 13, c: hot || edge ? c : "soft", bold: hot || edge });
    }
    const mark = (key, i, words, c) => g.text(key, spot(i), 10, words, { size: 14, c, bold: true });
    if (st.span) { mark("ml", st.span[0], "l", "g3"); mark("mk", st.k, ["cuối", "last"], "red"); mark("mr", st.span[1], "r", "g3"); }
    else if (st.wall !== undefined) mark("mk", st.wall, ["nổ cuối", "last"], "red");
    else if (st.hot !== undefined) mark("mk", st.hot, ["nổ", "burst"], "red");
    if (st.touch?.length) g.text("mk", (spot(st.touch[0]) + spot(st.touch[1])) / 2, 10, ["chạm nhau", "now touching"], { size: 14, c: "red", bold: true });
    if (st.order) g.text("oh", cx, cy - 34, ["Thứ tự nổ tốt nhất", "Best order"], { size: 15 });
    if (st.order) g.text("order", cx, cy, st.order.map((i) => vals[i]).join(" → "), { size: phone ? 19 : 24, c: "ink", bold: true });

    // The table: row l, column r.
    const tx = side ? areaW + 50 : (W - tw) / 2, ty = side ? 30 : rope + 74, X = (r) => tx + head + (r - 2) * (cw + 4) + cw / 2, Y = (l) => ty + l * (ch + 4) + ch / 2;
    if (st.grid) {
      for (let r = 2; r < m; r++) g.text("hr" + r, X(r), ty - 13, "r = " + r, { size: 14, c: st.span?.[1] === r ? "g3" : "soft", bold: st.span?.[1] === r });
      for (let l = 0; l < n; l++) {
        g.text("hl" + l, tx + head / 2 - 4, Y(l), "l = " + l, { size: 14, c: st.span?.[0] === l ? "g3" : "soft", bold: st.span?.[0] === l });
        for (let r = l + 2; r < m; r++) {
          const key = `${l},${r}`, on = st.cell === key || st.cell === "diag" && r === l + 2, lside = st.sides && l === st.span[0] && r === st.k, rside = st.sides && l === st.k && r === st.span[1], c = on ? "red" : lside ? "g0" : rside ? "g2" : "line";
          g.box("d" + key, X(r), Y(l), cw, ch, { t: st.table[key] ?? "", size: phone ? 15 : 18, c, fill: c === "line" ? "pane" : "tint", on: c !== "line", bold: on });
        }
      }
    }
    g.text("floor", 0, Math.max(ty + n * (ch + 4) - 8, rope + 40), "");
  },
};
