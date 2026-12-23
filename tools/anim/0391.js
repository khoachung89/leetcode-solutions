const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 391, Perfect Rectangle. Pieces are laid down one by one while their area is added up and their corners switch on and off, until only four corners should be left. Viewers play, pause, step or scrub, switch language, change speed and try random pieces.",
  samples: {
    main: { name: ["Phủ khít", "A perfect fit"], input: [[[1, 1, 3, 3], [3, 1, 4, 2], [3, 2, 4, 4], [1, 3, 2, 4], [2, 3, 3, 4]]] },
    trade: { name: ["Trùng bù cho hở", "Overlap hides a gap"], input: [[[0, 0, 2, 2], [1, 0, 3, 2], [4, 0, 5, 2]]] },
    gap: { name: ["Có chỗ hở", "A gap"], input: [[[1, 1, 2, 3], [1, 3, 2, 4], [3, 1, 4, 2], [3, 2, 4, 4]]] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k), list = [[0, 0, 4 + R(3), 3 + R(2)]], goal = 4 + R(3);
    for (let tries = 0; list.length < goal && tries < 60; tries++) {
      const k = R(list.length), [a, b, c, d] = list[k], flat = c - a > d - b || c - a === d - b && R(2);
      if (flat ? c - a < 2 : d - b < 2) continue;
      const cut = flat ? a + 1 + R(c - a - 1) : b + 1 + R(d - b - 1);
      list.splice(k, 1, flat ? [a, b, cut, d] : [a, b, c, cut], flat ? [cut, b, c, d] : [a, cut, c, d]);
    }
    // Half of the time spoil the fit: drop a piece, or push one sideways.
    if (R(2)) { const k = R(list.length); if (R(2) && list.length > 2) list.splice(k, 1); else { const s = list[k][0] > 0 ? -1 : 1; list[k] = [list[k][0] + s, list[k][1], list[k][2] + s, list[k][3]]; } }
    return [list];
  },
  code: [
    ["min_x, min_y, max_x, max_y = ...    # khung bao mọi mảnh", "min_x, min_y, max_x, max_y = ...    # box around all pieces"],
    ["area, corners = 0, set()            # các góc gặp số lần lẻ", "area, corners = 0, set()            # corners met an odd number of times"],
    "for x1, y1, x2, y2 in rectangles:",
    "    area += (x2 - x1) * (y2 - y1)",
    "    for p in ((x1, y1), (x1, y2), (x2, y1), (x2, y2)):",
    "        if p in corners: corners.remove(p)",
    "        else: corners.add(p)",
    "if area != (max_x - min_x) * (max_y - min_y):",
    "    return False",
    "return corners == {(min_x, min_y), (min_x, max_y),",
    "                   (max_x, min_y), (max_x, max_y)}",
  ],
  tiles: [[0, 0, 2, 2], [2, 0, 4, 2], [0, 2, 2, 4], [2, 2, 3, 4], [3, 2, 4, 4]],
  trade: [[0, 0, 2, 2], [1, 0, 3, 2], [4, 0, 5, 2]],

  /* Cells of the bounding box covered twice or not at all; null when the box is too large to list. */
  flaws(list) {
    const [a, b, c, d] = PROBLEM.box(list), out = [];
    if ((c - a) * (d - b) > 900) return null;
    for (let x = a; x < c; x++) for (let y = b; y < d; y++) { const k = list.filter((r) => r[0] <= x && x < r[2] && r[1] <= y && y < r[3]).length; if (k !== 1) out.push([x, y, k]); }
    return out;
  },
  box: (list) => [Math.min(...list.map((r) => r[0])), Math.min(...list.map((r) => r[1])), Math.max(...list.map((r) => r[2])), Math.max(...list.map((r) => r[3]))],

  record([rects]) {
    const n = rects.length, steps = [], box = PROBLEM.box(rects), [a, b, c, d] = box, whole = (c - a) * (d - b), flaws = PROBLEM.flaws(rects);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, set: [], placed: n, ...extra }), P = (p) => `(${p.join(", ")})`;
    const holes = flaws?.filter((f) => !f[2]).length, twice = flaws?.filter((f) => f[2] > 1).length;

    push(0, ["Các mảnh có ghép thành một khung?", "Do the pieces form one rectangle?"], [`Có ${n} mảnh hình chữ nhật, mỗi mảnh cho bằng góc dưới trái và góc trên phải. Chúng phải phủ khít <b>một hình chữ nhật lớn</b>.`, `There ${n === 1 ? "is 1 rectangular piece" : `are ${n} rectangular pieces`}, given by the bottom left and top right corners. Together they must exactly fill <b>one large rectangle</b>.`]);
    push(0, ["Không hở, không trùng", "No gaps, no overlaps"], !flaws ? ["Khung viền là hình chữ nhật nhỏ nhất bao mọi mảnh. Mọi điểm trong đó phải được phủ <b>đúng một lần</b>.", "The outline is the smallest rectangle around all pieces. Every point in it must be covered <b>exactly once</b>."] : flaws.length ? [`Ở đây hỏng: ${[holes && `<b>hở ${holes} ô</b>`, twice && `<b>trùng ${twice} ô</b>`].filter(Boolean).join(" và ")} (tô đỏ).`, `Here it fails: ${[holes && `<b>${holes} cell${holes === 1 ? " is" : "s are"} uncovered</b>`, twice && `<b>${twice} cell${twice === 1 ? " is" : "s are"} covered more than once</b>`].filter(Boolean).join(" and ")} (in red).`] : ["Ở đây khít: mỗi ô trong khung được phủ <b>đúng một lần</b>.", "Here it fits: every cell inside the outline is covered <b>exactly once</b>."], { frame: true, flaws: flaws || [] });

    push(1, ["Đánh dấu từng ô vuông?", "Mark every unit square?"], [`Khung này có ${whole} ô. Nhưng toạ độ có thể từ −100000 tới 100000, tức tới <b>40 tỉ ô</b>. Không thể tô từng ô.`, `This outline has ${whole} cell${whole === 1 ? "" : "s"}. But coordinates run from −100000 to 100000, so up to <b>40 billion cells</b>. Marking them all is hopeless.`], { frame: true, cells: true });
    push(1, ["Chỉ so diện tích thì bị lừa", "Comparing areas alone is fooled"], ["Ba mảnh này có tổng diện tích 4 + 4 + 2 = <b>10</b>, đúng bằng khung 5 × 2. Nhưng chỗ <b>trùng</b> đã bù cho chỗ <b>hở</b>.", "These three pieces add up to 4 + 4 + 2 = <b>10</b>, just like the 5 × 2 outline. But the <b>overlap</b> made up for the <b>gap</b>."], { toy: "trade", frame: true, flaws: PROBLEM.flaws(PROBLEM.trade) });

    push(2, ["Hãy đếm ở các góc", "Count at the corners"], ["Khi ghép khít, góc nào nằm giữa cũng do <b>2 hoặc 4 mảnh</b> chung nhau. Chỉ <b>4 góc của khung</b> là gặp đúng một lần.", "In a perfect fit, every other corner is shared by <b>2 or 4 pieces</b>. Only the <b>4 corners of the outline</b> occur just once."], { toy: "tiles", counts: true });
    push(2, ["Bật và tắt thay cho đếm", "Switch on and off instead of counting"], ["Gặp một góc: chưa có trong tập thì <b>thêm</b>, đã có thì <b>xoá</b>. Cuối cùng chỉ còn những góc gặp số lần <b>lẻ</b>.", "On meeting a corner: if it is not in the set, <b>add</b> it; if it is, <b>remove</b> it. What remains are the corners met an <b>odd</b> number of times."], { frame: true, placed: 0, lines: [0, 1, 4, 5, 6] });

    let area = 0, set = [];
    const sum = [];
    const calc = () => [{ c: "g0", t: [`diện tích các mảnh <strong>${area}</strong>`, `area of the pieces <strong>${area}</strong>`] }, { c: "g2", t: [`khung <strong>${whole}</strong>`, `outline <strong>${whole}</strong>`] }];
    rects.forEach((r, i) => {
      const [x1, y1, x2, y2] = r, s = (x2 - x1) * (y2 - y1);
      area += s; sum.push(s);
      push(2, [`Đặt mảnh ${i + 1}: diện tích ${s}`, `Place piece ${i + 1}: area ${s}`], [`Từ ${P([x1, y1])} tới ${P([x2, y2])}: ${x2 - x1} × ${y2 - y1} = ${s}. Tổng tới giờ là <b>${area}</b>.`, `From ${P([x1, y1])} to ${P([x2, y2])}: ${x2 - x1} × ${y2 - y1} = ${s}. The total so far is <b>${area}</b>.`], { set: [...set], placed: i + 1, cur: i, frame: true, calc: calc(), lines: [2, 3] });
      const added = [], gone = [];
      for (const p of [[x1, y1], [x1, y2], [x2, y1], [x2, y2]]) { const k = set.findIndex((q) => q[0] === p[0] && q[1] === p[1]); if (k < 0) { set.push(p); added.push(p); } else { set.splice(k, 1); gone.push(p); } }
      push(2, [`Mảnh ${i + 1}: bật ${added.length}, tắt ${gone.length} góc`, `Piece ${i + 1}: ${added.length} on, ${gone.length} off`], [[added.length && `Góc mới, thêm vào: ${added.map(P).join(", ")}.`, gone.length && `Góc đã có, <b>xoá đi</b>: ${gone.map(P).join(", ")}.`].filter(Boolean).join(" "), [added.length && `New, so added: ${added.map(P).join(", ")}.`, gone.length && `Already there, so <b>removed</b>: ${gone.map(P).join(", ")}.`].filter(Boolean).join(" ")], { set: [...set], placed: i + 1, cur: i, added, gone, frame: true, calc: calc(), lines: [4, 5, 6] });
    });
    const four = [[a, b], [a, d], [c, b], [c, d]], has = (list, p) => list.some((q) => q[0] === p[0] && q[1] === p[1]), extra = set.filter((p) => !has(four, p)), missing = four.filter((p) => !has(set, p)), equal = area === whole, answer = equal && !extra.length && !missing.length;
    if (flaws && answer !== !flaws.length) throw new Error("recorded run differs from checking every cell");
    const total = n > 1 && n < 9 ? sum.join(" + ") + " = " : "";
    push(2, equal ? ["Kiểm tra 1: diện tích khớp", "Check 1: the areas match"] : ["Kiểm tra 1: diện tích lệch", "Check 1: the areas differ"], equal ? [`${total}${area}, bằng khung ${c - a} × ${d - b} = <b>${whole}</b>. Nhưng thế vẫn chưa đủ để kết luận.`, `${total}${area}, equal to the outline ${c - a} × ${d - b} = <b>${whole}</b>. But that alone does not settle it.`] : [`${total}<b>${area}</b>, còn khung là ${c - a} × ${d - b} = <b>${whole}</b>. ${area < whole ? "Thiếu diện tích nên chắc chắn có chỗ hở." : "Thừa diện tích nên chắc chắn có chỗ trùng."}`, `${total}<b>${area}</b>, but the outline is ${c - a} × ${d - b} = <b>${whole}</b>. ${area < whole ? "Too little area, so there must be a gap." : "Too much area, so there must be an overlap."}`], { set, frame: true, calc: calc(), lines: equal ? [7] : [7, 8] });
    if (equal) push(2, answer ? ["Kiểm tra 2: còn đúng 4 góc khung", "Check 2: just the 4 outer corners"] : ["Kiểm tra 2: thừa góc", "Check 2: stray corners"], answer ? ["Mọi góc bên trong đã tắt hết. Còn lại <b>đúng bốn góc của khung</b>.", "Every inner corner has been switched off. What is left is <b>exactly the four corners of the outline</b>."] : [`Tập còn ${extra.length} góc không phải góc khung (tô đỏ)${missing.length ? `, và thiếu ${missing.length} góc khung` : ""}. Có chỗ hở và chỗ trùng bù nhau.`, `The set still holds ${extra.length} point${extra.length === 1 ? " that is not a corner" : "s that are not corners"} of the outline (in red)${missing.length ? `, and lacks ${missing.length} outer one${missing.length === 1 ? "" : "s"}` : ""}. A gap and an overlap made up for each other.`], { set, frame: true, stray: extra, calc: calc(), lines: [9, 10] });

    const end = { set, frame: true, flaws: flaws || [], stray: extra };
    push(3, answer ? ["Kết quả: phủ khít", "Result: a perfect rectangle"] : ["Kết quả: không khít", "Result: not perfect"], answer ? ["Diện tích khớp và chỉ còn bốn góc khung. Trả về <b>True</b>.", "The areas match and only the four outer corners remain. Return <b>True</b>."] : [`${equal ? "Diện tích khớp nhưng các góc thì không." : "Diện tích đã không khớp."} Trả về <b>False</b>.`, `${equal ? "The areas match but the corners do not." : "Already the areas do not match."} Return <b>False</b>.`], end);
    push(3, ["Vì sao phải có cả hai?", "Why both checks?"], ["Diện tích khớp mà vẫn sai thì phải có chỗ trùng bù chỗ hở, và khi đó <b>luôn có góc lẻ</b> thừa ra. Phép thử thứ hai bắt được.", "If the areas match but it is still wrong, an overlap makes up for a gap, and that <b>always leaves an odd corner</b>. The second check catches it."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi mảnh chỉ thêm hay xoá bốn góc: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>. Toạ độ lớn cỡ nào cũng vậy.", "Each piece adds or removes four corners: <b>O(n)</b> time and <b>O(n)</b> memory, however large the coordinates."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay vì xét cả mặt phẳng, hãy tìm <b>vài đại lượng bất biến</b>: tổng diện tích và số lần lẻ hay chẵn ở mỗi góc.", "Instead of checking the whole plane, look for <b>a few invariants</b>: the total area and whether each corner is met an odd or even number of times."], end);
    return { rects, box, n, answer, steps };
  },

  draw(st, g, { rects }) {
    const { W } = g, side = W >= 640, list = st.toy ? PROBLEM[st.toy] : rects, [a, b, c, d] = PROBLEM.box(list), panel = side && !st.toy && st.part >= 2, wide = panel ? W * .62 : W, high = side ? 300 : 176, id = st.toy || "r";
    const u = Math.min((wide - 60) / (c - a), high / (d - b), 90), w = (c - a) * u, h = (d - b) * u, x0 = (wide - w) / 2 + 8, y0 = 18 + (high - h) / 2, X = (x) => x0 + (x - a) * u, Y = (y) => y0 + (d - y) * u, tone = ["g0", "g2", "g3", "g4"];
    const put = (key, [x1, y1, x2, y2], o) => g.box(key, (X(x1) + X(x2)) / 2, (Y(y1) + Y(y2)) / 2, (x2 - x1) * u, (y2 - y1) * u, { r: 2, ...o });
    list.forEach((r, i) => {
      const here = st.toy || i < st.placed, small = Math.min(r[2] - r[0], r[3] - r[1]) * u;
      put(id + i, r, { c: st.cur === i ? "red" : tone[i % 4], fill: here ? "tint" : "none", edge: 1.5, on: st.cur === i, dash: !here, dim: !here && .35 });
      // A later piece may lie on top: put its number where no other piece is.
      const free = [[.5, .5], [.18, .5], [.82, .5], [.5, .2], [.5, .8]].map(([p, q]) => [r[0] + (r[2] - r[0]) * p, r[1] + (r[3] - r[1]) * q]), clear = free.find(([x, y]) => !list.some((s, k) => k !== i && s[0] <= x && x <= s[2] && s[1] <= y && y <= s[3])) || free[0];
      if (!st.counts && !st.cells && !st.flaws?.length) g.text(id + "n" + i, X(clear[0]), Y(clear[1]), i + 1, { size: Math.min(26, small * .5), c: st.cur === i ? "red" : "ink", bold: st.cur === i, dim: !here && .35 });
    });
    if (st.cells) for (let x = a; x < c; x++) for (let y = b; y < d; y++) put(`cell${x},${y}`, [x, y, x + 1, y + 1], { c: "red", fill: "none", dash: true });
    if (st.frame) put("frame", [a, b, c, d], { c: "ink", fill: "none", on: true, layer: 1 });
    (st.flaws || []).forEach(([x, y, k]) => { put(`f${x},${y}`, [x, y, x + 1, y + 1], { c: "red", fill: k ? "tint" : "none", edge: 2, dash: !k, layer: 1, t: k ? ["trùng", "twice"] : ["hở", "gap"], size: Math.min(16, u * .36), ink: "red" }); });
    for (let x = a; x <= c; x++) g.text("tx" + x, X(x), y0 + h + 24, x, { size: 13 });
    for (let y = b; y <= d; y++) g.text("ty" + y, x0 - 25, Y(y), y, { size: 13 });
    // Corners: solid while they are in the set.
    const same = (p) => (q) => q[0] === p[0] && q[1] === p[1], pt = side ? 20 : 16;
    if (st.counts) {
      const count = {};
      for (const r of list) for (const p of [[r[0], r[1]], [r[0], r[3]], [r[2], r[1]], [r[2], r[3]]]) count[p] = (count[p] || 0) + 1;
      for (const k in count) { const [x, y] = k.split(",").map(Number); g.box("k" + k, X(x), Y(y), 26, 26, { t: count[k], size: 15, r: 13, c: count[k] === 1 ? "g1" : "soft", fill: "solid", layer: 2 }); }
    }
    for (const p of st.set) { const bad = st.stray?.some(same(p)), fresh = st.added?.some(same(p)); g.box("c" + p, X(p[0]), Y(p[1]), pt, pt, { r: pt / 2, c: bad ? "red" : "g1", fill: "solid", layer: 2, pop: fresh }); }
    for (const p of st.gone || []) g.box("x" + p, X(p[0]), Y(p[1]), pt, pt, { r: pt / 2, c: "red", fill: "pane", on: true, dash: true, layer: 2 });

    // The set, written out.
    const ly = panel ? 40 : 18 + high + 50, lx = panel ? wide + (W - wide) / 2 : W / 2;
    if (st.part >= 2 && !st.toy) {
      const all = [...st.set.map((p) => [p, st.stray?.some(same(p)) ? "red" : "g1"]), ...(st.gone || []).map((p) => [p, "gone"])], cw = Math.max(58, ...all.map(([p]) => String(p).length * 9 + 26)), per = Math.max(1, Math.min(panel ? 4 : 5, Math.floor((panel ? W - wide : W) / (cw + 6))));
      g.text("lt", lx, ly, st.set.length ? [`Góc trong tập: ${st.set.length}`, `Corners in the set: ${st.set.length}`] : ["Tập góc: trống", "Corner set: empty"], { size: 15, c: "g1", bold: true });
      all.forEach(([p, k], i) => {
        const row = Math.floor(i / per), len = Math.min(per, all.length - row * per), x = lx + (i % per - (len - 1) / 2) * (cw + 6), y = ly + 30 + row * 36;
        g.box("l" + p, x, y, cw, 30, { t: `(${p.join(", ")})`, size: 15, c: k === "gone" ? "red" : k, fill: k === "gone" ? "none" : "tint", dash: k === "gone", dim: k === "gone" && .6, from: [X(p[0]), Y(p[1])] });
        if (k === "gone") g.line("lx" + p, x - cw / 2 + 6, y, x + cw / 2 - 6, y, { c: "red", w: 2, layer: 2 });
      });
    }
    g.text("floor", 0, 18 + high + 24, "");
  },
};
