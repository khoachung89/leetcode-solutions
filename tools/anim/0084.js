const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 84, Largest Rectangle in Histogram. Bars wait on an increasing stack, and each one is popped by the first shorter bar, which fixes the widest rectangle of that height. Viewers play, pause, step or scrub, switch language, change speed and try random bars. It reads like a monotonic stack visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 5, 6, 2, 3]] },
    equal: { name: ["Có cột bằng nhau", "Equal bars"], input: [[4, 2, 4, 4, 3]] },
    rise: { name: ["Bậc thang", "A staircase"], input: [[1, 2, 3, 4, 5]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 7))]; },
  code: [
    "stack = []; best = 0",
    "for i in range(n + 1):",
    ["    # cột tưởng tượng cao 0 ở cuối", "    # an imaginary bar of height 0 at the end"],
    "    h = heights[i] if i < n else 0",
    "    while stack and heights[stack[-1]] >= h:",
    "        height = heights[stack.pop()]",
    "        left = stack[-1] if stack else -1",
    "        best = max(best, height * (i - left - 1))",
    "    stack.append(i)",
    "return best",
  ],

  record([h]) {
    const n = h.length, steps = [], stack = [];
    let best = 0, top = null;
    // Plain scan both ways from every bar: checks the recorded run and gives the numbers of the trap.
    let peeks = 0;
    const wide = h.map((v, i) => {
      let a = i, b = i;
      while (a > 0 && h[a - 1] >= v) { a--; peeks++; }
      while (b < n - 1 && h[b + 1] >= v) { b++; peeks++; }
      peeks += (a > 0) + (b < n - 1);
      return { a, b, v, area: v * (b - a + 1) };
    });
    const goal = wide.reduce((x, y) => y.area > x.area ? y : x), many = (x, w) => `${x} ${w}${x === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: part === 2 ? [...stack] : [], best: part === 2 ? top && { ...top } : null, calc: part === 2 ? [{ c: "g2", t: [`lớn nhất tới giờ <strong>${best}</strong>`, `largest so far <strong>${best}</strong>`] }] : undefined, ...extra });

    push(0, ["Hình chữ nhật lớn nhất trong các cột", "Largest rectangle inside the bars"], [`${n} cột, mỗi cột rộng 1. Tìm hình chữ nhật lớn nhất nằm <b>trọn trong các cột</b>.`, `${many(n, "bar")}, each 1 wide. Find the largest rectangle lying <b>entirely inside the bars</b>.`]);
    push(0, goal.area ? [`Ở đây lớn nhất là ${goal.area}`, `Here the largest is ${goal.area}`] : ["Ở đây diện tích là 0", "Here the area is 0"], goal.area ? [`Cao ${goal.v}, rộng ${goal.b - goal.a + 1}: diện tích <b>${goal.area}</b>. Hình chữ nhật cao tối đa bằng cột <b>thấp nhất</b> mà nó đi qua.`, `Height ${goal.v}, width ${goal.b - goal.a + 1}: area <b>${goal.area}</b>. A rectangle can be no taller than the <b>shortest</b> bar it crosses.`] : ["Mọi cột đều cao 0 nên không có hình nào.", "Every bar has height 0, so there is no rectangle."], goal.area ? { rect: goal } : {});

    const at = wide.indexOf(goal);
    push(1, ["Lấy một cột làm chiều cao", "Let one bar set the height"], [`Xét cột ${at}, cao ${goal.v}. Kéo sang hai bên tới khi gặp cột <b>thấp hơn</b>. Làm vậy cho mọi cột thì chắc chắn gặp hình lớn nhất.`, `Take bar ${at}, height ${goal.v}. Stretch both ways until a <b>shorter</b> bar. Do this for every bar and the largest one must appear.`], { rect: goal, at, walls: [goal.a - 1, goal.b + 1] });
    push(1, ["Quét lại nhiều lần thì chậm", "Scanning again and again is slow"], [`Cột nào cũng tự nhìn hai bên: ở đây <b>${peeks}</b> lần nhìn cho ${n} cột. Với 100.000 cột bằng nhau là gần <b>10 tỷ</b> lần, O(n²).`, `Each bar looks both ways on its own: here <b>${many(peeks, "look")}</b> for ${many(n, "bar")}. With 100,000 equal bars it is almost <b>10 billion</b>, O(n²).`], { spans: wide });

    push(2, ["Cho các cột chờ trong ngăn xếp", "Let bars wait on a stack"], ["Cột chưa gặp cột thấp hơn bên phải thì <b>còn kéo dài được</b>, cứ để nó chờ. Các cột đang chờ luôn <b>cao dần</b>.", "A bar that has met nothing shorter on its right <b>can still stretch</b>, so let it wait. The waiting bars always <b>get taller</b> going right."], { lines: [0] });
    for (let i = 0; i <= n; i++) {
      const v = i < n ? h[i] : 0;
      let pops = 0;
      if (i === n) push(2, ["Hết cột: thêm cột cao 0", "End: add a bar of height 0"], [`Còn ${stack.length} cột đang chờ. Một cột tưởng tượng cao 0 ở cuối sẽ <b>chặn tất cả</b>.`, `${many(stack.length, "bar")} still wait${stack.length === 1 ? "s" : ""}. An imaginary bar of height 0 at the end <b>stops them all</b>.`], { i, lines: [1, 2, 3] });
      while (stack.length && h[stack.at(-1)] >= v) {
        const p = stack.pop(), left = stack.length ? stack.at(-1) : -1, w = i - left - 1, area = h[p] * w, better = area > best, same = h[p] === v;
        const rect = { a: left + 1, b: i - 1, v: h[p], area };
        if (better) { best = area; top = rect; }
        pops++;
        const L = left < 0 ? ["không có cột nào bên dưới, kéo tới đầu", "nothing is below it, so it reaches the start"] : [`cột chờ ngay dưới là ${left}, thấp hơn`, `the bar waiting below is ${left}, shorter`];
        push(2, [`Lấy cột ${p} ra: ${h[p]} × ${w} = ${area}`, `Pop bar ${p}: ${h[p]} × ${w} = ${area}`], same && h[p] ? [`Cột ${i} cao bằng nó nên cũng lấy ra. Diện tích này có thể còn thiếu, nhưng <b>cột ${i} cùng chiều cao</b> sẽ thay nó đi tiếp.`, `Bar ${i} is just as tall, so pop anyway. This area may fall short, but <b>bar ${i} of the same height</b> carries on for it.`]
          : [`Bên phải: ${i === n ? `cột 0 tưởng tượng (vị trí ${n})` : `cột ${i}`} chặn. Bên trái: ${L[0]}. Rộng ${i} − ${left < 0 ? "(−1)" : left} − 1 = <b>${w}</b>.${better ? " Kỷ lục mới!" : ""}`, `On the right, ${i === n ? `the imaginary bar (position ${n})` : `bar ${i}`} stops it. On the left, ${L[1]}. Width ${i} − ${left < 0 ? "(−1)" : left} − 1 = <b>${w}</b>.${better ? " A new record!" : ""}`], { i, rect, pop: p, walls: [left, i], lines: [4, 5, 6, 7] });
      }
      if (i === n) break;
      stack.push(i);
      const below = stack.at(-2);
      push(2, [`Cột ${i} cao ${v}: vào chờ`, `Bar ${i}, height ${v}: wait`], pops ? [below === undefined ? `Không còn cột nào chờ. Cột ${i} vào ngăn xếp, nó thấp nhất từ đầu tới giờ.` : `Đỉnh ngăn xếp giờ là cột ${below}, cao ${h[below]} &lt; ${v}. Hết cột phải lấy ra, cột ${i} vào chờ.`, below === undefined ? `Nothing waits any more. Bar ${i} goes on the stack, as the lowest so far.` : `The top is now bar ${below}, height ${h[below]} &lt; ${v}. No more pops, so bar ${i} goes on the stack.`]
        : below === undefined ? ["Ngăn xếp đang rỗng. Chưa biết cột này kéo được tới đâu, nên để nó chờ.", "The stack is empty. We do not know yet how far this bar can stretch, so it waits."] : [`${v} > ${h[below]}, không cột nào đang chờ bị chặn. Cột ${i} vào chờ, và biên trái của nó đã rõ: <b>cột ${below}</b>.`, `${v} > ${h[below]}, so no waiting bar is stopped. Bar ${i} waits too, and its left limit is already known: <b>bar ${below}</b>.`], { i, pushed: i, lines: [1, 3, 4, 8] });
    }
    if (best !== goal.area) throw new Error("recorded run differs from scanning every bar");
    const look = best ? { rect: top, done: true } : {};
    push(3, [`Kết quả: ${best}`, `Result: ${best}`], best ? [`Hình lớn nhất cao ${top.v}, trải từ cột ${top.a} tới cột ${top.b}.`, `The largest is ${top.v} tall and runs from bar ${top.a} to bar ${top.b}.`] : ["Mọi cột đều cao 0.", "Every bar has height 0."], { ...look, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cột vào ngăn xếp <b>một lần</b> và ra <b>một lần</b>: thời gian <b>O(n)</b>. Ngăn xếp tốn O(n) bộ nhớ.", "Each bar goes on the stack <b>once</b> and comes off <b>once</b>: <b>O(n)</b> time. The stack takes O(n) memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần tìm phần tử <b>nhỏ hơn gần nhất</b> ở hai bên: dùng ngăn xếp tăng dần. Lúc lấy ra, cột mới là biên phải, cột nằm dưới là biên trái.", "To find the <b>nearest smaller</b> item on both sides, use an increasing stack. At a pop, the new bar is the right limit and the one below is the left."], look);
    return { h, n, answer: best, steps };
  },

  draw(st, g, { h, n }) {
    const { W } = g, side = W >= 640, cols = n + 1, cw = Math.min(side ? 84 : 52, (W - 8) / cols), high = Math.max(...h, 1), full = side ? 230 : 180, unit = Math.min(44, full / high), base = 30 + high * unit, x0 = (W - cw * (st.i === undefined ? n : cols)) / 2, X = (i) => x0 + (i + .5) * cw;
    // The frame never jumps: the extra column at the end is always part of the picture while the algorithm runs.
    const off = (W - cw * cols) / 2 + (st.part === 2 ? 0 : cw / 2) - x0, x = (i) => X(i) + off;
    g.line("ground", x(0) - cw / 2, base + 1, x(st.part === 2 ? n : n - 1) + cw / 2, base + 1, { c: "ink", w: 2 });
    const r = st.rect, inRect = (i) => r && i >= r.a && i <= r.b;
    h.forEach((v, i) => {
      const wait = st.stack.includes(i), cur = st.i === i, pop = st.pop === i || st.at === i, wall = st.walls?.includes(i), c = cur ? "red" : pop ? "g0" : wall ? "red" : wait ? "g1" : "soft";
      g.box("b" + i, x(i), base - v * unit / 2, cw - 4, v * unit, { r: 3, c, fill: wait || cur || pop ? "tint" : inRect(i) ? "none" : "pane", on: cur || pop || wait || wall, edge: v ? 1 : 0, dash: !!wall && !cur && !wait, dim: st.part === 2 && !wait && !cur && !inRect(i) && .45 });
      g.text("h" + i, x(i), base - v * unit - 12, String(v), { size: 15, c: cur ? "red" : "ink", bold: true });
      g.text("i" + i, x(i), base + 14, String(i), { size: 14, c: cur ? "red" : "soft", bold: cur });
    });
    if (st.i === n) { g.line("z", x(n) - cw / 2 + 4, base - 1, x(n) + cw / 2 - 4, base - 1, { c: "red", w: 5, layer: 2 }); g.text("zh", x(n), base - 14, "0", { size: 15, c: "red", bold: true }); }
    if (st.part === 2 && st.i !== undefined) g.tag("ip", x(st.i), base + 23, base + 40, "i");
    if (r && r.area) {
      const mid = (x(r.a) + x(r.b)) / 2, hh = r.v * unit;
      g.box("rect", mid, base - hh / 2, (r.b - r.a + 1) * cw - 2, hh, { c: st.part === 2 ? "g0" : "g2", fill: "tint", on: true, r: 2, layer: 0 });
      g.box("edge", mid, base - hh / 2, (r.b - r.a + 1) * cw - 2, hh, { c: st.part === 2 ? "g0" : "g2", fill: "none", on: true, r: 2, layer: 2 });
      const wide = (r.b - r.a + 1) * cw > 74, words = wide ? `${r.v}×${r.b - r.a + 1} = ${r.area}` : String(r.area);
      g.box("rb", mid, base - hh / 2, words.length * 9 + 10, 24, { t: words, size: 16, c: st.part === 2 ? "g0" : "g2", fill: "solid", layer: 2, r: 5 });
    }
    if (st.best && !(r && r.a === st.best.a && r.b === st.best.b && r.v === st.best.v)) {
      const b = st.best;
      g.box("best", (x(b.a) + x(b.b)) / 2, base - b.v * unit / 2, (b.b - b.a + 1) * cw - 8, b.v * unit - 4, { c: "g2", fill: "none", on: true, dash: true, r: 2, layer: 2 });
    }
    // Trap: how far every bar has to look.
    if (st.spans) st.spans.forEach(({ a, b }, i) => {
      const y = base + 34 + i * Math.min(16, 130 / n);
      g.line("sp" + i, x(a) - cw / 2 + 6, y, x(b) + cw / 2 - 6, y, { c: "g1", w: 4 });
      g.box("sd" + i, x(i), y, 11, 11, { c: "g1", fill: "solid", r: 6 });
    });
    // The stack, bottom on the left.
    if (st.part === 2) {
      const sy = base + (side ? 84 : 100), slot = Math.min(side ? 78 : 58, (W - (side ? 130 : 16)) / Math.max(n, 5)), sx = side ? (W - slot * Math.max(n, 5) + 110) / 2 : 8;
      g.text("sn", side ? sx - 12 : sx, side ? sy : sy - 33, side ? ["ngăn xếp", "stack"] : ["ngăn xếp (đáy bên trái)", "stack (bottom on the left)"], { a: side ? "end" : "start", size: 15, c: "g1", bold: true });
      g.box("sf", sx + slot * Math.max(n, 5) / 2, sy + 4, slot * Math.max(n, 5) + 2, 46, { c: "line", fill: "none", layer: 0 });
      st.stack.forEach((k, q) => {
        g.box("s" + k, sx + (q + .5) * slot, sy + 4, slot - 6, 36, { t: slot > 50 ? [`cột ${k}`, `bar ${k}`] : String(k), size: 15, c: "g1", fill: "tint", on: st.pushed === k, pop: st.pushed === k, from: [x(k), base] });
      });
      if (!st.stack.length) g.text("se", sx + slot * Math.max(n, 5) / 2, sy + 4, ["rỗng", "empty"], { size: 15 });
    }
    g.text("floor", 0, base + (side ? 104 : 121), "");
  },
};
