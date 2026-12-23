const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 218, The Skyline Problem. Two half skylines are drawn over each other, a sweep line walks across their corner points, and the merged outline grows beside them. Viewers play, pause, step or scrub, switch language, change speed and try random buildings. It reads like a divide and conquer merge visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 7, 5], [3, 10, 8], [5, 13, 4], [10, 12, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]] },
    same: { name: ["Hai nhà cao bằng nhau", "Equal heights"], input: [[[0, 4, 3], [4, 9, 3]]] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: R(3, 4) }, () => { const l = R(0, 10); return [l, l + R(2, 6), R(1, 9)]; }).sort((a, b) => a[0] - b[0])];
  },
  code: [
    "def build(lo, hi):",
    "    if lo == hi:",
    "        left, right, height = buildings[lo]",
    "        return [[left, height], [right, 0]]",
    "    mid = (lo + hi) // 2",
    "    return merge(build(lo, mid), build(mid + 1, hi))",
    ["def merge(a, b):   # ha, hb: độ cao hiện tại", "def merge(a, b):   # ha, hb: current heights"],
    ["    while a hoặc b còn điểm:", "    while a or b has points left:"],
    ["        x = điểm kế tiếp gần nhất", "        x = nearest next point"],
    ["        if a có điểm tại x: ha = a[i][1]; i += 1", "        if a has a point at x: ha = a[i][1]; i += 1"],
    ["        if b có điểm tại x: hb = b[j][1]; j += 1", "        if b has a point at x: hb = b[j][1]; j += 1"],
    "        h = max(ha, hb)",
    ["        if h khác điểm trước: out.append([x, h])", "        if h differs from the last: out.append([x, h])"],
  ],

  record([B]) {
    const n = B.length, steps = [], P = ([x, h]) => `[${x}, ${h}]`, xs = [...new Set(B.flatMap(([l, r]) => [l, r]))].sort((a, b) => a - b);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // Plain answer: at every edge, look at every building.
    const plain = [];
    for (const x of xs) { const h = Math.max(0, ...B.filter(([l, r]) => l <= x && x < r).map((b) => b[2])); if (h !== (plain.at(-1)?.[1] ?? 0)) plain.push([x, h]); }
    const name = (lo, hi) => lo === hi ? [`nhà ${lo + 1}`, `building ${lo + 1}`] : [`nhà ${lo + 1}-${hi + 1}`, `buildings ${lo + 1}-${hi + 1}`];
    const Bn = [`${n} tòa nhà`, `${n} building${n === 1 ? "" : "s"}`];

    push(0, ["Nhìn thành phố từ xa", "A city seen from afar"], [`${Bn[0]} đứng trên mặt đất, mỗi nhà là một hình chữ nhật [trái, phải, cao]. Từ xa ta chỉ thấy <b>đường viền</b> của cả cụm.`, `${Bn[1]} ${n === 1 ? "stands" : "stand"} on the ground, each a rectangle [left, right, height]. From afar we only see the <b>outline</b> of the group.`], { houses: true });
    push(0, [`Đường viền có ${plain.length} điểm mốc`, `The outline has ${plain.length} key points`], ["Mỗi điểm mốc [x, cao] đánh dấu chỗ <b>độ cao thay đổi</b>, và độ cao mới từ đó. Điểm cuối luôn chạm đất, cao 0.", "Each key point [x, height] marks where the <b>height changes</b>, and the new height from there. The last one is on the ground, height 0."], { houses: true, line: plain });
    const corners = B.flatMap(([l, r, h]) => [[l, h], [r, 0]]), wrong = corners.filter(([x, h]) => !plain.some(([a, b]) => a === x && b === h));
    push(1, ["Cách dễ nghĩ: lấy góc của từng nhà", "The obvious way: use each building's corners"], wrong.length ? [`Mỗi nhà cho hai điểm: lên ở mép trái, xuống ở mép phải. Nhưng <b>${wrong.length} trong ${2 * n}</b> điểm sai (dấu ✗): nhà khác che mất, hoặc độ cao ở đó không đổi như vậy.`, `Each building gives two points: up at its left edge, down at its right. But <b>${wrong.length} of ${2 * n}</b> are wrong (✗): another building covers them, or the height there is different.`] : ["Ở đây mọi góc tình cờ đều nằm trên đường viền nên cách này đúng. Chỉ cần <b>một nhà che góc của nhà khác</b> là sai.", "Here every corner happens to lie on the outline, so this works. It breaks as soon as <b>one building hides a corner of another</b>."], { houses: true, dots: corners, wrong: wrong.map(P) });
    push(1, ["Tại mỗi mép, hỏi mọi nhà?", "Ask every building at every edge?"], [`Đúng, nhưng chậm: ${xs.length} mép × ${n} nhà = <b>${xs.length * n}</b> lần xem. Với 10.000 nhà, con số lên tới <b>200 triệu</b>.`, `Correct but slow: ${xs.length} edges × ${n} building${n === 1 ? "" : "s"} = <b>${xs.length * n}</b> looks. With 10,000 buildings that can reach <b>200 million</b>.`], { houses: true, edges: true });

    push(2, ["Chia đôi rồi gộp lại", "Split in half, then merge"], n > 1 ? ["Vẽ đường viền của nửa trái và nửa phải, rồi <b>gộp hai đường viền làm một</b>. Mỗi nửa cũng làm y như vậy.", "Draw the outline of the left half and of the right half, then <b>merge the two outlines</b>. Each half is done the same way."] : ["Có nhiều nhà thì chia đôi rồi gộp. Ở đây chỉ có một nhà, khỏi phải chia.", "With many buildings we would split and merge. Here there is only one, so no split is needed."], { houses: true, lines: [4, 5] });
    const one = B[0];
    push(2, ["Một nhà thì dễ", "One building is easy"], [`Đường viền của nhà 1 chỉ có hai điểm: lên ${one[2]} tại x = ${one[0]}, về 0 tại x = ${one[1]}.`, `The outline of building 1 has just two points: up to ${one[2]} at x = ${one[0]}, back to 0 at x = ${one[1]}.`], { houses: true, only: 0, line: [[one[0], one[2]], [one[1], 0]], lines: [1, 2, 3] });

    // Work out the merges first, to know how much detail fits.
    const merges = [];
    const build = (lo, hi) => {
      if (lo === hi) return [[B[lo][0], B[lo][2]], [B[lo][1], 0]];
      const mid = (lo + hi) >> 1, a = build(lo, mid), b = build(mid + 1, hi), out = [], log = [];
      let i = 0, j = 0, ha = 0, hb = 0;
      while (i < a.length || j < b.length) {
        const xa = i < a.length ? a[i][0] : Infinity, xb = j < b.length ? b[j][0] : Infinity, x = Math.min(xa, xb), was = [ha, hb];
        if (xa === x) ha = a[i++][1];
        if (xb === x) hb = b[j++][1];
        const h = Math.max(ha, hb), add = !out.length || out.at(-1)[1] !== h, prev = out.at(-1)?.[1] ?? 0;
        if (add) out.push([x, h]);
        log.push({ x, ha, hb, h, add, prev, was, fromA: xa === x, fromB: xb === x, i, j, out: out.map((p) => [...p]) });
      }
      merges.push({ lo, mid, hi, a, b, out, log });
      return out;
    };
    const answer = build(0, n - 1), total = merges.reduce((s, m) => s + m.log.length, 0);
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("merging and the plain check disagree");
    merges.forEach((m, q) => {
      const A = name(m.lo, m.mid), C = name(m.mid + 1, m.hi), view = { merge: true, lo: m.lo, mid: m.mid, hi: m.hi, a: m.a, b: m.b };
      const detail = total <= 20 || q === 0 || q === merges.length - 1;
      if (!detail) {
        push(2, [`Gộp ${A[0]} với ${C[0]}`, `Merge ${A[1]} with ${C[1]}`], [`Làm y như lần gộp đầu: đi qua ${m.log.length} mốc x, luôn lấy độ cao lớn hơn. Được đường viền có ${m.out.length} điểm.`, `Just as in the first merge: walk over ${m.log.length} x marks, always taking the larger height. The result has ${m.out.length} points.`], { ...view, out: m.out, lines: [5, 6, 7, 8, 9, 10, 11, 12] });
        return;
      }
      push(2, [`Gộp ${A[0]} với ${C[0]}`, `Merge ${A[1]} with ${C[1]}`], [`Đường liền A là ${A[0]}, đường đứt B là ${C[0]}. Một vạch quét đi từ trái sang phải, dừng ở mỗi điểm của A hoặc B.`, `The solid line A is ${A[1]}, the dashed line B is ${C[1]}. A sweep line goes left to right and stops at each point of A or B.`], { ...view, out: [], lines: [5, 6] });
      for (let e = 0; e < m.log.length; e++) {
        const s = m.log[e], left = m.log.length - e, doneA = s.i === m.a.length && !s.fromA, doneB = s.j === m.b.length && !s.fromB;
        if ((doneA || doneB) && left >= 2) {
          const end = m.log.at(-1), L = doneA ? ["A", "B"] : ["B", "A"];
          push(2, [`${L[0]} đã hết: chép nốt ${L[1]}`, `${L[0]} is used up: copy the rest of ${L[1]}`], [`Từ đây độ cao của ${L[0]} là 0, nên đường viền chỉ còn theo ${L[1]}. Chép ${left} điểm cuối.`, `From here ${L[0]} has height 0, so the outline simply follows ${L[1]}. Copy its last ${left} points.`], { ...view, out: m.out, x: end.x, ha: end.ha, hb: end.hb, h: end.h, lines: doneA ? [7, 8, 10, 11, 12] : [7, 8, 9, 11, 12] });
          break;
        }
        const both = s.fromA && s.fromB, calc = [{ c: "g0", t: [`A cao <strong>${s.ha}</strong>`, `A height <strong>${s.ha}</strong>`] }, { c: "g1", t: [`B cao <strong>${s.hb}</strong>`, `B height <strong>${s.hb}</strong>`] }, { c: "g2", t: [`cao hơn: <strong>${s.h}</strong>`, `larger: <strong>${s.h}</strong>`] }];
        const half = Math.max(s.ha, s.was[1]), extra = both && half !== s.prev && half !== s.h;
        const why = s.add ? [`Khác độ cao trước (${s.prev}), nên thêm điểm <b>${P([s.x, s.h])}</b>.`, `That differs from the height before (${s.prev}), so add the point <b>${P([s.x, s.h])}</b>.`] : [`Độ cao vẫn là ${s.h}, nên <b>không thêm điểm</b>.`, `The height is still ${s.h}, so <b>no point is added</b>.`];
        push(2, both ? [`x = ${s.x}: cả A và B cùng có điểm`, `x = ${s.x}: both A and B have a point`] : [`x = ${s.x}: ${s.fromA ? "A" : "B"} đổi độ cao`, `x = ${s.x}: ${s.fromA ? "A" : "B"} changes height`], both ? [`Đổi <b>cả hai</b> rồi mới so: max(${s.ha}, ${s.hb}) = ${s.h}. ${extra ? `Nếu chỉ đổi A thì lòi ra điểm sai ${P([s.x, half])}. ` : ""}${why[0]}`, `Update <b>both</b> before comparing: max(${s.ha}, ${s.hb}) = ${s.h}. ${extra ? `Updating only A would leave a false point ${P([s.x, half])}. ` : ""}${why[1]}`] : [`${s.fromA ? "A" : "B"} chuyển sang ${s.fromA ? s.ha : s.hb}. Đường viền là max(${s.ha}, ${s.hb}) = ${s.h}. ${why[0]}`, `${s.fromA ? "A" : "B"} moves to ${s.fromA ? s.ha : s.hb}. The outline is max(${s.ha}, ${s.hb}) = ${s.h}. ${why[1]}`], { ...view, out: s.out, x: s.x, ha: s.ha, hb: s.hb, h: s.h, fresh: s.add, calc, lines: [7, 8, ...(s.fromA ? [9] : []), ...(s.fromB ? [10] : []), 11, 12] });
      }
    });
    const look = { houses: true, line: answer };
    push(3, [`Xong: ${answer.length} điểm mốc`, `Done: ${answer.length} key points`], [`Đường viền của cả ${Bn[0]}: ${answer.length <= 8 ? answer.map(P).join(" ") : `${answer.length} điểm`}.`, `The outline of ${n === 1 ? "the building" : `all ${Bn[1]}`}: ${answer.length <= 8 ? answer.map(P).join(" ") : `${answer.length} points`}.`], { ...look, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Có khoảng log n tầng gộp, mỗi tầng đi qua mọi điểm một lần: thời gian <b>O(n log n)</b>. Bộ nhớ O(n).", "There are about log n levels of merging, and each passes over every point once: <b>O(n log n)</b> time, O(n) memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>gộp hai đáp án nhỏ</b> dễ hơn tìm thẳng đáp án lớn, hãy chia đôi. Và khi hai bên có điểm cùng chỗ, đổi cả hai rồi mới so.", "When <b>merging two small answers</b> is easier than finding the big one, split in half. And when both sides change at the same spot, update both before comparing."], look);
    return { B, n, answer, xs, steps };
  },

  draw(st, g, { B, n, xs, answer }) {
    const { W } = g, side = W >= 700, x0 = xs[0], x1 = xs.at(-1), top = Math.max(...B.map((b) => b[2])), row = 16;
    // One chart: its own left edge, width, ground line and height; X and Y turn values into places.
    const chart = (left, wide, base, high) => ({ left, wide, base, high, X: (x) => left + 14 + (x - x0) / (x1 - x0) * (wide - 28), Y: (h) => base - h / top * high });
    const step = (key, c, pts, color, o = {}) => {
      pts.forEach(([x, h], q) => {
        const before = q ? pts[q - 1][1] : 0, till = q + 1 < pts.length ? pts[q + 1][0] : o.till ?? x;
        g.line(key + "v" + q, c.X(x), c.Y(before), c.X(x), c.Y(h), { c: color, w: o.w || 4, dash: o.dash, layer: o.layer ?? 1 });
        if (till > x) g.line(key + "h" + q, c.X(x), c.Y(h), c.X(till), c.Y(h), { c: color, w: o.w || 4, dash: o.dash, layer: o.layer ?? 1 });
      });
    };
    const ticks = (key, c, list, now) => {
      let last = -99;
      const nx = now === undefined ? null : c.X(now);
      for (const x of [...new Set(list)].sort((a, b) => a - b)) {
        if (x === now || c.X(x) - last < 20 || nx !== null && Math.abs(c.X(x) - nx) < 20) continue;
        last = c.X(x);
        g.text(key + x, c.X(x), c.base + (st.dots ? 20 : 13), String(x), { size: 14 });
      }
      if (now !== undefined) g.text(key + "now", nx, c.base + 13, String(now), { size: 15, c: "red", bold: true });
    };
    const ground = (key, c) => g.line(key, c.left, c.base, c.left + c.wide, c.base, { c: "ink", w: 2 });
    const chips = (list, y, left, wide, fresh) => {
      const cw = Math.min(76, wide / Math.max(list.length, 1)), l = left + (wide - cw * list.length) / 2;
      list.forEach(([x, h], q) => g.box("k" + q, l + (q + .5) * cw, y, cw - 4, 26, { t: `${x}, ${h}`, size: cw < 48 ? 13 : 15, c: "g2", fill: fresh && q === list.length - 1 ? "solid" : "tint", on: fresh && q === list.length - 1 }));
    };
    const h1 = side ? 200 : 118, full = side ? 292 : 372;
    g.text("floor", 0, full, "");
    if (st.houses) {
      const wide = Math.min(W, 640), c = chart((W - wide) / 2, wide, side ? 230 : 250, side ? 206 : 206);
      B.map((b, i) => i).sort((a, b) => B[b][2] - B[a][2]).forEach((i) => {
        const [l, r, h] = B[i], w = c.X(r) - c.X(l), off = st.only !== undefined && st.only !== i;
        g.box("b" + i, (c.X(l) + c.X(r)) / 2, c.base - h / top * c.high / 2, w, h / top * c.high, { r: 2, c: "soft", fill: "none", edge: 2, dim: off && .25 });
        const under = B.some(([a, b, z], j) => j !== i && z === h && a === l);
        if (!under) g.text("bn" + i, c.X(l) + 12, c.Y(h) + 13, String(i + 1), { size: 15, bold: true, c: "ink", dim: off });
      });
      if (st.line) { step("L", c, st.line, "g2", { w: 5 }); st.line.forEach(([x, h], q) => g.box("Ld" + q, c.X(x), c.Y(h), 11, 11, { r: 6, c: "g2", fill: "solid" })); }
      if (st.dots) st.dots.forEach(([x, h], q) => { if (st.dots.findIndex(([a, b]) => a === x && b === h) < q) return; const bad = st.wrong.includes(`[${x}, ${h}]`); g.box("dt" + q, c.X(x), c.Y(h), 20, 20, { r: 10, t: bad ? "✗" : "✓", size: 13, c: bad ? "red" : "g2", fill: "solid" }); });
      if (st.edges) xs.forEach((x) => g.line("ed" + x, c.X(x), c.base - c.high - 6, c.X(x), c.base, { c: "red", w: 2, dash: true, layer: 1 }));
      ground("G", c);
      ticks("x", c, st.line ? st.line.map((p) => p[0]) : xs);
      if (st.line) chips(st.line, c.base + 42, 0, W); else g.text("cap", W / 2, c.base + 42, ["số trong nhà: thứ tự; số dưới đất: x", "in a building: its number; on the ground: x"], { size: 14 });
      return;
    }
    if (!st.merge) return;
    // Which buildings are in A and in B.
    const cw = Math.min(side ? 60 : 44, (W - 60) / n), l0 = W / 2 - cw * n / 2;
    g.text("rl", l0 - 8, row, ["nhà", "no."], { a: "end", size: 14 });
    B.forEach((b, i) => { const a = i >= st.lo && i <= st.mid, bb = i > st.mid && i <= st.hi; g.box("r" + i, l0 + (i + .5) * cw, row, cw - 4, 26, { t: String(i + 1), size: 15, c: a ? "g0" : bb ? "g1" : "line", fill: a || bb ? "tint" : "none", on: a || bb, dash: bb, dim: !a && !bb && .5 }); });
    const half = side ? W / 2 - 24 : W, c1 = chart(0, half, side ? row + 38 + h1 : row + 46 + 96, side ? h1 - 10 : 88), c2 = side ? chart(W / 2 + 24, half, c1.base, c1.high) : chart(0, W, c1.base + 144, 88);
    const cap = (c) => c.base - c.high - 16;
    g.text("ca", side ? c1.left + c1.wide / 2 : 6, cap(c1), ["hai nửa: A nét liền, B nét đứt", "two halves: A solid, B dashed"], { size: 14, a: side ? "middle" : "start" });
    g.text("cb", side ? c2.left + c2.wide / 2 : 6, cap(c2), ["đường viền đã gộp", "merged outline"], { size: 14, c: "g2", bold: true, a: side ? "middle" : "start" });
    step("A", c1, st.a, "g0"); step("B", c1, st.b, "g1", { dash: true });
    ground("G1", c1); ground("G2", c2);
    ticks("x", c1, [...st.a, ...st.b].map((p) => p[0]), st.x);
    const past = st.x === undefined ? null : st.x;
    step("O", c2, st.out, "g2", { w: 5, till: past ?? undefined });
    st.out.forEach(([x, h], q) => g.box("Od" + q, c2.X(x), c2.Y(h), 11, 11, { r: 6, c: "g2", fill: "solid" }));
    ticks("y", c2, st.out.map((p) => p[0]), st.x);
    if (past !== null) {
      g.line("sw", c1.X(past), c1.base - c1.high - 4, c1.X(past), c1.base, { c: "red", w: 2, layer: 1 });
      g.line("sw2", c2.X(past), c2.base - c2.high - 4, c2.X(past), c2.base, { c: "red", w: 2, dash: true, layer: 0 });
      g.box("ha", c1.X(past), c1.Y(st.ha), 13, 13, { r: 7, c: "g0", fill: "solid", layer: 2 });
      g.box("hb", c1.X(past), c1.Y(st.hb), 13, 13, { r: 3, c: "g1", fill: "solid", layer: 2 });
    }
    chips(st.out, c2.base + 40, side ? c2.left : 0, side ? c2.wide : W, st.fresh);
  },
};
