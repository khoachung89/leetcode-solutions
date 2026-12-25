const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 12, Integer to Roman. Bars show which of the 13 Roman symbols still fits into the number that is left; the largest one that fits is cut off and joins the numeral. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3749] },
    minus: { name: ["Nhiều cặp trừ", "Many subtractive pairs"], input: [1994] },
    plain: { name: ["Không có số 4, 9", "No 4 or 9"], input: [58] },
  },
  random() { return [1 + Math.floor(Math.random() * 3999)]; },
  code: [
    "values  = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]",
    'symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"]',
    "parts = []",
    "for value, symbol in zip(values, symbols):",
    ["    # lấy ký hiệu này nhiều lần nhất có thể", "    # take this symbol as often as it fits"],
    "    count, num = divmod(num, value)",
    "    parts.append(symbol * count)",
    'return "".join(parts)',
  ],

  record([N]) {
    const V = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1], S = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"], steps = [];
    // The numeral read off digit by digit: used by the introduction, and to verify the recorded run.
    const digits = [["", "M", "MM", "MMM"], ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"], ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"], ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"]];
    const want = String(N).padStart(4, "0").split("").map((d, i) => digits[i][d]).join("");
    let num = N, out = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, num, out: [...out], ...extra });
    const greedy = (use) => { const got = []; let r = N; for (const k of use) while (r >= V[k]) { got.push(k); r -= V[k]; } return got; };
    const right = greedy(V.map((_, k) => k)), naive = greedy([0, 2, 4, 6, 8, 10, 12]), wrong = naive.map((k) => S[k]).join(""), pairs = [...new Set(right.filter((k) => k % 2))];

    push(0, ["Bảy ký hiệu La Mã", "Seven Roman symbols"], [`Viết <b>${N}</b> bằng số La Mã. Có 7 ký hiệu cơ bản, từ M = 1000 tới I = 1, viết từ lớn tới nhỏ rồi cộng lại.`, `Write <b>${N}</b> in Roman numerals. There are 7 basic symbols, from M = 1000 down to I = 1, written from large to small and added up.`], { table: "seven" });
    push(0, [`Đáp án: ${want}`, `The answer: ${want}`], pairs.length ? [`Có cặp viết kiểu <b>trừ</b>: ${pairs.map((k) => `${S[k]} = ${V[k]}`).join(", ")}. Ký hiệu nhỏ đứng trước ký hiệu lớn thì bị trừ đi.`, `Some parts are <b>subtractive</b>: ${pairs.map((k) => `${S[k]} = ${V[k]}`).join(", ")}. A small symbol before a larger one is taken away.`] : [`${right.map((k) => V[k]).join(" + ")} = ${N}. Số này không cần cặp trừ nào, nhưng 4 phải viết là <b>IV</b>, tức là 5 trừ 1.`, `${right.map((k) => V[k]).join(" + ")} = ${N}. This number needs no subtractive pair, but 4 must be written <b>IV</b>, that is 5 minus 1.`], { table: "seven", out: right });

    push(1, ["Cách dễ nghĩ: lấy số lớn nhất", "The obvious way: take the largest"], wrong !== want ? [`Cứ lấy ký hiệu lớn nhất còn vừa trong 7 ký hiệu, ta được <b>${wrong}</b>. Cộng lại đúng ${N}, nhưng viết sai luật.`, `Keep taking the largest of the 7 symbols that fits and you get <b>${wrong}</b>. It adds up to ${N}, but it breaks the rules.`] : [`Cứ lấy ký hiệu lớn nhất còn vừa, ta được ${wrong}. Lần này đúng, vì ${N} không có chữ số 4 hay 9.`, `Keep taking the largest symbol that fits and you get ${wrong}. It works this time, because ${N} has no digit 4 or 9.`], { compare: [wrong !== want ? naive : right, right] });
    push(1, ["Không được lặp bốn lần", "Never four in a row"], ["Luật là 4 viết <b>IV</b> chứ không phải IIII, 9 viết <b>IX</b> chứ không phải VIIII. Tương tự với 40, 90, 400, 900. Viết lệnh if riêng cho từng cái thì rối và dễ sót.", "The rule is <b>IV</b> for 4, not IIII, and <b>IX</b> for 9, not VIIII. The same goes for 40, 90, 400 and 900. A separate if for each one is messy and easy to get wrong."], { compare: wrong !== want ? [naive, right] : [[12, 12, 12, 12], [11]], small: wrong === want });

    push(2, ["Coi cặp trừ là một ký hiệu", "Treat each pair as one symbol"], ["Thêm 6 cặp <b>CM, CD, XC, XL, IX, IV</b> vào bảng, xếp từ lớn tới nhỏ. Có 13 “ký hiệu”, và giờ cách lấy số lớn nhất còn vừa luôn viết đúng.", "Add the 6 pairs <b>CM, CD, XC, XL, IX, IV</b> to the table, largest first. With 13 “symbols”, taking the largest that fits always writes it correctly."], { table: "pairs", lines: [0, 1, 2] });
    let skipped = [];
    for (let k = 0; k < 13 && num; k++) {
      const v = V[k], count = Math.floor(num / v);
      if (!count) { skipped.push(k); continue; }
      if (skipped.length) {
        const z = skipped[skipped.length - 1];
        push(2, skipped.length > 1 ? [`${S[skipped[0]]} tới ${S[z]}: quá lớn`, `${S[skipped[0]]} to ${S[z]}: too large`] : [`${S[z]} = ${V[z]}: quá lớn`, `${S[z]} = ${V[z]}: too large`], skipped.length > 1 ? [`Còn ${num}. Ngay cả ${S[z]} = ${V[z]} cũng không vừa, nên các ký hiệu này đều lấy <b>0 lần</b>.`, `${num} is left. Even ${S[z]} = ${V[z]} does not fit, so ${skipped.length > 2 ? `all ${skipped.length}` : "both"} are taken <b>0 times</b>.`] : [`Còn ${num}, nhỏ hơn ${V[z]}, nên lấy <b>0 lần</b> và đi tiếp.`, `${num} is left, which is less than ${V[z]}, so take it <b>0 times</b> and move on.`], { table: "run", cur: z, skip: [...skipped], fail: z, lines: [3, 4, 5, 6] });
      }
      const was = num;
      num -= count * v;
      for (let q = 0; q < count; q++) out.push(k);
      push(2, [`Lấy ${S[k]}${count > 1 ? ` ${count} lần` : ""}`, `Take ${S[k]}${count > 1 ? ` ${count} times` : ""}`], [`${was} = ${count} × ${v} + ${num}. Viết thêm <b>${S[k].repeat(count)}</b>, ` + (num ? `còn lại <b>${num}</b>.` : "không còn gì."), `${was} = ${count} × ${v} + ${num}. Write <b>${S[k].repeat(count)}</b>, ` + (num ? `and <b>${num}</b> is left.` : "and nothing is left.")], { table: "run", cur: k, was, count, fresh: count, lines: [3, 4, 5, 6] });
      skipped = [];
    }
    const text = out.map((k) => S[k]).join("");
    if (text !== want) throw new Error("recorded run differs from writing digit by digit");
    push(2, ["num = 0: xong", "num = 0: done"], ["Không còn gì để chia. Các ký hiệu còn lại trong bảng, nếu có, đều lấy 0 lần. Nối các mảnh lại.", "Nothing is left to divide. Any symbols still ahead in the table are taken 0 times. Join the parts."], { table: "run", cur: 13, lines: [3, 7] });
    push(3, [`Đáp án: ${want}`, `Answer: ${want}`], [`${right.map((k) => V[k]).join(" + ")} = <b>${N}</b>.`, `${right.map((k) => V[k]).join(" + ")} = <b>${N}</b>.`], { table: "done" });
    push(3, ["Chi phí", "Cost"], ["Bảng luôn có 13 dòng và kết quả dài nhất 15 chữ (3888), nên thời gian và bộ nhớ đều là <b>O(1)</b>.", "The table always has 13 entries and the longest result has 15 letters (3888), so time and memory are both <b>O(1)</b>."], { table: "done" });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có ngoại lệ, thử <b>đưa ngoại lệ vào bảng dữ liệu</b> thay vì viết thêm if. Thuật toán đơn giản lại chạy đúng cho mọi trường hợp.", "When there are exceptions, try <b>putting them in the data table</b> instead of adding ifs. The simple algorithm then works for every case."], { table: "done" });
    return { N, V, S, answer: text, steps };
  },

  draw(st, g, { N, V, S }) {
    const { W } = g, tone = (k) => k === 0 ? "g0" : k <= 4 ? "g1" : k <= 8 ? "g2" : "g3", M = Math.min(W, 960), l = (W - M) / 2;
    // A numeral as tiles, one per symbol; a pair stays together in one tile.
    const numeral = (key, list, cy, o = {}) => {
      const letters = list.reduce((a, k) => a + S[k].length, 0), u = Math.min(o.u || 34, (M - 4) / Math.max(letters, o.room || 1));
      let x = W / 2 - letters * u / 2;
      list.forEach((k, i) => {
        const w = S[k].length * u, four = o.check && list.filter((q) => q === k).length > 3, now = o.fresh && i >= list.length - o.fresh;
        g.box(key + i, x + w / 2, cy, w - Math.min(4, u * .14), 40, { t: S[k], size: Math.min(24, u * .72), c: four ? "red" : tone(k), fill: "tint", on: four || now, pop: now, from: now && o.from ? o.from : undefined });
        x += w;
      });
    };
    if (st.compare) {
      const [bad, good] = st.compare, same = bad.join() === good.join(), room = Math.max(...st.compare.map((q) => q.reduce((a, k) => a + S[k].length, 0)));
      g.text("cn", W / 2, 18, `num = ${st.small ? 4 : N}`, { c: "ink", bold: true, size: 20 });
      g.text("c1", W / 2, 62, ["chỉ dùng 7 ký hiệu", "using only the 7 symbols"], { c: same ? "soft" : "red", bold: true });
      numeral("a", bad, 96, { check: !same, room });
      g.text("c1b", W / 2, 134, same ? ["đúng, vì không có 4 hay 9", "right, as there is no 4 or 9"] : ["ký hiệu lặp quá 3 lần: sai luật", "more than 3 in a row: not allowed"], { c: same ? "g2" : "red", size: 15 });
      g.text("c2", W / 2, 188, ["cách viết đúng", "the correct numeral"], { c: "g2", bold: true });
      numeral("b", good, 222, { room });
      return;
    }
    // The table of symbols.
    const per = W < 700 ? 7 : 13, cw = Math.min(74, M / per), rows = Math.ceil(13 / per), rowH = 52;
    V.forEach((v, k) => {
      if (st.table === "seven" && k % 2) return;
      const r = Math.floor(k / per), inRow = Math.min(per, 13 - r * per), x = W / 2 + (k % per - (inRow - 1) / 2) * cw, y = 24 + r * rowH, cur = st.cur === k, past = st.table === "run" && k < st.cur, no = st.skip?.includes(k);
      g.box("t" + k, x, y, cw - 5, 44, { c: no ? "red" : tone(k), fill: past && !no ? "pane" : "tint", on: cur || st.table === "pairs" && k % 2, dash: no, dim: past && !no ? .45 : false });
      g.text("ts" + k, x, y - 9, S[k], { c: no ? "red" : tone(k), bold: true, size: 17, dim: past && !no && .5 });
      g.text("tv" + k, x, y + 11, String(v), { c: "ink", size: 13, dim: past && !no && .5 });
    });
    const top = 24 + rows * rowH, ry = top + 172;
    if (st.table === "run" && st.cur < 13) {
      // Bars to the scale of what is left, so "fits" and "too long" can be seen.
      const start = st.was ?? st.num, high = Math.max(start, st.fail !== undefined ? V[st.fail] : 0), bw = Math.min(M - 8, 700), left = W / 2 - bw / 2, px = (v) => v / high * bw, y1 = top + 26, y2 = top + 92;
      g.text("nl", left, y1 - 20, ["còn lại: num", "left: num"], { a: "start", c: "ink", bold: true, size: 14 });
      g.box("num", left + px(start) / 2, y1 + 6, px(start), 30, { t: String(start), size: 18, c: "ink", fill: "pane", edge: 2, bold: true, r: 4 });
      if (st.fail !== undefined) {
        const v = V[st.fail];
        g.text("pl", left, y2 - 20, [`${S[st.fail]} dài hơn num: không vừa`, `${S[st.fail]} is longer than num: no fit`], { a: "start", c: "red", bold: true, size: 14 });
        g.box("fail", left + px(v) / 2, y2 + 6, px(v), 30, { t: `${S[st.fail]} = ${v}`, size: 16, c: "red", fill: "tint", dash: true, edge: 2, r: 4 });
        g.line("cut", left + px(start), y1 + 24, left + px(start), y2 + 26, { c: "ink", dash: true, layer: 2 });
      } else {
        const v = V[st.cur], w = px(v), c = tone(st.cur);
        g.text("pl", left, y2 - 20, [`${st.count} × ${v} vừa` + (st.num ? `, thừa ${st.num}` : " khít"), `${st.count} × ${v} fits` + (st.num ? `, ${st.num} left over` : " exactly")], { a: "start", c, bold: true, size: 14 });
        for (let q = 0; q < st.count; q++) g.box("piece" + q, left + (q + .5) * w, y2 + 6, w - 2, 30, { t: w > 34 ? S[st.cur] : "", size: 17, c, fill: "solid", r: 4 });
        if (st.num) { const rw = px(st.num), x = left + st.count * w + rw / 2; g.box("rest", x, y2 + 6, Math.max(3, rw), 30, { t: rw > 44 ? String(st.num) : "", size: 15, c: "ink", fill: "none", dash: true, r: 3 }); }
      }
    } else if (st.table === "run" || st.table === "done" || st.part === 0) g.text("big", W / 2, top + 62, st.table === "run" ? "num = 0" : `num = ${N}`, { c: "ink", bold: true, size: 30 });
    else if (st.table === "pairs") g.text("big", W / 2, top + 62, ["viền dày: 6 cặp trừ vừa thêm", "thick edge: the 6 pairs just added"], { c: "ink", size: 16 });
    if (st.out.length || st.part === 2) {
      g.text("rl", W / 2, ry - 34, ["số La Mã", "the numeral"], { c: "soft", size: 14 });
      if (st.out.length) numeral("o", st.out, ry, { fresh: st.fresh, room: 10, from: st.fresh ? [W / 2, top + 98] : null });
      else g.box("none", W / 2, ry, 70, 40, { dash: true });
    }
    g.text("floor", 0, ry + 18, "");
  },
};
