const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3999, Minimum Number of String Groups Through Transformations. Letters at even and odd places rotate separately, so each word gets a name made of the smallest rotation of both halves, found by letting two candidate starts knock each other out. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a least rotation canonical form visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cdacbca", "acbdacc", "acbccda", "bdccaca"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abc", "cab", "bac", "acb", "bca", "cba"]] },
    two: { name: ["Hai từ, một nhóm", "Two words, one group"], input: [["ntgwz", "zwntg"]] },
  },
  random() {
    const L = 5 + Math.floor(Math.random() * 3), one = () => Array.from({ length: L }, () => "aabc"[Math.floor(Math.random() * 4)]).join(""), base = [one(), one()], turn = (w) => { const p = [0, 1].map((o) => [...w].filter((_, i) => i % 2 === o)); p.forEach((x) => { for (let k = Math.floor(Math.random() * x.length); k > 0; k--) x.push(x.shift()); }); return [...w].map((_, i) => p[i % 2][i >> 1]).join(""); };
    return [Array.from({ length: 4 }, (_, i) => Math.random() < .8 ? turn(base[Math.floor(Math.random() * 2)]) : one())];
  },
  code: [
    "def least_rotation(s):",
    ["    i, j, k = 0, 1, 0          # hai chỗ bắt đầu tranh nhau", "    i, j, k = 0, 1, 0          # two starts competing"],
    "    while max(i, j, k) < len(s):",
    "        a, b = s[(i + k) % n], s[(j + k) % n]",
    "        if a == b: k += 1; continue",
    ["        if a > b: i += k + 1     # i thua, bỏ luôn k chỗ sau nó", "        if a > b: i += k + 1     # i loses, and k starts after it"],
    ["        else:     j += k + 1     # j thua", "        else:     j += k + 1     # j loses"],
    "        if i == j: j += 1",
    "        k = 0",
    "    return s rotated to start at min(i, j)",
    ["keys = {name(w[0::2]) + '|' + name(w[1::2]) for w in words}", "keys = {name(w[0::2]) + '|' + name(w[1::2]) for w in words}"],
    "return len(keys)",
  ],

  record([words]) {
    const steps = [], es = (x) => (x === 1 ? "" : "s"), rot = (s, k) => s.slice(k) + s.slice(0, k), scan = (s, log) => { const n = s.length; let i = 0, j = 1, k = 0; const out = new Set(); while (i < n && j < n && k < n) { const a = s[(i + k) % n], b = s[(j + k) % n], e = { i, j, k, a, b, out: [...out] }; if (a === b) k++; else { const lose = a > b ? i : j; for (let t = lose; t <= Math.min(n - 1, lose + k); t++) out.add(t); if (a > b) i += k + 1; else j += k + 1; if (i === j) j++; e.lose = lose; k = 0; } log?.push(e); } return Math.min(i, j); };
    const half = (w, o) => [...w].filter((_, i) => i % 2 === o).join(""), info = words.map((w) => { const p = [half(w, 0), half(w, 1)], at = p.map((s) => s ? scan(s) : 0), low = p.map((s, t) => rot(s, at[t])); return { w, p, at, low, key: low.join("|") }; });
    for (const x of info) x.p.forEach((s, t) => { if (s.length && s.length < 40) { let m = s; for (let k = 1; k < s.length; k++) if (rot(s, k) < m) m = rot(s, k); if (m !== x.low[t]) throw new Error("the two-start scan missed the smallest rotation"); } });
    const names = [...new Set(info.map((x) => x.key))], answer = names.length, G = info.map((x) => names.indexOf(x.key)), sorted = info.map((x) => x.p.map((s) => [...s].sort().join("")).join("|")), loose = new Set(sorted).size, push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, all = words.map((_, i) => i);
    const W0 = info[0], t0 = info[0].p.map((s) => s.length > 1 ? rot(s, 1) : s), ex = [...W0.w].map((_, i) => t0[i % 2][i >> 1]).join("");

    push(0, ["Xoay chỗ chẵn, xoay chỗ lẻ", "Rotate even places, rotate odd places"], [`Các chữ ở chỗ chẵn (xanh) xoay vòng với nhau, các chữ ở chỗ lẻ (cam) xoay vòng với nhau, <b>mỗi bên bao nhiêu nấc tùy ý</b>. Ví dụ ${W0.w} xoay mỗi bên một nấc thành <b>${ex}</b>.`, `Letters at even places (blue) rotate among themselves, letters at odd places (orange) too, <b>each side by any amount</b>. For example ${W0.w} with one step on both sides becomes <b>${ex}</b>.`], { list: true });
    push(0, ["Gom thành ít nhóm nhất", "Make as few groups as possible"], [`Hai từ chung nhóm khi biến được thành nhau. Ở đây cần <b>${answer}</b> nhóm.`, `Two words share a group when one can become the other. Here we need <b>${answer}</b> group${es(answer)}.`], { list: true, group: all });
    push(1, ["Cùng bộ chữ là cùng nhóm?", "Same letters, same group?"], loose < answer ? [`Nếu chỉ so xem mỗi bên có cùng <b>bộ chữ</b>, ta được <b>${loose}</b> nhóm, trong khi đúng là <b>${answer}</b>. Xoay vòng giữ nguyên <b>thứ tự nối đuôi</b>, không xáo tự do.`, `Comparing only the <b>set of letters</b> on each side gives <b>${loose}</b> group${es(loose)}, but the truth is <b>${answer}</b>. Rotating keeps the <b>order around the circle</b>; it does not shuffle freely.`] : [`Ở đây so bộ chữ của mỗi bên tình cờ cũng ra ${answer} nhóm. Nhưng abcd và acbd cùng bộ chữ mà xoay kiểu gì cũng không thành nhau.`, `Here comparing the letters on each side happens to give ${answer} too. But abcd and acbd have the same letters, and no rotation turns one into the other.`], { list: true, letters: loose < answer ? sorted.map((s) => [...new Set(sorted)].indexOf(s)) : undefined });
    push(1, ["So từng cặp từ?", "Compare every pair of words?"], ["100.000 từ có khoảng <b>5 tỉ</b> cặp, mỗi cặp còn phải thử mọi nấc xoay. Quá chậm.", "100,000 words make about <b>5 billion</b> pairs, each needing every rotation tried. Too slow."], { list: true });
    push(2, ["Đặt cho mỗi nhóm một cái tên", "Give each group a name"], ["Mỗi bên có nhiều cách xoay, ta chọn cách <b>nhỏ nhất theo từ điển</b>. Hai từ chung nhóm khi và chỉ khi có <b>cùng tên</b>. Vậy chỉ cần đếm số tên khác nhau.", "Each side has many rotations; choose the one that comes <b>first in the dictionary</b>. Two words share a group exactly when they get the <b>same name</b>. So just count different names."], { word: 0, show: true, keys: [], lines: [10] });
    let pick = null; info.forEach((x, w) => x.p.forEach((s, t) => { if (s.length >= 3 && s.length <= 10 && new Set(s).size > 1 && (!pick || s.length > info[pick[0]].p[pick[1]].length)) pick = [w, t]; }));
    if (pick) {
      const s = info[pick[0]].p[pick[1]], log = []; const st = scan(s, log), base = { scan: s, side: pick[1], word: pick[0] };
      push(2, [`Tìm cách xoay nhỏ nhất của ${s}`, `Find the smallest rotation of ${s}`], ["Thử hết mọi cách xoay thì tốn bình phương độ dài. Thay vào đó cho <b>hai chỗ bắt đầu</b> i và j đấu nhau, so từng chữ; bên nào gặp chữ lớn hơn trước thì thua.", "Trying every rotation costs the square of the length. Instead let <b>two starts</b>, i and j, compete letter by letter; the one that meets a larger letter first loses."], { ...base, i: 0, j: 1, out: [], lines: [0, 1] });
      log.slice(0, 12).forEach((e) => { const same = e.a === e.b, li = e.lose === e.i; push(2, same ? [`${e.a} và ${e.b}: hòa, so tiếp`, `${e.a} and ${e.b}: a tie, go on`] : [`${e.a} và ${e.b}: ${li ? "i" : "j"} thua`, `${e.a} and ${e.b}: ${li ? "i" : "j"} loses`], same ? [`Chữ thứ ${e.k + 1} của hai bên giống nhau, so chữ kế tiếp.`, `Letter ${e.k + 1} is the same on both sides, so compare the next one.`] : [`${li ? "i" : "j"} gặp chữ lớn hơn nên bị loại${e.k ? `, và <b>${e.k} chỗ</b> ngay sau nó cũng bị loại: chỗ tương ứng bên kia luôn tốt hơn` : ""}. Nhảy tới chỗ kế tiếp.`, `${li ? "i" : "j"} meets the larger letter and is out${e.k ? `, along with the <b>${e.k}</b> start${es(e.k)} right after it: the matching start on the other side is always better` : ""}. Jump to the next place.`], { ...base, ...e, vs: true, lines: same ? [2, 3, 4] : [2, 3, li ? 5 : 6, 7, 8] }); });
      push(2, [`Nhỏ nhất: ${rot(s, st)}`, `Smallest: ${rot(s, st)}`], [`Một bên đã chạy hết (hoặc hòa trọn vòng), nên bắt đầu từ chỗ còn lại, chỗ ${st}: <b>${rot(s, st)}</b>. Mỗi lần so đều tiến lên, nên chỉ mất thời gian tuyến tính.`, `One side ran off the end (or tied all the way round), so start from the survivor, place ${st}: <b>${rot(s, st)}</b>. Every comparison moves forward, so it is linear time.`], { ...base, i: st, win: st, out: s.split("").map((_, x) => x).filter((x) => x !== st), lines: [9] });
    }
    const seen = [];
    info.forEach((x, i) => { const old = seen.includes(x.key); if (!old) seen.push(x.key); push(2, [`Từ ${x.w}: tên ${x.key}`, `Word ${x.w}: name ${x.key}`], [`Bên chẵn ${x.p[0]} thành <b>${x.low[0]}</b>${x.p[1] ? `, bên lẻ ${x.p[1]} thành <b>${x.low[1]}</b>` : ", không có bên lẻ"}. ${old ? "Tên này đã có: vào nhóm cũ." : "Tên mới: thêm một nhóm."}`, `The even side ${x.p[0]} becomes <b>${x.low[0]}</b>${x.p[1] ? `, the odd side ${x.p[1]} becomes <b>${x.low[1]}</b>` : ", with no odd side"}. ${old ? "This name exists: join that group." : "A new name: one more group."}`], { word: i, show: true, keys: [...seen], hot: seen.indexOf(x.key), calc: [{ c: "g2", t: [`Số nhóm: <strong>${seen.length}</strong>`, `Groups: <strong>${seen.length}</strong>`] }], lines: [10] }); });
    push(3, [`Cần ${answer} nhóm`, `${answer} group${es(answer)} needed`], [`Có <b>${answer}</b> tên khác nhau, nên cần ít nhất <b>${answer}</b> nhóm.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> different name${es(answer)}, so <b>${answer}</b> group${es(answer)}.`], { list: true, group: all, calc: [{ c: "g2", t: [`Số nhóm: <strong>${answer}</strong>`, `Groups: <strong>${answer}</strong>`] }], lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi từ chỉ quét tuyến tính: <b>O(tổng độ dài)</b>, tối đa 500.000 chữ. Bộ nhớ cũng vậy.", "Each word takes a linear scan: <b>O(total length)</b>, at most 500,000 letters. Memory is the same."], { list: true, group: all });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn gom các thứ “biến được thành nhau”, đừng so từng cặp. Hãy chọn một <b>đại diện chuẩn</b> cho mỗi nhóm rồi đếm đại diện.", "To group things that can become each other, do not compare pairs. Choose one <b>standard representative</b> per group and count representatives."], { list: true, group: all });
    return { words, info, G, answer, steps, long: Math.max(...words.map((w) => w.length)) };
  },

  draw(st, g, { words, info, G, long }) {
    const { W } = g, side = W >= 640, H = 222, C = ["g2", "g3", "g4", "red", "g1", "g0"];
    if (st.list) {
      const m = words.length, h = Math.min(42, (H - 26) / m), tag = 78, a = Math.min(34, (W - tag - 10) / long), x0 = W / 2 - (a * long + (st.group || st.letters ? tag : 0)) / 2, y0 = (H - 24 - h * m) / 2, B = Math.min(a, h) - 4;
      words.forEach((w, r) => {
        const y = y0 + (r + .5) * h, gr = st.group ? G[r] : st.letters ? st.letters[r] : -1;
        [...w].forEach((ch, i) => g.box(`w${r}-${i}`, x0 + (i + .5) * a, y, B, B, { t: ch, size: Math.min(17, B * .6), bold: true, r: 5, c: i % 2 ? "g1" : "g0", fill: "tint" }));
        if (gr >= 0) g.box("g" + r, x0 + long * a + 8 + 33, y, 64, Math.min(24, h - 5), { t: [`nhóm ${gr + 1}`, `group ${gr + 1}`], size: 13, bold: true, r: 6, c: st.letters ? "red" : C[gr % C.length], fill: "solid" });
      });
      g.text("cap", W / 2, H - 8, ["xanh: chỗ chẵn (0, 2, 4…), cam: chỗ lẻ", "blue: even places (0, 2, 4…), orange: odd"], { size: side ? 14 : 13, c: "soft" });
    } else if (st.scan) {
      const s = st.scan, n = s.length, a = Math.min(58, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * a, B = Math.min(40, a - 6), c = st.side ? "g1" : "g0";
      [...s].forEach((ch, i) => { const ci = st.vs && (st.i + st.k) % n === i, cj = st.vs && (st.j + st.k) % n === i, gone = st.out.includes(i); g.text("ix" + i, X(i), 14, i, { size: 12, c: "soft" }); g.box("s" + i, X(i), 44, B, B, { t: ch, size: Math.min(20, B * .5), bold: true, r: 7, c: st.win === i ? "g2" : ci || cj ? st.a === st.b ? "g2" : "red" : c, fill: ci || cj || st.win === i ? "solid" : "tint", dim: st.win === undefined && gone && !ci && !cj && .4 }); });
      if (st.win === undefined) [["i", st.i, "g3", 0], ["j", st.j, "g4", 22]].forEach(([t, p, col, dy]) => { if (p < n) g.box("p" + t, X(p), 82 + dy, 24, 19, { t, size: 14, bold: true, r: 5, c: col, fill: "solid" }); });
      const row = (t, start, y, col, k) => { const b = Math.min(30, (W - 60) / n), l = W / 2 - n * b / 2 + 14; g.text("rl" + t, l - 12, y, t, { a: "end", size: 15, bold: true, c: col }); for (let z = 0; z < n; z++) g.box(`r${t}${z}`, l + (z + .5) * b, y, b - 4, b - 4, { t: s[(start + z) % n], size: Math.min(15, b * .55), bold: z === k, r: 4, c: z === k ? st.a === st.b ? "g2" : "red" : z < k ? "g2" : "line", fill: z === k ? "solid" : z < k ? "tint" : "pane" }); };
      if (st.win === undefined) { if (st.i < n) row("i", st.i, 142, "g3", st.vs ? st.k : -1); if (st.j < n) row("j", st.j, 176, "g4", st.vs ? st.k : -1); }
      else row("→", st.win, 142, "g2", n);
      g.text("cap", W / 2, H - 8, st.win === undefined ? ["nhạt: chỗ bắt đầu đã bị loại", "faded: starts already knocked out"] : ["cách xoay nhỏ nhất", "the smallest rotation"], { size: side ? 14 : 13, c: "soft" });
    } else {
      const x = info[st.word], L = x.w.length, a = Math.min(34, (W - 8) / L), B = a - 5, X = (i) => W / 2 + (i - (L - 1) / 2) * a;
      [...x.w].forEach((ch, i) => g.box(`w${st.word}-${i}`, X(i), 20, B, B, { t: ch, size: Math.min(17, B * .6), bold: true, r: 5, c: i % 2 ? "g1" : "g0", fill: "tint" }));
      x.p.forEach((s, t) => {
        if (!s) return; const n = s.length, lab = side ? 60 : 40, b = Math.min(28, (W - lab - 46) / 2 / n), y = 66 + t * 38, l = W / 2 - (lab + 2 * n * b + 34) / 2, col = t ? "g1" : "g0";
        g.text("l" + t, l, y, t ? ["lẻ", "odd"] : ["chẵn", "even"], { a: "start", size: 14, bold: true, c: col });
        [...s].forEach((ch, i) => g.box(`h${t}-${i}`, l + lab + (i + .5) * b, y, b - 4, b - 4, { t: ch, size: Math.min(15, b * .58), bold: true, r: 4, c: i === x.at[t] ? "g2" : col, fill: "pane", on: i === x.at[t] }));
        g.line("ar" + t, l + lab + n * b + 4, y, l + lab + n * b + 28, y, { c: "soft", w: 2.5, arrow: true });
        [...x.low[t]].forEach((ch, i) => g.box(`o${t}-${i}`, l + lab + n * b + 34 + (i + .5) * b, y, b - 4, b - 4, { t: ch, size: Math.min(15, b * .58), bold: true, r: 4, c: "g2", fill: "tint" }));
      });
      const K = st.keys.length, per = Math.max(1, Math.min(K, W < 500 ? 2 : 4)), kw = Math.min(150, (W - 8) / per);
      if (K) g.text("kl", W / 2, 134, ["các tên đã gặp", "names seen so far"], { size: side ? 14 : 13, c: "soft" });
      st.keys.forEach((k, i) => { const r = Math.floor(i / per), inRow = Math.min(per, K - r * per); g.box("k" + i, W / 2 + (i % per - (inRow - 1) / 2) * kw, 158 + r * 27, kw - 8, 23, { t: k, size: Math.min(15, (kw - 14) * 1.7 / k.length), bold: true, r: 6, c: C[i % C.length], fill: st.hot === i ? "solid" : "tint" }); });
      if (!K) g.text("cap", W / 2, 150, ["viền xanh lá: chỗ bắt đầu được chọn", "green border: the chosen start"], { size: side ? 14 : 13, c: "g2" });
    }
    g.text("floor", 0, H, "");
  },
};
