const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 295, Find Median from Data Stream. Each new number passes through a max-heap and a min-heap drawn as two trees, while a sorted strip shows where the middle is. Viewers play, pause, step or scrub, switch language, change speed and try random streams. It reads like a two heaps visualizer.",
  limit: 400,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 2, null, 8, 3, null, 1, 9, null] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 2, null, 3, null] },
    same: { name: ["Số trùng và số âm", "Repeats and negatives"], input: [4, 4, null, -2, null, 4, -7, null] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 4), out = [];
    for (let i = 0; i < n; i++) { out.push(Math.floor(Math.random() * 40)); if (i === n - 1 || i && Math.random() < .3) out.push(null); }
    return out;
  },
  // The scene's input is the stream itself; null stands for a call of findMedian.
  input: ([ops, args]) => ops.slice(1).map((op, i) => op === "addNum" ? args[i + 1][0] : null),
  expected: (c) => c.output.filter((x) => x !== null),
  code: [
    ["# low là max-heap (lưu số đối dấu), high là min-heap", "# low is a max-heap (values negated), high a min-heap"],
    "def addNum(num):",
    "    heappush(low, -num)",
    "    heappush(high, -heappop(low))",
    "    if len(high) > len(low):",
    "        heappush(low, -heappop(high))",
    "",
    "def findMedian():",
    "    if len(low) > len(high):",
    "        return -low[0]",
    "    return (-low[0] + high[0]) / 2",
  ],

  record(stream) {
    const v = stream.filter((x) => x !== null), n = v.length, steps = [], answer = [], low = [], high = [];
    // A binary heap of number indexes; up(a, b) says that a belongs above b.
    const add = (h, id, up) => { let i = h.push(id) - 1; while (i) { const p = (i - 1) >> 1; if (!up(h[i], h[p])) break; [h[i], h[p]] = [h[p], h[i]]; i = p; } };
    const take = (h, up) => {
      const top = h[0], last = h.pop();
      if (h.length) { h[0] = last; for (let i = 0; ;) { let b = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < h.length && up(h[c], h[b])) b = c; if (b === i) break; [h[i], h[b]] = [h[b], h[i]]; i = b; } }
      return top;
    };
    const big = (a, b) => v[a] > v[b], small = (a, b) => v[a] < v[b], inOrder = (ids) => [...ids].sort((a, b) => v[a] - v[b] || a - b);
    const mid = (ids) => { const s = inOrder(ids), k = s.length; return k % 2 ? [s[k >> 1]] : [s[k / 2 - 1], s[k / 2]]; };
    const mean = (ids) => (v[ids[0]] + v[ids[ids.length - 1]]) / 2, all = v.map((_, i) => i);
    let seen = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, low: [...low], high: [...high], seen, ...extra });

    // Part 0
    const first = Math.min(n, stream.indexOf(null) < 0 ? n : stream.indexOf(null)), a = all.slice(0, first), m0 = mid(a), m1 = mid(all);
    push(0, ["Các số đến từng số một", "Numbers arrive one at a time"], [`<b>addNum</b> nhận thêm một số. <b>findMedian</b> có thể được hỏi bất cứ lúc nào: số đứng giữa của mọi số <b>đã nhận</b> là bao nhiêu?`, `<b>addNum</b> receives one more number. <b>findMedian</b> may be asked at any moment: what is the middle of all numbers <b>so far</b>?`], { strip: [] });
    const medianText = (ids, m) => m.length === 1
      ? [`Xếp ${ids.length} số từ bé đến lớn. Số lượng lẻ nên có đúng một số đứng giữa: <b>${v[m[0]]}</b>.`, `Put the ${ids.length} number${ids.length === 1 ? "" : "s"} in order. The count is odd, so exactly one stands in the middle: <b>${v[m[0]]}</b>.`]
      : [`Xếp ${ids.length} số từ bé đến lớn. Số lượng chẵn nên lấy trung bình hai số giữa: (${v[m[0]]} + ${v[m[1]]}) / 2 = <b>${mean(m)}</b>.`, `Put the ${ids.length} numbers in order. The count is even, so average the two middle ones: (${v[m[0]]} + ${v[m[1]]}) / 2 = <b>${mean(m)}</b>.`];
    seen = first;
    push(0, [`Trung vị của ${first} số đầu`, `Median of the first ${first}`], medianText(a, m0), { strip: inOrder(a), mid: m0 });
    if (first < n) { seen = n; push(0, ["Thêm số thì trung vị đổi", "More numbers, another median"], medianText(all, m1), { strip: inOrder(all), mid: m1 }); }

    // Part 1: the insertion into a sorted list that moves the most numbers.
    const moved = (i) => all.slice(0, i).filter((j) => v[j] > v[i]);
    const worst = all.reduce((b, i) => moved(i).length > moved(b).length ? i : b, 0), shift = moved(worst).length;
    seen = worst;
    push(1, ["Giữ một mảng luôn sắp xếp?", "Keep one sorted array?"], [`Khi đó số giữa có ngay. Nhưng mỗi số mới phải chen vào đúng chỗ. Hãy xem lúc <b>${v[worst]}</b> đến.`, `Then the middle is right there. But every new number must squeeze into its place. Watch <b>${v[worst]}</b> arrive.`], { strip: inOrder(all.slice(0, worst)), arrive: worst });
    seen = worst + 1;
    push(1, shift ? [`Phải dời ${shift} số`, `${shift} number${shift === 1 ? "" : "s"} must move`] : ["Lần này không phải dời", "Nothing to move this time"], shift
      ? [`${shift} số lớn hơn ${v[worst]} đều phải dịch sang phải một ô. Với hàng vạn số, mỗi lần thêm có thể dời hàng vạn ô: <b>O(n)</b> mỗi lần.`, `Every number above ${v[worst]} (${shift} here) shifts one place to the right. With tens of thousands stored, one insertion can move tens of thousands: <b>O(n)</b> each.`]
      : [`Ở đây may mắn. Nhưng nếu số mới là số bé nhất thì <b>mọi số</b> đều phải dịch một ô: O(n) mỗi lần thêm.`, `Lucky here. But if the new number is the smallest, <b>every number</b> shifts one place: O(n) per insertion.`], { strip: inOrder(all.slice(0, worst + 1)), arrive: worst, moved: moved(worst) });
    seen = n;
    push(1, ["Ta đã làm thừa việc", "We did more than needed"], ["Trung vị chỉ cần biết <b>ranh giới</b> giữa nửa nhỏ và nửa lớn. Thứ tự bên trong mỗi nửa không quan trọng, nên giữ cả mảng ngăn nắp là phí công.", "The median only needs the <b>border</b> between the smaller half and the larger half. The order inside each half does not matter, so keeping it all tidy is wasted work."], { strip: inOrder(all), border: Math.ceil(n / 2), halves: true, mid: m1 });

    // Part 2
    seen = 0;
    push(2, ["Hai đống, hai đỉnh", "Two heaps, two tops"], ["<b>low</b> giữ nửa nhỏ, đỉnh là số <b>lớn nhất</b>. <b>high</b> giữ nửa lớn, đỉnh là số <b>nhỏ nhất</b>. Hai đỉnh nằm sát hai bên ranh giới, đúng thứ ta cần.", "<b>low</b> holds the smaller half with its <b>largest</b> on top. <b>high</b> holds the larger half with its <b>smallest</b> on top. The two tops touch the border, which is all we need."], { heaps: true, strip: [], lines: [0] });
    push(2, ["Hai điều luôn giữ đúng", "Two rules to keep"], ["1) Mọi số trong low ≤ mọi số trong high. 2) low có <b>bằng</b> số lượng của high, hoặc <b>nhiều hơn một</b>.", "1) Every number in low ≤ every number in high. 2) low has <b>as many</b> numbers as high, or <b>one more</b>."], { heaps: true, strip: [], lines: [0] });
    const now = (extra) => ({ heaps: true, strip: inOrder([...low, ...high]), ...extra });
    let id = 0;
    for (const x of stream) {
      if (x === null) {
        const odd = low.length > high.length, m = odd ? [low[0]] : [low[0], high[0]], value = mean(m);
        if (value !== mean(mid([...low, ...high]))) throw new Error("the heaps disagree with sorting");
        answer.push(value);
        push(2, [`findMedian trả về ${value}`, `findMedian returns ${value}`], odd
          ? [`low nhiều hơn một số, nên đỉnh của low đứng chính giữa: <b>${value}</b>. Không cần tìm kiếm gì.`, `low has one more, so its top stands exactly in the middle: <b>${value}</b>. No searching at all.`]
          : [`Hai đống bằng nhau, nên lấy trung bình hai đỉnh: (${v[m[0]]} + ${v[m[1]]}) / 2 = <b>${value}</b>.`, `The heaps are equal in size, so average the two tops: (${v[m[0]]} + ${v[m[1]]}) / 2 = <b>${value}</b>.`], now({ mid: m, border: low.length, lines: odd ? [7, 8, 9] : [7, 8, 10] }));
        continue;
      }
      seen = id + 1;
      add(low, id, big);
      const broken = high.length && x > v[high[0]];
      push(2, [`Nhận ${x}: cho vào low trước`, `Got ${x}: into low first`], broken
        ? [`Chưa biết ${x} thuộc nửa nào, cứ cho vào low. Lúc này ${x} lớn hơn đỉnh ${v[high[0]]} của high nên <b>luật 1 đang sai</b>. Bước sau sẽ sửa.`, `We do not ask where ${x} belongs, we just put it in low. It is above high's top ${v[high[0]]}, so <b>rule 1 is broken</b> for a moment. The next step repairs it.`]
        : [`Chưa biết ${x} thuộc nửa nào, cứ cho vào low. Đống tự đưa số lớn nhất lên đỉnh.`, `We do not ask where ${x} belongs, we just put it in low. The heap lifts its largest number to the top.`], now({ now: id, lines: [1, 2] }));
      const up = take(low, big);
      add(high, up, small);
      const more = high.length > low.length;
      push(2, [`Đỉnh ${v[up]} của low sang high`, `low's top ${v[up]} goes to high`], [`${v[up]} là số lớn nhất của low, nên chuyển nó đi thì <b>luật 1 chắc chắn đúng</b>. ${more ? "Nhưng giờ high lại nhiều hơn low." : "Số lượng cũng đã cân: xong."}`, `${v[up]} is the largest in low, so after moving it <b>rule 1 surely holds</b>. ${more ? "But now high has more than low." : "The sizes are even too: done."}`], now({ now: up, border: low.length, lines: [3, 4] }));
      if (more) {
        const down = take(high, small);
        add(low, down, big);
        push(2, [`Trả đỉnh ${v[down]} của high về low`, `high's top ${v[down]} back to low`], [`Số nhỏ nhất của high qua low thì luật 1 vẫn đúng. low giờ có ${low.length}, high có ${high.length}: <b>luật 2 cũng đúng</b>.`, `Moving high's smallest to low keeps rule 1. Now low has ${low.length} and high has ${high.length}: <b>rule 2 holds too</b>.`], now({ now: down, border: low.length, lines: [4, 5] }));
      }
      id++;
    }

    // Part 3
    const look = now({ border: low.length }), list = answer.join(", ");
    push(3, ["Các câu trả lời", "The answers"], answer.length ? [`findMedian lần lượt trả về <b>${list}</b>. ${n} số được chia thành ${low.length} và ${high.length}.`, `findMedian returned <b>${list}</b>${answer.length > 1 ? " in turn" : ""}. The ${n} number${n === 1 ? " is" : "s are"} split into ${low.length} and ${high.length}.`] : [`Chưa ai hỏi trung vị, nhưng hai đỉnh đã sẵn sàng.`, `Nobody asked for the median yet, but the tops are ready.`], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi lần thêm chỉ có vài thao tác trên đống: <b>O(log n)</b>. Hỏi trung vị chỉ nhìn hai đỉnh: <b>O(1)</b>. Bộ nhớ O(n) vì phải giữ mọi số.", "Adding takes a few heap operations: <b>O(log n)</b>. Asking only looks at the tops: <b>O(1)</b>. Memory is O(n), as every number is kept."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần số ở <b>giữa</b> chứ không cần cả thứ tự? Hãy để hai đống <b>quay đỉnh vào nhau</b>. Cho số mới đi qua cả hai đống là khỏi phải xét từng trường hợp.", "Need the <b>middle</b>, not the whole order? Let two heaps <b>face each other</b>. Sending each number through both avoids any case analysis."], look);
    return { v, n, stream, answer, steps };
  },

  draw(s, g, { v, n }) {
    const { W } = g, phone = W < 500, big = W > 900, c = phone ? 30 : big ? 46 : 38, gap = phone ? 5 : 10;
    const font = (x, d) => Math.min(d * .46, d * 1.45 / String(x).length);
    // The stream: numbers that have arrived are faded.
    const lab = phone ? 66 : 96, sx = (W - lab - n * (c + gap)) / 2, y0 = c / 2 + 4, inX = (i) => sx + lab + i * (c + gap) + c / 2;
    g.text("ls", sx, y0, ["Dòng số:", "Stream:"], { a: "start", size: phone ? 14 : 16 });
    v.forEach((x, i) => {
      const hot = i === s.arrive || s.heaps && s.part === 2 && s.now !== undefined && i === s.seen - 1;
      g.box("in" + i, inX(i), y0, c, c, { t: x, size: font(x, c), r: 6, c: hot ? "red" : "line", on: hot, dim: i < s.seen && !hot && .4 });
    });
    // The numbers in order: only a picture for us, the heaps never build it.
    const y1 = y0 + c / 2 + (phone ? 54 : 62), k = s.strip.length, cut = s.border, split = 16, wide = k * (c + 3) - 3 + (cut !== undefined ? split : 0);
    const px = (i) => (W - wide) / 2 + c / 2 + i * (c + 3) + (cut !== undefined && i >= cut ? split : 0);
    if (s.strip.length) g.text("lo", W / 2, y1 - c / 2 - 19, s.heaps ? ["Nếu xếp thứ tự (chỉ để dễ nhìn)", "If put in order (just for our eyes)"] : ["Xếp từ bé đến lớn", "In ascending order"], { size: 14 });
    s.strip.forEach((id, i) => {
      const side = s.heaps ? s.low.includes(id) ? "g0" : "g1" : s.halves ? i < cut ? "g0" : "g1" : "line", mid = s.mid?.includes(id), shift = s.moved?.includes(id), hot = id === s.now || id === s.arrive;
      g.box("p" + id, px(i), y1, c, c, { t: v[id], size: font(v[id], c), r: 6, c: mid || hot ? "red" : shift ? "g3" : side, fill: mid ? "solid" : side !== "line" || shift || hot ? "tint" : "pane", on: mid || hot || shift, from: [inX(id), y0] });
      if (shift) g.line("mv" + id, px(i) - c * .3, y1 + c / 2 + 12, px(i) + c * .3, y1 + c / 2 + 12, { arrow: true, c: "g3" });
    });
    if (cut !== undefined && k) g.line("cut", px(0) - c / 2 + cut * (c + 3) - 1.5 + split / 2, y1 - c / 2 - 5, px(0) - c / 2 + cut * (c + 3) - 1.5 + split / 2, y1 + c / 2 + 7, { c: "red", w: 3, layer: 2 });
    if (s.halves) {
      g.text("hl", W / 2 - 14, y1 + c / 2 + 26, ["nửa nhỏ", "smaller half"], { a: "end", c: "g0", bold: true });
      g.text("hr", W / 2 + 14, y1 + c / 2 + 26, ["nửa lớn", "larger half"], { a: "start", c: "g1", bold: true });
    }
    if (s.mid && !s.heaps) g.text("ml", W / 2, y1 + c / 2 + (s.halves ? 52 : 26), s.mid.length > 1 ? ["hai số ở giữa", "the two in the middle"] : ["số ở giữa", "the one in the middle"], { c: "red", bold: true });

    // The two heaps, side by side, tops towards the border.
    const levels = Math.floor(Math.log2(Math.floor(n / 2) + 1)) + 1, d = phone ? 36 : big ? 50 : 42, rowH = d + (phone ? 10 : 18), half = Math.min(W / 2, 420), y2 = y1 + c / 2 + (phone ? 90 : 96), head = phone ? 14 : 16;
    if (s.heaps) ["low", "high"].forEach((name, h) => {
      const color = "g" + h, cx = W / 2 + (h ? 1 : -1) * half / 2, w = half - (phone ? 14 : 40), ids = s[name];
      g.box("bg" + name, cx, y2 + (levels - 1) * rowH / 2, half - 8, levels * rowH + 12, { layer: 0, c: color, r: 10, edge: 1.5 });
      g.text("n" + name, cx, y2 - rowH / 2 - (phone ? 42 : 46), `${name} (${ids.length})`, { c: color, bold: true, size: head + 1 });
      g.text("m" + name, cx, y2 - rowH / 2 - 23, h ? ["đỉnh nhỏ nhất", "smallest on top"] : ["đỉnh lớn nhất", "largest on top"], { size: head });
      const at = (i) => { const l = Math.floor(Math.log2(i + 1)), q = i + 1 - 2 ** l; return [cx - w / 2 + (q + .5) * w / 2 ** l, y2 + l * rowH]; };
      if (!ids.length) g.text("e" + name, cx, y2, ["rỗng", "empty"], { size: 14 });
      ids.forEach((id, i) => {
        const [x, y] = at(i), hot = id === s.now, mid = s.mid?.includes(id);
        if (i) g.line("e" + name + i, ...at((i - 1) >> 1), x, y, { c: color, w: 2, layer: 0 });
        g.box("h" + id, x, y, d, d, { t: v[id], size: font(v[id], d), r: d / 2, c: hot || mid ? "red" : color, fill: mid ? "solid" : "tint", on: hot || mid || !i, layer: 1, from: [inX(id), y0] });
      });
    });
    g.text("floor", 0, y2 + (levels - .5) * rowH, "");
  },
};
