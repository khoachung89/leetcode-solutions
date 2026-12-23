const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 352, Data Stream as Disjoint Intervals. Numbers drop onto a number line one at a time, and each one is covered, extends a neighbour, joins two intervals or starts a new one. Viewers play, pause, step or scrub, switch language, change speed and try random streams.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1, 7, 3, 2, "get", 6, 8, 3, "get", 10, 5, 4, "get"] },
    down: { name: ["Đi lùi dần", "Counting down"], input: [9, 8, 7, 5, 4, "get", 6, "get"] },
    apart: { name: ["Rời rạc rồi nối lại", "Apart, then joined"], input: [2, 6, 4, 0, "get", 3, 5, 1, "get"] },
  },
  // Tests use [ops, args]; the scene reads one list where "get" stands for getIntervals().
  input: ([ops, args]) => ops.slice(1).map((op, i) => op === "addNum" ? args[i + 1][0] : "get"),
  expected: (c) => c.output.filter((_, i) => c.ops[i] === "getIntervals"),
  random() {
    const pick = () => Math.floor(Math.random() * 10), list = Array.from({ length: 9 }, pick);
    return [...list.slice(0, 5), "get", ...list.slice(5), "get"];
  },
  code: [
    "def addNum(self, value):",
    ["    i = bisect_right(starts, value)   # R: đoạn đầu tiên bắt đầu sau value", "    i = bisect_right(starts, value)   # R: first interval starting after value"],
    ["    left = i - 1                      # L: đoạn ngay trước R", "    left = i - 1                      # L: the interval just before R"],
    "    if left >= 0 and ends[left] >= value: return",
    "    join_left = left >= 0 and ends[left] == value - 1",
    "    join_right = i < len(starts) and starts[i] == value + 1",
    "    if join_left and join_right:",
    "        ends[left] = ends[i]; del starts[i], ends[i]",
    "    elif join_left: ends[left] = value",
    "    elif join_right: starts[i] = value",
    "    else: starts.insert(i, value); ends.insert(i, value)",
    "def getIntervals(self):",
    "    return [[s, e] for s, e in zip(starts, ends)]",
  ],

  record(ops) {
    const steps = [], out = [], nums = ops.filter((x) => x !== "get"), seen = new Set(), S = (x) => `[${x.s}, ${x.e}]`;
    const ranges = (values) => { const list = []; for (const v of [...new Set(values)].sort((a, b) => a - b)) { const last = list[list.length - 1]; if (last && last.e === v - 1) last.e = v; else list.push({ s: v, e: v }); } return list; };
    let list = [], ids = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, op: -1, list: list.map((x) => ({ ...x })), seen: [...seen], ...extra });
    const whole = ranges(nums).map((x, id) => ({ ...x, id })), few = whole.length;

    push(0, ["Các số đến lần lượt", "Numbers arrive one by one"], [`Dòng dữ liệu có ${nums.length} lần thêm số. Bất cứ lúc nào cũng có thể bị hỏi (<b>get</b>): “các số đã thấy gồm những đoạn nào?”`, `The stream adds a number ${nums.length} time${nums.length === 1 ? "" : "s"}. At any moment we may be asked (<b>get</b>): “which ranges do the numbers so far form?”`], { ops: true });
    push(0, ["Số liền nhau gộp thành đoạn", "Consecutive numbers form a range"], nums.length ? [`Khi đã nhận hết, các số trên tia số tạo thành <b>${few} đoạn</b> rời nhau. Mỗi đoạn chỉ cần ghi [đầu, cuối].`, `Once everything has arrived, the numbers form <b>${few} separate range${few === 1 ? "" : "s"}</b>. Each one is written as just [start, end].`] : ["Chưa có số nào thì câu trả lời là danh sách rỗng.", "With no numbers yet, the answer is an empty list."], { list: whole, seen: nums, ids: true });

    push(1, ["Lưu hết rồi mới sắp xếp?", "Store everything, sort when asked?"], [`Phải giữ mọi số, và <b>mỗi lần hỏi lại sắp xếp từ đầu</b>. Ở đây là ${nums.length} số cho ${few} đoạn; với 30000 số thì mỗi câu hỏi đều nặng.`, `That keeps every number and <b>sorts again at every question</b>. Here it is ${nums.length} number${nums.length === 1 ? "" : "s"} for ${few} range${few === 1 ? "" : "s"}; with 30000 numbers each question is heavy.`], { list: [], seen: nums, pile: nums });
    push(1, ["Chỉ nối với đoạn bên trái cũng sai", "Joining only on the left is wrong"], ["Có [1, 2] và [4, 5], thêm 3. Nếu chỉ kéo dài bên trái thì được [1, 3] và [4, 5]: hai đoạn <b>chạm nhau mà chưa gộp</b>.", "Take [1, 2] and [4, 5], then add 3. Extending only the left one gives [1, 3] and [4, 5]: they <b>touch but were not merged</b>."], { list: [{ id: "a", s: 1, e: 3 }, { id: "b", s: 4, e: 5 }], seen: [1, 2, 3, 4, 5], wrong: 3.5 });

    push(2, ["Giữ sẵn đáp án, luôn đúng", "Keep the answer ready at all times"], ["Lưu chính <b>danh sách các đoạn</b>, sắp theo điểm đầu. Số mới v chỉ có thể đụng tới hai đoạn: <b>L</b> ngay bên trái và <b>R</b> ngay bên phải.", "Store the <b>list of ranges</b> itself, sorted by start. A new number v can only affect two of them: <b>L</b> just to its left and <b>R</b> just to its right."], { list: [{ id: "a", s: 1, e: 2 }, { id: "b", s: 6, e: 7 }], seen: [1, 2, 6, 7], v: 4, L: 0, R: 1 });
    push(2, ["Chỉ có năm trường hợp", "Only five cases"], ["Tuỳ v nằm trong L, dính L, dính R, dính cả hai, hay đứng riêng. Mỗi trường hợp sửa <b>nhiều nhất hai đoạn</b>.", "Either v is inside L, or touches L, or R, or both, or stands alone. Each case changes <b>at most two ranges</b>."], { cases: true, lines: [3, 6, 7, 8, 9, 10] });

    ops.forEach((v, op) => {
      if (v === "get") {
        const now = list.map((x) => [x.s, x.e]);
        out.push(now);
        push(2, ["get: đọc luôn danh sách", "get: just read the list"], [`Đáp án đã có sẵn: ${now.length ? `<b>${now.length} đoạn</b>, không phải tính gì thêm.` : "danh sách rỗng."}`, `The answer is already there: ${now.length ? `<b>${now.length} range${now.length === 1 ? "" : "s"}</b>, nothing left to compute.` : "an empty list."}`], { op, out: now, lines: [11, 12] });
        return;
      }
      let i = 0;
      while (i < list.length && list[i].s <= v) i++;
      const L = list[i - 1], R = list[i], look = { op, v, L: L ? i - 1 : undefined, R: R ? i : undefined };
      if (L && L.e >= v) {
        push(2, [`Thêm ${v}: đã có rồi`, `Add ${v}: already covered`], [`Đoạn L = ${S(L)} đã chứa ${v}, nên <b>không đổi gì</b>.`, `Range L = ${S(L)} already contains ${v}, so <b>nothing changes</b>.`], { ...look, placed: true, lines: [0, 1, 2, 3] });
        return;
      }
      const jl = !!L && L.e === v - 1, jr = !!R && R.s === v + 1, note = [
        L ? (jl ? `L = ${S(L)} kết thúc ở ${L.e}, <b>sát</b> ${v}` : `L = ${S(L)} kết thúc ở ${L.e}, không sát`) : "Không có L", L ? (jl ? `L = ${S(L)} ends at ${L.e}, <b>right next to</b> ${v}` : `L = ${S(L)} ends at ${L.e}, not next to it`) : "There is no L",
        R ? (jr ? `R = ${S(R)} bắt đầu ở ${R.s}, <b>sát</b> ${v}` : `R = ${S(R)} bắt đầu ở ${R.s}, không sát`) : "không có R", R ? (jr ? `R = ${S(R)} starts at ${R.s}, <b>right next to</b> ${v}` : `R = ${S(R)} starts at ${R.s}, not next to it`) : "there is no R"];
      if (list.length) push(2, [`Thêm ${v}: tìm L và R`, `Add ${v}: find L and R`], [`Tìm nhị phân trên các điểm đầu. ${note[0]}; ${note[2]}.`, `Binary search on the starts. ${note[1]}; ${note[3]}.`], { ...look, lines: [0, 1, 2, 4, 5] });
      seen.add(v);
      let title, text, lines, hot;
      if (jl && jr) {
        const gone = S(R), was = S(L);
        L.e = R.e; list.splice(i, 1); hot = L.id;
        title = [`${v} nối hai đoạn làm một`, `${v} joins two ranges`]; text = [`${was} và ${gone} nay liền nhau: L nuốt R thành <b>${S(L)}</b>, và xoá R.`, `${was} and ${gone} now connect: L takes over R, giving <b>${S(L)}</b>, and R is deleted.`]; lines = [6, 7];
      } else if (jl) {
        L.e = v; hot = L.id;
        title = [`Kéo dài L tới ${v}`, `Stretch L to ${v}`]; text = [`Chỉ sửa điểm cuối: L thành <b>${S(L)}</b>.`, `Only its end changes: L becomes <b>${S(L)}</b>.`]; lines = [8];
      } else if (jr) {
        R.s = v; hot = R.id;
        title = [`Kéo R lùi về ${v}`, `Stretch R back to ${v}`]; text = [`Chỉ sửa điểm đầu: R thành <b>${S(R)}</b>.`, `Only its start changes: R becomes <b>${S(R)}</b>.`]; lines = [9];
      } else {
        hot = ids; list.splice(i, 0, { id: ids++, s: v, e: v });
        title = [`Đoạn mới [${v}, ${v}]`, `New range [${v}, ${v}]`]; text = list.length === 1 ? ["Danh sách đang trống, nên đây là đoạn đầu tiên.", "The list was empty, so this is the first range."] : [`${v} không dính ai, nên chèn một đoạn riêng vào <b>vị trí ${i}</b> để danh sách vẫn có thứ tự.`, `${v} touches nobody, so a range of its own goes in at <b>position ${i}</b>, which keeps the list sorted.`]; lines = [10];
      }
      push(2, title, text, { op, v, placed: true, hot, lines });
      const check = ranges(seen);
      if (JSON.stringify(check.map(S)) !== JSON.stringify(list.map(S))) throw new Error("recorded run differs from sorting all numbers");
    });

    const look = { ids: true, done: true, op: ops.length };
    push(3, ["Xong", "Done"], [`Đã nhận ${nums.length} số nhưng chỉ phải lưu <b>${list.length} đoạn</b>. Danh sách lúc nào cũng có thứ tự và không có hai đoạn dính nhau.`, `${nums.length} number${nums.length === 1 ? "" : "s"} came in, but only <b>${list.length} range${list.length === 1 ? "" : "s"}</b> had to be stored. The list is always sorted, and no two ranges touch.`], look);
    push(3, ["Chi phí", "Cost"], ["Với k đoạn: tìm nhị phân <b>O(log k)</b>, chèn hay xoá trong mảng tối đa O(k). Hỏi tốn O(k), bộ nhớ <b>O(k)</b>.", "With k ranges: binary search is <b>O(log k)</b>, inserting or deleting in the array at most O(k). A question costs O(k), memory is <b>O(k)</b>."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi bị hỏi nhiều lần, hãy <b>giữ đáp án luôn sẵn sàng</b> và mỗi lần chỉ sửa phần bị ảnh hưởng, ở đây là hai hàng xóm.", "When asked again and again, <b>keep the answer up to date</b> and repair only what each change affects: here, the two neighbours."], look);
    return { ops, answer: out, steps };
  },

  draw(st, g, { ops }) {
    const { W } = g, side = W >= 640, top = Math.max(8, ...ops.filter((x) => x !== "get")), P = Math.min(76, (W - 6) / (top + 1)), X = (v) => W / 2 + (v - top / 2) * P;
    // The stream.
    const ow = Math.min(58, (W - 2) / Math.max(ops.length, 6)), ox = (k) => W / 2 + (k - (ops.length - 1) / 2) * ow;
    ops.forEach((v, k) => {
      const now = k === st.op, faded = st.part === 2 && k !== st.op && k < st.op || st.done;
      g.box("o" + k, ox(k), 16, ow - 3, 28, { t: v, size: v === "get" ? Math.min(14, ow * .52) : 16, c: now ? "red" : v === "get" ? "g2" : "line", fill: now ? "solid" : v === "get" ? "tint" : "pane", dim: faded && .4 });
    });
    if (st.cases) {
      const rows = [[["v nằm trong L", "v inside L"], [[1, 4]], [[1, 4]]], [["dính cả hai", "touches both"], [[1, 2], [4, 5]], [[1, 5]]], [["chỉ dính L", "touches L"], [[1, 2], [5, 6]], [[1, 3], [5, 6]]], [["chỉ dính R", "touches R"], [[0, 1], [4, 5]], [[0, 1], [3, 5]]], [["đứng riêng", "stands alone"], [[0, 1], [5, 6]], [[0, 1], [3, 3], [5, 6]]]];
      const lab = side ? 140 : 94, mid = side ? 60 : 26, u = side ? Math.min(40, (W - lab - mid - 6) / 14) : 15, x0 = (W - lab - mid - 14 * u) / 2, h = side ? 26 : 22;
      rows.forEach(([name, a, b], k) => {
        const y = 62 + k * 46, two = [x0 + lab, x0 + lab + 7 * u + mid];
        g.text("cn" + k, x0, y, name, { a: "start", size: side ? 16 : 14, c: "ink" });
        [a, b].forEach((bars, z) => {
          g.line(`cl${k}${z}`, two[z], y + h / 2 + 5, two[z] + 7 * u, y + h / 2 + 5, { c: "line", w: 1 });
          bars.forEach(([s, e], q) => {
            const c = z ? "g0" : q ? "g3" : "g1";
            g.box(`cb${k}${z}${q}`, two[z] + (s + e + 1) / 2 * u, y, (e - s + 1) * u - 2, h, { c, fill: "tint", edge: 2 });
            if (!z) g.text(`ct${k}${q}`, two[z] + (s + .6) * u, y, q ? "R" : "L", { size: 14, c, bold: true });
          });
        });
        g.line("ca" + k, two[0] + 7 * u + 5, y, two[1] - 5, y, { arrow: true });
        g.box("cv" + k, two[0] + 3.5 * u, y, u - 2, h, { t: "v", size: 14, c: "red", fill: "solid", r: 4 });
      });
      return;
    }

    // The number line with one bar per range.
    const y = side ? 142 : 126, c = Math.min(46, P - 5), at = (id, k) => k === st.L ? "g1" : k === st.R ? "g3" : id === st.hot ? "red" : "g0";
    if (!st.ops) st.list.forEach(({ id, s, e }, k) => g.box("b" + id, (X(s) + X(e)) / 2, y, (e - s) * P + c + (P - c) * .6, c + 14, { layer: 0, c: at(id, k), fill: "tint", on: true, r: 10 }));
    for (let v = 0; v <= top; v++) {
      const on = !st.ops && st.seen.includes(v);
      if (st.placed && v === st.v) continue;
      g.text("n" + v, X(v), y, v, { size: Math.min(20, c * .55), c: on ? "ink" : "soft", bold: on, dim: !on && .6 });
    }
    g.line("axis", X(0) - P / 2 + 2, y + c / 2 + 14, X(top) + P / 2 - 2, y + c / 2 + 14, { c: "line", w: 2 });
    if (st.v !== undefined) {
      const vy = st.placed ? y : y - c / 2 - 34;
      g.box("v" + st.op, X(st.v), vy, c, c * (st.placed ? 1 : .8), { t: st.v, size: Math.min(20, c * .55), c: "red", fill: "solid", from: st.op >= 0 ? [ox(st.op), 16] : undefined });
      if (!st.placed) g.line("drop", X(st.v), vy + c * .4 + 3, X(st.v), y - c / 2 - 3, { c: "red", arrow: true });
    }
    if (st.wrong) g.text("wr", X(st.wrong), y - c / 2 - 22, ["chạm nhau!", "touching!"], { c: "red", bold: true, size: 15 });
    // L and R by name above their bars.
    if (st.L !== undefined && st.v !== undefined) { const b = st.list[st.L], bx = (X(b.s) + X(b.e)) / 2; if (!st.placed) g.text("Ln", bx, y - c / 2 - 20, "L", { c: "g1", bold: true, size: 17 }); }
    if (st.R !== undefined && !st.placed) { const b = st.list[st.R]; g.text("Rn", (X(b.s) + X(b.e)) / 2, y - c / 2 - 20, "R", { c: "g3", bold: true, size: 17 }); }

    // The same ranges as the stored list.
    const ly = y + c / 2 + (side ? 84 : 74);
    if (st.pile) {
      g.text("pt", W / 2, ly - 32, ["phải giữ và sắp xếp lại tất cả", "all kept, and sorted again each time"], { size: 14 });
      const w = Math.min(46, (W - 4) / st.pile.length);
      st.pile.forEach((v, k) => g.box("pi" + k, W / 2 + (k - (st.pile.length - 1) / 2) * w, ly, w - 3, 32, { t: v, size: 16, c: "red", fill: "tint", from: [X(v), y] }));
    } else if (!st.ops) {
      g.text("lt", W / 2, ly - 34, st.list.length ? ["danh sách lưu: [đầu, cuối]", "stored list: [start, end]"] : ["danh sách lưu: đang trống", "stored list: empty"], { size: 14 });
      const w = Math.min(96, (W - 2) / Math.max(st.list.length, 1));
      st.list.forEach(({ id, s, e }, k) => {
        const x = W / 2 + (k - (st.list.length - 1) / 2) * w, C = at(id, k);
        g.box("l" + id, x, ly, w - 5, 36, { t: `[${s}, ${e}]`, size: w < 62 ? 13 : 17, c: C, fill: st.out || C !== "g0" ? "tint" : "pane", on: C !== "g0" || !!st.out });
        g.text("li" + id, x, ly + 29, k === st.L ? k + " · L" : k === st.R ? k + " · R" : k, { size: 14, c: C === "g0" ? "soft" : C, bold: C !== "g0" });
      });
      if (st.out) g.text("out", W / 2, ly + 54, ["↑ trả về nguyên danh sách này", "↑ returned as it is"], { size: 15, c: "g0", bold: true });
    }
    g.text("floor", 0, ly + 54, "");
  },
};
