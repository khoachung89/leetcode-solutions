const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 506, Relative Ranks. Positions are sorted by score, then each place is written back to where the athlete stands. Viewers play, pause, step or scrub, switch language, change speed and try random scores. It reads like a sort by index visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 3, 8, 9, 4]] },
    down: { name: ["Đã xếp sẵn", "Already in order"], input: [[5, 4, 3, 2, 1]] },
    two: { name: ["Chỉ có hai người", "Only two athletes"], input: [[1, 2]] },
  },
  random() { const all = Array.from({ length: 20 }, (_, k) => k), n = 3 + Math.floor(Math.random() * 5); return [Array.from({ length: n }, () => all.splice(Math.floor(Math.random() * all.length), 1)[0])]; },
  code: [
    "order = sorted(range(len(score)), key=lambda i: -score[i])",
    "result = [\"\"] * len(score)",
    "for place, i in enumerate(order):",
    "    result[i] = medals[place] if place < 3 else str(place + 1)",
    "return result",
  ],

  record([score]) {
    const medals = ["Gold Medal", "Silver Medal", "Bronze Medal"], name = [["Vàng", "Gold"], ["Bạc", "Silver"], ["Đồng", "Bronze"]], n = score.length, plain = score.map((s) => { const p = score.filter((t) => t > s).length; return medals[p] || String(p + 1); }), order = score.map((_, i) => i).sort((a, b) => score[b] - score[a]), steps = [], place = Array(n), result = Array(n).fill("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, place: [...place], ...extra }), rank = order.reduce((r, i, p) => { r[i] = p; return r; }, []);

    push(0, ["Mỗi vận động viên đứng thứ mấy?", "What place did each athlete take?"], ["Ba người cao điểm nhất nhận <b>huy chương vàng, bạc, đồng</b>. Những người còn lại nhận số thứ hạng.", "The three highest scores get <b>gold, silver and bronze</b>. Everyone else gets their place number."]);
    push(0, ["Kết quả mong muốn", "What we want"], ["Thứ hạng phải ghi <b>theo thứ tự ban đầu</b>, không phải theo thứ tự điểm.", "Places must be listed <b>in the original order</b>, not by score."], { all: rank });
    push(1, ["Mỗi người đếm bao nhiêu người hơn mình?", "Count who beats each athlete?"], ["Mỗi người so với tất cả: <b>O(n²)</b>.", "Everyone against everyone: <b>O(n²)</b>."]);
    push(1, ["Sắp xếp điểm thì quên mất ai là ai", "Sorting the scores forgets who is who"], ["Vậy đừng sắp xếp điểm, hãy <b>sắp xếp các vị trí</b> theo điểm. Vị trí cho biết ghi kết quả vào đâu.", "So do not sort the scores, <b>sort the positions</b> by score. A position tells where to write the result."]);

    push(2, ["Sắp xếp vị trí theo điểm giảm dần", "Sort positions by falling score"], [`Thứ tự: <b>${order.join(", ")}</b>. Người ở vị trí ${order[0]} cao điểm nhất.`, `Order: <b>${order.join(", ")}</b>. The athlete at position ${order[0]} scored highest.`], { sorted: true, lines: [0, 1] });
    order.forEach((i, p) => {
      place[i] = p;
      result[i] = medals[p] || String(p + 1);
      push(2, p < 3 ? [`Hạng ${p + 1}: huy chương ${name[p][0].toLowerCase()}`, `Place ${p + 1}: ${name[p][1].toLowerCase()} medal`] : [`Hạng ${p + 1}`, `Place ${p + 1}`], [`Điểm ${score[i]}, ở vị trí ${i}. Ghi vào <b>ô ${i}</b>.`, `Score ${score[i]}, at position ${i}. Write it in <b>slot ${i}</b>.`], { sorted: true, p, i, lines: [2, 3] });
    });
    if (result.join() !== plain.join()) throw new Error("recorded run differs from counting better scores");

    const end = { sorted: true, all: rank };
    push(3, ["Xong", "Done"], [`Trả về danh sách ${n} thứ hạng, theo đúng thứ tự ban đầu.`, `Return the list of ${n} place${n === 1 ? "" : "s"}, in the original order.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp là phần tốn nhất: thời gian <b>O(n log n)</b>. Bộ nhớ <b>O(n)</b>.", "Sorting dominates: <b>O(n log n)</b> time. <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần thứ tự đã sắp xếp <b>và</b> vị trí gốc? <b>Sắp xếp chỉ số</b> thay vì sắp xếp giá trị.", "Need the sorted order <b>and</b> the original places? <b>Sort the indices</b> instead of the values."], end);
    return { score, order, name, answer: result, steps };
  },

  draw(st, g, { score, order, name }) {
    const { W } = g, n = score.length, pitch = Math.min(96, (W - 8) / Math.max(n, 3)), c = Math.min(54, pitch - 5), X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, y1 = 26, y2 = 150, y3 = 258, fs = (t, w) => Math.min(20, (w - 5) / String(t).length * 1.65), tones = ["g1", "g0", "g4"], tone = (p) => tones[p] || "soft";
    score.forEach((s, k) => {
      const now = st.i === k, p = st.all ? st.all[k] : st.place[k], known = p !== undefined;
      g.box("s" + k, X(k), y1, c, 40, { t: String(s), size: fs(s, c), c: now ? "g2" : "line", fill: now ? "tint" : "pane", on: now });
      g.text("i" + k, X(k), y1 + 34, String(k), { size: 14, c: now ? "ink" : "soft", bold: now });
      const t = known ? p < 3 ? name[p] : String(p + 1) : "", w = pitch - 5;
      g.box("r" + k, X(k), y3, w, 40, { t, size: Math.min(18, known && p < 3 ? (w - 4) / 6 * 1.7 : 20), c: known ? tone(p) : "line", fill: known && p < 3 ? "tint" : known ? "pane" : "none", dash: !known, on: now, from: now ? [X(st.p), y2] : undefined });
    });
    if (st.sorted) order.forEach((i, p) => {
      const now = st.p === p;
      g.box("o" + i, X(p), y2, c, 46, { t: String(score[i]), size: fs(score[i], c), c: tone(p), fill: "tint", on: now, from: st.p === undefined && !st.all ? [X(i), y1] : undefined, dim: st.p > p && .45 });
      if (now || st.p === undefined && !st.all) g.line("m" + i, X(i), y1 + 46, X(p), y2 - 27, { c: now ? "g2" : "line", w: 2 });
    });
    if (st.p !== undefined) g.line("w", X(st.p), y2 + 27, X(st.i), y3 - 26, { c: "g2", arrow: true });
    g.text("cap", W / 2, y3 + 38, ["kết quả theo thứ tự ban đầu", "result in the original order"], { size: 14, c: "soft" });
    g.text("floor", 0, y3 + 50, "");
  },
};
