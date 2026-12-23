const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 335, Self Crossing. A path that always turns left is drawn move by move, and each new segment is tested only against the ones three, four and five moves back. Viewers play, pause, step or scrub, switch language, change speed and try random paths.",
  samples: {
    main: { name: ["Xoắn ra rồi quay vào", "Out, then back in"], input: [[1, 1, 2, 2, 3, 3, 2, 2]] },
    touch: { name: ["Vừa chạm đuôi", "Just touching"], input: [[2, 3, 4, 3, 2]] },
    free: { name: ["Không cắt", "No crossing"], input: [[1, 2, 4, 5, 3, 2, 2, 1]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4), top = 2 + Math.floor(Math.random() * (n - 2)), roll = () => Math.floor(Math.random() * 2);
    return [Array.from({ length: n }, (_, i) => 1 + (i < top ? Math.floor(i / 2) : Math.max(0, Math.floor(top / 2) - Math.floor((i - top) / 2))) + roll())];
  },
  code: [
    "for i in range(3, len(d)):",
    ["    # kiểu 1: đụng đoạn i-3", "    # pattern 1: hits segment i-3"],
    "    if d[i] >= d[i-2] and d[i-1] <= d[i-3]:",
    "        return True",
    ["    # kiểu 2: gặp đoạn i-4 trên cùng một đường thẳng", "    # pattern 2: meets segment i-4 on the same line"],
    "    if i >= 4 and d[i-1] == d[i-3] and d[i] + d[i-4] >= d[i-2]:",
    "        return True",
    ["    # kiểu 3: đụng đoạn i-5", "    # pattern 3: hits segment i-5"],
    "    if (i >= 5 and d[i-2] >= d[i-4] and d[i] + d[i-4] >= d[i-2]",
    "            and d[i-1] <= d[i-3] and d[i-1] + d[i-5] >= d[i-3]):",
    "        return True",
    "return False",
  ],

  /* The corners of a path, and the first point where segment i meets segment j. */
  corners(d) {
    const p = [[0, 0]];
    d.forEach((v, i) => { const [x, y] = p[i], k = i % 4; p.push([x + (k === 1 ? -v : k === 3 ? v : 0), y + (k === 0 ? -v : k === 2 ? v : 0)]); });
    return p;
  },
  meet(p, i, j) {
    const [a, b, c, e] = [p[i], p[i + 1], p[j], p[j + 1]], span = (u, v, k) => [Math.min(u[k], v[k]), Math.max(u[k], v[k])];
    const lo = [0, 1].map((k) => Math.max(span(a, b, k)[0], span(c, e, k)[0])), hi = [0, 1].map((k) => Math.min(span(a, b, k)[1], span(c, e, k)[1]));
    if (lo[0] > hi[0] || lo[1] > hi[1]) return null;
    // Overlapping lines: the end nearer to where segment i starts.
    return Math.hypot(lo[0] - a[0], lo[1] - a[1]) <= Math.hypot(hi[0] - a[0], hi[1] - a[1]) ? lo : hi;
  },
  toys: [[3, 2, 2, 3], [2, 2, 3, 2, 2], [2, 2, 3, 4, 2, 3]],

  record([d]) {
    const n = d.length, steps = [], p = PROBLEM.corners(d), push = (part, title, text, extra = {}) => steps.push({ part, title, text, upto: n, ...extra });
    // Independent check: every pair of segments that do not share a corner.
    let first = null;
    const far = (at, i) => Math.hypot(at[0] - p[i][0], at[1] - p[i][1]);
    for (let i = 2; i < n && !first; i++) for (let j = 0; j < i - 1; j++) { const at = PROBLEM.meet(p, i, j); if (at && (!first || far(at, i) < far(first.at, i))) first = { i, j, at }; }

    push(0, ["Đi mãi và luôn rẽ trái", "Walk on, always turning left"], [`Đi <b>lên, sang trái, xuống, sang phải</b>, rồi lặp lại. Mỗi số trong hàng là độ dài một đoạn. Ở đây có ${n} đoạn.`, `Go <b>up, left, down, right</b>, then repeat. Each number in the row is the length of one segment. Here there ${n === 1 ? "is 1 segment" : `are ${n} segments`}.`], { upto: Math.min(4, n), names: true });
    push(0, ["Đường đi có tự chạm mình không?", "Does the path touch itself?"], first ? [`Có. Đoạn ${first.i} gặp một đoạn cũ ở <b>chấm đỏ</b>. Chỉ chạm nhẹ cũng tính.`, `Yes. Segment ${first.i} meets an older one at the <b>red dot</b>. Even a light touch counts.`] : ["Không. Đi hết mọi đoạn mà đường đi <b>không gặp lại chính nó</b>. Chỉ chạm nhẹ cũng tính là có.", "No. After all the segments the path <b>never meets itself</b>. Even a light touch would count."], { hit: first?.at });

    const pairs = Math.max(0, (n - 1) * (n - 2) / 2), dots = d.reduce((a, b) => a + b, 1);
    push(1, ["So mọi cặp đoạn thì chậm", "Comparing all pairs is slow"], [`Mỗi đoạn mới so với mọi đoạn cũ không kề nó: ${pairs} cặp ở đây, còn 100000 đoạn là <b>gần 5 tỉ cặp</b>. Đó là O(n²).`, `Each new segment against every older one not next to it: ${pairs} pair${pairs === 1 ? "" : "s"} here, but <b>almost 5 billion</b> for 100000 segments. That is O(n²).`], { rays: true });
    push(1, ["Ghi lại mọi điểm đã đi cũng không ổn", "Storing every point fails too"], [`Đường này qua tới ${dots} điểm. Nhưng mỗi đoạn có thể dài 100000, nên có thể phải nhớ tới <b>10 tỉ điểm</b>.`, `This path visits up to ${dots} points. But one segment may be 100000 long, so there could be <b>10 billion points</b> to store.`], { dots: true });

    const toy = (k, title, text, lines) => push(2, title, text, { toy: k, lines });
    push(2, ["Đoạn cũ bị các đoạn sau che mất", "Older segments are shielded"], ["Vì luôn rẽ trái, đường đi cuộn thành vòng. Lần chạm đầu tiên chỉ có thể là với đoạn <b>cách 3, 4 hoặc 5 bước</b>: những đoạn cũ hơn nằm khuất phía sau.", "Always turning left, the path coils. The first contact can only be with the segment <b>3, 4 or 5 moves back</b>: anything older lies hidden behind those."], { shield: true });
    toy(0, ["Kiểu 1: đụng đoạn i−3", "Pattern 1: hits segment i−3"], ["Đoạn i−1 không dài hơn i−3, nên ta còn ở <b>trong tầm</b> của i−3. Đoạn i dài ít nhất bằng i−2, nên <b>đụng tới</b> nó.", "Segment i−1 is no longer than i−3, so we are still <b>within its span</b>. Segment i is at least as long as i−2, so it <b>reaches</b> it."], [0, 1, 2, 3]);
    toy(1, ["Kiểu 2: gặp đoạn i−4", "Pattern 2: meets segment i−4"], ["Đoạn i−1 <b>bằng đúng</b> i−3, nên đoạn i nằm trên cùng đường thẳng với i−4. Hai đoạn cộng lại đủ dài bằng i−2 thì chúng gặp nhau.", "Segment i−1 <b>equals</b> i−3, so segment i lies on the same line as i−4. If the two together are as long as i−2, they meet."], [4, 5, 6]);
    toy(2, ["Kiểu 3: đụng đoạn i−5", "Pattern 3: hits segment i−5"], ["Đường đi đang xoắn ra thì quay vào. Đoạn i−1 hơi ngắn, nên đoạn i lọt vào phía trong i−3 và <b>đâm vào đoạn i−5</b>.", "The path was coiling out, then turns in. Segment i−1 is a bit short, so segment i slips inside i−3 and <b>runs into i−5</b>."], [7, 8, 9, 10]);

    let answer = false;
    const start = Math.min(3, n);
    push(2, [`${start === 1 ? "Đoạn đầu tiên" : `${start} đoạn đầu`} luôn an toàn`, `The first ${start === 1 ? "segment is" : `${start} segments are`} always safe`], ["Phải có ít nhất <b>4 đoạn</b> mới quay lại chạm được đường cũ, nên bắt đầu xét từ đoạn 3.", "It takes at least <b>4 segments</b> to come back to the old path, so checking starts at segment 3."], { upto: start, run: true, lines: [0] });
    for (let i = 3; i < n && !answer; i++) {
      const a = (k) => d[i - k], tests = [
        [[a(0) >= a(2), `${a(0)} ≥ ${a(2)}`], [a(1) <= a(3), `${a(1)} ≤ ${a(3)}`]],
        i >= 4 && [[a(1) === a(3), `${a(1)} = ${a(3)}`], [a(0) + a(4) >= a(2), `${a(0)} + ${a(4)} ≥ ${a(2)}`]],
        i >= 5 && [[a(2) >= a(4), `${a(2)} ≥ ${a(4)}`], [a(0) + a(4) >= a(2), `${a(0)} + ${a(4)} ≥ ${a(2)}`], [a(1) <= a(3), `${a(1)} ≤ ${a(3)}`], [a(1) + a(5) >= a(3), `${a(1)} + ${a(5)} ≥ ${a(3)}`]],
      ];
      const won = tests.findIndex((t) => t && t.every((x) => x[0])), shown = tests.slice(0, won < 0 ? 3 : won + 1);
      // For a pattern that fails, name its first false condition.
      const calc = shown.flatMap((t, k) => {
        if (!t) return [];
        const bad = t.find((x) => !x[0]);
        return [{ c: ["g0", "g1", "g3"][k], t: bad ? [`i−${k + 3}: ${bad[1]} <strong>sai</strong>`, `i−${k + 3}: ${bad[1]} <strong>no</strong>`] : [`i−${k + 3}: ${t.map((x) => x[1]).join(", ")} <strong>đúng</strong>`, `i−${k + 3}: ${t.map((x) => x[1]).join(", ")} <strong>yes</strong>`] }];
      });
      const look = { upto: i + 1, i, run: true, calc, near: Math.min(3, i - 2) };
      if (won < 0) {
        const inward = a(0) < a(2) || a(0) === a(2);
        push(2, [`Đoạn ${i}, dài ${d[i]}: chưa chạm`, `Segment ${i}, length ${d[i]}: no contact`], inward ? [`Nó ${a(0) === a(2) ? "chỉ bằng" : "ngắn hơn"} đoạn ${i - 2} (${a(0)} so với ${a(2)}). ${i === 3 ? "Kiểu 1 không xảy ra; hai kiểu kia cần thêm đoạn." : "Không kiểu nào đủ điều kiện."}`, `It is ${a(0) === a(2) ? "only as long as" : "shorter than"} segment ${i - 2} (${a(0)} against ${a(2)}). ${i === 3 ? "Pattern 1 fails; the other two need more segments." : "None of the patterns holds."}`] : [`Nó dài hơn đoạn ${i - 2}, nhưng đoạn ${i - 1} đã vượt qua đoạn ${i - 3} (${a(1)} > ${a(3)}), nên nó đi <b>vòng bên ngoài</b>.`, `It is longer than segment ${i - 2}, but segment ${i - 1} went past segment ${i - 3} (${a(1)} > ${a(3)}), so it passes <b>on the outside</b>.`], { ...look, lines: [0, 2, ...(i >= 4 ? [5] : []), ...(i >= 5 ? [8, 9] : [])] });
      } else {
        answer = true;
        const j = i - 3 - won, at = PROBLEM.meet(p, i, j);
        if (!at) throw new Error("the named segment is not hit");
        push(2, [`Đoạn ${i}, dài ${d[i]}: chạm đoạn ${j}!`, `Segment ${i}, length ${d[i]}: hits segment ${j}!`], [`Mọi điều kiện của <b>kiểu ${won + 1}</b> đều đúng, nên đoạn ${i} gặp đoạn ${j}. Trả về True ngay, không cần đi tiếp.`, `Every condition of <b>pattern ${won + 1}</b> holds, so segment ${i} meets segment ${j}. Return True at once, no need to walk on.`], { ...look, hit: at, won, lines: [[2, 3], [5, 6], [8, 9, 10]][won] });
      }
    }
    if (!answer) push(2, ["Hết đường mà không chạm", "The walk ends without contact"], ["Không đoạn nào khớp một trong ba kiểu, nên đường đi <b>không tự cắt</b>.", "No segment matched any of the three patterns, so the path <b>does not cross itself</b>."], { run: true, lines: [11] });
    if (answer !== !!first) throw new Error("recorded run differs from comparing all pairs");
    const last = steps[steps.length - 1], look = { upto: last.upto, hit: last.hit };
    push(3, answer ? ["Kết quả: có tự cắt", "Result: it crosses"] : ["Kết quả: không tự cắt", "Result: no crossing"], answer ? ["Trả về <b>True</b>. Chấm đỏ là nơi đường đi gặp lại chính nó.", "Return <b>True</b>. The red dot is where the path meets itself."] : ["Trả về <b>False</b>.", "Return <b>False</b>."], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi đoạn chỉ cần ba phép kiểm tra: thời gian <b>O(n)</b>. Không cần lưu gì thêm: bộ nhớ <b>O(1)</b>.", "Each segment needs just three tests: <b>O(n)</b> time. Nothing extra is stored: <b>O(1)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chuyển động bị ràng buộc chặt, hãy hỏi “<b>cái mới có thể gặp những cái cũ nào?</b>”. Thường chỉ là vài cái gần nhất.", "When a movement is tightly constrained, ask “<b>which older items can the new one meet?</b>”. Often it is only the few most recent."], look);
    return { d, p, n, answer, steps };
  },

  /* Draws a path inside a frame; o: upto, i, near (how many of i−3, i−4, i−5 to colour), hit, size. Returns the scale. */
  path(g, id, d, frame, o) {
    const [fx, fy, fw, fh] = frame, p = PROBLEM.corners(d), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const u = Math.min(o.unit || 56, fw / Math.max(w, 1), fh / Math.max(h, 1)), X = (x) => fx + (fw - w * u) / 2 + (x - x0) * u, Y = (y) => fy + (fh - h * u) / 2 + (y - y0) * u, tone = ["g0", "g1", "g3"];
    if (o.dots) for (let k = 0; k < d.length; k++) for (let s = 0; s < d[k]; s++) { const [a, b] = [p[k], p[k + 1]], f = s / d[k]; g.box(`${id}q${k}-${s}`, X(a[0] + (b[0] - a[0]) * f), Y(a[1] + (b[1] - a[1]) * f), 8, 8, { r: 4, c: "g1", fill: "solid" }); }
    const mid = (k) => [(X(p[k][0]) + X(p[k + 1][0])) / 2, (Y(p[k][1]) + Y(p[k + 1][1])) / 2];
    // A label moves off the middle of its segment when the contact point or an earlier label is there.
    const put = [], spot = (k) => {
      const at = (f) => [0, 1].map((q) => p[k][q] + (p[k + 1][q] - p[k][q]) * f), away = (f) => { const [x, y] = at(f); return o.hit ? Math.hypot(x - o.hit[0], y - o.hit[1]) * u : 99; };
      const free = (f) => { const [x, y] = at(f); return put.every(([a, b]) => Math.abs(X(x) - a) > 40 || Math.abs(Y(y) - b) > 18); };
      const [x, y] = at([.5, .2, .8, .05, .95].find((f) => away(f) > 24 && free(f)) ?? (away(.1) > away(.9) ? .1 : .9));
      if (o.i === k || o.i - k >= 3 && o.i - k < 3 + (o.near || 0)) put.push([X(x), Y(y)]);
      return [X(x), Y(y)];
    };
    for (let k = 0; k <= Math.min(o.upto, d.length - 1); k++) {
      const back = o.i - k, now = back === 0, named = back >= 3 && back < 3 + (o.near || 0), a = p[k], b = k < o.upto ? p[k + 1] : a;
      g.line(id + k, X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), { c: now ? "red" : named ? tone[back - 3] : "soft", w: now || named ? 5 : 3, arrow: k === o.upto - 1, dim: o.i !== undefined && !now && !named && back > 2 });
      // Every turn is a left turn, so the right-hand side of a segment is its outside.
      if (k >= o.upto) continue;
      const side = [[1, 0], [0, -1], [-1, 0], [0, 1]][k % 4], [mx, my] = spot(k), text = o.names ? [["lên", "up"], ["trái", "left"], ["xuống", "down"], ["phải", "right"]][k % 4] : now ? "i" : named ? "i−" + back : null;
      if (text && !o.plain) g.text(id + "n" + k, mx + side[0] * (o.names ? 26 : 17), my + side[1] * 14, text, { size: 15, bold: true, c: now ? "red" : named ? tone[back - 3] : "ink" });
    }
    if (o.rays) for (let k = 0; k < d.length - 2; k++) g.line(id + "r" + k, ...mid(d.length - 1), ...mid(k), { c: "red", w: 1.5, dash: true, layer: 1 });
    g.box(id + "o", X(0), Y(0), 9, 9, { r: 5, c: "ink", fill: "solid" });
    if (o.hit) g.box(id + "hit", X(o.hit[0]), Y(o.hit[1]), o.plain ? 11 : 17, o.plain ? 11 : 17, { r: 9, c: "red", fill: "solid" });
  },

  draw(st, g, { d, n }) {
    const { W } = g, side = W >= 640, tone = ["g0", "g1", "g3"], toy = st.toy !== undefined, D = toy ? PROBLEM.toys[st.toy] : d, m = D.length, i = toy ? m - 1 : st.i;
    const main = side && st.part > 1 ? W * .66 : W, c = Math.min(44, (W - 8) / Math.max(m + 1, 4)), rowX = (k) => (main - c * (m + 1)) / 2 + c * (k + 1.5), y = 40, high = side ? 318 : 214, top = 104;
    // The numbers, with the same names and colours as the segments.
    g.text("d", rowX(-1), y, "d", { size: 18, bold: true, c: "ink" });
    D.forEach((v, k) => {
      const back = i - k, now = back === 0, named = i !== undefined && back >= 3 && back < 3 + (toy ? 3 : st.near), hot = toy ? back === st.toy + 3 : named, off = !toy && k >= st.upto;
      g.box((toy ? "t" : "c") + k, rowX(k), y, c - 4, c - 4, { t: v, size: 17, c: now ? "red" : hot ? tone[back - 3] : "line", fill: now || hot ? "tint" : "pane", on: now || hot, dim: off });
      g.text("ix" + k, rowX(k), y - c / 2 - 8, k, { size: 13 });
      if (i !== undefined && back >= 0 && back <= 5) g.text("nm" + k, rowX(k), y + c / 2 + 9, back ? "i−" + back : "i", { size: 14, bold: now || hot, c: now ? "red" : hot ? tone[back - 3] : "soft" });
    });
    const unit = side ? 78 : 56, frame = [30, top, main - 60, high - 14];
    if (toy) PROBLEM.path(g, "T" + st.toy + "-", D, frame, { unit, upto: m, i, near: 3, hit: PROBLEM.meet(PROBLEM.corners(D), m - 1, m - 4 - st.toy) });
    else if (st.shield) PROBLEM.path(g, "S", [1, 2, 3, 4, 5, 6, 7, 8], frame, { unit, upto: 8, i: 7, near: 3 });
    else PROBLEM.path(g, "p", d, frame, { ...st, unit });
    // On a wide screen the three patterns stay in view.
    if (side && st.part > 1) PROBLEM.toys.forEach((t, k) => {
      const lit = st.won === k || st.toy === k, py = 20 + k * 140, px = main + 16, pw = W - px - 4;
      g.box("P" + k, px + pw / 2, py + 62, pw, 128, { c: lit ? "red" : "line", fill: lit ? "tint" : "none", on: lit, layer: 0 });
      g.text("Pn" + k, px + 14, py + 40, ["Kiểu " + (k + 1), "Pattern " + (k + 1)], { a: "start", bold: true, size: 16, c: tone[k] });
      g.text("Pt" + k, px + 14, py + 64, [k === 1 ? "i gặp i−4" : "i đụng i−" + (k + 3), (k === 1 ? "i meets i−4" : "i hits i−" + (k + 3))], { a: "start", size: 15 });
      PROBLEM.path(g, "M" + k + "-", t, [px + 110, py + 12, pw - 124, 100], { upto: t.length, i: t.length - 1, near: 3, plain: true, hit: PROBLEM.meet(PROBLEM.corners(t), t.length - 1, t.length - 4 - k) });
    });
    g.text("floor", 0, top + high - 8, "");
  },
};
