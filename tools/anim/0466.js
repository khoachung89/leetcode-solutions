const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 466, Count The Repetitions. Copies of s1 are read one row at a time, matched letters light up, and when the position in s2 comes back a bracket marks the cycle and the remaining copies are skipped. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a cycle detection visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["baba", 11, "baab", 2] },
    million: { name: ["Một triệu bản", "A million copies"], input: ["aab", 1000000, "aba", 3] },
    leet: { name: ["Đề bài", "From the problem"], input: ["acb", 4, "ab", 2] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], word = (n, abc) => Array.from({ length: n }, () => pick(abc)).join(""), abc = pick(["ab", "abc"]);
    return [word(2 + Math.floor(Math.random() * 4), abc), 5 + Math.floor(Math.random() * 40), word(1 + Math.floor(Math.random() * 4), abc), 1 + Math.floor(Math.random() * 3)];
  },
  code: [
    "seen = {};  index = count = used = 0",
    "while used < n1:",
    ["    for ch in s1:                  # đọc một bản s1", "    for ch in s1:                  # read one copy of s1"],
    "        if ch == s2[index]:",
    "            index += 1",
    "            if index == len(s2): index = 0; count += 1",
    "    used += 1",
    "    if index in seen:",
    "        u, c = seen[index]",
    "        cycles = (n1 - used) // (used - u)",
    "        used += cycles * (used - u); count += cycles * (count - c)",
    ["        seen.clear()               # phần lẻ thì đọc tiếp", "        seen.clear()               # read the leftovers plainly"],
    "    else: seen[index] = (used, count)",
    "return count // n2",
  ],

  record([s1, n1, s2, n2]) {
    const steps = [], L = s2.length, vi = (x) => x.toLocaleString("vi-VN"), en = (x) => x.toLocaleString("en-US");
    let index = 0, count = 0, used = 0, rows = [];
    const read = (row, k) => { if (s1[k] === s2[index]) { row.hit[k] = true; if (++index === L) { index = 0; count++; row.fin[k] = true; } } };
    const fresh = (n) => ({ n, hit: [], fin: [], index: null, count: null });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, index, rows: rows.map((r) => ({ ...r, hit: [...(r.hit || [])], fin: [...(r.fin || [])] })), ...extra });
    const chips = () => [{ c: "g3", t: [`đã qua <strong>${vi(used)}</strong> bản s1`, `<strong>${en(used)}</strong> cop${used === 1 ? "y" : "ies"} of s1 passed`] }, { c: "g2", t: [`xong <strong>${vi(count)}</strong> bản s2`, `<strong>${en(count)}</strong> cop${count === 1 ? "y" : "ies"} of s2 done`] }];

    const plain = [...Array(Math.min(3, n1)).keys()].map((i) => fresh(i + 1));
    push(0, ["Hai chuỗi lặp rất dài", "Two long repeated strings"], [`str1 là <b>${s1.length > 12 ? "s1" : s1}</b> viết ${vi(n1)} lần. str2 là <b>${s2}</b> viết ${n2} lần. Mỗi hàng dưới đây là một bản của s1.`, `str1 is <b>${s1.length > 12 ? "s1" : s1}</b> written ${en(n1)} time${n1 === 1 ? "" : "s"}. str2 is <b>${s2}</b> written ${n2} time${n2 === 1 ? "" : "s"}. Each row below is one copy of s1.`], { rows: plain, more: n1 > 3, index: undefined });
    // Read until s2 is completed once, as an illustration.
    const demo = [];
    while (!count && demo.length < Math.min(n1, L + 1)) { const r = fresh(demo.length + 1); demo.push(r); for (let k = 0; k < s1.length && !count; k++) read(r, k); }
    const once = count > 0;
    push(0, ["Bỏ bớt chữ để được str2", "Delete letters to get str2"], [`${once ? `Giữ các chữ sáng, bỏ các chữ khác, ta được một lần <b>${s2}</b>.` : `Ở đây không ghép nổi <b>${s2}</b> dù chỉ một lần.`} Hỏi: str2 lặp lại nhiều nhất <b>m</b> lần mà vẫn lấy được từ str1 như vậy?`, `${once ? `Keep the lit letters, drop the rest, and we get <b>${s2}</b> once.` : `Here <b>${s2}</b> cannot be formed even once.`} What is the largest <b>m</b> for which str2 repeated m times can be taken from str1 this way?`], { rows: demo.length ? demo : plain, more: n1 > demo.length, index: once ? undefined : index });
    index = count = 0;

    // Plain count over all copies, by brute force when short, as a check and for the trap.
    let one = 0, truth = null; { let i = 0; for (const ch of s1) if (ch === s2[i] && ++i === L) { i = 0; one++; } }
    if (n1 * s1.length <= 200000) { let i = 0; truth = 0; for (let r = 0; r < n1; r++) for (const ch of s1) if (ch === s2[i] && ++i === L) { i = 0; truth++; } }
    push(1, ["Đọc hết từng chữ thì lâu", "Reading every letter takes long"], [`Duyệt từ trái sang, gặp chữ cần là lấy ngay: cách này đúng. Nhưng phải đọc ${vi(n1)} × ${s1.length} = <b>${vi(n1 * s1.length)}</b> chữ, và đề cho tới <b>100 triệu</b>.`, `Walk left to right and take each needed letter at once: that is correct. But it reads ${en(n1)} × ${s1.length} = <b>${en(n1 * s1.length)}</b> letters, and the limits allow <b>100 million</b>.`], { rows: plain, more: n1 > 3, index: undefined });
    push(1, ["Tính một bản rồi nhân lên?", "Count one copy and multiply?"], [`Một bản s1 riêng lẻ ghép được ${one} lần s2, nhân ${vi(n1)} được <b>${vi(one * n1)}</b>. Nhưng s2 có thể <b>vắt từ bản này sang bản sau</b>, nên phép nhân này có thể thiếu.${truth !== null && truth !== one * n1 ? ` Thật ra ghép được <b>${vi(truth)}</b>.` : ""}`, `One copy of s1 alone completes s2 ${one} time${one === 1 ? "" : "s"}; times ${en(n1)} gives <b>${en(one * n1)}</b>. But s2 may <b>span from one copy into the next</b>, so this product can be too small.${truth !== null && truth !== one * n1 ? ` The true count is <b>${en(truth)}</b>.` : ""}`], { rows: demo.length ? demo : plain, more: n1 > demo.length, index: undefined });

    push(2, ["Ý chính: chỉ cần nhớ một con số", "Key idea: one number says it all"], [`Khi hết một bản s1, chuyện sau đó chỉ phụ thuộc vào <b>đang chờ chữ thứ mấy của s2</b> (index). Chỉ có ${L} giá trị, nên nhiều nhất sau ${L + 1} bản nó phải <b>lặp lại</b>.`, `When a copy of s1 ends, what follows depends only on <b>which letter of s2 we wait for</b> (index). It has only ${L} value${L === 1 ? "" : "s"}, so within ${L + 1} copies it must <b>repeat</b>.`], { rows: [], lines: [0], calc: chips() });
    let seen = {}, jumped = false;
    while (used < n1) {
      const row = fresh(used + 1); rows.push(row);
      const slow = used === 0 && s1.length <= 6, was = index, had = count;
      for (let k = 0; k < s1.length; k++) {
        const want = s2[index], ch = s1[k];
        read(row, k);
        if (slow) push(2, ch === want ? [`Chữ ${ch}: đúng chữ đang chờ`, `Letter ${ch}: the one we need`] : [`Chữ ${ch}: bỏ qua`, `Letter ${ch}: skip it`], ch === want ? row.fin[k] ? [`Lấy ${ch}, vậy là <b>xong một bản s2</b>. Quay về đầu s2.`, `Take ${ch}, and <b>one copy of s2 is done</b>. Go back to its start.`] : [`Lấy ${ch}, giờ chờ chữ tiếp theo của s2 là <b>${s2[index]}</b>.`, `Take ${ch}; now we wait for the next letter of s2, <b>${s2[index]}</b>.`] : [`Đang chờ <b>${want}</b>, nên ${ch} bị bỏ. index không đổi.`, `We are waiting for <b>${want}</b>, so ${ch} is dropped. index stays.`], { at: k, calc: chips(), lines: ch === want ? [2, 3, 4, 5] : [2, 3] });
      }
      used++; row.index = index; row.count = count;
      const old = seen[index];
      if (!jumped && !old) {
        seen[index] = [used, count, rows.length - 1];
        const left = n1 - used;
        push(2, [`Hết bản ${used}: index = ${index}`, `Copy ${used} ends: index = ${index}`], [`${slow ? "" : `Bản này bắt đầu với index ${was}${count > had ? `, xong thêm ${count - had} bản s2` : ""}. `}Chưa từng kết thúc ở index ${index}, nên ghi lại: ${used} bản s1, ${count} bản s2.`, `${slow ? "" : `This copy began at index ${was}${count > had ? ` and completed ${count - had} cop${count - had === 1 ? "y" : "ies"} of s2` : ""}. `}No copy ended at index ${index} before, so note it: ${used} of s1, ${count} of s2.`], { calc: chips(), lines: left ? [6, 7, 12] : [6, 7, 12, 1] });
      } else if (!jumped) {
        const [u, c, r] = old, P = used - u, G = count - c, cyc = Math.floor((n1 - used) / P), loop = [r, rows.length - 1];
        jumped = true;
        push(2, [`index = ${index} đã gặp ở bản ${u}!`, `index = ${index} was seen at copy ${u}!`], [`Từ đây mọi thứ lặp lại y hệt. Một <b>chu kỳ</b> dài ${P} bản s1 và cho ${G} bản s2.`, `From here everything repeats exactly. One <b>cycle</b> is ${P} cop${P === 1 ? "y" : "ies"} of s1 and yields ${G} of s2.`], { calc: chips(), loop, lines: [6, 7, 8] });
        used += cyc * P; count += cyc * G;
        if (cyc) {
          rows.push({ jump: true, cyc, index, count, n: used, P, G });
          push(2, [`Nhảy qua ${vi(cyc)} chu kỳ một lần`, `Jump over ${en(cyc)} cycle${cyc === 1 ? "" : "s"} at once`], [`Còn đủ chỗ cho ${vi(cyc)} chu kỳ: thêm ${vi(cyc)} × ${P} = ${vi(cyc * P)} bản s1 và ${vi(cyc)} × ${G} = <b>${vi(cyc * G)}</b> bản s2, không cần đọc chữ nào.`, `There is room for ${en(cyc)}: add ${en(cyc)} × ${P} = ${en(cyc * P)} of s1 and ${en(cyc)} × ${G} = <b>${en(cyc * G)}</b> of s2, without reading a letter.`], { calc: chips(), loop, lines: [9, 10, 11] });
        } else if (used < n1) push(2, ["Không đủ chỗ cho một chu kỳ nữa", "No room for another cycle"], [`Chỉ còn ${n1 - used} bản, ít hơn chu kỳ ${P}. Đọc nốt phần lẻ như bình thường.`, `Only ${n1 - used} cop${n1 - used === 1 ? "y is" : "ies are"} left, fewer than the cycle of ${P}. Read the leftovers as usual.`], { calc: chips(), loop, lines: [9, 10, 11] });
      } else push(2, [`Phần lẻ: đọc bản ${vi(used)}`, `Leftover: read copy ${en(used)}`], [`Bản này không đủ một chu kỳ nên đọc bình thường${count > had ? `, xong thêm <b>${count - had}</b> bản s2` : ", chưa xong thêm bản s2 nào"}.`, `This copy is not part of a full cycle, so read it plainly${count > had ? `: s2 is completed <b>${count - had}</b> more time${count - had === 1 ? "" : "s"}` : "; no further s2 is completed"}.`], { calc: chips(), lines: [1, 2, 3, 6] });
    }
    if (truth !== null && truth !== count) throw new Error("the jump differs from reading every letter");
    const answer = Math.floor(count / n2), seenRows = rows.filter((r) => !r.jump).length;
    push(2, ["Hết các bản của s1", "All copies of s1 are used"], [`Ghép được ${vi(count)} bản s2. Mỗi str2 cần ${n2} bản, nên m = ${vi(count)} chia ${n2}, bỏ phần dư = <b>${vi(answer)}</b>.`, `We completed s2 ${en(count)} time${count === 1 ? "" : "s"}. Each str2 needs ${n2}, so m = ${en(count)} divided by ${n2}, rounded down = <b>${en(answer)}</b>.`], { calc: chips(), lines: [1, 13] });
    push(3, [`Kết quả: m = ${vi(answer)}`, `Result: m = ${en(answer)}`], [`Chỉ thật sự đọc <b>${seenRows}</b> bản s1 trong tổng số ${vi(n1)} bản${seenRows < n1 ? ", còn lại là nhảy" : ""}.`, `Only <b>${seenRows}</b> of the ${en(n1)} cop${n1 === 1 ? "y" : "ies"} of s1 ${seenRows === 1 ? "was" : "were"} really read${seenRows < n1 ? "; the rest was one jump" : ""}.`], { calc: chips() });
    push(3, ["Chi phí", "Cost"], ["Đọc tối đa len(s2) + 1 bản trước khi nhảy, và chưa tới một chu kỳ sau đó: <b>O(len(s1) · len(s2))</b>, dù n1 lớn đến đâu. Bộ nhớ O(len(s2)).", "At most len(s2) + 1 copies are read before the jump and less than a cycle after it: <b>O(len(s1) · len(s2))</b>, however large n1 is. Memory is O(len(s2))."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Lặp rất nhiều lần mà <b>trạng thái chỉ có ít giá trị</b> thì chắc chắn có chu kỳ. Tìm chu kỳ, nhảy qua nó, rồi làm nốt phần lẻ.", "When a process repeats many times but its <b>state has few values</b>, there must be a cycle. Find it, jump over it, then finish the leftovers."]);
    return { s1, s2, n1, answer, steps, most: Math.max(...steps.map((s) => s.rows.length + (s.more ? 1 : 0))) };
  },

  draw(st, g, { s1, s2, n1, most }) {
    const { W } = g, L = s2.length, phone = W < 500, lab = phone ? 46 : 76, right = phone ? 122 : 190, cw = Math.min(phone ? 46 : 58, (Math.min(W - 4, 700) - lab - right) / s1.length), w = lab + cw * s1.length + right, x0 = (W - w) / 2, C = phone ? 34 : 42;
    // s2 with the letter we are waiting for.
    const sx = (k) => W / 2 + (k - (L - 1) / 2) * C;
    g.text("s2", sx(0) - C / 2 - 20, 22, "s2", { size: 17, bold: true, c: "ink" });
    [...s2].forEach((ch, k) => {
      const now = st.index === k;
      g.box("p" + k, sx(k), 22, C - 4, C - 4, { t: ch, size: 18, c: now ? "red" : "g2", on: now, fill: now ? "tint" : "pane" });
      g.text("pi" + k, sx(k), 22 + C / 2 + 9, String(k), { size: 13, c: now ? "red" : "soft", bold: now });
    });
    if (st.index !== undefined) g.text("wait", sx(L - 1) + C / 2 + 8, 22, ["đang chờ", "needed next"], { a: "start", size: 14, c: "red", bold: true });
    const top = 100, rh = Math.min(38, phone ? 32 : 36), X = (k) => x0 + lab + (k + .5) * cw, ix = x0 + lab + cw * s1.length + (phone ? 28 : 46), cx = ix + (phone ? 44 : 84), solving = st.part >= 2, Y = (r) => top + (r + .5) * rh;
    if (solving) {
      g.text("hi", ix, top - 12, "index", { size: 14, bold: true, c: "red" });
      g.text("hc", cx, top - 12, "count", { size: 14, bold: true, c: "g2" });
    }
    g.text("hs", x0 + lab + cw * s1.length / 2, top - 12, "s1", { size: 15, bold: true, c: "ink" });
    st.rows.forEach((r, i) => {
      const y = Y(i), h = rh - 6;
      if (r.jump) {
        g.box("jump", x0 + lab + cw * s1.length / 2, y, cw * s1.length - 2, h, { t: [`nhảy × ${r.cyc.toLocaleString("vi-VN")}`, `jump × ${r.cyc.toLocaleString("en-US")}`], size: 15, c: "g1", fill: "solid" });
        g.text("rn" + i, x0 + lab - 8, y, "↓", { a: "end", size: 16, c: "g1", bold: true });
      } else {
        const big = r.n > 9999;
        g.text("rn" + i, x0 + lab - 8, y, big ? `…${String(r.n).slice(-3)}` : phone ? `#${r.n}` : [`bản ${r.n}`, `copy ${r.n}`], { a: "end", size: 15, c: "ink" });
        [...s1].forEach((ch, k) => {
          const hit = r.hit[k], now = st.at === k && i === st.rows.length - 1, unread = solving && r.index === null && k > (st.at ?? -1) ;
          g.box(`c${i}-${k}`, X(k), y, cw - 4, h, { t: ch, size: 17, c: hit ? "g2" : now ? "red" : "line", fill: r.fin[k] ? "solid" : hit ? "tint" : "pane", on: now, dim: !hit && !now && !unread && (r.index !== null || r.hit.length > 0) && .5 });
        });
      }
      if (solving && r.index !== null) {
        const same = st.loop?.includes(i);
        g.box("ri" + i, ix, y, 32, h, { t: String(r.index), size: 16, c: same ? "red" : "line", on: same, fill: same ? "tint" : "pane", bold: same });
        const long = phone && r.count > 9999;
        g.text("rc" + i, long ? ix + 21 : cx, y, String(r.count), { a: long ? "start" : "middle", size: long ? 14 : 16, c: "g2", bold: true });
      }
    });
    if (st.more) g.text("more", x0 + lab + cw * s1.length / 2, Y(st.rows.length), [`… đến bản ${n1.toLocaleString("vi-VN")}`, `… up to copy ${n1.toLocaleString("en-US")}`], { size: 15 });
    if (st.loop) {
      const [a, b] = st.loop, bx = cx + (phone ? 32 : 44);
      g.line("lt", bx - 6, Y(a) + rh / 2, bx, Y(a) + rh / 2, { c: "g1", w: 3 });
      g.line("lv", bx, Y(a) + rh / 2, bx, Y(b) + rh / 2 - 3, { c: "g1", w: 3 });
      g.line("lb", bx - 6, Y(b) + rh / 2 - 3, bx, Y(b) + rh / 2 - 3, { c: "g1", w: 3 });
      g.text("lw", bx + (phone ? -2 : 8), Y(a) + rh / 2 - 11, ["chu kỳ", "cycle"], { a: phone ? "middle" : "start", size: 14, bold: true, c: "g1" });
    }
    const end = top + most * rh + 22;
    g.text("key", W / 2, end - 8, ["ô sáng: chữ được lấy, ô đặc: xong một s2", "lit: letter taken, solid: s2 completed"], { size: 14 });
    g.text("floor", 0, end, "");
  },
};
