const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1207, Unique Number of Occurrences. Count each value, then put the counts in a set and look for a clash. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash map and set visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 1, 1, 3]] },
    clash: { name: ["Bị trùng", "A clash"], input: [[4, 4, 7, 9, 9, 9, 7]] },
    neg: { name: ["Có số âm", "With negatives"], input: [[-3, 0, 1, -3, 1, 1, 1, -3, 10, 0]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 6 + f(4) }, () => [1, 1, 1, 2, 2, 5, 8][f(7)])]; },
  code: [
    "counts = Counter(arr).values()",
    "seen = set()",
    "for c in counts:",
    "    if c in seen: return False",
    "    seen.add(c)",
    "return True",
  ],

  record([arr]) {
    const steps = [], vals = [...new Set(arr)], cnt = vals.map((v) => arr.filter((x) => x === v).length), show = (v) => String(v).replace("-", "−");
    // Reference answer: sort the counts and compare neighbours.
    const so = [...cnt].sort((a, b) => a - b), plain = so.every((c, i) => !i || c !== so[i - 1]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [], ...extra }), n = arr.length;

    push(0, ["Số lần xuất hiện có khác nhau hết không?", "Are all the counts different?"], ["Mỗi giá trị xuất hiện một số lần. Trả về true khi <b>không hai giá trị nào</b> có cùng số lần.", "Every value occurs some number of times. Return true when <b>no two values</b> share a count."], { flat: true });
    push(0, plain ? ["Ở đây là true", "Here it is true"] : ["Ở đây là false", "Here it is false"], [`Các số lần: <b>${cnt.join(", ")}</b>.`, `The counts: <b>${cnt.join(", ")}</b>.`]);
    push(1, ["So từng cặp số lần?", "Compare the counts pair by pair?"], ["Có nhiều giá trị thì thành <b>O(m²)</b> phép so.", "With many values that takes <b>O(m²)</b> comparisons."], { flat: true });
    push(1, ["Hai lần đếm", "Two rounds of remembering"], ["Bảng đếm cho biết <b>mỗi giá trị mấy lần</b>. Tập hợp cho biết <b>số lần nào đã gặp</b>.", "A table holds <b>how often each value occurs</b>. A set holds <b>which counts were seen</b>."], { flat: true });

    push(2, ["Đếm từng giá trị", "Count each value"], [`${vals.length} giá trị khác nhau.`, `${vals.length} distinct value${vals.length === 1 ? "" : "s"}.`], { lines: [0, 1] });
    const seen = [];
    let answer = true;
    for (let i = 0; i < vals.length; i++) {
      const j = cnt.slice(0, i).indexOf(cnt[i]);
      if (j >= 0) { answer = false; push(2, [`${show(vals[i])} cũng có ${cnt[i]} lần`, `${show(vals[i])} also occurs ${cnt[i]}×`], [`Trùng với số ${show(vals[j])}. <b>Dừng lại</b>.`, `Same as ${show(vals[j])}. <b>Stop here</b>.`], { now: i, clash: j, seen: [...seen], lines: [2, 3] }); break; }
      seen.push(cnt[i]);
      push(2, [`${show(vals[i])} có ${cnt[i]} lần`, `${show(vals[i])} occurs ${cnt[i]}×`], ["Số lần này chưa gặp: ghi vào tập hợp.", "This count is new: put it in the set."], { now: i, seen: [...seen], lines: [2, 3, 4] });
    }
    if (answer !== plain) throw new Error("recorded run differs from sorted counts");
    const end = steps[steps.length - 1], keep = { seen: end.seen, clash: end.clash, now: answer ? undefined : end.now };

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...keep, lines: [answer ? 5 : 3] });
    push(3, ["Chi phí", "Cost"], ["Một lượt đếm, một lượt xem các số lần: thời gian và bộ nhớ đều <b>O(n)</b>.", "One pass to count, one over the counts: time and memory are both <b>O(n)</b>."], keep);
    push(3, ["Điều nên nhớ", "What to remember"], ["Python viết gọn: <b>len(set(counts)) == len(counts)</b>. Tập hợp ngắn hơn nghĩa là có trùng.", "In Python: <b>len(set(counts)) == len(counts)</b>. A shorter set means there was a repeat."], keep);
    return { arr, vals, cnt, show, n, answer, steps };
  },

  draw(st, g, { arr, vals, cnt, show, n }) {
    const { W } = g, m = vals.length, p = Math.min(80, (W - 12) / Math.max(m, 4)), q = Math.min(54, (W - 12) / n), top = Math.max(...cnt), h = Math.min(40, 170 / top), base = 14 + top * h, s = Math.min(h - 5, q - 6), C = ["g0", "g1", "g3", "g4", "g2"], X = (i) => W / 2 + (i - (m - 1) / 2) * p, pile = {};
    arr.forEach((v, k) => { const i = vals.indexOf(v), j = pile[i] = (pile[i] ?? -1) + 1, bad = st.clash !== undefined && (i === st.now || i === st.clash), t = show(v); g.box("a" + k, st.flat ? W / 2 + (k - (n - 1) / 2) * q : X(i), st.flat ? base / 2 + 6 : base - (j + .5) * h, st.flat ? s : Math.min(p - 10, 52), s, { t, size: Math.min(18, s * .56, (s - 2) / t.length * 1.7), r: 6, c: bad ? "red" : C[i % 5], fill: st.flat ? "pane" : "tint", on: st.now === i, dim: st.now !== undefined && st.now !== i && !bad && .55 }); });
    if (!st.flat) { g.line("fl", X(0) - p / 2, base + 2, X(m - 1) + p / 2, base + 2, { c: "line", w: 2 }); cnt.forEach((c, i) => { const bad = st.clash !== undefined && (i === st.now || i === st.clash); g.box("c" + i, X(i), base + 26, 36, 34, { t: String(c), size: 19, r: 17, c: bad ? "red" : st.now === i ? "g2" : "soft", fill: "pane", on: st.now === i || bad }); }); }
    if (st.part > 1) g.text("set", W / 2, base + 66, [`đã gặp: { ${st.seen.join(", ")} }`, `seen: { ${st.seen.join(", ")} }`], { size: 18, bold: true, c: "g2" });
    g.text("floor", 0, base + 82, "");
  },
};
