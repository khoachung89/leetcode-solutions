const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 960, Delete Columns to Make Sorted III. Each column looks back at the columns it may follow in every row, and the longest chain of kept columns grows. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a longest increasing subsequence visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["eaeaddb", "hccdhhd", "fbeccfh"]] },
    one: { name: ["Một chuỗi", "One string"], input: [["dabecf"]] },
    none: { name: ["Không phải xóa", "Nothing to delete"], input: [["abdde", "bccfg"]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), m = 6 + R(2), n = 2 + R(2);
    return [Array.from({ length: n }, () => Array.from({ length: m }, () => "abcdefg"[R(7)]).join(""))];
  },
  code: [
    ["best = [1] * m    # chuỗi cột dài nhất kết thúc ở j", "best = [1] * m    # longest chain ending at j"],
    "for j in range(m):",
    "    for i in range(j):",
    ["        # mọi hàng đều không giảm từ i sang j", "        # no row goes down from i to j"],
    "        if all(row[i] <= row[j] for row in strs):",
    "            best[j] = max(best[j], best[i] + 1)",
    "return m - max(best)",
  ],

  record([strs]) {
    const n = strs.length, m = strs[0].length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), fits = (rows, i, j) => rows.every((r) => r[i] <= r[j]);
    const chain = (rows) => {
      const best = Array(m).fill(1), from = Array(m).fill(-1);
      for (let j = 0; j < m; j++) for (let i = 0; i < j; i++) if (fits(rows, i, j) && best[i] + 1 > best[j]) { best[j] = best[i] + 1; from[j] = i; }
      const top = Math.max(...best), keep = [];
      for (let j = best.indexOf(top); j >= 0; j = from[j]) keep.unshift(j);
      return { best, from, top, keep };
    };
    const { best, from, top, keep } = chain(strs), answer = m - top, no = (l) => l.map((i) => i + 1).join(", ");
    if (m <= 12) {
      let most = 0;
      for (let b = 1; b < 1 << m; b++) { const k = [...Array(m).keys()].filter((i) => b >> i & 1); if (k.length > most && k.every((c, t) => !t || fits(strs, k[t - 1], c))) most = k.length; }
      if (most !== top) throw new Error("trying every set of columns disagrees");
    }
    const own = strs.map((r) => chain([r]).keep), same = own.every((k) => k.join() === own[0].join()), greedy = [0], out = [...Array(m).keys()].filter((i) => !keep.includes(i));
    for (let j = 1; j < m; j++) if (fits(strs, greedy.at(-1), j)) greedy.push(j);

    push(0, ["Vài chuỗi xếp thành bảng", "Strings stacked in a table"], [`${n} chuỗi dài bằng nhau, mỗi chuỗi một hàng. Có <b>${m} cột</b> chữ cái.`, `${n} string${n === 1 ? "" : "s"} of equal length, one per row. There ${m === 1 ? "is <b>1 column</b>" : `are <b>${m} columns</b>`} of letters.`]);
    push(0, ["Xóa cột để hàng nào cũng tăng", "Delete columns to sort every row"], [`Xóa một cột là xóa ở <b>mọi hàng</b>. Sau khi xóa, từng hàng đọc từ trái sang phải không được giảm. Xóa <b>ít cột nhất</b>.`, `Deleting a column removes it from <b>every row</b>. What is left of each row must never go down, left to right. Delete <b>as few</b> as possible.`], { keep });
    push(1, ["Giải riêng từng hàng?", "Solve each row alone?"], n === 1 ? ["Ở đây chỉ có một hàng. Khi có nhiều hàng, mỗi hàng lại <b>muốn giữ những cột khác nhau</b>.", "Here there is only one row. With several rows, each would <b>want different columns</b>."] : same ? [`Lần này các hàng cùng muốn giữ cột ${no(own[0])}. Thường thì mỗi hàng <b>muốn giữ những cột khác nhau</b>.`, `This time all rows want column${own[0].length === 1 ? "" : "s"} ${no(own[0])}. Usually each row <b>wants different ones</b>.`] : ["Ô cam là các cột mà từng hàng muốn giữ. Chúng <b>không trùng nhau</b>, trong khi phải xóa cùng một bộ cột.", "Orange cells are the columns each row would keep. They <b>do not match</b>, yet all rows must lose the same columns."], { own });
    push(1, ["Thấy cột hợp là giữ ngay?", "Keep whatever fits?"], greedy.length < top ? [`Đi từ trái sang và giữ mọi cột hợp với cột vừa giữ: chỉ được <b>${greedy.length} cột</b>. Thật ra giữ được ${top}.`, `Going left to right and keeping every column that fits gives only <b>${greedy.length}</b>. In fact ${top} can stay.`] : [`Lần này cách đó giữ được ${greedy.length} cột, đúng tối đa. Nhưng một cột đầu toàn <b>chữ lớn</b> sẽ chặn hết các cột sau.`, `This time that keeps ${greedy.length}, the maximum. But a first column of <b>large letters</b> would block everything after it.`], { keep: greedy, bad: greedy.length < top });
    push(2, ["Đổi câu hỏi: giữ nhiều nhất", "Flip it: keep the most"], ["Các cột giữ lại tạo thành một chuỗi. Chỉ cần <b>hai cột liền nhau</b> trong chuỗi hợp nhau ở mọi hàng, vì thứ tự chữ cái có tính bắc cầu.", "The kept columns form a chain. It is enough that <b>neighbours in the chain</b> fit in every row, because letter order carries over."], { lines: [0], best: [] });
    for (let j = 0; j < m; j++) {
      const ok = [...Array(j).keys()].filter((i) => fits(strs, i, j)), badCol = [...Array(j).keys()].reverse().find((i) => !ok.includes(i)), row = badCol === undefined ? -1 : strs.findIndex((r) => r[badCol] > r[j]), letters = strs.map((r) => r[j]).join(", ");
      const failVi = row < 0 ? "" : ` Cột ${badCol + 1} hỏng ở hàng ${row + 1}: ${strs[row][badCol]} lớn hơn ${strs[row][j]}.`, failEn = row < 0 ? "" : ` Column ${badCol + 1} fails in row ${row + 1}: ${strs[row][badCol]} is above ${strs[row][j]}.`;
      push(2, [`Cột ${j + 1}: ${letters}`, `Column ${j + 1}: ${letters}`], !j ? ["Chưa có cột nào phía trước, nên chuỗi chỉ gồm <b>chính nó</b>.", "Nothing comes before it, so the chain is just <b>itself</b>."]
        : !ok.length ? [`Không cột nào phía trước hợp.${failVi} Nó <b>bắt đầu chuỗi mới</b>.`, `No earlier column fits.${failEn} It <b>starts a new chain</b>.`]
          : [`Nối sau cột ${from[j] + 1} được chuỗi dài <b>${best[j]}</b>.${failVi}`, `Following column ${from[j] + 1} makes a chain of <b>${best[j]}</b>.${failEn}`], {
        at: j, ok, pick: from[j], fail: row < 0 ? undefined : [badCol, row], best: best.slice(0, j + 1), lines: j ? [2, 3, 4, 5] : [1],
        calc: j ? [{ t: ok.length ? [`${ok.length} trong ${j} cột hợp`, `${ok.length} of ${j} fit`] : ["không cột nào hợp", "none fit"], c: ok.length ? "g2" : "red" }, { t: from[j] >= 0 ? `${best[from[j]]} + 1 = ${best[j]}` : "1" }] : undefined,
      });
    }
    const end = { best, keep, win: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Chuỗi dài nhất là cột <b>${no(keep)}</b>. Xóa cột ${no(out)}: ${m} − ${top} = ${answer}.`, `The longest chain is column${top === 1 ? "" : "s"} <b>${no(keep)}</b>. Delete ${no(out)}: ${m} − ${top} = ${answer}.`] : ["Mọi cột nối được thành một chuỗi, nên <b>không phải xóa cột nào</b>.", "All columns form one chain, so <b>nothing is deleted</b>."], { ...end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["So mọi cặp cột trên mọi hàng: <b>O(m² · n)</b> với m cột và n hàng. Bộ nhớ O(m).", "Every pair of columns is compared in every row: <b>O(m² · n)</b> for m columns and n rows. Memory O(m)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Xóa ít nhất” thường dễ hơn khi đổi thành <b>“giữ nhiều nhất”</b>. Ở đây nó là dãy con tăng dài nhất, mỗi phần tử là cả một cột.", "“Delete the fewest” is often easier as <b>“keep the most”</b>. Here it is a longest increasing subsequence whose items are whole columns."], end);
    return { answer, steps, strs, n, m };
  },

  draw(st, g, { strs, n, m }) {
    const { W } = g, side = W > 640, lab = side ? 90 : 54, w = Math.min(side ? 56 : 44, (W - lab) / m), h = side ? 38 : 34, left = (W - lab - m * w) / 2 + lab, X = (i) => left + (i + .5) * w, top = 78, Y = (r) => top + 34 + r * h, by = Y(n - 1) + h + 14;
    g.text("floor", 0, by + 24, "");
    const out = (i) => st.keep && !st.keep.includes(i);
    for (let i = 0; i < m; i++) g.text("h" + i, X(i), top, String(i + 1), { size: 14, c: st.at === i ? "ink" : "soft", bold: st.at === i });
    g.text("hl", left - 10, top, ["cột", "col"], { a: "end", size: 14 });
    strs.forEach((s, r) => {
      if (n > 1 || st.own) g.text("rl" + r, left - 10, Y(r), side ? [`hàng ${r + 1}`, `row ${r + 1}`] : [`h. ${r + 1}`, `row ${r + 1}`], { a: "end", size: 14 });
      [...s].forEach((ch, i) => {
        const fail = st.fail && st.fail[1] === r && (st.fail[0] === i || st.at === i), later = st.at !== undefined && i > st.at, mine = st.own?.[r].includes(i), good = st.keep && !out(i), ok = st.ok?.includes(i);
        g.box(`c${r}_${i}`, X(i), Y(r), w - 4, h - 4, { t: ch, size: 18, bold: true, r: 4, c: fail ? "red" : mine ? "g1" : good ? st.bad ? "g1" : "g2" : ok ? "g2" : "ink", fill: fail || mine || good || ok ? "tint" : "pane", on: st.at === i || fail, dim: later || out(i) ? .3 : undefined });
      });
    });
    const arc = (key, i, j, o) => g.line(key, X(i), top - 12, X(j), top - 12, { bend: 12 + (j - i) * (side ? 7 : 6.5), arrow: true, ...o });
    st.ok?.forEach((i) => arc(`a${i}`, i, st.at, i === st.pick ? { c: "g2", w: 3.5 } : { c: "soft", w: 1.6, dim: .7 }));
    if (st.keep) st.keep.forEach((c, t) => { if (t) arc(`k${t}`, st.keep[t - 1], c, { c: st.bad ? "g1" : "g2", w: 3 }); });
    if (!st.best) return;
    g.text("bl", left - 10, by, side ? ["chuỗi dài nhất", "longest"] : ["chuỗi", "chain"], { a: "end", size: 14 });
    for (let i = 0; i < m; i++) {
      const v = st.best[i], good = st.win && !out(i);
      g.box("b" + i, X(i), by, w - 4, 32, { t: v ? String(v) : "", size: 17, bold: true, r: 16, c: good ? "g2" : i === st.at ? "g0" : v ? "ink" : "line", fill: good || i === st.at ? "tint" : v ? "pane" : "none", on: i === st.at || i === st.pick || good && i === st.keep.at(-1), pop: i === st.at, dim: st.win && !good ? .35 : undefined });
    }
  },
};
