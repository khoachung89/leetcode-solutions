const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4091, Count Magical Substring Pairs II. At every cut the left and right pieces are counted by how many different letters they hold, and equal counts are multiplied. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacbca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcac"] },
    one: { name: ["Một chữ", "One letter"], input: ["kkkk"] },
  },
  random() {
    const k = 2 + Math.floor(Math.random() * 3);
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => "abcd"[Math.floor(Math.random() * k)]).join("")];
  },
  code: [
    ["# right[st][d]: số mảnh từ st có đúng d chữ khác nhau", "# right[st][d]: pieces from st with exactly d letters"],
    "for st in range(n - 1, -1, -1):",
    ["    move s[st] to the front of firsts   # lần đầu của mỗi chữ", "    move s[st] to the front of firsts   # first of each letter"],
    "    right[st][d] = firsts[d] - firsts[d - 1]",
    "for j in range(n - 1):",
    ["    move s[j] to the front of lasts     # lần cuối của mỗi chữ", "    move s[j] to the front of lasts     # last of each letter"],
    "    for d in 1..len(lasts):",
    "        left = lasts[d - 1] - lasts[d]",
    "        ans += left * right[j + 1][d]",
    "return ans",
  ],

  record([s]) {
    const n = s.length, steps = [], small = n <= 14, es = (x) => (x === 1 ? "" : "s");
    // Walking away from the cut: the count of letters and the places where a new one shows up.
    const walk = (from, d) => { const seen = [], num = Array(n).fill(0), fresh = [], hist = []; for (let i = from; i >= 0 && i < n; i += d) { if (!seen.includes(s[i])) { seen.push(s[i]); fresh.push(i); } num[i] = seen.length; hist[seen.length] = (hist[seen.length] || 0) + 1; } return { num, fresh, hist }; };
    const cuts = [];
    let ans = 0;
    for (let j = 0; j < n - 1; j++) { const L = walk(j, -1), R = walk(j + 1, 1), rows = []; let got = 0; for (let d = 1; d < Math.max(L.hist.length, R.hist.length); d++) { const a = L.hist[d] || 0, b = R.hist[d] || 0; rows.push([a, b]); got += a * b; } ans += got; cuts.push({ j, num: L.num.map((x, i) => i <= j ? x : R.num[i]), fresh: [...L.fresh, ...R.fresh], rows, got, sum: ans }); }
    if (n <= 40) { let slow = 0; const d = (a, b) => new Set(s.slice(a, b)).size; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k <= n; k++) if (d(i, j) === d(j, k)) slow++; if (slow !== ans) throw new Error("the products differ from trying every triple"); }
    const answer = ans, push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), chip = (v) => [{ c: "g0", t: [`Tổng: <strong>${v}</strong>`, `Total: <strong>${v}</strong>`] }];
    // A pair to show: both pieces with as many letters as possible.
    let demo = null;
    if (n <= 40) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k <= n; k++) { const a = new Set(s.slice(i, j)).size; if (a === new Set(s.slice(j, k)).size && (!demo || a > demo.a || a === demo.a && k - i < demo.k - demo.i)) demo = { i, j, k, a }; }
    demo ||= { i: 0, j: 1, k: 2, a: 1 };
    const [A, B] = [s.slice(demo.i, demo.j), s.slice(demo.j, demo.k)], view = { j: demo.j - 1, pieces: [demo.i, demo.k - 1] }, mid = cuts[Math.floor((n - 2) / 2)];

    push(0, ["Hai mảnh liền nhau, cùng số chữ", "Two touching pieces, equal letters"], [`Chọn hai mảnh đứng sát nhau. Cặp được đếm khi hai mảnh có <b>cùng số chữ cái khác nhau</b>: “${A}” và “${B}” đều có ${demo.a} chữ.`, `Pick two pieces that touch. The pair counts when both hold the <b>same number of different letters</b>: “${A}” and “${B}” both have ${demo.a}.`], view);
    push(0, ["Đếm mọi cặp như vậy", "Count all such pairs"], [`Chuỗi này có <b>${answer}</b> cặp. Độ dài hai mảnh không cần bằng nhau.`, `This string has <b>${answer}</b> such pair${es(answer)}. The two pieces need not be equally long.`]);
    push(1, ["Thử mọi đầu trái, chỗ cắt, đầu phải?", "Try every start, cut and end?"], [`Ở đây là ${n * (n - 1) * (n + 1) / 6} bộ ba. Nhưng chuỗi dài 100.000 chữ thì khoảng <b>170.000 tỉ</b> bộ ba. Không thể.`, `Here that is ${n * (n - 1) * (n + 1) / 6} triple${n === 2 ? "" : "s"}. But a string of 100,000 letters has about <b>170 trillion</b>. Impossible.`], view);
    push(2, ["Cố định chỗ cắt", "Fix the cut"], ["Khi biết chỗ cắt, mảnh trái và mảnh phải <b>không dính gì nhau</b>. Dưới mỗi chữ là số chữ khác nhau từ đó tới chỗ cắt.", "Once the cut is known, the left and right pieces are <b>independent</b>. Under each letter is how many different letters lie from there to the cut."], { ...mid, plain: true, lines: [4] });
    push(2, ["Số đó chỉ tăng ở chữ mới", "It grows only at a new letter"], ["Đi ra xa chỗ cắt, con số chỉ tăng khi gặp một chữ <b>chưa từng thấy</b> (viền đậm). Tối đa 26 chỗ như vậy, nên chỉ cần nhớ chúng là biết mỗi con số lặp lại bao nhiêu lần.", "Moving away from the cut, the number grows only at a letter <b>not seen yet</b> (thick frame). There are at most 26 such places, and remembering them tells how often each number repeats."], { ...mid, plain: true, bold: true, lines: [2, 3, 5, 7] });
    if (small) cuts.forEach((e, q) => { const good = e.rows.map(([a, b], i) => a && b ? `${a} × ${b}` : "").filter(Boolean); push(2, [`Cắt “${s.slice(0, e.j + 1)}” | “${s.slice(e.j + 1)}”: thêm ${e.got}`, `Cut “${s.slice(0, e.j + 1)}” | “${s.slice(e.j + 1)}”: add ${e.got}`], q ? [`Nhân số mảnh trái với số mảnh phải có <b>cùng số chữ</b>: ${good.join(" + ")} = <b>${e.got}</b>.`, `Multiply the left and right pieces <b>with equal counts</b>: ${good.join(" + ")} = <b>${e.got}</b>.`] : [`Với mỗi số chữ d, đếm xem bao nhiêu mảnh trái, bao nhiêu mảnh phải có đúng d chữ, rồi <b>nhân lại</b>: ${good.join(" + ")} = <b>${e.got}</b>.`, `For each count d, see how many left and right pieces have exactly d letters, then <b>multiply</b>: ${good.join(" + ")} = <b>${e.got}</b>.`], { ...e, bold: true, calc: chip(e.sum), lines: [4, 5, 6, 7, 8] }); });
    push(3, [`Có ${answer} cặp`, `${answer} pair${es(answer)}`], [`Cộng phần của mọi chỗ cắt: ${cuts.length > 8 ? "" : cuts.map((e) => e.got).join(" + ") + " = "}<b>${answer}</b>.`, `Adding up every cut: ${cuts.length > 8 ? "" : cuts.map((e) => e.got).join(" + ") + " = "}<b>${answer}</b>.`], { calc: chip(answer), lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chỗ cắt chỉ sửa một danh sách tối đa 26 chỗ và cộng 26 tích: thời gian <b>O(26·n)</b>, bộ nhớ O(26·n).", "Each cut updates one list of at most 26 places and adds 26 products: <b>O(26·n)</b> time and O(26·n) memory."], { calc: chip(answer) });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm các cặp chạm nhau thì <b>cố định chỗ chạm</b>: hai bên độc lập, chỉ còn phép nhân. Còn “số chữ khác nhau” thì chỉ đổi ở lần gặp đầu tiên của mỗi chữ.", "To count touching pairs, <b>fix the place where they touch</b>: the sides become independent and you just multiply. And “how many different letters” changes only where each letter is first met."], { calc: chip(answer) });
    return { s, n, answer, steps, letters: [...new Set(s)].sort(), deep: new Set(s).size };
  },

  draw(st, g, { s, n, letters, deep }) {
    const { W } = g, side = W >= 640, gap = 14, c = Math.min(side ? 74 : 50, (W - gap - 4) / n), cut = st.j !== undefined, x0 = W / 2 - (n * c + (cut ? gap : 0)) / 2, X = (i) => x0 + (i + .5) * c + (cut && i > st.j ? gap : 0), h = Math.min(c - 6, 42), y0 = 14 + h / 2, y1 = y0 + h / 2 + 24, tone = ["line", "g0", "g1", "g2", "g3", "g4"];
    if (st.pieces) { const [a, b] = st.pieces; g.box("pa", (X(a) + X(st.j)) / 2, y0, (st.j - a + 1) * c, h + 12, { layer: 0, c: "g0", fill: "none", edge: 2.5, r: 9 }); g.box("pb", (X(st.j + 1) + X(b)) / 2, y0, (b - st.j) * c, h + 12, { layer: 0, c: "g1", fill: "none", edge: 2.5, r: 9 }); }
    [...s].forEach((ch, i) => {
      const fresh = st.bold && st.fresh?.includes(i), out = st.pieces && (i < st.pieces[0] || i > st.pieces[1]);
      g.box("s" + i, X(i), y0, c - 8, h, { t: ch, size: h * .5, c: fresh ? "ink" : "line", on: fresh, dim: out && .4 });
      if (st.num) g.box("n" + i, X(i), y1, c - 12, 26, { t: st.num[i], size: 15, bold: true, c: tone[Math.min(5, st.num[i])], fill: "tint", r: 5 });
    });
    if (cut) { const x = X(st.j) + c / 2 + gap / 2; g.line("cut", x, 4, x, y1 + (st.num ? 18 : -8), { c: "red", w: 3, layer: 2 }); }
    const y2 = y1 + 46, rh = 31, cw = Math.min(side ? 110 : 76, W / 4.2);
    if (st.rows && !st.plain) {
      [["có d chữ", "d letters"], ["mảnh trái", "left"], ["mảnh phải", "right"], ["nhân lại", "product"]].forEach((t, q) => g.text("h" + q, W / 2 + (q - 1.5) * cw, y2, t, { size: 14 }));
      st.rows.forEach(([a, b], k) => {
        const y = y2 + 24 + k * rh, c0 = tone[Math.min(5, k + 1)], live = a && b;
        [k + 1, a, b, a * b].forEach((v, q) => g.box(`t${k}-${q}`, W / 2 + (q - 1.5) * cw, y, cw - 14, rh - 6, { t: v, size: 16, bold: q === 3 && live, c: q === 3 ? (live ? "g2" : "line") : c0, fill: q === 0 || q === 3 && live ? "tint" : "pane", on: q === 3 && live, dim: !live && .55 }));
      });
    } else if (st.plain) g.text("cap", W / 2, y2, ["số chữ khác nhau từ đây tới chỗ cắt", "different letters from here to the cut"], { size: 14 });
    g.text("floor", 0, y2 + 24 + deep * rh - 14, "");
  },
};
