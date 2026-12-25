const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1071, Greatest Common Divisor of Strings. If both orders of joining agree, the answer is a prefix whose length is the gcd. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a gcd and string tiling visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ABABAB", "ABAB"] },
    three: { name: ["Khối ba chữ", "A block of three"], input: ["ABCABC", "ABC"] },
    none: { name: ["Không có khối chung", "No common block"], input: ["LEET", "CODE"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), b = ["A", "AB", "AAB", "XY", "ABC"][f(5)], r = () => b.repeat(1 + f(b.length > 2 ? 2 : 3)), x = r(); let y = r(); if (!f(4)) y = y.slice(0, -1) + "Z"; return [x, y]; },
  code: [
    "if str1 + str2 != str2 + str1:",
    "    return \"\"",
    "a, b = len(str1), len(str2)",
    "while b:",
    "    a, b = b, a % b",
    "return str1[:a]",
  ],

  record([s, t]) {
    const n = s.length, m = t.length, steps = [];
    // Reference answer: try every prefix, longest first.
    let plain = "";
    for (let k = Math.min(n, m); k > 0 && !plain; k--) { const x = s.slice(0, k); if (n % k === 0 && m % k === 0 && x.repeat(n / k) === s && x.repeat(m / k) === t) plain = x; }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, block: 0, ...extra }), show = (x) => x ? `“${x}”` : "“”", one = s + t, two = t + s, bad = [...one].findIndex((c, i) => c !== two[i]);

    push(0, ["Khối lớn nhất ghép nên cả hai chuỗi", "The largest block that builds both"], ["Tìm chuỗi x dài nhất sao cho <b>lặp lại x</b> vài lần thì ra str1, và lặp vài lần thì ra str2.", "Find the longest x such that <b>repeating x</b> gives str1, and repeating it also gives str2."]);
    push(0, plain ? [`Ở đây là ${show(plain)}`, `Here it is ${show(plain)}`] : ["Ở đây không có", "Here there is none"], plain ? [`${n / plain.length} khối và ${m / plain.length} khối.`, `${n / plain.length} block${n === plain.length ? "" : "s"} and ${m / plain.length} block${m === plain.length ? "" : "s"}.`] : ["Trả về chuỗi rỗng.", "Return the empty string."], { block: plain.length });
    push(1, ["Thử mọi đoạn đầu?", "Try every prefix?"], [`Có ${Math.min(n, m)} đoạn đầu, mỗi đoạn phải lặp ra rồi so.`, `There are ${Math.min(n, m)} prefix${Math.min(n, m) === 1 ? "" : "es"}, each to be repeated and compared.`]);
    push(1, ["Có khối chung thì ghép xuôi ngược như nhau", "A shared block makes both orders equal"], ["Cả hai đều là x x x…, nên <b>str1 + str2 = str2 + str1</b>. Ngược lại cũng đúng. Khi đó độ dài khối lớn nhất là <b>gcd của hai độ dài</b>.", "Both are x x x…, so <b>str1 + str2 = str2 + str1</b>. The converse holds too. The longest block then has length <b>gcd of the two lengths</b>."]);

    let answer = "";
    if (bad >= 0) push(2, ["Hai cách ghép khác nhau", "The two orders differ"], [`Vị trí ${bad}: <b>${one[bad]}</b> khác <b>${two[bad]}</b>. Không có khối chung.`, `Place ${bad}: <b>${one[bad]}</b> is not <b>${two[bad]}</b>. There is no common block.`], { join: true, bad, lines: [0, 1] });
    else {
      push(2, ["Hai cách ghép giống hệt", "Both orders are equal"], ["Chắc chắn <b>có khối chung</b>.", "So a common block <b>exists</b>."], { join: true, lines: [0] });
      let a = n, b = m;
      push(2, [`Tìm gcd(${a}, ${b})`, `Find gcd(${a}, ${b})`], ["Dùng hai độ dài.", "From the two lengths."], { ab: [a, b], lines: [2] });
      while (b) { const r = a % b, x = a, y = b; a = b; b = r; push(2, [`${x} chia ${y} dư ${r}`, `${x} mod ${y} = ${r}`], b ? [`Tiếp tục với ${a} và ${b}.`, `Go on with ${a} and ${b}.`] : [`Hết dư: gcd = <b>${a}</b>.`, `No remainder: gcd = <b>${a}</b>.`], { ab: [a, b], block: b ? 0 : a, lines: [3, 4] }); }
      answer = s.slice(0, a);
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every prefix");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { block: answer.length, lines: [answer ? 5 : 1] });
    push(3, ["Chi phí", "Cost"], ["Ghép và so hai chuỗi: thời gian và bộ nhớ đều <b>O(n + m)</b>.", "Joining and comparing: time and memory are both <b>O(n + m)</b>."], { block: answer.length });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai chuỗi <b>đổi chỗ cho nhau được</b> khi ghép thì đều lặp từ một khối. Bài 459 kiểm tra một chuỗi có lặp không.", "Two strings that <b>commute when joined</b> repeat the same block. 459 tests a single string for repetition."], { block: answer.length });
    return { s, t, answer, steps };
  },

  draw(st, g, { s, t }) {
    const { W } = g, n = s.length, m = t.length, L = st.join ? n + m : Math.max(n, m), p = Math.min(46, (W - 14) / Math.max(n + m, 5)), c = p - Math.min(7, p * .15), x0 = W / 2 - (L - 1) / 2 * p, y1 = 46, y2 = y1 + c + 40, C = ["g0", "g1", "g3", "g4"];
    const cell = (key, ch, x, y, tone, extra) => g.box(key, x0 + x * p, y, c, c, { t: ch, size: c * .52, c: tone, fill: "pane", ...extra });
    const row = (id, w, at, y, tone) => [...w].forEach((ch, i) => { const bad = st.join && st.bad === at + i; cell(id + i, ch, at + i, y, bad ? "red" : tone, { on: bad, fill: st.block || bad ? "tint" : "pane" }); });
    row("s", s, 0, y1, "g0"); row("t", t, 0, y2, "g1");
    if (st.join) { row("p", t, n, y1, "g1"); row("q", s, m, y2, "g0"); }
    if (st.block && !st.join) [[n, y1], [m, y2]].forEach(([len, y], r) => { for (let k = 0; k * st.block < len; k++) g.box(`b${r}_${k}`, x0 + (k * st.block + (st.block - 1) / 2) * p, y, st.block * p - 1, c + 12, { t: "", c: "g2", fill: "none", r: 9, layer: 2 }); });
    g.text("l1", W / 2, 13, st.join ? "str1 + str2" : "str1", { size: 15, c: "g0" });
    g.text("l2", W / 2, y2 + c / 2 + 20, st.join ? "str2 + str1" : "str2", { size: 15, c: "g1" });
    if (st.ab) g.text("ab", W / 2, y2 + c / 2 + 50, `a = ${st.ab[0]},  b = ${st.ab[1]}`, { size: 19, bold: true, c: "g3" });
    g.text("floor", 0, y2 + c / 2 + 66, "");
  },
};
