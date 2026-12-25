const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 56, Merge Intervals. Bars on a number line slide into order by start, then one sweep stretches the last merged bar or opens a new one. Viewers play, pause, step or scrub, switch language, change speed and try random intervals. It reads like a sweep line visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[8, 10], [1, 3], [15, 18], [2, 6], [16, 17], [9, 12]]] },
    touch: { name: ["Chạm đầu mút", "Touching ends"], input: [[[4, 7], [1, 4], [9, 11]]] },
    chain: { name: ["Một dây chuyền", "One long chain"], input: [[[6, 9], [2, 4], [12, 14], [3, 7], [8, 13]]] },
  },
  random() {
    return [Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => { const a = Math.floor(Math.random() * 18); return [a, a + 1 + Math.floor(Math.random() * 5)]; })];
  },
  code: [
    ["intervals.sort(key=lambda iv: iv[0])   # theo đầu trái", "intervals.sort(key=lambda iv: iv[0])   # by start"],
    "merged = []",
    "for start, end in intervals:",
    "    if merged and start <= merged[-1][1]:",
    ["        # chồng lên khoảng cuối: kéo dài nó", "        # overlaps the last one: stretch it"],
    "        merged[-1][1] = max(merged[-1][1], end)",
    "    else:",
    "        merged.append([start, end])",
    "return merged",
  ],

  record([given]) {
    const iv = given.map((x) => [...x]), n = iv.length, steps = [], ids = [...iv.keys()], s = ([a, b]) => `[${a}, ${b}]`;
    let order = [...ids], merged = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: [...order], merged: merged.map((x) => [...x]), ...extra });
    const hit = (a, b) => a[0] <= b[1] && b[0] <= a[1];

    // Independent answer: grow groups until no two of them overlap.
    let pool = iv.map((x) => [...x]);
    for (let again = true; again;) {
      again = false;
      for (let i = 0; i < pool.length && !again; i++) for (let j = i + 1; j < pool.length && !again; j++) if (hit(pool[i], pool[j])) {
        pool[i] = [Math.min(pool[i][0], pool[j][0]), Math.max(pool[i][1], pool[j][1])];
        pool.splice(j, 1);
        again = true;
      }
    }
    pool.sort((a, b) => a[0] - b[0]);

    push(0, ["Các khoảng theo thứ tự bất kỳ", "Intervals in any order"], [`Có ${n} khoảng trên trục số. Khoảng nào <b>chồng lên nhau</b> thì gộp làm một. Chỉ chạm nhau ở một điểm cũng tính.`, `There ${n === 1 ? "is 1 interval" : `are ${n} intervals`} on the number line. Those that <b>overlap</b> must become one. Sharing a single point counts too.`]);
    push(0, [`Kết quả cần có: ${pool.length} khoảng`, `The result we want: ${pool.length} interval${pool.length === 1 ? "" : "s"}`], [`Hàng dưới cùng là phần được phủ: <b>${pool.map(s).join(", ")}</b>. Làm sao tìm ra nó nhanh?`, `The bottom row shows what is covered: <b>${pool.map(s).join(", ")}</b>. How do we find it fast?`], { merged: pool });

    // The trap: one pass in the given order, looking only at the group made last.
    const groups = [];
    let bad = null;
    for (const i of ids) {
      const last = groups[groups.length - 1];
      if (last && hit(last.r, iv[i])) { last.r = [Math.min(last.r[0], iv[i][0]), Math.max(last.r[1], iv[i][1])]; last.m.push(i); } else groups.push({ r: [...iv[i]], m: [i] });
      const now = groups[groups.length - 1], old = groups.slice(0, -1).find((x) => hit(x.r, now.r));
      if (old) { bad = { i, old, now }; break; }
    }
    push(1, ["Đi một lượt theo thứ tự đã cho?", "One pass in the given order?"], bad
      ? [`Xét tới ${s(iv[bad.i])}, nếu chỉ so với nhóm ngay trước thì ta giữ <b>${s(bad.old.r)}</b> và <b>${s(bad.now.r)}</b> thành hai nhóm riêng. Sai: chúng chồng lên nhau.`, `At ${s(iv[bad.i])}, checking only the group just before keeps <b>${s(bad.old.r)}</b> and <b>${s(bad.now.r)}</b> as two separate groups. Wrong: they overlap.`]
      : ["Với thứ tự này thì may mắn đúng. Nhưng nếu một khoảng tới muộn chồng lên một nhóm <b>cũ hơn</b>, việc chỉ so với nhóm ngay trước sẽ bỏ sót.", "With this order it happens to work. But if a late interval overlaps an <b>older</b> group, checking only the group just before would miss it."], bad ? { clash: [Math.max(bad.old.r[0], bad.now.r[0]), Math.min(bad.old.r[1], bad.now.r[1])], hot: [...bad.old.m, ...bad.now.m] } : {});
    const pairs = n * (n - 1) / 2;
    push(1, ["Vậy so mọi cặp với nhau?", "Then compare every pair?"], [`${n} khoảng có ${pairs} cặp, và cứ gộp xong lại phải so tiếp vì khoảng vừa lớn lên. Với 10.000 khoảng, chỉ một lượt đã gần <b>50 triệu</b> cặp.`, `${n} interval${n === 1 ? " has" : "s have"} ${pairs} pair${pairs === 1 ? "" : "s"}, and after each merge we must compare again because the interval grew. For 10,000 intervals one round is already about <b>50 million</b> pairs.`]);

    order.sort((a, b) => iv[a][0] - iv[b][0]);
    push(2, ["Sắp xếp theo đầu trái", "Sort by start"], ["Các thanh xếp thành bậc thang: đầu trái <b>không bao giờ lùi lại</b>. Từ giờ ta xét từ trên xuống.", "The bars form a staircase: the start <b>never moves back</b>. From now on we go from top to bottom."], { lines: [0, 1], stairs: true });
    push(2, ["Chỉ cần nhìn nhóm cuối", "Only the last group matters"], ["Khoảng mới bắt đầu không sớm hơn nhóm cuối, mà các nhóm trước đã <b>kết thúc trước</b> khi nhóm cuối bắt đầu. Nên nó không thể chạm tới chúng.", "A new interval starts no earlier than the last group did, and the older groups <b>ended before</b> that. So it can never touch them."], { lines: [2], stairs: true });
    order.forEach((id, k) => {
      const [a, b] = iv[id], last = merged[merged.length - 1], base = { cur: id, seen: k };
      const chip = () => [{ c: "g2", t: `merged <strong>${merged.map(s).join(", ")}</strong>` }];
      if (last && a <= last[1]) {
        const e = last[1];
        last[1] = Math.max(e, b);
        push(2, b > e ? [`${a} ≤ ${e}: kéo dài nhóm cuối`, `${a} ≤ ${e}: stretch the last group`] : [`${a} ≤ ${e}: đã nằm gọn bên trong`, `${a} ≤ ${e}: already covered`], b > e
          ? [`${s(iv[id])} bắt đầu ${a === e ? "đúng ngay" : "trước"} vạch ${e}, nên ${a === e ? "chạm" : "chồng lên"} nhóm cuối. Đầu phải mới = max(${e}, ${b}) = <b>${last[1]}</b>.`, `${s(iv[id])} starts ${a === e ? "exactly at" : "before"} the line at ${e}, so it ${a === e ? "touches" : "overlaps"} the last group. New end = max(${e}, ${b}) = <b>${last[1]}</b>.`]
          : [`max(${e}, ${b}) = <b>${last[1]}</b>, nhóm không đổi. Nếu gán thẳng đầu phải = ${b} mà quên max, nhóm có thể bị <b>co lại</b>.`, `max(${e}, ${b}) = <b>${last[1]}</b>, so the group stays the same. Setting the end straight to ${b}, without max, could <b>shrink</b> a group.`], { ...base, wall: e, lines: [2, 3, 4, 5], calc: chip() });
      } else {
        merged.push([a, b]);
        push(2, last ? [`${a} > ${last[1]}: mở nhóm mới`, `${a} > ${last[1]}: open a new group`] : [`${s(iv[id])} mở nhóm đầu tiên`, `${s(iv[id])} opens the first group`], last
          ? [`${s(iv[id])} bắt đầu sau vạch ${last[1]}: có khoảng hở. Nhóm cũ ${s(last)} <b>đóng lại vĩnh viễn</b>, vì các khoảng sau còn bắt đầu xa hơn hoặc bằng ${a}.`, `${s(iv[id])} starts after the line at ${last[1]}: there is a gap. The old group ${s(last)} is <b>closed for good</b>, since all later starts are ${a} or more.`]
          : ["Chưa có nhóm nào, nên khoảng đầu tiên được chép thẳng xuống kết quả.", "There is no group yet, so the first interval goes straight to the result."], { ...base, wall: last ? last[1] : undefined, lines: [2, 6, 7], calc: chip() });
      }
    });
    if (JSON.stringify(pool) !== JSON.stringify(merged)) throw new Error("recorded run differs from pairwise merging");
    const look = { seen: n, calc: [{ c: "g2", t: `merged <strong>${merged.map(s).join(", ")}</strong>` }] };
    push(3, ["Xong", "Done"], [`Từ ${n} khoảng còn <b>${merged.length}</b>, đã theo thứ tự và không còn chồng nhau.`, `${n} interval${n === 1 ? " leaves" : "s became"} <b>${merged.length}</b>, in order and free of overlaps.`], { ...look, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp tốn <b>O(n log n)</b>, lượt quét chỉ tốn O(n). Kết quả cần <b>O(n)</b> bộ nhớ.", "Sorting takes <b>O(n log n)</b>, the sweep only O(n). The result needs <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp bài về khoảng, hãy thử <b>sắp xếp theo đầu trái</b> trước. Nhờ đó mỗi khoảng chỉ cần so với <b>một</b> nhóm, thay vì tất cả.", "For interval problems, try <b>sorting by start</b> first. Then each interval is compared with just <b>one</b> group instead of all of them."], look);
    return { iv, n, answer: merged, steps };
  },

  draw(st, g, { iv, n }) {
    const { W } = g, phone = W < 500, rowH = phone ? 31 : 36, bar = phone ? 18 : 22, col = phone ? 66 : 96, total = Math.min(W, 980), x0 = (W - total) / 2, left = x0 + col + 10, wide = total - col - 24;
    const lo = Math.min(...iv.map((x) => x[0])), hi = Math.max(...iv.map((x) => x[1]), lo + 1), X = (v) => left + (v - lo) / (hi - lo) * wide;
    const top = 28, Y = (r) => top + (r + .5) * rowH, out = Y(n) + 12, axis = out + rowH / 2 + 4;
    const gap = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((d) => (hi - lo) / d * (phone ? 26 : 34) <= wide) || 10000;
    for (let v = Math.ceil(lo / gap) * gap; v <= hi; v += gap) {
      g.line("v" + v, X(v), top, X(v), axis, { c: "line", w: 1 });
      g.text("n" + v, X(v), axis + 13, String(v), { size: 13 });
    }
    g.line("axis", left - 6, axis, left + wide + 6, axis, { c: "soft", w: 2 });
    g.line("rule", x0, out - rowH / 2 - 5, x0 + total, out - rowH / 2 - 5, { c: "soft", w: 1, dash: true });
    if (st.clash) {
      const [a, b] = st.clash;
      g.box("clash", (X(a) + X(b)) / 2, (top + Y(n - 1) + rowH / 2) / 2, Math.max(4, X(b) - X(a)), Y(n - 1) + rowH / 2 - top, { layer: 0, r: 2, c: "red", fill: "tint", dash: true });
      g.text("clash_", Math.max(x0 + 60, Math.min(x0 + total - 60, (X(a) + X(b)) / 2)), 12, ["chồng nhau", "overlap"], { size: 14, bold: true, c: "red" });
    }
    st.order.forEach((id, r) => {
      const [a, b] = iv[id], cur = st.cur === id, hot = st.hot?.includes(id), done = st.seen !== undefined && r < st.seen, c = cur || hot ? "red" : done ? "g2" : "g0";
      g.text("t" + id, x0 + col - 4, Y(r), `[${a}, ${b}]`, { a: "end", size: phone ? 14 : 16, c: cur || hot ? "red" : "ink", bold: cur || hot });
      g.box("b" + id, (X(a) + X(b)) / 2, Y(r), Math.max(7, X(b) - X(a)), bar, { r: 5, c, fill: "tint", on: cur || hot, dim: st.hot && !hot || st.seen !== undefined && !cur && !done && .55 });
    });
    if (st.stairs) for (let r = 0; r + 1 < n; r++) {
      const p = iv[st.order[r]][0], q = iv[st.order[r + 1]][0];
      g.line("s" + r, X(p), Y(r) + bar / 2, X(q), Y(r + 1) - bar / 2, { c: "red", w: 3, layer: 2 });
    }
    g.text("m", x0 + col - 4, out, ["kết quả", "merged"], { a: "end", size: phone ? 14 : 16, bold: true, c: "g2" });
    st.merged.forEach(([a, b], k) => g.box("m" + k, (X(a) + X(b)) / 2, out, Math.max(7, X(b) - X(a)), bar + 2, { r: 5, c: "g2", fill: "solid" }));
    if (st.wall !== undefined) {
      g.line("wall", X(st.wall), 23, X(st.wall), out + rowH / 2 - 2, { c: "g1", w: 3, dash: true, layer: 2 });
      const words = [`nhóm cuối hết ở ${st.wall}`, `last group ended at ${st.wall}`], half = g.t(words).length * 3.9 + 4;
      g.text("wall_", Math.max(x0 + half, Math.min(x0 + total - half, X(st.wall))), 12, words, { size: 14, bold: true, c: "g1" });
    }
    g.text("floor", 0, axis + 14, "");
  },
};
