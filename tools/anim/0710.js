const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 710, Random Pick with Blacklist. Forbidden numbers in the front part of a number line are each paired with a free number in the tail, so that one random draw is always enough. Viewers play, pause, step or scrub, switch language, change speed and try random blacklists. It reads like a hash map remapping visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: { n: 7, black: [2, 3, 5], draws: [1, 2, 3] } },
    many: { name: ["Cấm một nửa", "Half forbidden"], input: { n: 10, black: [0, 9, 4, 7, 2], draws: [4, 3, 0] } },
    tail: { name: ["Chỉ cấm ở đuôi", "Only the tail"], input: { n: 6, black: [4, 5], draws: [2, 0] } },
  },
  random() {
    const pick = (x) => Math.floor(Math.random() * x), n = 6 + pick(5), all = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - .5), black = all.slice(0, 1 + pick(Math.floor(n / 2)));
    return { n, black, draws: Array.from({ length: n - black.length }, (_, i) => i).sort(() => Math.random() - .5).slice(0, 3) };
  },
  // Picks are random, so the tests check the pairing itself: the stand-ins must be exactly the free numbers of the tail.
  input([ops, args]) {
    const [n, black] = args[0], bound = n - black.length;
    return { n, black, draws: ops.slice(1, 5).map((_, i) => i * 7 % bound) };
  },
  expected({ args: [[n, black]] }) {
    const set = new Set(black), free = [];
    for (let x = n - black.length; x < n; x++) if (!set.has(x)) free.push(x);
    return free;
  },
  code: [
    "def __init__(self, n, blacklist):",
    "    self.bound = n - len(blacklist)",
    "    black, self.remap = set(blacklist), {}",
    "    tail = n - 1",
    "    for b in blacklist:",
    ["        if b < self.bound:            # chỉ số cấm ở phần đầu mới cần", "        if b < self.bound:            # only front ones need a stand-in"],
    "            while tail in black: tail -= 1",
    "            self.remap[b] = tail; tail -= 1",
    "def pick(self):",
    ["    x = random.randrange(self.bound)  # chỉ bốc một lần", "    x = random.randrange(self.bound)  # one draw only"],
    "    return self.remap.get(x, x)",
  ],

  record({ n, black, draws }) {
    const m = black.length, bound = n - m, set = new Set(black), steps = [], small = n <= 20, s = (k) => k === 1 ? "" : "s", front = black.filter((b) => b < bound);
    const map = [], outs = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, map: map.map((x) => [...x]), outs: [...outs], x: -1, tail: -1, split: false, hot: [], ...extra });
    const list = [...black].sort((a, b) => a - b).slice(0, 8).join(", ") + (m > 8 ? ", …" : "");

    push(0, ["Bốc ngẫu nhiên, tránh số cấm", "Pick at random, avoid the forbidden"], m ? [`Có các số từ 0 đến ${n - 1}, trừ ${m} số cấm: <b>${list}</b>. Mỗi lần gọi pick() trả về một số được phép.`, `Numbers 0 to ${n - 1} are on offer, except ${m} forbidden one${s(m)}: <b>${list}</b>. Each pick() returns an allowed number.`] : [`Có các số từ 0 đến ${n - 1}, không cấm số nào. Mỗi lần gọi pick() trả về một số.`, `Numbers 0 to ${n - 1} are on offer and none is forbidden. Each pick() returns one of them.`]);
    push(0, ["Số nào cũng phải có cơ hội như nhau", "Every allowed number, the same chance"], [`Có ${bound} số được phép, nên mỗi số phải ra với xác suất đúng <b>1/${bound}</b>. Đề còn muốn gọi hàm random <b>càng ít càng tốt</b>.`, `There ${bound === 1 ? "is 1 allowed number" : `are ${bound} allowed numbers`}, so each must come out with chance exactly <b>1/${bound}</b>. And the random function should be called <b>as little as possible</b>.`], { freq: small ? Array.from({ length: n }, (_, i) => set.has(i) ? "0" : `1/${bound}`) : null });

    push(1, ["Trúng số cấm thì bốc lại?", "Hit a forbidden one? Draw again?"], [m ? `Ví dụ bốc trúng ${black[0]} thì phải bốc lại. Trung bình cần ${n}/${bound} ≈ ${(n / bound).toFixed(2)} lần. Nếu n = 100 001 mà cấm 100 000 số thì trung bình tới <b>100 001 lần</b>.` : "Ở đây không có số cấm nên không sao. Nhưng nếu n = 100 001 mà cấm 100 000 số thì trung bình phải bốc <b>100 001 lần</b>.", m ? `Say we draw ${black[0]}: draw again. On average that takes ${n}/${bound} ≈ ${(n / bound).toFixed(2)} draws. With n = 100,001 and 100,000 forbidden numbers it averages <b>100,001 draws</b>.` : "Nothing is forbidden here, so no harm. But with n = 100,001 and 100,000 forbidden numbers it takes <b>100,001 draws</b> on average."], { x: m ? black[0] : 0 });
    {
      const to = (x) => { while (set.has(x)) x = (x + 1) % n; return x; }, count = {};
      if (small) for (let x = 0; x < n; x++) count[to(x)] = (count[to(x)] || 0) + 1;
      const top = Object.keys(count).map(Number).filter((x) => count[x] > 1 && count[x] * bound > n).sort((a, b) => count[b] - count[a])[0], shown = top !== undefined;
      push(1, ["Trúng số cấm thì lấy số kế tiếp?", "Take the next allowed number instead?"], shown ? [`Chỉ bốc một lần, nhưng <b>không công bằng</b>: số ${top} gánh luôn phần của các số cấm dồn về nó, thành ${count[top]}/${n} thay vì 1/${bound}.`, `One draw, but <b>not fair</b>: ${top} also collects the share of the forbidden numbers that pass on to it, so it gets ${count[top]}/${n} instead of 1/${bound}.`] : ["Chỉ bốc một lần, nhưng <b>không công bằng</b>: số đứng ngay sau một dãy số cấm sẽ nhận hết phần của dãy đó.", "One draw, but <b>not fair</b>: a number right after a run of forbidden ones collects the share of the whole run."], { freq: small ? Array.from({ length: n }, (_, i) => set.has(i) ? "0" : `${count[i]}/${n}`) : null, hot: shown ? [top] : [] });
      push(1, ["Chép ra danh sách số được phép?", "Write out all the allowed numbers?"], [`Ở đây chỉ ${bound} số. Nhưng n có thể tới <b>1 tỉ</b>: riêng danh sách đã tốn khoảng 4 GB. Trong khi số cấm nhiều nhất chỉ 100 000.`, `Only ${bound} number${s(bound)} here. But n can be <b>1 billion</b>: the list alone would take about 4 GB. Yet at most 100,000 numbers are forbidden.`]);
    }

    push(2, [`Chỉ bốc trong ${bound} ô đầu`, `Draw only from the first ${bound}`], [`Có đúng ${bound} số được phép, nên chỉ cần <b>${bound} ô đầu</b>: 0 đến ${bound - 1}. Phần còn lại là đuôi, dài ${m} ô, bằng số lượng số cấm.`, `Exactly ${bound} number${s(bound)} ${bound === 1 ? "is" : "are"} allowed, so <b>${bound} front slot${s(bound)}</b> will do: 0 to ${bound - 1}. The rest is the tail: ${m} slot${s(m)}, as many as the forbidden numbers.`], { split: true, lines: [0, 1] });
    push(2, front.length ? ["Số cấm ở phần đầu cần người thế chỗ", "Forbidden front slots need stand-ins"] : ["Phần đầu không có số cấm", "The front has no forbidden number"], front.length
      ? [`Phần đầu có ${front.length} số cấm. Đuôi có ${m} ô, trong đó ${m - front.length} ô bị cấm, vậy còn <b>đúng ${front.length} ô tự do</b>. Vừa đủ để ghép đôi!`, `The front holds ${front.length} forbidden number${s(front.length)}. The tail has ${m} slot${s(m)}, ${m - front.length} of them forbidden, which leaves <b>exactly ${front.length} free</b>. A perfect match!`]
      : ["Mọi số cấm đều nằm ở đuôi, mà đuôi thì không bao giờ được bốc tới. Không cần ghép đôi gì cả.", "All forbidden numbers sit in the tail, and the tail is never drawn. No pairing is needed."], { split: true, hot: front.concat(small ? Array.from({ length: m }, (_, i) => bound + i).filter((x) => front.length && !set.has(x)) : []), lines: [2, 3] });

    let tail = n - 1;
    for (const b of black) {
      if (b >= bound) { push(2, [`Số cấm ${b}: bỏ qua`, `Forbidden ${b}: skip it`], [`${b} nằm ở đuôi, sẽ không bao giờ bị bốc trúng, nên không cần thế chỗ.`, `${b} is in the tail and can never be drawn, so it needs no stand-in.`], { split: true, hot: [b], tail, lines: [4, 5] }); continue; }
      const jumped = [];
      while (set.has(tail)) jumped.push(tail--);
      map.push([b, tail]);
      push(2, [`Số cấm ${b}: thế bằng ${tail}`, `Forbidden ${b}: use ${tail} instead`], [`${jumped.length ? `Con trỏ tail lùi qua số cấm ${jumped.join(", ")}. ` : ""}${tail} còn tự do, nên ghi <b>remap[${b}] = ${tail}</b>, rồi tail lùi một ô để ${tail} không bị dùng lại.`, `${jumped.length ? `The tail pointer steps back over the forbidden ${jumped.join(", ")}. ` : ""}${tail} is free, so note <b>remap[${b}] = ${tail}</b>, then tail steps back so that ${tail} is not used twice.`], { split: true, hot: [b, tail], tail, lines: [4, 5, 6, 7] });
      tail--;
    }
    const remap = new Map(map);
    for (const x of draws) {
      const y = remap.get(x) ?? x;
      if (set.has(y) || y >= n) throw new Error("picked a forbidden number");
      push(2, [`pick(): bốc được x = ${x}`, `pick(): the draw is x = ${x}`], remap.has(x) ? [`${x} là số cấm, nhưng trong remap đã có người thế chỗ. Đi theo mũi tên.`, `${x} is forbidden, but remap already has a stand-in for it. Follow the arrow.`] : [`${x} không có trong remap, tức là số được phép.`, `${x} is not in remap, so it is allowed.`], { split: true, x, lines: [8, 9] });
      outs.push(y);
      push(2, [`Trả về ${y}`, `Return ${y}`], remap.has(x) ? [`remap[${x}] = <b>${y}</b>. Không phải bốc lại lần nào.`, `remap[${x}] = <b>${y}</b>. No second draw was needed.`] : [`Trả về ngay chính nó: <b>${y}</b>.`, `Return it as it is: <b>${y}</b>.`], { split: true, x: y, from: x, got: true, lines: [10] });
    }
    push(3, ["Công bằng tuyệt đối", "Perfectly fair"], [`${bound} ô đầu ghép một-một với ${bound} số được phép. Ô nào cũng dễ trúng như nhau, nên mỗi số được phép ra với xác suất đúng <b>1/${bound}</b>.`, `The ${bound} front slot${s(bound)} pair one to one with the ${bound} allowed number${s(bound)}. All slots are equally likely, so each allowed number has chance exactly <b>1/${bound}</b>.`], { split: true, freq: small ? Array.from({ length: n }, (_, i) => set.has(i) ? "0" : `1/${bound}`) : null });
    push(3, ["Chi phí", "Cost"], [`Với m số cấm: dựng bảng <b>O(m)</b>, mỗi lần pick <b>O(1)</b> và chỉ một lần random. Bộ nhớ <b>O(m)</b>, không phụ thuộc n.`, `For m forbidden numbers: <b>O(m)</b> to build, <b>O(1)</b> per pick with a single random call. <b>O(m)</b> memory, whatever n is.`], { split: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có vài phần tử “hỏng” giữa một dải dài, đừng dời cả dải. Hãy <b>đổi chỗ</b> chúng với phần tử tốt ở cuối bằng một bảng băm nhỏ.", "When a few items of a long range are “bad”, do not move the whole range. <b>Swap</b> them with good items at the end, using a small hash map."], { split: true });
    return { n, m, bound, black: [...set], fronts: front.length, picks: draws.length, answer: map.map((x) => x[1]).sort((a, b) => a - b), steps };
  },

  draw(st, g, { n, m, bound, black, fronts, picks }) {
    const { W } = g, cw = Math.min(84, (W - 4) / n), c = Math.min(cw - 5, 54), x0 = (W - cw * n) / 2, X = (i) => x0 + (i + .5) * cw, arcs = fronts ? 28 + Math.min(70, n * cw * .13) : 6, y = arcs + c / 2 + 8, by = y + c / 2;
    for (let i = 0; i < n; i++) {
      const bad = black.includes(i), hot = st.hot.includes(i) || st.x === i, k = st.map.findIndex((p) => p[0] === i || p[1] === i), pair = k >= 0 && "g" + (k + 1) % 5;
      g.box("c" + i, X(i), y, c, c, { t: String(i), size: Math.min(22, c * .52), c: hot ? "red" : pair || "line", fill: pair || hot ? "tint" : bad ? "none" : "pane", on: hot, dash: bad, ink: bad ? "soft" : undefined, dim: st.split && i >= bound && !pair && !hot && .55 });
      if (bad) g.line("k" + i, X(i) - c / 2 + 5, y + c / 2 - 5, X(i) + c / 2 - 5, y - c / 2 + 5, { c: hot ? "red" : "soft", w: 2, layer: 2, dim: !hot });
    }
    st.map.forEach(([b, t], k) => { const far = X(t) - X(b); g.line("m" + b, X(b), y - c / 2 - 3, X(t), y - c / 2 - 4, { c: "g" + (k + 1) % 5, w: st.from === b || st.x === b ? 5 : 2.5, arrow: true, bend: Math.max(16, Math.min(arcs - 12, far * .24)) }); });
    // Under the cells: a chance for each number, or the pointers x and tail.
    if (st.freq) st.freq.forEach((f, i) => g.text("f" + i, X(i), by + 18, f, { size: Math.min(16, Math.max(13, cw * .36)), c: st.hot.includes(i) ? "red" : f === "0" ? "soft" : "g0", bold: f !== "0" }));
    if (st.x >= 0) g.tag("x", X(st.x), by + 3, by + 27, st.got ? [`trả về ${st.x}`, `return ${st.x}`] : `x = ${st.x}`);
    if (st.tail >= 0) g.tag("tail", X(st.tail), by + 3, by + 27, "tail", "g3");
    const zy = by + 48;
    if (st.split) {
      g.box("zf", (X(0) + X(bound - 1)) / 2, zy, bound * cw - 6, 8, { c: "g0", fill: "solid", r: 4 });
      if (m) g.box("zt", (X(bound) + X(n - 1)) / 2, zy, m * cw - 6, 8, { c: "soft", fill: "solid", r: 4 });
      const front = [`phần đầu: ${bound} ô để bốc`, `front: ${bound} to draw from`], back = [`đuôi: ${m} ô`, `tail: ${m}`], half = (w) => g.t(w).length * 3.9, fx = Math.max(half(front), Math.min((X(0) + X(bound - 1)) / 2, W - half(front))), limit = fx + half(front) + half(back) + 10;
      g.text("zfn", fx, zy + 19, front, { size: 14, c: "g0", bold: true });
      if (m) g.text("ztn", Math.min(W - half(back), Math.max(limit, (X(bound) + X(n - 1)) / 2)), limit + half(back) > W + half(back) ? zy + 38 : zy + 19, back, { size: 14, c: "soft", bold: true });
    }
    // The hash map and the numbers returned so far.
    const ry = zy + 62, wide = W >= 640, one = 58, lx = wide ? W / 2 - 180 : W / 2, ox = wide ? W / 2 + 180 : W / 2, oy = wide ? ry : ry + 62;
    if (st.split && fronts) {
      g.text("rt", lx, ry, "remap", { size: 15, bold: true, c: "ink" });
      for (let k = 0; k < fronts; k++) { const p = st.map[k]; g.box("r" + k, lx + (k - (fronts - 1) / 2) * one, ry + 28, one - 6, 28, { t: p ? `${p[0]} → ${p[1]}` : "", size: 15, c: p ? "g" + (k + 1) % 5 : "line", fill: p ? "tint" : "none", dash: !p, on: !!p && (st.from === p[0] || st.x === p[0]) }); }
    }
    if (st.outs.length) {
      const px = wide && !fronts ? W / 2 : ox;
      g.text("ot", px, fronts ? oy : ry, ["các số đã trả về", "numbers returned"], { size: 15, c: "ink", bold: true });
      st.outs.forEach((v, k) => g.box("o" + k, px + (k - (picks - 1) / 2) * 44, (fronts ? oy : ry) + 28, 36, 28, { t: String(v), size: 16, c: "g0", fill: "tint" }));
    }
    g.text("floor", 0, (fronts ? oy : ry) + 32, "");
  },
};
