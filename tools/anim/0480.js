const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 480, Sliding Window Median. A window slides over the numbers while two heaps hold the smaller and the larger half with the median between them; numbers that left stay crossed out until they reach a top. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two heaps visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, -1, -3, 5, 3, 6, 7], 3] },
    even: { name: ["k chẵn", "Even k"], input: [[5, 2, 8, 1, 9, 4, 7], 4] },
    stale: { name: ["Số cũ nằm lại lâu", "Old numbers linger"], input: [[9, 6, 1, 3, 5, 7, 9, 2], 3] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 16) - 4), 2 + Math.floor(Math.random() * 3)];
  },
  code: [
    "for i, x in enumerate(nums):",
    "    if not low or x <= top(low): push(low, x)",
    "    else: push(high, x)",
    ["    rebalance()              # low bằng high, hoặc hơn một", "    rebalance()              # low equals high, or has one more"],
    "    if i >= k:",
    "        old = nums[i - k]; delayed[old] += 1",
    "        shrink(half_of(old)); prune(half_of(old)); rebalance()",
    "    if i >= k - 1:",
    "        if k % 2: result.append(top(low))",
    "        else: result.append((top(low) + top(high)) / 2)",
    "def prune(heap):",
    ["    while heap and delayed[top(heap)]:   # số rác ở đỉnh", "    while heap and delayed[top(heap)]:   # a stale top"],
    "        delayed[top(heap)] -= 1; pop(heap)",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], S = (v) => String(v).replace("-", "−"), item = (i) => ({ id: i, v: nums[i], old: false }), by = (a, b) => a.v - b.v || a.id - b.id;
    let low = [], high = [], win = null;
    const size = [0, 0], result = [], delayed = new Map();
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, low: low.map((x) => ({ ...x })), high: high.map((x) => ({ ...x })), win, result: [...result], size: [...size], ...extra });
    const med = (a) => { const s = [...a].sort((p, q) => p - q), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
    const first = nums.slice(0, k).map((_, i) => item(i)).sort(by), many = n - k + 1, midv = k % 2 ? S(first[k >> 1].v) : `(${S(first[k / 2 - 1].v)} + ${S(first[k / 2].v)}) / 2 = ${S(med(nums.slice(0, k)))}`;

    win = [0, k - 1];
    push(0, ["Một cửa sổ trượt qua dãy số", "A window slides over the numbers"], [`Cửa sổ dài k = <b>${k}</b>, mỗi lần trượt sang phải một ô. Ở mỗi vị trí hãy cho biết <b>trung vị</b> của các số trong cửa sổ.`, `The window covers k = <b>${k}</b> number${k > 1 ? "s" : ""} and moves right one cell at a time. At every position report the <b>median</b> of what is inside.`]);
    push(0, ["Trung vị là số đứng giữa", "The median is the middle value"], [`Xếp cửa sổ đầu theo thứ tự rồi lấy số ở giữa: <b>${midv}</b>.${k % 2 ? "" : " Vì k chẵn, có hai số ở giữa nên lấy trung bình."}`, `Sort the first window and take the middle: <b>${midv}</b>.${k % 2 ? "" : " As k is even there are two middle values, so take their average."}`], { sorted: first });
    push(1, ["Xếp lại từng cửa sổ thì lâu", "Sorting every window is slow"], [`Ở đây có ${many} cửa sổ, mỗi cửa sổ xếp lại ${k} số. Với 100.000 số và k = 50.000 thì chỉ đọc các cửa sổ đã tốn <b>2,5 tỉ</b> lượt.`, `Here there ${many === 1 ? "is 1 window" : `are ${many} windows`} of ${k} number${k > 1 ? "s" : ""} to sort. With 100,000 numbers and k = 50,000, just reading the windows takes <b>2.5 billion</b> looks.`], { sorted: first });

    // The two halves. low is kept ascending (its top is last), high ascending (its top is first).
    const topL = () => low.at(-1), topH = () => high[0];
    const prune = (side) => { const out = []; for (;;) { const heap = side ? high : low, t = side ? topH() : topL(); if (!t || !delayed.get(t.v)) return out; const at = heap.findIndex((x) => x.v === t.v && x.old), cut = heap.splice(at < 0 ? (side ? 0 : heap.length - 1) : at, 1)[0]; delayed.set(t.v, delayed.get(t.v) - 1); out.push(cut); } };
    const balance = () => {
      if (size[0] > size[1] + 1) { const x = low.pop(); high.push(x); high.sort(by); size[0]--; size[1]++; return { x, to: 1, gone: prune(0) }; }
      if (size[0] < size[1]) { const x = high.shift(); low.push(x); low.sort(by); size[0]++; size[1]--; return { x, to: 0, gone: prune(1) }; }
      return { gone: [] };
    };
    const add = (i) => { const x = item(i), side = !low.length || x.v <= topL().v ? 0 : 1; (side ? high : low).push(x); (side ? high : low).sort(by); size[side]++; const t = side ? null : low.at(-1); return { side, t, ...balance() }; };
    const NAME = ["low", "high"], moved = (r) => r.x ? [` ${r.to ? "low nhiều hơn hai số" : "high nhiều hơn low"}, nên chuyển <b>${S(r.x.v)}</b> từ đỉnh sang ${NAME[r.to]}.`, ` ${r.to ? "low is two ahead" : "high is ahead"}, so its top <b>${S(r.x.v)}</b> moves to ${NAME[r.to]}.`] : ["", ""];
    const swept = (a) => a.length ? [` Số rác ${a.map((x) => S(x.v)).join(", ")} lên tới đỉnh thì bị bỏ hẳn.`, ` Stale ${a.map((x) => S(x.v)).join(", ")} surfaced at a top and is thrown out.`] : ["", ""];

    // Show the first window's heaps for the second trap, then start over.
    for (let i = 0; i < k; i++) add(i);
    push(1, ["Hai heap, nhưng xóa thế nào?", "Two heaps, but how to delete?"], [`Hai heap giữ nửa nhỏ và nửa lớn thì đọc ngay được số giữa. Nhưng khi trượt, số <b>${S(nums[0])}</b> phải rời đi. Heap chỉ cho lấy <b>đỉnh</b>, còn số cần xóa có thể nằm bất cứ đâu.`, `Two heaps with the smaller and larger half give the middle at once. But when the window slides, <b>${S(nums[0])}</b> must leave. A heap only gives up its <b>top</b>, and the number to delete may sit anywhere.`], { heaps: true, look: [0] });
    low = []; high = []; size[0] = size[1] = 0; delayed.clear(); win = null;

    push(2, ["Ý 1: chia cửa sổ làm hai nửa", "Idea 1: split the window in two"], ["<b>low</b> giữ nửa nhỏ, đỉnh là số lớn nhất. <b>high</b> giữ nửa lớn, đỉnh là số nhỏ nhất. Cho low bằng high hoặc hơn đúng một số, thì trung vị luôn nằm ở <b>hai đỉnh</b>.", "<b>low</b> holds the smaller half, its largest on top. <b>high</b> holds the larger half, its smallest on top. Keep low equal to high or one ahead, and the median always sits at the <b>two tops</b>."], { heaps: true, lines: [0, 1, 2, 3] });
    push(2, ["Ý 2: xóa lười", "Idea 2: delete lazily"], ["Số rời cửa sổ chỉ bị <b>gạch tên</b> và không được đếm nữa. Nó nằm im trong heap, vì chỉ gây hại khi lên tới <b>đỉnh</b>. Khi đó mới bỏ nó đi.", "A number that leaves is only <b>crossed out</b> and no longer counted. It may stay inside the heap, as it can do harm only at the <b>top</b>. Only then is it thrown away."], { heaps: true, lines: [4, 5, 6, 10, 11, 12] });
    let lazy = 0;
    for (let i = 0; i < n; i++) {
      win = [Math.max(0, i - k + 1), i];
      const wide = i >= k;
      if (wide) win = [i - k, i];
      const a = add(i), m = moved(a), s1 = swept(a.gone);
      const over = i === k ? [` Cửa sổ tạm có ${k + 1} số, bước sau sẽ bỏ số bên trái.`, ` The window briefly holds ${k + 1} numbers; the left one goes next.`] : ["", ""];
      push(2, [`Thêm ${S(nums[i])} vào ${NAME[a.side]}`, `Add ${S(nums[i])} to ${NAME[a.side]}`], [`${a.side ? `${S(nums[i])} lớn hơn đỉnh của low` : size[0] + size[1] === 1 ? "low đang trống" : `${S(nums[i])} không lớn hơn đỉnh của low`}, nên vào <b>${NAME[a.side]}</b>.${m[0]}${s1[0]}${over[0]}`, `${a.side ? `${S(nums[i])} is larger than the top of low` : size[0] + size[1] === 1 ? "low is empty" : `${S(nums[i])} is not larger than the top of low`}, so it goes to <b>${NAME[a.side]}</b>.${m[1]}${s1[1]}${over[1]}`], { heaps: true, hot: i, moved: a.x?.id, lines: a.side ? [0, 2, 3] : [0, 1, 3] });
      if (wide) {
        const o = i - k, v = nums[o], side = v <= topL().v ? 0 : 1, heap = side ? high : low;
        // Equal values are interchangeable: make sure this copy is the one in the right half.
        if (!heap.some((x) => x.id === o)) { const twin = heap.find((x) => x.v === v && !x.old), me = (side ? low : high).find((x) => x.id === o); [twin.id, me.id] = [me.id, twin.id]; }
        heap.find((x) => x.id === o).old = true;
        delayed.set(v, (delayed.get(v) || 0) + 1); size[side]--;
        const atTop = v === (side ? topH() : topL()).v, g1 = atTop ? prune(side) : [], b = balance(), mv = moved(b), s0 = swept(g1.slice(1)), s2 = swept(b.gone);
        if (!atTop) lazy++;
        win = [o + 1, i];
        push(2, [`Số ${S(v)} rời cửa sổ`, `${S(v)} leaves the window`], [`${atTop ? `${S(v)} đang ở đỉnh ${NAME[side]} nên bỏ được ngay.` : `${S(v)} nằm sâu trong ${NAME[side]}: chỉ <b>gạch tên</b>, để đó.`}${s0[0]}${mv[0]}${s2[0]}`, `${atTop ? `${S(v)} is at the top of ${NAME[side]}, so it can go at once.` : `${S(v)} is deep inside ${NAME[side]}: just <b>cross it out</b> and leave it.`}${s0[1]}${mv[1]}${s2[1]}`], { heaps: true, moved: b.x?.id, left: o, lines: [4, 5, 6, 10, 11, 12] });
      }
      if (i >= k - 1) {
        const M = k % 2 ? topL().v : (topL().v + topH().v) / 2, live = [...low, ...high].filter((x) => !x.old).map((x) => x.id).sort((p, q) => p - q);
        if (M !== med(nums.slice(i - k + 1, i + 1)) || live.length !== k || live.some((id) => nums[id] === undefined)) throw new Error("the heaps differ from sorting the window");
        result.push(M);
        push(2, [`Trung vị: ${S(M)}`, `Median: ${S(M)}`], k % 2 ? [`k lẻ, low hơn high một số, nên số giữa chính là đỉnh của low: <b>${S(M)}</b>.`, `k is odd and low is one ahead, so the middle is the top of low: <b>${S(M)}</b>.`] : [`k chẵn, lấy trung bình hai đỉnh: (${S(topL().v)} + ${S(topH().v)}) / 2 = <b>${S(M)}</b>.`, `k is even, so average the two tops: (${S(topL().v)} + ${S(topH().v)}) / 2 = <b>${S(M)}</b>.`], { heaps: true, median: S(M), lines: k % 2 ? [7, 8] : [7, 9] });
      }
    }
    push(3, ["Xong", "Done"], [`${result.length > 12 ? `Có ${result.length} trung vị` : `Các trung vị: <b>${result.map(S).join(", ")}</b>`}. ${lazy ? `Có <b>${lazy}</b> lần số rời đi không nằm ở đỉnh, chỉ bị gạch tên chứ không phải tìm để xóa.` : "Lần này số rời đi luôn nằm ngay ở đỉnh, hoặc không có số nào phải rời."}`, `${result.length > 12 ? `${result.length} medians were found` : `The median${result.length === 1 ? " is" : "s are"} <b>${result.map(S).join(", ")}</b>`}. ${lazy ? `<b>${lazy}</b> time${lazy === 1 ? "" : "s"} the leaving number was not at a top and was just crossed out, never searched for.` : "This time every leaving number was right at a top, or none had to leave."}`], { heaps: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào ra heap một số lần cố định, mỗi lần O(log n): tổng <b>O(n log n)</b>. Số rác có thể nằm lại, nên bộ nhớ xấu nhất là <b>O(n)</b>.", "Each number enters and leaves the heaps a constant number of times (amortized), at O(log n) each: <b>O(n log n)</b>. Stale numbers may linger, so memory is <b>O(n)</b> at worst."], { heaps: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần số ở giữa: dùng <b>hai heap úp đỉnh vào nhau</b>. Cần xóa khỏi heap: <b>đánh dấu trước, bỏ sau</b> khi nó lên tới đỉnh.", "Need the middle: use <b>two heaps, top to top</b>. Need to delete from a heap: <b>mark now, remove later</b>, when it reaches the top."], { heaps: true });
    return { nums, k, answer: result, steps, wide: Math.max(1, ...steps.flatMap((s) => [s.low.length, s.high.length])) };
  },

  draw(st, g, { nums, k, wide }) {
    const { W } = g, n = nums.length, S = (v) => String(v).replace("-", "−"), cw = Math.min(72, (W - 6) / n), c = Math.min(46, cw - 5), X = (i) => W / 2 + (i - (n - 1) / 2) * cw, y = 30;
    if (st.win) g.box("win", (X(st.win[0]) + X(st.win[1])) / 2, y, (st.win[1] - st.win[0]) * cw + c + 9, 52, { c: "red", on: true, fill: "none", layer: 0, r: 9 });
    nums.forEach((v, i) => {
      const inside = st.win && i >= st.win[0] && i <= st.win[1], leaves = st.win && inside && st.win[1] - st.win[0] === k;
      g.box("n" + i, X(i), y, c, 38, { t: S(v), size: Math.min(19, c * .5), c: st.hot === i ? "red" : "line", on: st.hot === i, dash: leaves && i === st.win[0], dim: st.part >= 2 && !inside && .45 });
    });
    // One median under the middle of every window.
    const ry = 84;
    st.result.forEach((v, r) => { const t = S(v), now = st.median && r === st.result.length - 1; g.box("r" + r, X(r + (k - 1) / 2), ry, Math.min(cw - 4, 54), 28, { t, size: Math.min(16, (cw - 8) / t.length * 1.8), c: "g2", fill: now ? "solid" : "tint", r: 14, from: [W / 2, 200] }); });
    g.text("rt", W / 2, ry + 27, st.result.length ? ["trung vị của từng cửa sổ", "the median of each window"] : "", { size: 14, c: "g2" });
    const top = 134, hy = top + 62, bottom = top + 126, side = Math.min(W / 2 - 4, 440);
    if (st.sorted) {
      const p = Math.min(56, (W - 8) / k), mid = k % 2 ? [k >> 1] : [k / 2 - 1, k / 2];
      g.text("st", W / 2, top + 14, ["cửa sổ đầu, đã xếp thứ tự", "the first window, sorted"], { size: 14 });
      st.sorted.forEach((x, i) => g.box("s" + x.id, W / 2 + (i - (k - 1) / 2) * p, hy, p - 5, 38, { t: S(x.v), size: Math.min(19, p * .42), c: mid.includes(i) ? "g2" : "line", fill: mid.includes(i) ? "tint" : "pane", on: mid.includes(i), from: [X(x.id), y] }));
      g.text("sm", W / 2, hy + 36, ["ở giữa", "middle"], { size: 14, bold: true, c: "g2" });
    }
    if (st.heaps) {
      const p = Math.min(52, (side - 14) / wide), w = p - 4, zone = (s) => W / 2 + (s ? 1 : -1) * (side / 2 + 2);
      for (const s of [0, 1]) {
        g.box("z" + s, zone(s), top + 56, side, 96, { layer: 0, c: s ? "g1" : "g0" });
        g.text("zt" + s, zone(s), top + 22, s ? ["high: nửa lớn", "high: larger half"] : ["low: nửa nhỏ", "low: smaller half"], { size: 15, bold: true, c: s ? "g1" : "g0" });
        const heap = s ? st.high : st.low;
        heap.forEach((x, i) => {
          const far = s ? i : heap.length - 1 - i, px = W / 2 + (s ? 1 : -1) * (12 + p * (far + .5)), peak = far === 0;
          const hot = st.hot === x.id || st.moved === x.id || st.look?.includes(x.id);
          g.box("h" + x.id, px, hy, w, 36, { t: S(x.v), size: Math.min(18, w * .5), c: x.old ? "line" : hot ? "red" : s ? "g1" : "g0", fill: x.old ? "pane" : "tint", on: !x.old && (peak || hot), dash: x.old, dim: x.old && .55, from: [X(x.id), y] });
          if (x.old) g.line("x" + x.id, px - w / 2 + 3, hy + 14, px + w / 2 - 3, hy - 14, { c: "red", w: 3, layer: 2 });
        });
        if (heap.length) g.text("pk" + s, W / 2 + (s ? 1 : -1) * (12 + p / 2 + (p < 40 ? 4 : 0)), hy + 29, ["đỉnh", "top"], { size: 14, c: s ? "g1" : "g0", bold: true });
      }
      const stale = st.low.concat(st.high).some((x) => x.old);
      g.text("cap", W / 2, bottom - 6, st.median ? [`trung vị = ${st.median}`, `median = ${st.median}`] : stale ? ["gạch chéo: đã rời cửa sổ, không được đếm", "crossed out: left the window, not counted"] : ["heap vẽ theo thứ tự cho dễ nhìn", "heaps are drawn sorted, for easy reading"], { size: st.median ? 17 : 14, bold: !!st.median, c: st.median ? "g2" : "soft" });
    }
    g.text("floor", 0, bottom + 4, "");
  },
};
