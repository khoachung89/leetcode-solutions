const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 827, Making A Large Island. Islands on a grid are flood-filled, named and measured once, then every water cell is tried as a bridge that joins the distinct islands around it. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a map where one new tile connects the islands.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 0, 0, 0], [1, 0, 0, 1, 1], [1, 1, 0, 1, 0], [0, 0, 1, 0, 0], [0, 1, 1, 0, 1]]] },
    ring: { name: ["Ô nước giữa vòng", "Water inside a ring"], input: [[[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1]]] },
    full: { name: ["Toàn đất", "All land"], input: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]] },
  },
  random() {
    for (;;) {
      const n = 4 + Math.floor(Math.random() * 2), grid = Array.from({ length: n }, () => Array.from({ length: n }, () => Math.random() < .46 ? 1 : 0)), k = ISLANDS(grid).sizes.length;
      if (k >= 2 && k <= 6) return [grid];
    }
  },
  code: [
    "for cell in land cells without a label:",
    ["    island = new id                   # tên đảo mới", "    island = new id                   # a new island"],
    "    stack, size = [cell], 0",
    "    while stack:",
    "        x = stack.pop(); size += 1",
    "        label and push the land next to x that has no label",
    "    sizes[island] = size",
    ["best = max(sizes)                     # khi không còn ô nước", "best = max(sizes)                     # if there is no water"],
    "for cell in water cells:",
    ["    seen = set()                      # tập đảo, không lặp", "    seen = set()                      # islands, no repeats"],
    "    for nb in the 4 neighbours of cell:",
    "        if nb is land: seen.add(label[nb])",
    "    best = max(best, 1 + sum(sizes[i] for i in seen))",
    "return best",
  ],

  record([grid]) {
    const n = grid.length, { label, sizes, order } = ISLANDS(grid), k = sizes.length, steps = [], name = (i) => String.fromCharCode(65 + i % 26), S = (c, w) => `${c} ${w}${c === 1 ? "" : "s"}`;
    const water = [], near = (r, c) => [[r - 1, c], [r, c + 1], [r + 1, c], [r, c - 1]].filter(([a, b]) => label[a]?.[b] >= 0).map(([a, b]) => label[a][b]);
    grid.forEach((row, r) => row.forEach((v, c) => { if (!v) water.push([r, c]); }));
    const value = {};
    let named = 0, best = 0, bestAt = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, named, value: { ...value }, bestAt, ...extra });
    const sum = (ids) => [1, ...ids.map((i) => sizes[i])].reduce((a, b) => a + b), eq = (ids) => [1, ...ids.map((i) => sizes[i])].join(" + "), key = ([r, c]) => r + "," + c;

    push(0, ["Đất, nước và đảo", "Land, water and islands"], [`Ô đậm là đất, ô nét đứt là nước. Các ô đất kề nhau theo <b>4 hướng</b> tạo thành một đảo. Chạm góc thì không tính. Ở đây có ${k} đảo.`, `Filled cells are land, dashed cells are water. Land joined in <b>4 directions</b> forms an island. Touching corners do not count. Here there ${k === 1 ? "is" : "are"} ${S(k, "island")}.`]);
    push(0, ["Được lấp nhiều nhất một ô nước", "Fill at most one water cell"], [water.length ? "Đổi <b>một ô nước</b> thành đất sao cho đảo lớn nhất sau đó càng lớn càng tốt. Trả về số ô của đảo ấy." : "Được đổi một ô nước thành đất, nhưng ở đây không có ô nước nào. Trả về cỡ của đảo lớn nhất.", water.length ? "Turn <b>one water cell</b> into land so that the largest island afterwards is as large as possible. Return its number of cells." : "We may turn one water cell into land, but here there is no water. Return the size of the largest island."]);

    const w = water.length;
    push(1, ["Lấp thử từng ô rồi đo lại?", "Fill each cell, measure again?"], [`Có ${w} ô nước, mỗi lần đo lại phải đi cả ${n * n} ô: khoảng ${w * n * n} lượt. Lưới 500 × 500 với một nửa là nước thì thành <b>31 tỉ</b> lượt.`, `There ${w === 1 ? "is" : "are"} ${S(w, "water cell")}, and each new measurement walks all ${n * n} cells: about ${w * n * n} visits. A 500 × 500 grid that is half water needs <b>31 billion</b>.`]);
    let bad = null, gap = 0;
    for (const p of water) { const all = near(...p), ids = [...new Set(all)].sort((a, b) => a - b), more = sum(all) - sum(ids); if (more > gap) { gap = more; bad = { p, all, ids }; } }
    if (bad) {
      const twice = bad.ids.find((i) => bad.all.filter((x) => x === i).length > 1), times = bad.all.filter((x) => x === twice).length;
      push(1, ["Cộng cỡ đảo ở cả bốn phía?", "Add the island on every side?"], [`Ô đỏ chạm đảo ${name(twice)} ở <b>${times} phía</b>. Cộng cả bốn phía ra ${sum(bad.all)}, trong khi đảo thật chỉ có <b>${sum(bad.ids)}</b> ô. Một đảo chỉ được tính một lần.`, `The red cell touches island ${name(twice)} on <b>${times} sides</b>. Adding every side gives ${sum(bad.all)}, but the real island has only <b>${sum(bad.ids)}</b> cells. Count each island once.`], { named: k, at: bad.p, ids: bad.ids, wrong: `${eq(bad.all)} = ${sum(bad.all)}` });
    } else push(1, ["Cộng cỡ đảo ở cả bốn phía?", "Add the island on every side?"], ["Một ô nước có thể chạm <b>cùng một đảo</b> ở hai, ba phía. Cộng theo phía sẽ đếm đảo đó nhiều lần. Phải gom các đảo khác nhau.", "A water cell may touch <b>the same island</b> on two or three sides. Adding by side counts it several times. We must gather distinct islands."]);

    push(2, ["Lấp một ô chỉ nối các đảo quanh nó", "One cell only joins its neighbours"], ["Cỡ của các đảo có sẵn <b>không phụ thuộc</b> ô ta lấp. Vậy đo mỗi đảo <b>một lần</b>, rồi với mỗi ô nước chỉ cần cộng: 1 + cỡ các đảo kề nó.", "The sizes of the existing islands <b>do not depend</b> on the cell we fill. So measure each <b>once</b>. Then a water cell needs just a sum: 1 + the islands next to it."]);
    for (let i = 0; i < k; i++) {
      if (!i && sizes[0] > 1) push(2, ["Gặp ô đất chưa có tên", "A land cell without a name"], ["Quét từ trên xuống. Ô đất đầu tiên chưa thuộc đảo nào, nên nó mở ra <b>đảo A</b>. Từ đây loang ra các ô đất kề.", "Scan from the top. The first land cell belongs to no island yet, so it opens <b>island A</b>. From here we flood into adjacent land."], { fill: 0, upto: 1, lines: [0, 1, 2] });
      named = i + 1;
      push(2, [`Đảo ${name(i)} có ${sizes[i]} ô`, `Island ${name(i)} has ${S(sizes[i], "cell")}`], [sizes[i] === 1 ? `Quanh ô này không có đất, nên đảo ${name(i)} chỉ có <b>1</b> ô. Ghi vào bảng.` : `Số trong ô là thứ tự loang tới. Loang hết thì được <b>${sizes[i]}</b> ô. Ghi tên ${name(i)} vào mọi ô và cỡ vào bảng.`, sizes[i] === 1 ? `No land around this cell, so island ${name(i)} has just <b>1</b> cell. Note it in the table.` : `The numbers show the order of the flood. It covers <b>${sizes[i]}</b> cells. Write the name ${name(i)} in each cell, and the size in the table.`], { fill: i, upto: sizes[i], lines: [3, 4, 5, 6] });
    }
    best = Math.max(0, ...sizes);
    const chips = () => [{ t: [`Tốt nhất: <strong>${best}</strong>`, `Best: <strong>${best}</strong>`], c: "red" }];
    push(2, [`Chưa lấp gì: tốt nhất là ${best}`, `Nothing filled yet: best is ${best}`], [k ? "Bắt đầu với đảo lớn nhất hiện có. Nếu lưới <b>không có ô nước</b> thì đây chính là đáp án." : "Chưa có đảo nào nên bắt đầu từ 0.", k ? "Start with the largest island we have. If the grid has <b>no water</b>, this is already the answer." : "There is no island yet, so start from 0."], { calc: chips(), lines: [7] });
    let idle = [], doubles = 0;
    const flush = () => {
      if (!idle.length) return;
      const vals = idle.map((p) => value[key(p)]).join(", ");
      push(2, [`Thử tiếp ${idle.length} ô nước`, `Try ${S(idle.length, "more water cell")}`], [`Làm y như vậy, kết quả ghi trong ô: ${vals}. ${idle.length === 1 ? "Không" : "Không ô nào"} hơn ${best}.`, `Same sum, with the result written in the cell${idle.length === 1 ? "" : "s"}: ${vals}. ${idle.length === 1 ? "It does not beat" : "None beats"} ${best}.`], { group: idle.map(key), calc: chips(), lines: [8, 9, 10, 11, 12] });
      idle = [];
    };
    water.forEach((p, i) => {
      const all = near(...p), ids = [...new Set(all)].sort((a, b) => a - b), v = sum(ids), dup = all.length > ids.length;
      if (i && v <= best && !(dup && doubles < 1)) { value[key(p)] = v; idle.push(p); return; }
      flush();
      value[key(p)] = v;
      if (dup) doubles++;
      const up = v > best, who = ids.map(name), many = [who.length === 1 ? `đảo ${who[0]}` : `các đảo ${who.join(", ")}`, who.length === 1 ? `island ${who[0]}` : `islands ${who.join(", ")}`];
      if (up) { best = v; bestAt = p; }
      push(2, [`Lấp hàng ${p[0] + 1}, cột ${p[1] + 1}: được ${v}`, `Fill row ${p[0] + 1}, column ${p[1] + 1}: ${v}`], [`${ids.length ? `Ô này nối với ${many[0]}${dup ? ", có đảo chạm nhiều phía nhưng <b>chỉ tính một lần</b>" : ""}: ${eq(ids)} = <b>${v}</b>.` : "Quanh ô này không có đất, nên chỉ được đảo <b>1</b> ô."} ${up ? "Kỷ lục mới." : `Không hơn ${best}.`}`, `${ids.length ? `It joins ${many[1]}${dup ? ", and an island on several sides is <b>counted once</b>" : ""}: ${eq(ids)} = <b>${v}</b>.` : "No land around it, so the island has just <b>1</b> cell."} ${up ? "A new best." : `No better than ${best}.`}`], { at: p, ids, calc: chips(), lines: [8, 9, 10, 11, 12] });
    });
    flush();
    const ids = bestAt ? [...new Set(near(...bestAt))].sort((a, b) => a - b) : [], end = { at: bestAt || undefined, ids: bestAt ? ids : k ? [sizes.indexOf(best)] : [], end: true, named: k };
    push(3, [`Kết quả: đảo ${best} ô`, `Result: an island of ${S(best, "cell")}`], [bestAt ? ids.length ? `Lấp hàng ${bestAt[0] + 1}, cột ${bestAt[1] + 1} để có đảo lớn nhất: ${eq(ids)} = <b>${best}</b>.` : "Lưới toàn nước, lấp ô nào cũng chỉ được đảo <b>1</b> ô." : `Không có ô nước để lấp, nên đáp án là cả lưới: <b>${best}</b>.`, bestAt ? ids.length ? `Fill row ${bestAt[0] + 1}, column ${bestAt[1] + 1} to get the largest island: ${eq(ids)} = <b>${best}</b>.` : "The grid is all water, so any cell gives an island of <b>1</b>." : `There is no water to fill, so the answer is the whole grid: <b>${best}</b>.`], { ...end, lines: [13] });
    push(3, ["Chi phí", "Cost"], [`Mỗi ô đất được loang tới một lần, mỗi ô nước nhìn 4 phía. Thời gian và bộ nhớ đều <b>O(n²)</b>, tức là tỉ lệ với số ô của lưới (ở đây ${n * n}).`, `Each land cell is flooded once, and each water cell looks at 4 sides. Time and memory are both <b>O(n²)</b>, in proportion to the cells of the grid (${n * n} here).`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thử nhiều thay đổi nhỏ, hãy <b>tính sẵn phần không đổi</b>. Ở đây là cỡ từng đảo, và nhớ gom các đảo <b>khác nhau</b> bằng một tập hợp.", "When trying many small changes, <b>compute the unchanging part first</b>. Here it is the size of each island. And collect <b>distinct</b> islands with a set."], end);
    return { answer: best, steps, grid, n, label, sizes, order };
  },

  draw(st, g, { grid, n, label, sizes, order }) {
    const { W } = g, side = W > 640, k = sizes.length, c = Math.min(side ? 66 : 52, (side ? 350 : 262) / n), gw = n * c, panel = side ? 250 : 0, gx = (W - gw - (side ? panel + 50 : 0)) / 2, gy = 6;
    const X = (q) => gx + (q + .5) * c, Y = (r) => gy + (r + .5) * c, shade = (i) => "g" + i % 5, name = (i) => String.fromCharCode(65 + i % 26), at = st.at && st.at.join();
    grid.forEach((row, r) => row.forEach((v, q) => {
      const key = r + "," + q, i = label[r][q], known = v && (i < st.named || st.fill === i && order[key] <= st.upto), on = st.ids?.includes(i) && v, flood = st.fill === i && v && order[key] <= st.upto, val = st.value[key];
      if (v) g.box("c" + key, X(q), Y(r), c - 3, c - 3, { t: flood ? String(order[key]) : known ? name(i) : "", size: Math.min(20, c * .42), c: known ? shade(i) : "soft", fill: known && (on || flood) ? "solid" : "tint", edge: 2, dim: st.ids && !on, r: 7 });
      else {
        const here = key === at, group = st.group?.includes(key), top = st.bestAt && st.bestAt.join() === key;
        g.box("c" + key, X(q), Y(r), c - 3, c - 3, { t: here ? st.part === 1 ? "?" : "+1" : val !== undefined ? String(val) : "", size: Math.min(here ? 20 : 16, c * .4), c: here || top ? "red" : group ? "soft" : "line", on: here || group || top, dash: !here, fill: here ? "tint" : "pane", bold: here || top || group, ink: here || top ? "red" : "soft", r: 7 });
      }
    }));
    if (st.at) for (const [dr, dc] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) {
      const [r, q] = st.at, a = r + dr, b = q + dc;
      if (label[a]?.[b] >= 0) g.line(`j${dr},${dc}`, X(q) + dc * c * .36, Y(r) + dr * c * .36, X(b) - dc * c * .32, Y(a) - dr * c * .32, { c: "red", w: 5, layer: 2 });
    }
    // The table of sizes, and the sum for the cell being tried.
    const sx = gx + gw + 50 + panel / 2, per = side ? 3 : 6, cw = side ? panel / 3 : Math.min(62, W / Math.max(1, Math.min(per, k))), rows = Math.ceil(Math.max(1, k) / per), ty = side ? gy + 48 : gy + gw + 46, mid = side ? sx : W / 2;
    if (st.named) {
      g.text("tn", mid, ty - 32, ["Cỡ của mỗi đảo", "Size of each island"], { size: 14 });
      for (let i = 0; i < Math.min(st.named, 12); i++) {
        const row = Math.floor(i / per), len = Math.min(per, k - row * per), used = st.ids?.includes(i);
        g.box("s" + i, mid + (i % per - (len - 1) / 2) * cw, ty + row * 44, cw - 8, 34, { t: `${name(i)}: ${sizes[i]}`, size: 16, c: shade(i), fill: used || st.fill === i ? "solid" : "tint", dim: st.ids && !used });
      }
    }
    const ey = ty + (rows - 1) * 44 + (side ? 74 : 40);
    if (st.at) {
      const v = [1, ...st.ids.map((i) => sizes[i])], right = v.length > 1 ? `${v.join(" + ")} = ${v.reduce((a, b) => a + b)}` : "1";
      if (st.wrong) { g.text("bad", mid, ey, [`Sai: ${st.wrong}`, `Wrong: ${st.wrong}`], { size: 17, c: "red", bold: true }); g.text("sum", mid, ey + 25, [`Đúng: ${right}`, `Right: ${right}`], { size: 17, c: "ink", bold: true }); }
      else { g.text("sum", mid, ey, right, { size: side ? 24 : 21, c: "ink", bold: true }); g.text("sl", mid, ey + 25, ["1 là ô vừa lấp", "1 is the cell just filled"], { size: 14 }); }
    }
    g.text("floor", 0, Math.max(gy + gw, ey + 26), "");
  },
};
// Label the islands in reading order; order[cell] is when the flood reached it (1, 2, 3...).
function ISLANDS(grid) {
  const label = grid.map((r) => r.map(() => -1)), sizes = [], order = {};
  grid.forEach((row, r) => row.forEach((v, c) => {
    if (!v || label[r][c] >= 0) return;
    const id = sizes.length, stack = [[r, c]];
    let size = 0;
    label[r][c] = id;
    while (stack.length) {
      const [x, y] = stack.pop();
      order[x + "," + y] = ++size;
      for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (grid[a]?.[b] && label[a][b] < 0) { label[a][b] = id; stack.push([a, b]); }
    }
    sizes.push(size);
  }));
  return { label, sizes, order };
}
