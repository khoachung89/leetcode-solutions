const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4068, Maximize Meeting Earnings with Idle Gaps. Meetings are bars on a time line, idle time earns money too, and each meeting picks its best predecessor by one number, total minus end time. Viewers play, pause, step or scrub, switch language, change speed and try random meetings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 2, 3], [1, 5, 5], [4, 7, 2], [6, 9, 4], [10, 12, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 5, 4], [4, 7, 8], [8, 10, 3]]] },
    long: { name: ["Một cuộc họp dài", "One long meeting"], input: [[[0, 10, 1], [2, 3, 1], [5, 6, 1], [1, 9, 20]]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n);
    return [Array.from({ length: 4 + R(3) }, () => { const s = R(11); return [s, s + 1 + R(4), 1 + R(8)]; })];
  },
  code: [
    ["ms = sorted(meetings, key=end)", "ms = sorted(meetings, key=end)"],
    "for i, (s, e, r) in enumerate(ms):",
    ["    cnt = bisect_right(ends, s)       # họp xong trước s", "    cnt = bisect_right(ends, s)       # over by time s"],
    ["    best = r                          # họp một mình", "    best = r                          # on its own"],
    "    if cnt > 0:",
    "        best = max(best, r + s + pref[cnt])",
    "    answer = max(answer, best)",
    "    pref[i + 1] = max(pref[i], best - e)",
    "return answer",
  ],

  record([meetings]) {
    const M = meetings.map((x) => [...x]).sort((a, b) => a[1] - b[1]), n = M.length, steps = [], es = (x) => (x === 1 ? "" : "s"), best = [], from = [];
    M.forEach(([s, e, r], i) => { let j = -1; for (let q = 0; q < i; q++) if (M[q][1] <= s && (j < 0 || best[q] - M[q][1] > best[j] - M[j][1])) j = q; from[i] = j; best[i] = j < 0 ? r : r + s + best[j] - M[j][1]; });
    const last = best.indexOf(Math.max(...best)), answer = best[last], chain = (i) => { const out = []; for (; i >= 0; i = from[i]) out.unshift(i); return out; }, path = chain(last), value = (list) => list.reduce((t, i, k) => t + M[i][2] + (k ? M[i][0] - M[list[k - 1]][1] : 0), 0);
    if (n <= 10) { let slow = 0; for (let m = 1; m < 1 << n; m++) { const list = M.map((_, i) => i).filter((i) => m >> i & 1).sort((a, b) => M[a][0] - M[b][0]); if (list.every((i, k) => !k || M[list[k - 1]][1] <= M[i][0])) slow = Math.max(slow, value(list)); } if (slow !== answer) throw new Error("the prefix trick differs from trying every choice"); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 40) steps.push({ part, title, text, know: 0, ...extra }); }, nm = (i) => `${M[i][0]}–${M[i][1]}`, pay = path.map((i) => M[i][2]), gaps = path.slice(1).map((i, k) => M[i][0] - M[path[k]][1]), idle = gaps.reduce((a, b) => a + b, 0), neg = (x) => x < 0 ? `(${x})` : `${x}`, sum = (v) => [{ c: "g2", t: [`Lớn nhất: <strong>${v}</strong>`, `Best: <strong>${v}</strong>`] }];

    push(0, ["Họp có tiền, nghỉ giữa giờ cũng có", "Meetings pay, and so do the breaks"], ["Mỗi thanh là một cuộc họp, số bên trong là tiền nhận được. Chọn các cuộc <b>không chồng giờ</b>. Giữa hai cuộc liền nhau, mỗi đơn vị thời gian rảnh được thêm <b>1</b>.", "Each bar is a meeting and the number inside is its pay. Choose meetings that <b>do not overlap</b>. Between two chosen in a row, every idle unit of time earns <b>1</b> more."]);
    push(0, ["Kiếm được nhiều nhất bao nhiêu?", "How much can we earn at most?"], path.length > 1 ? [`Ở đây chọn ${path.map(nm).join(", ")}: tiền họp ${pay.join(" + ")}, tiền nghỉ ${gaps.join(" + ")}, tổng <b>${answer}</b>.`, `Here take ${path.map(nm).join(", ")}: meetings ${pay.join(" + ")}, breaks ${gaps.join(" + ")}, together <b>${answer}</b>.`] : [`Ở đây tốt nhất là chỉ chọn một cuộc, ${nm(path[0])}, được <b>${answer}</b>.`, `Here the best is a single meeting, ${nm(path[0])}, for <b>${answer}</b>.`], { path });
    const rich = []; for (const i of M.map((_, i) => i).sort((a, b) => M[b][2] - M[a][2])) if (rich.every((q) => M[q][1] <= M[i][0] || M[i][1] <= M[q][0])) rich.push(i);
    rich.sort((a, b) => M[a][0] - M[b][0]); const got = value(rich);
    push(1, ["Cứ lấy cuộc nhiều tiền trước?", "Take the best paid first?"], got < answer ? [`Lấy từ cuộc nhiều tiền xuống được ${rich.map(nm).join(", ")}, tổng <b>${got}</b>, kém ${answer}. Có khi <b>nghỉ lại lời hơn họp</b>.`, `Going from the best paid gives ${rich.map(nm).join(", ")}, total <b>${got}</b>, less than ${answer}. Sometimes <b>a break pays better than a meeting</b>.`] : [`Ở đây cách này <b>tình cờ</b> cũng được ${got}. Nhưng một cuộc họp dài mà ít tiền có thể chiếm mất khoảng nghỉ đáng giá hơn.`, `Here that <b>happens</b> to give ${got} too. But a long meeting with little pay can eat a break worth more.`], { path: rich, wrong: got < answer });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`${n} cuộc họp có ${2 ** Math.min(n, 30) - 1} cách chọn. Với 100.000 cuộc thì con số đó dài hơn <b>30.000 chữ số</b>.`, `${n} meeting${es(n)} give ${2 ** Math.min(n, 30) - 1} choice${es(2 ** Math.min(n, 30) - 1)}. With 100,000 meetings that number has over <b>30,000 digits</b>.`]);
    push(2, ["Hỏi theo cuộc họp cuối cùng", "Ask about the last meeting"], ["Xếp theo <b>giờ kết thúc</b>. Với mỗi cuộc, tính tổng lớn nhất nếu nó là cuộc cuối. Trước nó phải là một cuộc đã xong, và tiền nghỉ = giờ bắt đầu của nó − giờ kết thúc của cuộc trước.", "Sort by <b>end time</b>. For each meeting, find the best total if it is the last one. Before it comes one that is already over, and the break earns its start − the end of the one before."], { lines: [0, 1] });
    push(2, ["Ý chính: tách riêng phần của mỗi bên", "Key idea: separate the two sides"], ["Tổng = tiền của nó + giờ bắt đầu + (<b>tổng của cuộc trước − giờ kết thúc của cuộc trước</b>). Phần trong ngoặc không dính tới nó, nên mỗi cuộc chỉ cần để lại <b>một con số</b>, và ta lấy số lớn nhất.", "Total = its pay + its start + (<b>total of the one before − end of the one before</b>). The bracket knows nothing about it, so each meeting leaves behind just <b>one number</b>, and we take the largest."], { head: true, lines: [5, 7] });
    let top = 0;
    M.forEach(([s, e, r], i) => {
      top = Math.max(top, best[i]);
      const can = M.map((_, q) => q).filter((q) => q < i && M[q][1] <= s), j = from[i], names = can.length > 5 ? [`${can.length} cuộc`, `${can.length} meetings`] : [can.map(nm).join(", "), can.map(nm).join(", ")];
      push(2, [`Cuộc ${nm(i)}: tổng ${best[i]}`, `Meeting ${nm(i)}: total ${best[i]}`], j < 0 ? [`Chưa có cuộc nào xong trước giờ ${s}, nên nó đứng một mình: <b>${r}</b>. Để lại ${best[i]} − ${e} = <b>${best[i] - e}</b>.`, `Nothing is over by time ${s}, so it stands alone: <b>${r}</b>. It leaves ${best[i]} − ${e} = <b>${best[i] - e}</b>.`] : [`Đã xong trước giờ ${s}: ${names[0]}. Số để lại lớn nhất là <b>${best[j] - M[j][1]}</b>, của ${nm(j)}. Tổng = ${r} + ${s} + ${neg(best[j] - M[j][1])} = <b>${best[i]}</b>.`, `Over by time ${s}: ${names[1]}. The largest number left behind is <b>${best[j] - M[j][1]}</b>, by ${nm(j)}. Total = ${r} + ${s} + ${neg(best[j] - M[j][1])} = <b>${best[i]}</b>.`], { head: true, know: i + 1, at: i, can, pick: j, calc: sum(top), lines: j < 0 ? [1, 2, 3, 6, 7] : [1, 2, 4, 5, 6, 7] });
    });
    const end = { path, know: n, head: true, calc: sum(answer) };
    push(3, [`Nhiều nhất ${answer}`, `At most ${answer}`], path.length > 1 ? [`Tiền họp ${pay.join(" + ")} và ${idle} đơn vị nghỉ: <b>${answer}</b>.`, `Meetings ${pay.join(" + ")} plus ${idle} idle unit${es(idle)}: <b>${answer}</b>.`] : [`Một mình cuộc ${nm(path[0])} đã được <b>${answer}</b>.`, `Meeting ${nm(path[0])} alone earns <b>${answer}</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp, rồi mỗi cuộc tìm nhị phân một lần xem bao nhiêu cuộc đã xong: thời gian <b>O(n log n)</b>, bộ nhớ O(n).", "Sort, then one binary search per meeting for how many are over: <b>O(n log n)</b> time and O(n) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi giá của một cặp là <b>phần của người trước cộng phần của người sau</b>, hãy tách ra. Người sau chỉ cần giá trị lớn nhất của phần trước, giữ sẵn trong một mảng dồn.", "When a pair's value is <b>a part from the earlier plus a part from the later</b>, separate them. The later one only needs the largest earlier part, kept ready in a running maximum."], end);
    return { M, n, best, from, answer, steps, lo: Math.min(...M.map((x) => x[0])), hi: Math.max(...M.map((x) => x[1])) };
  },

  draw(st, g, { M, n, best, lo, hi }) {
    const { W } = g, side = W >= 640, cw = side ? 86 : 44, wide = Math.min(W - cw * 2 - 16, 760), u = wide / (hi - lo), x0 = W / 2 - (wide + cw * 2) / 2, X = (t) => x0 + (t - lo) * u, rh = side ? 36 : 33, h = rh - 8, y0 = 46, right = x0 + wide + 8, inPath = (i) => st.path?.indexOf(i) ?? -1;
    if (st.head) {
      g.text("h1", right + cw / 2, 12, ["tổng", "total"], { size: 14, bold: true, c: "g2" });
      g.text("h2", right + cw * 1.5, 12, ["để lại", "leaves"], { size: 14, bold: true, c: "g3" });
    }
    M.forEach(([s, e, r], i) => {
      const y = y0 + i * rh, k = inPath(i), now = st.at === i, can = st.can?.includes(i), pick = st.pick === i, on = k >= 0 || now, off = st.path && k < 0 || st.can && !now && !can;
      g.line("row" + i, X(lo), y, X(hi), y, { c: "line", w: 1 });
      const prev = k > 0 ? st.path[k - 1] : now && st.pick >= 0 ? st.pick : -1;
      if (prev >= 0) { const a = M[prev][1], gap = s - a; if (gap > 0) { g.box("gap" + i, (X(a) + X(s)) / 2, y, gap * u - 2, h - 6, { t: gap * u < 26 ? gap : `+${gap}`, size: Math.max(11, Math.min(14, gap * u * .5)), c: "g1", fill: "tint", dash: true, r: 4 }); } }
      g.box("m" + i, (X(s) + X(e)) / 2, y, (e - s) * u - 2, h, { t: r, size: Math.min(17, (e - s) * u * .7), bold: true, c: st.wrong && k >= 0 ? "red" : k >= 0 ? "g2" : now ? "red" : pick ? "g3" : "g0", fill: on ? "solid" : "tint", on: pick, r: 5, dim: off && .45 });
      if (i < st.know) {
        g.box("b" + i, right + cw / 2, y, cw - 6, h, { t: best[i], size: Math.min(16, (cw - 10) / (String(best[i]).length * .56)), c: now ? "red" : "g2", fill: now ? "tint" : "pane", on: now });
        const v = best[i] - M[i][1]; g.box("p" + i, right + cw * 1.5, y, cw - 6, h, { t: v, size: Math.min(16, (cw - 10) / (String(v).length * .56)), c: "g3", fill: pick ? "solid" : "pane", on: pick });
      }
    });
    const y = y0 + n * rh - 6, few = hi - lo <= 40;
    if (st.at !== undefined) g.line("now", X(M[st.at][0]), y0 - rh / 2 - 4, X(M[st.at][0]), y, { c: "red", w: 2, dash: true, layer: 2 });
    if (few) for (let t = lo; t <= hi; t++) if (u >= 17 || (t - lo) % 2 === 0) g.text("t" + t, X(t), y + 12, t, { size: 13, bold: st.at !== undefined && M[st.at][0] === t, c: st.at !== undefined && M[st.at][0] === t ? "red" : "soft" });
    g.text("leg", W / 2, y + 36, st.at !== undefined ? ["tím: số để lại lớn nhất, cam: tiền nghỉ", "purple: the largest left behind, orange: the break"] : st.path ? ["cam nét đứt: tiền nghỉ giữa giờ", "dashed orange: the breaks"] : ["số trong thanh: tiền họp", "number in the bar: the pay"], { size: side ? 14 : 13 });
    g.text("floor", 0, y + 38, "");
  },
};
