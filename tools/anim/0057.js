const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 57, Insert Interval. A new bar drops onto a number line of sorted bars, absorbs every bar it touches and grows, while the bars before and after it are copied unchanged. Viewers play, pause, step or scrub, switch language, change speed and try random intervals. It reads like an interval visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]] },
    gap: { name: ["Vừa khe trống", "Fits a gap"], input: [[[1, 2], [7, 9], [11, 13]], [4, 5]] },
    all: { name: ["Nuốt tất cả", "Swallows all"], input: [[[2, 3], [5, 7], [9, 10]], [3, 12]] },
  },
  random() {
    const list = [], r = (k) => Math.floor(Math.random() * k);
    for (let p = r(3); p < 17 && list.length < 5;) { const e = p + 1 + r(3); list.push([p, e]); p = e + 1 + r(3); }
    const a = r(14);
    return [list, [a, a + 1 + r(7)]];
  },
  code: [
    "start, end = newInterval",
    ["# 1. kết thúc trước start: giữ nguyên", "# 1. ends before start: keep as it is"],
    "while i < n and intervals[i][1] < start:",
    "    result.append(intervals[i]); i += 1",
    ["# 2. chồng lên: hút vào khoảng mới", "# 2. overlaps: absorb it"],
    "while i < n and intervals[i][0] <= end:",
    "    start = min(start, intervals[i][0])",
    "    end = max(end, intervals[i][1]); i += 1",
    "result.append([start, end])",
    ["# 3. phần còn lại: giữ nguyên", "# 3. the rest: keep as it is"],
    "result.extend(intervals[i:])",
    "return result",
  ],

  record([list, fresh]) {
    const n = list.length, steps = [], s = ([a, b]) => `[${a},\u00a0${b}]`, all = (l) => l.map(s).join(", ") || "[]";
    let [start, end] = fresh, i = 0;
    const res = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, now: [start, end], res: res.map((x) => ({ ...x })), ...extra });
    const chips = () => [{ c: "g1", t: `start <strong>${start}</strong>` }, { c: "g1", t: `end <strong>${end}</strong>` }];

    // Independent answer: append, sort, merge.
    const pool = [...list, fresh].map((x) => [...x]).sort((a, b) => a[0] - b[0]), want = [];
    for (const [a, b] of pool) { const l = want[want.length - 1]; if (l && a <= l[1]) l[1] = Math.max(l[1], b); else want.push([a, b]); }
    // Which block every interval belongs to: 0 before, 1 overlapping, 2 after the new one.
    const kind = list.map(([a, b]) => b < fresh[0] ? 0 : a > fresh[1] ? 2 : 1), hits = list.filter((_, k) => kind[k] === 1);

    push(0, ["Danh sách đã gọn, thêm một khoảng", "A tidy list, plus one interval"], n ? [`${n} khoảng có sẵn đã <b>theo thứ tự</b> và <b>không chồng nhau</b>. Giờ ta phải thêm khoảng mới ${s(fresh)}.`, `The ${n === 1 ? "one interval in the list is" : `${n} intervals in the list are`} <b>in order</b> and <b>do not overlap</b>. Now we must add the new interval ${s(fresh)}.`] : [`Danh sách đang rỗng. Ta phải thêm khoảng mới ${s(fresh)}.`, `The list is empty. We must add the new interval ${s(fresh)}.`]);
    push(0, ["Sau khi thêm vẫn phải gọn", "It must stay tidy"], [`Kết quả cần có: <b>${all(want)}</b>. Khoảng nào chồng lên hoặc chạm vào khoảng mới thì gộp làm một.`, `The result we want: <b>${all(want)}</b>. Anything that overlaps or touches the new interval is merged with it.`], { res: want.map((r, k) => ({ r, k: 1, id: "w" + k })) });

    push(1, ["Chỉ cần chèn vào đúng chỗ?", "Just slot it in?"], hits.length
      ? [`Nếu chỉ đặt ${s(fresh)} vào theo thứ tự thì nó <b>đè lên ${hits.length} khoảng</b>: ${all(hits)}. Danh sách không còn gọn nữa.`, `If we only put ${s(fresh)} in its place by order, it <b>collides with ${hits.length} interval${hits.length === 1 ? "" : "s"}</b>: ${all(hits)}. The list is no longer tidy.`]
      : [`Lần này ${s(fresh)} không đè lên ai nên chèn là xong. Nhưng khoảng mới dài hơn có thể đè lên <b>nhiều khoảng</b> cùng lúc.`, `This time ${s(fresh)} hits nothing, so slotting it in works. But a longer one could collide with <b>many intervals</b> at once.`], { band: true, hot: true });
    push(1, ["Hay sắp xếp rồi gộp lại từ đầu?", "Or sort and merge from scratch?"], ["Thêm vào cuối, sắp xếp, rồi gộp như bài 56: đúng, nhưng tốn <b>O(n log n)</b>. Danh sách <b>đã sắp xếp sẵn</b>, làm lại việc đó là phí.", "Append it, sort, then merge as in problem 56: correct, but <b>O(n log n)</b>. The list is <b>already sorted</b>, so that work is wasted."]);

    const cnt = [0, 1, 2].map((k) => kind.filter((x) => x === k).length);
    push(2, ["Khoảng mới chia danh sách làm ba", "The new one splits the list in three"], [`Vì đã sắp xếp, các khoảng rơi vào ba khúc liền nhau: <b>trước</b> (${cnt[0]}), <b>chồng lên</b> (${cnt[1]}), <b>sau</b> (${cnt[2]}). Chỉ khúc giữa phải thay đổi.`, `Since the list is sorted, it falls into three blocks in a row: <b>before</b> (${cnt[0]}), <b>overlapping</b> (${cnt[1]}), <b>after</b> (${cnt[2]}). Only the middle one changes.`], { band: true, split: true, calc: chips(), lines: [0] });
    const base = { band: true, split: true };
    while (i < n && list[i][1] < start) {
      res.push({ r: list[i], k: 0, id: i });
      push(2, [`${list[i][1]} < ${start}: chép ${s(list[i])}`, `${list[i][1]} < ${start}: copy ${s(list[i])}`], [`${s(list[i])} kết thúc trước khi khoảng mới bắt đầu, nên <b>giữ nguyên</b>.`, `${s(list[i])} ends before the new interval starts, so it <b>stays as it is</b>.`], { ...base, i, calc: chips(), lines: [1, 2, 3] });
      i++;
    }
    const first = i;
    while (i < n && list[i][0] <= end) {
      const [a, b] = list[i], was = [start, end];
      start = Math.min(start, a); end = Math.max(end, b);
      const grew = start !== was[0] || end !== was[1];
      push(2, [`${a} ≤ ${was[1]}: hút ${s(list[i])} vào`, `${a} ≤ ${was[1]}: absorb ${s(list[i])}`], [`${i === first ? `Nó kết thúc ở ${b} ≥ ${was[0]} và bắt đầu ở ${a} ≤ ${was[1]}, nên có chồng. ` : ""}start = min(${was[0]}, ${a}) = ${start}, end = max(${was[1]}, ${b}) = ${end}. ${grew ? `Khoảng mới <b>lớn lên</b> thành ${s([start, end])}.` : "Nó đã nằm gọn trong khoảng mới."}`,
        `${i === first ? `It ends at ${b} ≥ ${was[0]} and starts at ${a} ≤ ${was[1]}, so they overlap. ` : ""}start = min(${was[0]}, ${a}) = ${start}, end = max(${was[1]}, ${b}) = ${end}. ${grew ? `The new interval <b>grows</b> to ${s([start, end])}.` : "It was already inside the new one."}`], { ...base, i, calc: chips(), lines: [4, 5, 6, 7] });
      i++;
    }
    res.push({ r: [start, end], k: 1, id: "new" });
    push(2, i < n ? [`${list[i][0]} > ${end}: hết phần chồng`, `${list[i][0]} > ${end}: no more overlap`] : ["Hết danh sách", "End of the list"], [`${i < n ? `${s(list[i])} bắt đầu sau ${end}, nên khoảng mới không lớn thêm nữa.` : "Không còn khoảng nào để hút."} Ghi <b>${s([start, end])}</b> vào kết quả.`, `${i < n ? `${s(list[i])} starts after ${end}, so the new interval stops growing.` : "Nothing is left to absorb."} Write <b>${s([start, end])}</b> to the result.`], { ...base, i: i < n ? i : undefined, calc: chips(), lines: [5, 8] });
    if (i < n) {
      const rest = list.slice(i);
      for (let k = i; k < n; k++) res.push({ r: list[k], k: 2, id: k });
      push(2, ["Chép nốt phần sau", "Copy the rest"], [`Danh sách đã sắp xếp, nên ${rest.length === 1 ? "khoảng còn lại" : `cả ${rest.length} khoảng còn lại`} (${all(rest)}) đều nằm sau. <b>Giữ nguyên</b>, không cần kiểm tra.`, `The list is sorted, so ${rest.length === 1 ? "the remaining interval" : `all ${rest.length} remaining intervals`} (${all(rest)}) must come after. <b>Copy</b> without checking.`], { ...base, calc: chips(), lines: [9, 10] });
    }
    const answer = res.map((x) => [...x.r]);
    if (JSON.stringify(answer) !== JSON.stringify(want)) throw new Error("recorded run differs from sort and merge");
    const look = { split: true };
    push(3, ["Xong", "Done"], [`Kết quả: <b>${all(answer)}</b>.`, `Result: <b>${all(answer)}</b>.`], { ...look, lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi khoảng được xét đúng một chỗ trong một lượt đi: thời gian <b>O(n)</b>, không cần sắp xếp. Kết quả cần O(n) bộ nhớ.", "Each interval is handled once in a single pass: <b>O(n)</b> time, no sorting. The result needs O(n) memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dữ liệu đã sắp xếp thì hãy chia nó thành <b>trước, chồng lên, sau</b>. Chỉ khúc giữa cần tính toán, hai khúc kia chép nguyên.", "When the data is sorted, split it into <b>before, overlapping, after</b>. Only the middle needs work; the other two are copied."], look);
    return { list, fresh, n, kind, answer, steps };
  },

  draw(st, g, { list, fresh, kind }) {
    const { W } = g, phone = W < 500, total = Math.min(W, 980), x0 = (W - total) / 2, col = phone ? 54 : 90, left = x0 + col + 12, wide = total - col - 28, size = phone ? 14 : 16;
    const lo = Math.min(fresh[0], ...list.map((x) => x[0])), hi = Math.max(fresh[1], lo + 1, ...list.map((x) => x[1])), X = (v) => left + (v - lo) / (hi - lo) * wide;
    const h = phone ? 22 : 28, up = phone ? 0 : 6, A = 59 + up, B = A + 84 + up, C = B + 46 + up, axis = C + 62 + up, COL = ["g0", "g1", "g3"], mid = ([a, b]) => (X(a) + X(b)) / 2, len = ([a, b]) => Math.max(7, X(b) - X(a));
    const gap = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000].find((d) => (hi - lo) / d * (phone ? 26 : 34) <= wide) || 1e5;
    const label = (key, r, y, o) => { const t = `[${r[0]}, ${r[1]}]`, half = t.length * size * .25 + 2; g.text(key, Math.max(left - 10 + half, Math.min(W - half, mid(r))), y, t, { size, ...o }); };
    for (let v = Math.ceil(lo / gap) * gap; v <= hi; v += gap) {
      g.line("v" + v, X(v), A - h / 2 - 2, X(v), axis, { c: "line", w: 1 });
      g.text("n" + v, X(v), axis + 13, String(v), { size: 13 });
    }
    g.line("axis", left - 6, axis, left + wide + 6, axis, { c: "soft", w: 2 });
    if (st.band) g.box("band", mid(st.now), (A - h / 2 - 4 + C + h / 2 + 4) / 2, len(st.now), C - A + h + 8, { layer: 0, r: 3, c: "g1", fill: "tint", dash: true });
    const name = (key, y, words, c) => g.text(key, x0 + col, y, words, { a: "end", size, bold: true, c });
    name("A", A, ["đã có", "list"], "ink"); name("B", B, ["mới", "new"], "g1"); name("C", C, ["kết quả", "result"], "ink");
    list.forEach((r, i) => {
      const cur = st.i === i, c = st.split ? COL[kind[i]] : st.hot && kind[i] === 1 ? "red" : "g0";
      label("ta" + i, r, i % 2 ? 26 + up : 9 + up, { c: cur ? "red" : "ink", bold: cur });
      g.line("la" + i, mid(r), i % 2 ? 35 + up : 18 + up, mid(r), A - h / 2 - 2, { c: "line", w: 1 });
      g.box("a" + i, mid(r), A, len(r), h, { r: 5, c, fill: "tint", on: cur || c === "red" });
      if (cur) g.tag("i", mid(r), A + h / 2 + 3, A + h / 2 + 27, "i", "red");
    });
    if (!list.length) g.text("none", left + wide / 2, A, ["(rỗng)", "(empty)"], { size });
    label("tb", st.now, B - h / 2 - 12, { c: "g1", bold: true });
    g.box("b", mid(st.now), B, len(st.now), h, { r: 5, c: "g1", fill: "solid" });
    st.res.forEach(({ r, k, id }, i) => {
      const c = st.part ? COL[k] : "g2";
      g.box("c" + id, mid(r), C, len(r), h, { r: 5, c, fill: "tint", on: true, from: [mid(r), typeof id === "number" ? A : B] });
      label("tc" + id, r, C + h / 2 + (i % 2 ? 29 : 12), { c: "ink", bold: true });
    });
    // Names of the three blocks, in the colours of the bars.
    if (st.split) [["trước", "before"], ["chồng lên", "overlapping"], ["sau", "after"]].forEach((w, k) => g.text("k" + k, W / 2 + (k - 1) * (phone ? 98 : 150), axis + 36, w, { size, bold: true, c: COL[k] }));
    g.text("floor", 0, axis + 37, "");
  },
};
