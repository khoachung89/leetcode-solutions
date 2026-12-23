const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 381, Insert Delete GetRandom O(1) with duplicates allowed. Copies sit in an array while a map keeps the set of positions of each value; on removal the last copy glides into the hole. Viewers play, pause, step or scrub, switch language, change speed and try random operations.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["+", 4], ["+", 7], ["+", 4], ["+", 2], ["-", 4], ["?"], ["+", 7], ["-", 7], ["-", 9], ["?"]] },
    twice: { name: ["Thêm rồi xoá hết", "Add, then remove all"], input: [["+", 5], ["+", 5], ["-", 5], ["-", 5], ["-", 5], ["+", 5], ["?"]] },
    last: { name: ["Xoá đúng ô cuối", "Removing the last slot"], input: [["+", 1], ["+", 2], ["+", 3], ["-", 3], ["+", 1], ["-", 1], ["?"]] },
  },
  // Tests use [ops, args]; the scene uses short operations. Random answers cannot be compared, so only insert and remove are.
  input: ([ops, args]) => ops.slice(1).map((op, i) => op === "insert" ? ["+", args[i + 1][0]] : op === "remove" ? ["-", args[i + 1][0]] : ["?"]),
  expected: (c) => c.output.filter((_, i) => c.ops[i] === "insert" || c.ops[i] === "remove"),
  random() {
    const pick = () => 1 + Math.floor(Math.random() * 3), list = [["+", pick()], ["+", pick()], ["+", pick()]];
    let size = 3;
    const count = {};
    for (const [, v] of list) count[v] = (count[v] || 0) + 1;
    while (list.length < 10) {
      const x = Math.random(), v = pick();
      if (x < .4) { list.push(["+", v]); count[v] = (count[v] || 0) + 1; size++; } else if (x < .8) { list.push(["-", v]); if (count[v]) { count[v]--; size--; } } else if (size && list[list.length - 1][0] !== "?") list.push(["?"]);
    }
    return list;
  },
  code: [
    "def insert(self, val):",
    "    is_new = not self.pos[val]",
    "    self.pos[val].add(len(self.vals)); self.vals.append(val)",
    "    return is_new",
    "def remove(self, val):",
    "    if not self.pos[val]: return False",
    ["    i = self.pos[val].pop()              # bản nào cũng được", "    i = self.pos[val].pop()              # any copy will do"],
    "    last_i = len(self.vals) - 1; last = self.vals[last_i]",
    "    self.vals[i] = last; self.pos[last].add(i)",
    "    self.pos[last].discard(last_i); self.vals.pop()",
    "    return True",
    "def getRandom(self):",
    "    return random.choice(self.vals)",
  ],

  record(ops) {
    const steps = [], answer = [], bag = new Map(), order = [];
    let els = [], ids = 0, dice = 5;
    // Array slots, and for each value the set of slots that hold it.
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, op: -1, els: els.map((x) => ({ ...x })), rows: order.filter((v) => els.some((x) => x.v === v)), ...extra });
    const shares = (list) => order.filter((v) => list.includes(v)).map((v) => [v, list.filter((x) => x === v).length]);

    // The fullest moment of this run, used for the first two parts.
    let peak = [], now = [];
    for (const [op, v] of ops) { if (op === "+") now.push(v); else if (op === "-" && now.includes(v)) now.splice(now.indexOf(v), 1); if (now.length > peak.length) peak = [...now]; }
    if (peak.length < 2) peak = [1, 1, 2];
    const demo = peak.map((v, i) => ({ id: "d" + i, v })), kinds = [...new Set(peak)], most = kinds.map((v) => [v, peak.filter((x) => x === v).length]).sort((a, b) => b[1] - a[1])[0], N = peak.length;

    push(0, ["Một túi số, cho phép trùng nhau", "A bag of numbers, copies allowed"], ["<b>+4</b> thêm số 4, <b>−4</b> lấy ra một số 4, <b>?</b> bốc ngẫu nhiên một số. Hàng trên là các thao tác của ví dụ này.", "<b>+4</b> puts in a 4, <b>−4</b> takes one 4 out, <b>?</b> draws a random number. The top row lists the operations of this example."], { stream: true });
    push(0, ["Bốc phải công bằng cho từng bản", "Every copy gets the same chance"], [`Khi túi có ${N} số thì mỗi bản có cơ hội 1/${N}. Số ${most[0]} có ${most[1]} bản nên phải được bốc với xác suất <b>${most[1]}/${N}</b>.`, `With ${N} numbers in the bag, each copy has a chance of 1/${N}. The number ${most[0]} has ${most[1]} cop${most[1] === 1 ? "y" : "ies"}, so it must come up with chance <b>${most[1]}/${N}</b>.`], { els: demo, rows: [], light: most[0] });
    push(0, ["Mọi thao tác đều phải O(1)", "Every operation must be O(1)"], ["Thêm, xoá, bốc: trung bình đều phải tốn thời gian <b>không đổi</b>, dù túi có bao nhiêu số.", "Adding, removing, drawing: each must take <b>constant time</b> on average, however full the bag is."], { stream: true });

    push(1, ["Chỉ dùng một mảng: xoá chậm", "Just an array: removing is slow"], [`Bốc thì dễ. Nhưng xoá số ở ô 0 phải <b>dồn ${N - 1} số</b> phía sau lên một ô, và muốn tìm một số cũng phải dò từng ô.`, `Drawing is easy. But removing slot 0 <b>shifts the ${N - 1} number${N === 2 ? "" : "s"}</b> after it, and finding a number means checking slot by slot.`], { els: demo, rows: [], shift: true });
    push(1, ["Chỉ đếm số bản: bốc sai", "Just counting copies: unfair draws"], kinds.length > 1 && most[1] > 1 ? [`Nếu bốc trong ${kinds.length} giá trị khác nhau, số ${most[0]} có cơ hội 1/${kinds.length} thay vì ${most[1]}/${N}. Bốc đúng thì phải cộng dồn các số đếm, <b>không còn O(1)</b>.`, `Drawing among the ${kinds.length} different values gives ${most[0]} a chance of 1/${kinds.length} instead of ${most[1]}/${N}. A fair draw has to add up the counts, <b>no longer O(1)</b>.`] : ["Bốc trong các giá trị khác nhau sẽ sai khi có số trùng. Với 1, 1, 2 thì số 1 phải ra <b>2/3</b>, chứ không phải 1/2.", "Drawing among the different values is wrong once there are copies. With 1, 1, 2 the number 1 must come up <b>2/3</b> of the time, not 1/2."], { els: demo, rows: [], light: most[0], counts: true });

    push(2, ["Mảng để bốc, bảng để tìm", "An array to draw, a map to find"], ["<b>vals</b> chứa mọi bản, mỗi bản một ô. <b>pos</b> ghi mỗi giá trị đang nằm ở những ô nào. Vì có bản trùng, nó phải giữ <b>cả một tập vị trí</b>.", "<b>vals</b> holds every copy, one per slot. <b>pos</b> tells which slots hold each value. With copies allowed, it must keep <b>a whole set of slots</b>."], { els: demo, rows: kinds, intro: true });
    push(2, ["Xoá: lấy bản cuối lấp chỗ trống", "Remove: fill the hole with the last"], ["Thứ tự trong túi không quan trọng. Nên khi xoá, chỉ cần <b>đưa số ở ô cuối vào chỗ trống</b> rồi bỏ ô cuối: không ai phải dồn.", "The order inside the bag does not matter. So when removing, just <b>move the last number into the hole</b> and drop the last slot: nobody has to shift."], { els: demo, rows: kinds, hole: true, intro: true });

    ops.forEach(([op, v], k) => {
      const slots = els.flatMap((x, i) => x.v === v ? [i] : []);
      if (op === "+") {
        const fresh = !slots.length;
        els.push({ id: ids++, v }); if (!order.includes(v)) order.push(v);
        bag.set(v, (bag.get(v) || 0) + 1); answer.push(fresh);
        push(2, [`insert(${v}) trả về ${fresh ? "True" : "False"}`, `insert(${v}) returns ${fresh ? "True" : "False"}`], fresh ? [`Đặt ${v} vào ô cuối, là ô ${els.length - 1}, và ghi ${els.length - 1} vào tập của ${v}. Trước đó <b>chưa có</b> ${v} nào.`, `Put ${v} in the last slot, slot ${els.length - 1}, and write ${els.length - 1} into the set of ${v}. There was <b>no ${v}</b> before.`] : [`Thêm một bản nữa của ${v} vào ô ${els.length - 1}. Tập của ${v} nay có <b>${slots.length + 1} vị trí</b>.`, `One more copy of ${v} goes into slot ${els.length - 1}. The set of ${v} now has <b>${slots.length + 1} slots</b>.`], { op: k, hot: els.length - 1, lines: [0, 1, 2, 3] });
      } else if (op === "-") {
        if (!slots.length) {
          answer.push(false);
          push(2, [`remove(${v}) trả về False`, `remove(${v}) returns False`], [`pos không có ${v}, nên không có gì để xoá. Biết ngay mà <b>không cần dò</b> mảng.`, `pos has no ${v}, so there is nothing to remove. We know at once, <b>without searching</b> the array.`], { op: k, lines: [4, 5] });
          return;
        }
        const i = slots[0], L = els.length - 1, last = els[L];
        answer.push(true); bag.set(v, bag.get(v) - 1);
        push(2, [`remove(${v}): bản ở ô ${i}`, `remove(${v}): the copy in slot ${i}`], i === L ? [`Tra pos: ${v} ở ô ${i}, cũng <b>chính là ô cuối</b>. Không có gì phải chuyển.`, `pos says ${v} is in slot ${i}, which <b>is the last slot</b>. Nothing has to move.`] : [`Tra pos: ${v} ở ${slots.length > 1 ? `các ô ${slots.join(", ")}; bản nào cũng được, lấy ô ${i}` : `ô ${i}`}. Ô cuối là ô ${L}, đang chứa <b>${last.v}</b>.`, `pos says ${v} is in ${slots.length > 1 ? `slots ${slots.join(", ")}; any copy will do, take slot ${i}` : `slot ${i}`}. The last slot is ${L}, holding <b>${last.v}</b>.`], { op: k, gone: i, tail: L, lines: [4, 5, 6, 7] });
        els[i] = last; els.pop();
        const empty = !els.some((x) => x.v === v);
        push(2, i === L ? [`Bỏ ô ${L}`, `Drop slot ${L}`] : [`${last.v} từ ô ${L} vào ô ${i}`, `${last.v} moves from slot ${L} to ${i}`], [0, 1].map((l) => (i === L ? [`Xoá ô cuối và bỏ ${L} khỏi tập của ${v}.`, `Remove the last slot and take ${L} out of the set of ${v}.`] : last.v === v ? [`Số chuyển vào cũng là ${v}, nên tập của ${v} chỉ việc thay ${L} bằng ${i}. <b>Không cần trường hợp riêng</b>.`, `The number moving in is also a ${v}, so its set simply swaps ${L} for ${i}. <b>No special case</b> needed.`] : [`Trong pos, tập của ${last.v} đổi ${L} thành <b>${i}</b>. Rồi bỏ ô cuối. Chỉ vài thao tác, không dồn ai.`, `In pos, the set of ${last.v} changes ${L} to <b>${i}</b>. Then the last slot goes. A few operations, no shifting.`])[l] + (empty ? [` ${v} đã hết nên xoá luôn dòng của nó.`, ` No ${v} is left, so its row goes too.`][l] : "")), { op: k, hot: i === L ? undefined : i, lines: [8, 9, 10] });
      } else {
        dice = (dice * 31 + 7 + k) % 97;
        const i = dice % els.length, x = els[i].v, list = els.map((e) => e.v);
        push(2, [`getRandom() bốc ô ${i}: số ${x}`, `getRandom() draws slot ${i}: ${x}`], [`Chọn đều một trong ${els.length} ô. Số nào nhiều bản thì chiếm nhiều ô, nên <b>tự nhiên đúng tỉ lệ</b>.`, `Pick one of the ${els.length} slot${els.length === 1 ? "" : "s"} evenly. A value with more copies fills more slots, so the <b>odds come out right</b> by themselves.`], { op: k, drawn: i, lines: [11, 12], calc: shares(list).map(([a, b]) => ({ c: "g" + order.indexOf(a) % 5, t: [`số ${a}: <strong>${b}/${els.length}</strong>`, `value ${a}: <strong>${b}/${els.length}</strong>`] })) });
      }
      // Check the bookkeeping against a plain count of every value.
      for (const [x, c] of bag) if (els.filter((e) => e.v === x).length !== c) throw new Error("recorded run differs from a plain count");
    });
    push(3, ["Xong", "Done"], [`Túi còn ${els.length} số. pos luôn khớp với vals: mỗi ô có <b>đúng một</b> chỗ ghi trong pos.`, `The bag holds ${els.length} number${els.length === 1 ? "" : "s"}. pos always matches vals: each slot is written down in pos <b>exactly once</b>.`], { op: ops.length });
    push(3, ["Chi phí", "Cost"], ["Mỗi thao tác chỉ chạm vài ô và vài mục trong bảng băm: trung bình <b>O(1)</b>. Bộ nhớ <b>O(n)</b>: mỗi bản một ô và một vị trí.", "Each operation touches a few slots and hash entries: <b>O(1)</b> on average. Memory is <b>O(n)</b>: one slot and one position per copy."], { op: ops.length });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thứ tự không quan trọng, hãy xoá bằng cách <b>đổi với phần tử cuối</b>. Ghép mảng với bảng băm để vừa bốc nhanh vừa tìm nhanh.", "When order does not matter, delete by <b>swapping with the last item</b>. Pair an array with a hash map to draw fast and find fast."], { op: ops.length });
    const every = [...new Set([...peak, ...order])];
    return { ops, answer, steps, every, room: Math.max(peak.length, 3) };
  },

  draw(st, g, { ops, every, room }) {
    const { W } = g, side = W >= 640, tone = (v) => "g" + every.indexOf(v) % 5;
    // The operations.
    const ow = Math.min(52, (W - 2) / Math.max(ops.length, 6)), ox = (k) => W / 2 + (k - (ops.length - 1) / 2) * ow;
    ops.forEach(([op, v], k) => {
      const now = k === st.op;
      g.box("o" + k, ox(k), 16, ow - 4, 28, { t: op === "?" ? "?" : (op === "+" ? "+" : "−") + v, size: 16, c: now ? "red" : "line", fill: now ? "solid" : "pane", dim: st.op > k && .4 });
    });
    const both = side && st.part >= 2, half = both ? W * .54 : W, c = Math.min(side ? 78 : 48, ((side ? W * .54 : W) - 56) / room), x0 = (half - 46 - c * room) / 2 + 46, X = (i) => x0 + (i + .5) * c, y = side ? 122 : 94;
    g.text("vl", x0 - 8, y, "vals", { a: "end", size: 16, bold: true, c: "ink" });
    for (let i = 0; i < room; i++) {
      const used = i < st.els.length;
      g.box("s" + i, X(i), y, c - 4, c - 4, { fill: "none", dash: true, dim: !used && .6, layer: 0 });
      g.text("i" + i, X(i), y - c / 2 - 12, i, { size: 13, dim: !used && .6 });
    }
    st.els.forEach(({ id, v }, i) => {
      const gone = st.gone === i || (st.hole || st.shift) && i === 0, hot = st.hot === i || st.drawn === i || gone;
      g.box("e" + id, X(i), y, c - 6, c - 6, { t: v, size: c * .44, c: hot ? "red" : tone(v), fill: "tint", on: hot || st.light === v, dim: (st.light !== undefined && st.light !== v || (st.hole || st.shift) && i === 0) && .4, pop: st.drawn === i, from: st.op >= 0 ? [ox(st.op), 16] : undefined });
      if (st.shift && i) g.line("sh" + i, X(i) - 4, y + c / 2 + 8, X(i - 1) + 4, y + c / 2 + 8, { c: "red", arrow: true, bend: -5 });
    });
    const yb = y + c / 2 + 16;
    if (st.gone !== undefined) {
      if (st.tail === st.gone) g.text("tg", Math.min(W - 60, X(st.gone)), yb, ["xoá, cũng là ô cuối", "remove, also the last"], { c: "red", bold: true, size: 14 });
      else {
        g.text("tg", X(st.gone), yb, ["xoá", "remove"], { c: "red", bold: true, size: 14 });
        g.text("tt", X(st.tail), yb, ["cuối", "last"], { c: "ink", bold: true, size: 14 });
      }
    }
    if (st.hole) {
      const L = st.els.length - 1;
      g.line("mv", X(L), y + c / 2 + 2, X(0), y + c / 2 + 2, { c: "red", arrow: true, bend: 13, w: 3 });
    }
    if (st.drawn !== undefined) g.text("dr", X(st.drawn), yb, ["bốc", "drawn"], { c: "red", bold: true, size: 14 });
    if (st.counts) {
      const kinds = [...new Set(st.els.map((e) => e.v))];
      kinds.forEach((v, k) => { const cx = half / 2 + (k - (kinds.length - 1) / 2) * 92; g.box("cv" + v, cx - 18, y + c / 2 + 48, 34, 34, { t: v, size: 17, c: tone(v), fill: "tint" }); g.text("cc" + v, cx + 4, y + c / 2 + 48, "× " + st.els.filter((e) => e.v === v).length, { a: "start", size: 16, c: "ink", bold: true }); });
    }

    // The map: one row per value, with the set of its slots.
    const h = side ? 50 : 40, mx = side ? W * .6 : Math.max(8, (W - 90 - room * 34) / 2), my = side ? 108 : y + c / 2 + 80, cw = side ? 42 : 34;
    if (st.part >= 2) {
      g.text("pl", mx, my - 34, st.rows.length ? ["pos: giá trị → các ô chứa nó", "pos: value → the slots holding it"] : ["pos: đang trống", "pos: empty"], { a: "start", size: 14, c: "soft" });
      st.rows.forEach((v, r) => {
        const ry = my + r * h;
        g.box("r" + v, mx + 20, ry, 36, 32, { t: v, size: 18, c: tone(v), fill: "tint", bold: true });
        g.line("ra" + v, mx + 44, ry, mx + 64, ry, { arrow: true, c: "soft" });
        let q = 0;
        st.els.forEach((e, i) => {
          if (e.v !== v) return;
          const hot = st.hot === i || st.gone === i || st.drawn === i;
          g.box("p" + e.id, mx + 72 + (q++ + .5) * cw, ry, cw - 6, 28, { t: i, size: 16, r: 14, c: hot ? "red" : "line", on: hot, fill: hot ? "tint" : "pane" });
        });
      });
    }
    g.text("floor", 0, side ? Math.max(y + 90, my + (Math.min(every.length, 4) - 1) * h + 20) : my + 20, "");
  },
};
