const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 440, K-th Smallest in Lexicographical Order. A tree of prefixes opens level by level, whole subtrees are counted and skipped, and a bar shows how much of the dictionary order is behind us. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a trie visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [300, 150] },
    big: { name: ["n lớn hơn", "A larger n"], input: [5000, 2500] },
    tiny: { name: ["Đề bài", "From the problem"], input: [13, 2] },
  },
  random() {
    const n = [20, 200, 900, 6000][Math.floor(Math.random() * 4)] + Math.floor(Math.random() * 100);
    return [n, 1 + Math.floor(Math.random() * n)];
  },
  code: [
    ["def size(p):                  # bao nhiêu số bắt đầu bằng p", "def size(p):                  # how many numbers start with p"],
    "    count, first, last = 0, p, p",
    "    while first <= n:",
    "        count += min(n, last) - first + 1",
    "        first, last = first * 10, last * 10 + 9",
    "    return count",
    ["cur = 1; k -= 1               # đang đứng ở số đầu tiên", "cur = 1; k -= 1               # already on the 1st number"],
    "while k > 0:",
    "    if size(cur) <= k:",
    ["        k -= size(cur); cur += 1   # bỏ qua cả cây con", "        k -= size(cur); cur += 1   # skip the whole subtree"],
    "    else:",
    ["        k -= 1; cur *= 10          # bước xuống con đầu", "        k -= 1; cur *= 10          # step down to the first child"],
    "return cur",
  ],

  record([n, k]) {
    const steps = [], goal = k, num = (x) => [x.toLocaleString("vi-VN"), x.toLocaleString("en-US")], [nv, ne] = num(n), [kv, ke] = num(k);
    const next = (x) => { if (x * 10 <= n) return x * 10; while (x % 10 === 9 || x + 1 > n) x = Math.floor(x / 10); return x + 1; };
    const head = [1]; while (head.length < Math.min(n, 19)) head.push(next(head.at(-1)));
    const levels = (p) => { const out = []; for (let a = p, b = p; a <= n; a *= 10, b = b * 10 + 9) out.push({ a, b: Math.min(b, n), cut: b > n, c: Math.min(b, n) - a + 1 }); return out; };
    const size = (p) => levels(p).reduce((s, l) => s + l.c, 0);
    // rows: opened levels of the tree. pos: how many numbers come before cur.
    let rows = [1], cur = 1, left = k - 1, pos = 0;
    const gone = {};
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: [...rows], gone: { ...gone }, cur, pos, ...extra });
    const chips = () => [{ c: "g1", t: [`đang đứng ở <strong>${cur}</strong>`, `standing on <strong>${cur}</strong>`] }, { c: "g0", t: [`còn phải đi <strong>${num(left)[0]}</strong> số`, `still to go: <strong>${num(left)[1]}</strong>`] }];

    push(0, ["Xếp số như xếp từ điển", "Numbers in dictionary order"], [`Xếp các số 1 đến ${nv} theo <b>từng chữ số từ trái sang</b>, như từ trong từ điển${n >= 10 ? ": 10 đứng trước 2" : ""}. Đây là đoạn đầu của dãy.`, `Sort 1 to ${ne} <b>digit by digit from the left</b>, like words in a dictionary${n >= 10 ? ": 10 comes before 2" : ""}. This is the start of the order.`], { list: head });
    push(0, [`Số thứ ${kv} là số nào?`, `Which number is number ${ke}?`], [`Cho n = <b>${nv}</b>, k = <b>${kv}</b>. Tìm số đứng thứ k trong dãy từ điển đó.`, `Given n = <b>${ne}</b> and k = <b>${ke}</b>, find the number in position k of that order.`], { list: head, mark: k });
    push(1, ["Đi từng số một thì quá lâu", "Walking one by one is too slow"], [`Từ một số có thể tính ra số kế tiếp, nên đi ${num(k - 1)[0]} bước là tới. Nhưng n và k có thể tới <b>1 tỉ</b>: một tỉ bước là quá chậm.`, `From one number we can compute the next, so ${num(k - 1)[1]} step${k === 2 ? "" : "s"} would get there. But n and k can reach <b>1 billion</b>: a billion steps is too slow.`], { list: head, mark: k, walk: true });
    push(1, ["Sắp xếp thì càng tốn", "Sorting costs even more"], ["Đổi mọi số ra chuỗi rồi sắp xếp: với n = 1 tỉ là một tỉ chuỗi, riêng các chữ số đã gần <b>9 GB</b>. Cần cách <b>nhảy qua cả khối</b> số.", "Turn every number into a string and sort: for n = 1 billion that is a billion strings, almost <b>9 GB</b> of digits alone. We need to <b>jump over whole blocks</b>."], { list: head, mark: k });

    const deep = n >= 100 ? [1, 10, 100] : n >= 10 ? [1, 10] : [1];
    push(2, ["Ý chính: dãy từ điển là một cái cây", "Key idea: the order is a tree"], [n >= 10 ? "Con của x là các số x0 đến x9, tức <b>x thêm một chữ số</b>. Đọc cha trước, rồi các con từ trái sang phải, là đúng thứ tự từ điển." : "Con của x là các số x0 đến x9. Ở đây n nhỏ hơn 10 nên cây chỉ có một tầng.", n >= 10 ? "The children of x are x0 to x9, that is <b>x with one more digit</b>. Read the parent first, then its children from left to right: exactly dictionary order." : "The children of x are x0 to x9. Here n is below 10, so the tree has a single level."], { rows: deep, cur: null });
    const L1 = levels(1), s1 = size(1);
    push(2, ["Đếm một cây con mà không cần đi", "Count a subtree without walking it"], [`Số bắt đầu bằng 1 ở mỗi tầng là <b>một đoạn liền nhau</b>: ${L1.map((l) => l.a === l.b ? l.a : `${l.a} đến ${l.b}`).slice(0, 4).join(", ")}${L1.length > 4 ? "…" : ""}. Cắt ở n rồi cộng độ dài: <b>${num(s1)[0]}</b> số.`, `The numbers starting with 1 form <b>one unbroken range</b> per level: ${L1.map((l) => l.a === l.b ? l.a : `${l.a} to ${l.b}`).slice(0, 4).join(", ")}${L1.length > 4 ? "…" : ""}. Cut at n and add the lengths: <b>${num(s1)[1]}</b>.`], { count: 1, lines: [0, 1, 2, 3, 4, 5] });
    push(2, ["Bắt đầu ở số 1", "Start on the number 1"], [`Số 1 là số đầu tiên, nên còn phải đi k − 1 = <b>${num(left)[0]}</b> số nữa.`, `1 is the first number, so there are k − 1 = <b>${num(left)[1]}</b> more to go.`], { calc: chips(), lines: [6] });
    while (left > 0) {
      const run = [];
      let c = cur, l = left;
      while (l > 0) { const z = size(c); if (z > l) break; run.push([c, z]); l -= z; c++; }
      const alone = run.length > 3 ? 1 : run.length;
      run.forEach(([p, z], i) => {
        const [zv, ze] = num(z), before = num(left);
        gone[p] = z; left -= z; pos += z; cur = p + 1;
        if (i < alone) push(2, [`Bỏ qua cả cây con của ${p}`, `Skip the whole subtree of ${p}`], z === 1 ? [`Cây con của ${p} chỉ có chính nó. 1 ≤ ${before[0]} nên bước sang số bên cạnh, <b>${cur}</b>.`, `The subtree of ${p} is just itself. 1 ≤ ${before[1]}, so step to its neighbour, <b>${cur}</b>.`] : [`Cây con của ${p} có ${zv} số. ${zv} ≤ ${before[0]} nên đích nằm sau nó: nhảy sang <b>${cur}</b> trong một bước.`, `The subtree of ${p} holds ${ze} numbers. ${ze} ≤ ${before[1]}, so the target lies beyond it: jump to <b>${cur}</b> in one move.`], { count: p, calc: chips(), lines: [7, 8, 9] });
        else if (i === run.length - 1) push(2, [`Tương tự: bỏ qua ${run[alone][0]} đến ${p}`, `Likewise: skip ${run[alone][0]} to ${p}`], [`Thêm ${run.length - alone} lần nhảy như vậy, đếm từng cây con rồi trừ. Giờ đứng ở <b>${cur}</b>.`, `${run.length - alone} more jumps of the same kind, counting and subtracting each subtree. Now we stand on <b>${cur}</b>.`], { count: p, calc: chips(), lines: [7, 8, 9] });
      });
      if (left > 0) {
        const z = size(cur), p = cur, before = num(left);
        gone[p] = 1; left--; pos++; cur *= 10; rows.push(cur);
        push(2, [`Đích nằm trong cây con của ${p}`, `The target is inside the subtree of ${p}`], [`Cây con của ${p} có ${num(z)[0]} số, lớn hơn ${before[0]}. Không được nhảy qua: đi qua chính ${p} rồi <b>xuống con đầu tiên, ${cur}</b>.`, `The subtree of ${p} holds ${num(z)[1]} numbers, more than ${before[1]}. Do not jump: pass ${p} itself and <b>go down to its first child, ${cur}</b>.`], { count: p, calc: chips(), lines: [7, 10, 11] });
      }
    }
    if (n <= 7000) { let x = 1; for (let i = 1; i < goal; i++) x = next(x); if (x !== cur) throw new Error("recorded run differs from the plain walk"); }
    const moves = Object.keys(gone).length;
    push(2, ["Không còn phải đi nữa", "Nothing left to walk"], [`Đã có đúng ${num(goal - 1)[0]} số đứng trước, nên số đang đứng, <b>${cur}</b>, là số thứ ${kv}.`, `Exactly ${num(goal - 1)[1]} number${goal === 2 ? " comes" : "s come"} before us, so the one we stand on, <b>${cur}</b>, is number ${ke}.`], { calc: chips(), won: true, lines: [7, 12] });
    push(3, [`Kết quả: ${cur}`, `Result: ${cur}`], [`Chỉ cần <b>${moves} lần di chuyển</b> thay vì đi qua ${num(goal - 1)[0]} số.`, `It took <b>${moves} move${moves === 1 ? "" : "s"}</b>, where plain walking takes ${num(goal - 1)[1]}.`], { won: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi tầng nhảy ngang nhiều nhất 9 lần, có khoảng log n tầng, mỗi lần đếm mất log n: <b>O(log² n)</b>. Bộ nhớ <b>O(1)</b>.", "At most 9 sideways jumps per level, about log n levels, and log n work per count: <b>O(log² n)</b>. Memory is <b>O(1)</b>."], { won: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tìm phần tử thứ k trong dãy quá dài, hãy <b>đếm cả khối</b>: khối nằm trọn trước k thì bỏ qua, khối chứa k thì đi vào trong.", "To find item k of a huge order, <b>count whole blocks</b>: skip a block that ends before k, and step inside the block that holds it."], { won: true });
    return { n, k: goal, answer: cur, steps, levels, high: Math.max(...steps.map((s) => s.rows.length), 1), tall: L1.length };
  },

  draw(st, g, { n, k, levels, high, tall }) {
    const { W } = g, wide = W > 900, tw = wide ? 640 : Math.min(W, 640), cw = Math.min(62, (tw - 2) / 10), bh = 30, rowH = high > 3 && !wide ? 53 : 58, X = (i) => (wide ? 20 : (W - tw) / 2 + 1) + cw * (i + .5) + (tw - cw * 10) / 2 * (wide ? 0 : 1);
    // The whole order as one bar: what is behind us, and where k is.
    const bx = 8, bw = W - 16, by = 40, at = (p) => bx + bw * Math.min(1, p / n);
    g.box("bar", W / 2, by, bw, 14, { r: 4, layer: 0 });
    if (st.pos) g.box("past", (bx + at(st.pos)) / 2, by, at(st.pos) - bx, 14, { r: 4, c: "g2", fill: "tint", on: true });
    const kx = at(k - .5), tag = `k = ${k}`, tx = Math.max(34, Math.min(W - 34, kx));
    g.line("kl", kx, by - 12, kx, by + 10, { c: "red", w: 3, layer: 2 });
    g.text("kt", tx, by - 23, tag, { c: "red", bold: true, size: 14 });
    g.text("bl", bx, by + 21, st.pos ? [`đã qua ${st.pos} trong ${n} số`, `${st.pos} of ${n} numbers passed`] : [`${n} số xếp theo từ điển`, `${n} numbers in dictionary order`], { a: "start", size: 14, c: st.pos ? "g2" : "soft" });
    const top = 98, bottom = wide ? top + Math.max(high, 1) * rowH - 6 : top + high * rowH + 14 + tall * 25 + 4;
    if (st.list) {
      const per = Math.min(10, Math.floor((W - 8) / 33)), p = Math.min(56, (W - 8) / per), more = n > st.list.length;
      [...st.list, ...(more ? ["…"] : [])].forEach((v, i) => {
        const r = Math.floor(i / per), hit = st.mark === i + 1, dots = v === "…";
        g.box("i" + i, W / 2 + (i % per - (per - 1) / 2) * p, top + 6 + r * 58, p - 4, 30, { t: String(v), size: 15, c: hit ? "red" : st.walk && i + 1 < st.mark ? "g2" : "line", on: hit, fill: dots ? "none" : hit || st.walk && i + 1 < st.mark ? "tint" : "pane", edge: dots ? 0 : 1 });
        if (!dots) g.text("p" + i, W / 2 + (i % per - (per - 1) / 2) * p, top + 30 + r * 58, String(i + 1), { size: 13, c: hit ? "red" : "soft", bold: hit });
      });
      g.text("lt", W / 2, top + 6 + 2 * 58, ["số nhỏ bên dưới: vị trí trong dãy", "small number below: position in the order"], { size: 14 });
      g.text("floor", 0, bottom, "");
      return;
    }
    st.rows.forEach((first, r) => {
      const y = top + r * rowH, base = r ? first : 1, len = r ? Math.min(10, n - first + 1) : Math.min(9, n), up = r ? first / 10 : 0;
      if (r) {
        const pi = r === 1 ? up - 1 : up % 10;
        g.line("down" + r, X(pi), y - rowH + bh / 2 + 1, X(pi), y - bh / 2 - 4, { c: "g1", w: 3 });
        g.line("span" + r, X(0) - cw / 2 + 2, y - bh / 2 - 3, X(len - 1) + cw / 2 - 2, y - bh / 2 - 3, { c: "g1", w: 2 });
      }
      for (let i = 0; i < len; i++) {
        const v = base + i, gone = st.gone[v], path = st.rows.includes(v * 10), here = st.cur === v, size = Math.min(17, (cw - 6) / String(v).length * 1.75);
        g.box("t" + v, X(i), y, cw - 4, bh, { t: String(v), size, c: here ? "red" : path ? "g1" : gone ? "g2" : "line", on: here || st.count === v, fill: here && st.won ? "solid" : here || path || gone ? "tint" : "pane", pop: here });
        if (gone && !path && st.cur !== null) g.text("g" + v, X(i), y + bh / 2 + 9, String(gone), { size: 13, c: "g2", bold: true });
      }
    });
    if (st.count) {
      const list = levels(st.count), px = wide ? 700 : W / 2 - Math.min(W, 460) / 2, pw = wide ? W - 708 : Math.min(W, 460), py = wide ? top - 12 : top + high * rowH, most = Math.max(...list.map((l) => l.c));
      g.text("pt", px, py, [`cây con của ${st.count}:`, `subtree of ${st.count}:`], { a: "start", bold: true, c: "ink", size: 15 });
      g.text("ps", px + pw, py, [`tổng ${list.reduce((s, l) => s + l.c, 0)}`, `total ${list.reduce((s, l) => s + l.c, 0)}`], { a: "end", bold: true, c: "g3", size: 15 });
      list.forEach((l, i) => {
        const y = py + 24 + i * 25, full = pw - 58;
        g.box("lb" + i, px + full * .5, y, Math.max(100, full * (.34 + .66 * (i + 1) / list.length)), 23, { t: l.a === l.b ? `${l.a}` : `${l.a} … ${l.b}${l.cut ? " (n)" : ""}`, size: 14, c: "g3", fill: "tint" });
        g.text("lc" + i, px + pw, y, `${l.c}`, { a: "end", size: 15, c: "g3", bold: true });
      });
    }
    g.text("floor", 0, bottom, "");
  },
};
