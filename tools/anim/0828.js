const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 828, Count Unique Characters of All Substrings of a Given String. Every substring is one cell of a triangle, by start row and end column, and each letter adds a rectangle of cells between its previous and next copy. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like stacking rectangles to add up a table without visiting its cells.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ABACB"] },
    leet: { name: ["LEETCODE", "LEETCODE"], input: ["LEETCODE"] },
    same: { name: ["Toàn chữ giống nhau", "All the same letter"], input: ["AAAA"] },
  },
  random: () => [Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => "ABCD"[Math.floor(Math.random() * 4)]).join("")],
  code: [
    ["prev2, prev1, total = {}, {}, 0   # hai lần gặp gần nhất", "prev2, prev1, total = {}, {}, 0   # the last two copies"],
    "for q, ch in enumerate(s):",
    "    if ch in prev1:",
    ["        p, j = prev2[ch], prev1[ch]   # q là bản sau của j", "        p, j = prev2[ch], prev1[ch]   # q is the next copy of j"],
    "        total += (j - p) * (q - j)",
    "    prev2[ch] = prev1.get(ch, -1)",
    "    prev1[ch] = q",
    ["# lần gặp cuối của mỗi chữ: coi như q = n", "# the last copy of each letter: take q = n"],
    "for ch in prev1:",
    "    p, j = prev2[ch], prev1[ch]",
    "    total += (j - p) * (len(s) - j)",
    "return total",
  ],

  record([s]) {
    const n = s.length, steps = [], done = [], S = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`, once = (a, b) => { const t = s.slice(a, b + 1); return [...t].filter((c) => t.indexOf(c) === t.lastIndexOf(c)); };
    let total = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: done.length, total, ...extra });
    const all = n * (n + 1) / 2, solo = once(0, n - 1), chip = () => [{ t: [`Tổng: <strong>${total}</strong>`, `Total: <strong>${total}</strong>`], c: "red" }];

    push(0, ["Chữ nào xuất hiện đúng một lần?", "Which letters appear exactly once?"], [`Trong cả chuỗi ${s}, ${solo.length ? `chữ xuất hiện đúng một lần là <b>${solo.join(", ")}</b>` : "không chữ nào xuất hiện đúng một lần"}, nên đếm được ${solo.length}.`, `In the whole string ${s}, ${solo.length ? `the letter${solo.length === 1 ? "" : "s"} appearing exactly once: <b>${solo.join(", ")}</b>` : "no letter appears exactly once"}. That counts ${solo.length}.`], { cell: [0, n - 1] });
    push(0, ["Làm thế với mọi đoạn con", "Do that for every substring"], [`Mỗi ô là một đoạn con: <b>hàng</b> là chỗ bắt đầu, <b>cột</b> là chỗ kết thúc. Số trong ô là số chữ xuất hiện đúng một lần. Cần <b>tổng mọi ô</b>.`, `Each cell is a substring: the <b>row</b> is its start, the <b>column</b> its end. The number counts letters that appear exactly once. We want the <b>sum of all cells</b>.`], { counts: true });

    push(1, ["Tính từng ô một?", "Work out every cell?"], [`Ở đây có ${all} đoạn con thì được. Nhưng chuỗi dài 100 000 có khoảng <b>5 tỉ</b> đoạn, chỉ ghé mỗi đoạn một lần đã quá lâu.`, `There ${all === 1 ? "is" : "are"} only ${S(all, "substring")} here. But a string of length 100,000 has about <b>5 billion</b>, and merely visiting each one takes too long.`], { counts: true });
    let odd = null;
    for (let a = 0; a < Math.min(n, 30) && !odd; a++) for (let b = a + 1; b < Math.min(n, a + 6); b++) if (new Set(s.slice(a, b + 1)).size !== once(a, b).length) { odd = [a, b]; break; }
    if (odd) { const [a, b] = odd, t = s.slice(a, b + 1), u = once(a, b), d = new Set(t).size; push(1, ["Đếm số chữ khác nhau?", "Count the different letters?"], [`Đoạn ${t} có ${d} chữ khác nhau, nhưng chữ xuất hiện đúng một lần chỉ có <b>${u.length}</b>${u.length ? ` (${u.join(", ")})` : ""}. Gặp bản thứ hai là chữ đó <b>mất điểm</b>.`, `The substring ${t} has ${S(d, "different letter")}, but only <b>${u.length}</b> appear${u.length === 1 ? "s" : ""} exactly once${u.length ? ` (${u.join(", ")})` : ""}. A second copy makes a letter <b>lose its point</b>.`], { counts: true, cell: odd }); }
    else push(1, ["Đếm số chữ khác nhau?", "Count the different letters?"], ["Ở đây hai cách đếm bằng nhau vì không chữ nào lặp lại. Nhưng với AA: có 1 chữ khác nhau, mà <b>0</b> chữ xuất hiện đúng một lần.", "Here both counts agree, since no letter repeats. But AA has 1 different letter and <b>0</b> letters that appear exactly once."], { counts: true });

    // For each position the nearest equal letters on both sides.
    const P = (j) => s.lastIndexOf(s[j], j - 1) * (j > 0 ? 1 : 0) - (j > 0 ? 0 : 1), Q = (j) => { const q = s.indexOf(s[j], j + 1); return q < 0 ? n : q; };
    let show = 0;
    const rank = (j) => ((P(j) >= 0) + (Q(j) < n)) * n * n + (j - P(j)) * (Q(j) - j);
    for (let j = 0; j < Math.min(n, 60); j++) if (rank(j) > rank(show)) show = j;
    const p0 = P(show), q0 = Q(show);
    push(2, ["Lật câu hỏi lại", "Turn the question round"], [`Đừng hỏi từng đoạn có mấy chữ. Hãy hỏi <b>từng chữ</b>: nó là bản duy nhất trong bao nhiêu đoạn? Cộng các câu trả lời lại thì vẫn ra tổng ấy.`, `Do not ask each substring for its letters. Ask <b>each letter</b>: in how many substrings is it the only copy? Adding the answers gives the same total.`], { axis: show });
    push(2, ["Hai bức tường: p và q", "Two walls: p and q"], [`Chữ ${s[show]} ở vị trí j = ${show}. Bản trước ở p = ${p0 < 0 ? "−1" : p0}${p0 < 0 ? " (không có)" : ""}, bản sau ở q = ${q0}${q0 === n ? " (không có)" : ""}. Đoạn chứa j mà <b>không chạm p, q</b> thì ${s[show]} là duy nhất.`, `Take ${s[show]} at j = ${show}. Its previous copy is at p = ${p0 < 0 ? "−1" : p0}${p0 < 0 ? " (none)" : ""}, the next at q = ${q0}${q0 === n ? " (none)" : ""}. In a substring with j that <b>avoids p and q</b>, this ${s[show]} is the only one.`], { pick: [p0, show, q0] });
    push(2, ["Các đoạn ấy tạo thành hình chữ nhật", "Those substrings form a rectangle"], [`Bắt đầu: ${show - p0} cách (sau p, tới j). Kết thúc: ${q0 - show} cách (từ j, trước q). Chọn độc lập nên có ${show - p0} × ${q0 - show} = <b>${(show - p0) * (q0 - show)}</b> đoạn.`, `Start: ${S(show - p0, "choice")} (after p, up to j). End: ${S(q0 - show, "choice")} (from j, before q). They are independent: ${show - p0} × ${q0 - show} = <b>${(show - p0) * (q0 - show)}</b>.`], { pick: [p0, show, q0], rect: true });

    const prev1 = {}, prev2 = {};
    let fresh = [];
    const flush = () => {
      if (!fresh.length) return;
      const one = fresh.length === 1, w = fresh.map((j) => s[j]).join(", ");
      push(2, [`Gặp ${w} lần đầu: ghi vị trí`, `First ${w}: note the position${one ? "" : "s"}`], [`Chưa biết bản sau ở đâu, nên <b>chưa cộng được</b>. Chỉ nhớ ${one ? `vị trí ${fresh[0]}` : `các vị trí ${fresh.join(", ")}`}.`, `We do not know where the next copy is, so we <b>cannot add yet</b>. Just remember position${one ? "" : "s"} ${fresh.join(", ")}.`], { scan: fresh, calc: chip(), lines: [1, 2, 5, 6] });
      fresh = [];
    };
    const close = (ch, q, end) => {
      const j = prev1[ch], p = prev2[ch], v = (j - p) * (q - j);
      total += v;
      done.push({ p, j, q, v });
      push(2, end ? [`Chốt ${ch} ở vị trí ${j}: thêm ${v}`, `Close ${ch} at position ${j}: add ${v}`] : [`Lại gặp ${ch}: chốt bản ở vị trí ${j}`, `${ch} again: close the copy at ${j}`], end ? [`Đã hết chuỗi mà không gặp ${ch} nữa, nên coi q = n = ${n}. Cộng (${j} − ${p < 0 ? "(−1)" : p}) × (${q} − ${j}) = ${j - p} × ${q - j} = <b>${v}</b>.`, `The string ended with no further ${ch}, so take q = n = ${n}. Add (${j} − ${p < 0 ? "(−1)" : p}) × (${q} − ${j}) = ${j - p} × ${q - j} = <b>${v}</b>.`] : [`Vị trí ${q} chính là bản sau q của ${ch} ở j = ${j}. Giờ đủ hai tường: ${j - p} × ${q - j} = <b>${v}</b>. Các ô trong khung được thêm 1.`, `Position ${q} is the next copy q for the ${ch} at j = ${j}. Both walls are known: ${j - p} × ${q - j} = <b>${v}</b>. Cells in the frame gain 1.`], { pick: [p, j, q], rect: true, calc: chip(), lines: end ? [7, 8, 9, 10] : [1, 2, 3, 4, 5, 6] });
    };
    for (let q = 0; q < n; q++) {
      const ch = s[q];
      if (ch in prev1) { flush(); close(ch, q, false); } else fresh.push(q);
      prev2[ch] = prev1[ch] ?? -1;
      prev1[ch] = q;
    }
    flush();
    for (const ch in prev1) close(ch, n, true);
    if (n <= 40) { let brute = 0; for (let a = 0; a < n; a++) for (let b = a; b < n; b++) brute += once(a, b).length; if (brute !== total) throw new Error("rectangles do not add up"); }
    const end = { counts: true, end: true, calc: chip() }, vs = [...done].sort((a, b) => a.j - b.j).map((d) => d.v);
    push(3, [`Kết quả: ${total}`, `Result: ${total}`], [`Cộng phần của từng chữ, từ trái sang phải: ${vs.join(" + ")}${n > 1 ? ` = <b>${total}</b>` : ""}. Các hình chữ nhật chồng lên nhau tạo lại <b>đúng</b> bảng lúc đầu.`, `Add the share of each letter, left to right: ${vs.join(" + ")}${n > 1 ? ` = <b>${total}</b>` : ""}. The stacked rectangles rebuild <b>exactly</b> the table from the start.`], { ...end, lines: [11] });
    push(3, ["Chi phí", "Cost"], [`Đi qua chuỗi một lần, mỗi chữ một phép nhân: thời gian <b>O(n)</b>. Chỉ nhớ hai vị trí cho mỗi chữ cái trong 26 chữ: bộ nhớ <b>O(1)</b>.`, `One pass over the string and one product per letter: <b>O(n)</b> time. We keep just two positions for each of the 26 letters: <b>O(1)</b> memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi phải cộng trên mọi đoạn con, hãy <b>tính phần góp của từng phần tử</b>: nó tính điểm trong bao nhiêu đoạn? Thường chỉ là tích của hai khoảng cách.", "To add something over all substrings, <b>count the share of each element</b>: in how many substrings does it score? Often that is just a product of two distances."], end);
    return { answer: total, steps, s, n, rects: done, once };
  },

  draw(st, g, { s, n, rects, once }) {
    const { W } = g, side = W > 640, panel = side ? 210 : 0, u = Math.min(side ? 62 : 56, (W - (side ? panel + 60 : 4)) / (n + 2)), rh = Math.min(u, side ? 46 : 42, (side ? 310 : 290) / (n + 1)), left = (W - (n + 2) * u - (side ? panel + 50 : 0)) / 2;
    const X = (r) => left + (r + 1.5) * u, top = 60, Y = (l) => top + (l + 1) * rh, [p, j, q] = st.pick || [], h = Math.min(rh - 4, 34);
    const cover = (l, r) => rects.slice(0, st.done).filter((d) => l > d.p && l <= d.j && r >= d.j && r < d.q).length;
    // Top letters are where a substring ends, left letters where it starts.
    for (let i = 0; i < n; i++) {
      const isEnd = st.rect && i >= j && i < q, isStart = st.rect && i > p && i <= j, wall = st.pick && (i === p || i === q), mine = st.pick && i === j || st.axis === i, seen = st.scan?.includes(i), part = st.cell && i >= st.cell[0] && i <= st.cell[1], solo = part && once(...st.cell).includes(s[i]);
      g.box("t" + i, X(i), top, u - 5, h, { t: s[i], size: 18, c: mine || seen || solo ? "red" : wall ? "ink" : isEnd ? "g0" : part ? "g0" : "line", fill: mine || wall ? "solid" : isEnd || part || seen ? "tint" : "pane", on: mine || seen || solo, bold: solo });
      g.box("l" + i, X(-1), Y(i), u - 5, h, { t: s[i], size: 18, c: isStart ? "g1" : "line", fill: isStart ? "tint" : "pane", on: isStart });
      g.text("n" + i, X(i), top - h / 2 - 11, String(i), { size: 13 });
      for (let r = i; r < n; r++) {
        const now = st.rect && i > p && i <= j && r >= j && r < q, count = st.counts ? once(i, r).length : cover(i, r), cell = st.cell && st.cell[0] === i && st.cell[1] === r, blank = !st.counts && (!count || st.part < 2);
        g.box(`c${i},${r}`, X(r), Y(i), u - 5, h, { t: st.cell && !st.counts ? cell ? String(count || once(i, r).length) : "" : blank ? "" : String(count), size: 16, c: now || cell ? "red" : count ? "g2" : "line", fill: now || cell || count && (st.counts || st.done) ? "tint" : "pane", on: cell, bold: now || cell });
      }
    }
    const ty = top - h / 2 - 31;
    if (st.pick) {
      if (p < 0) g.text("n-1", X(-1), top - h / 2 - 11, "−1", { size: 13 });
      if (q === n) g.text("nn", X(n), top - h / 2 - 11, String(n), { size: 13 });
      g.text("p", X(p), ty, "p", { size: 17, c: "ink", bold: true });
      g.text("j", X(j), ty, "j", { size: 17, c: "red", bold: true });
      g.text("q", X(q), ty, "q", { size: 17, c: "ink", bold: true });
    }
    if (st.rect) {
      g.box("frame", (X(j) + X(q - 1)) / 2, (Y(p + 1) + Y(j)) / 2, (q - j) * u - 1, (j - p) * rh, { c: "red", fill: "none", edge: 3, layer: 2, r: 8 });
      if (!side && n > 3) g.text("eq", X(0) - u / 2 + 4, Y(n - 1), `${j - p} × ${q - j} = ${(j - p) * (q - j)}`, { size: 20, c: "red", bold: true, a: "start" });
    }
    if (st.scan) st.scan.forEach((i) => g.text("sc" + i, X(i), ty, "q", { size: 17, c: "red", bold: true }));
    // Desktop: the share of each letter, side by side with the table.
    const px = left + (n + 2) * u + 50, lh = Math.min(34, 300 / (n + 1));
    if (side && st.part > 1) {
      g.text("ph", px + panel / 2, top - 12, ["Phần góp của từng chữ", "Share of each letter"], { size: 14 });
      for (let i = 0; i < n; i++) {
        const k = rects.findIndex((d) => d.j === i), d = rects[k], ok = k < st.done, cur = st.rect && st.done && i === j, y = top + 16 + i * lh;
        g.box("pr" + i, px + panel / 2, y, panel, lh - 5, { c: cur ? "red" : "line", on: cur, fill: cur ? "tint" : "pane" });
        g.text("pl" + i, px + 12, y, `${s[i]}, j = ${i}`, { size: 15, c: "ink", a: "start" });
        g.text("pv" + i, px + panel - 12, y, ok ? `${i - d.p} × ${d.q - i} = ${d.v}` : st.pick && i === j && st.rect ? `${j - p} × ${q - j} = ${(j - p) * (q - j)}` : "...", { size: 16, c: cur ? "red" : "ink", bold: ok, a: "end" });
      }
      if (st.done || st.end) g.text("pt", px + panel - 12, top + 20 + n * lh, [`Tổng: ${st.total}`, `Total: ${st.total}`], { size: 19, c: "red", bold: true, a: "end" });
    }
    const fy = Math.max(Y(n - 1) + rh / 2 + 16, side ? top + 28 + n * lh : 0);
    g.text("leg", side ? left + (n + 2) * u / 2 : W / 2, fy, ["Hàng: chữ bắt đầu. Cột: chữ kết thúc.", "Row: first letter. Column: last letter."], { size: 14 });
  },
};
