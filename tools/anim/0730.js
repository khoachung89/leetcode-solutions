const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 730, Count Different Palindromic Subsequences. A triangular table grows cell by cell while the real palindromes behind each number are listed next to it, with the ones counted twice crossed out. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like an interval dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabaa"] },
    book: { name: ["Ví dụ của đề", "LeetCode example"], input: ["bccb"] },
    plain: { name: ["Không chữ nào trùng", "All letters differ"], input: ["abcd"] },
  },
  random() {
    const abc = ["ab", "abc", "ab"][Math.floor(Math.random() * 3)];
    return [Array.from({ length: 4 + Math.floor(Math.random() * 2) }, () => abc[Math.floor(Math.random() * abc.length)]).join("")];
  },
  code: [
    "for i in range(n - 1, -1, -1):",
    "    dp[i][i] = 1",
    "    for j in range(i + 1, n):",
    "        inner = dp[i+1][j-1]",
    "        if s[i] != s[j]:",
    "            val = dp[i+1][j] + dp[i][j-1] - inner",
    "        else:",
    ["            low, high = nxt[i], prv[j]     # chữ đó: vị trí đầu và cuối ở giữa", "            low, high = nxt[i], prv[j]     # first and last of that letter inside"],
    ["            if low > high:    val = 2 * inner + 2     # ở giữa không có", "            if low > high:    val = 2 * inner + 2     # none inside"],
    ["            elif low == high: val = 2 * inner + 1     # đúng một", "            elif low == high: val = 2 * inner + 1     # exactly one"],
    "            else:             val = 2 * inner - dp[low+1][high-1]",
    "        dp[i][j] = val % MOD",
    "return dp[0][n-1]",
  ],

  record([s]) {
    const n = s.length, MOD = 1000000007, steps = [], dp = Array.from({ length: n }, () => Array(n).fill(0)), order = Array.from({ length: n }, () => Array(n).fill(-1)), get = (i, j) => i <= j ? dp[i][j] : 0;
    let k = 0;                                               // number of cells filled so far
    const small = n <= 10, memo = {}, sort = (x) => [...x].sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
    // The real palindromes of s[i..j], by brute force; the table is checked against them.
    let spots = 0;
    const pals = (i, j) => {
      if (i > j) return [];
      if (memo[i + "," + j]) return memo[i + "," + j];
      const out = new Set(); let all = 0;
      for (let m = 1; m < 1 << j - i + 1; m++) { let w = ""; for (let b = 0; b <= j - i; b++) if (m >> b & 1) w += s[i + b]; if (w === [...w].reverse().join("")) { out.add(w); all++; } }
      if (i === 0 && j === n - 1) spots = all;
      return memo[i + "," + j] = sort(out);
    };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, k, cell: null, from: [], groups: [], marks: null, calc: [], ...extra });
    const full = small ? pals(0, n - 1) : [], all = small ? [{ c: "g0", t: ["các chuỗi đối xứng khác nhau", "the different palindromes"], w: full, wrap: true }] : [];

    push(0, ["Xoá bớt chữ, còn lại chuỗi đối xứng", "Delete letters, keep a palindrome"], [`Từ “${n > 20 ? s.slice(0, 20) + "…" : s}”, xoá bớt vài chữ (hoặc không xoá). Nếu phần còn lại đọc xuôi hay ngược <b>đều như nhau</b> thì được tính.`, `From “${n > 20 ? s.slice(0, 20) + "…" : s}”, delete some letters, or none. If what is left reads <b>the same both ways</b>, it counts.`], { word: true });
    push(0, ["Đếm các chuỗi khác nhau", "Count the different ones"], [small ? `Có <b>${full.length}</b> chuỗi. Hai cách xoá mà ra cùng một chuỗi thì <b>chỉ tính một lần</b>. Số có thể rất lớn nên lấy dư cho 1 000 000 007.` : "Hai cách xoá mà ra cùng một chuỗi thì <b>chỉ tính một lần</b>. Số có thể rất lớn nên lấy dư cho 1 000 000 007.", small ? `There ${full.length === 1 ? "is" : "are"} <b>${full.length}</b>. Two ways of deleting that leave the same string <b>count once</b>. The number can be huge, so it is taken modulo 1,000,000,007.` : "Two ways of deleting that leave the same string <b>count once</b>. The number can be huge, so it is taken modulo 1,000,000,007."], { word: true, groups: all });
    push(1, ["Thử mọi cách xoá?", "Try every way to delete?"], [`Mỗi chữ có hai lựa chọn: giữ hoặc xoá. Với ${n} chữ là 2^${n} − 1${small ? ` = <b>${2 ** n - 1}</b>` : ""} cách. Với 1000 chữ thì con số dài hơn 300 chữ số.`, `Each letter is kept or deleted. For ${n} letter${n === 1 ? "" : "s"} that is 2^${n} − 1${small ? ` = <b>${2 ** n - 1}</b>` : ""} way${n === 1 ? "" : "s"}. For 1000 letters the number has over 300 digits.`], { word: true });
    push(1, ["Đếm trùng là cái bẫy chính", "Counting twice is the real trap"], small && spots > full.length ? [`Có ${spots} cách xoá cho ra chuỗi đối xứng, nhưng chỉ có <b>${full.length}</b> chuỗi khác nhau. Đếm theo vị trí sẽ <b>dư ${spots - full.length}</b>.`, `${spots} ways of deleting give a palindrome, but only <b>${full.length}</b> strings are different. Counting positions gives <b>${spots - full.length} too many</b>.`] : ["Ở đây không bị trùng. Nhưng với “aa”: giữ chữ a đầu hay a sau đều ra “a”. Đếm theo vị trí được 3, đúng ra là <b>2</b>: a và aa.", "No repeats here. But in “aa”, keeping the first a or the second a both give “a”. Counting positions gives 3; the right count is <b>2</b>: a and aa."], { word: true, groups: all });

    push(2, ["dp[i][j]: đáp án cho đoạn từ i tới j", "dp[i][j]: the answer for letters i to j"], ["Ô ở <b>hàng i, cột j</b> đếm số chuỗi đối xứng khác nhau của riêng đoạn từ chữ i đến chữ j. Ta tính đoạn ngắn trước, đoạn dài sau.", "The cell in <b>row i, column j</b> counts the different palindromes of letters i to j alone. Short pieces come first, long ones later."]);
    push(2, ["Chỉ cần nhìn hai chữ ở hai đầu", "Just look at the two end letters"], ["<b>Khác nhau</b>: chuỗi đối xứng không thể dùng cả hai đầu cùng lúc. <b>Giống nhau</b>: có thể bọc hai đầu quanh mọi chuỗi đối xứng ở giữa.", "<b>Different</b>: no palindrome can use both ends at once. <b>Equal</b>: the two ends can be wrapped around every palindrome in the middle."]);
    // Plain fill first, to know the order; the steps below only reveal it.
    for (let i = n - 1; i >= 0; i--) { dp[i][i] = 1; order[i][i] = k++; }
    push(2, ["Một chữ: đúng một chuỗi", "One letter: exactly one"], ["Đoạn chỉ có một chữ thì chỉ có chính chữ đó. Điền số 1 cho cả <b>đường chéo</b> trước cho gọn.", "A piece of one letter holds just that letter. Let us fill the whole <b>diagonal</b> with 1 first, to keep things short."], { lines: [0, 1] });
    for (let i = n - 1; i >= 0; i--) for (let j = i + 1; j < n; j++) {
      const inner = get(i + 1, j - 1), c = s[i], S = `s[${i}..${j}]`, from = [], groups = [];
      let val, text, calc, lines, marks = null;
      if (c !== s[j]) {
        const a = get(i + 1, j), b = get(i, j - 1);
        val = a + b - inner; calc = `${a} + ${b} − ${inner}`; lines = [2, 3, 4, 5, 11];
        from.push([i + 1, j, "g0"], [i, j - 1, "g1"]); if (inner) from.push([i + 1, j - 1, "g3"]);
        if (small) { const both = pals(i + 1, j - 1); groups.push({ c: "g0", t: [`bỏ chữ ${c} đầu: ${a}`, `without the first ${c}: ${a}`], w: pals(i + 1, j) }, { c: "g1", t: [`bỏ chữ ${s[j]} cuối: ${b}`, `without the last ${s[j]}: ${b}`], w: pals(i, j - 1), cut: both, why: inner ? [`trùng ${inner}`, `${inner} repeated`] : null }); }
        text = inner ? [`Cộng ô dưới và ô trái. Những chuỗi không dùng đầu nào <b>nằm ở cả hai</b>, nên trừ đi ô giữa: ${inner}.`, `Add the cell below and the cell to the left. Strings that use neither end <b>are in both</b>, so subtract the middle cell: ${inner}.`] : ["Cộng ô dưới và ô trái. Ở giữa không còn chữ nào nên không có gì bị trùng.", "Add the cell below and the cell to the left. Nothing lies between, so nothing is repeated."];
      } else {
        let low = i + 1, high = j - 1;
        while (low < n && s[low] !== c) low++;
        while (high >= 0 && s[high] !== c) high--;
        if (inner) from.push([i + 1, j - 1, "g0"]);
        const mid = small ? pals(i + 1, j - 1) : [], wrapped = mid.map((w) => c + w + c), kinds = low > high ? 0 : low === high ? 1 : 2;
        if (small && mid.length) groups.push({ c: "g0", t: [`ở giữa: ${inner}`, `in the middle: ${inner}`], w: mid }, { c: "g1", t: [`bọc ${c}…${c}: ${inner}`, `wrapped in ${c}…${c}: ${inner}`], w: wrapped, cut: kinds === 2 ? pals(low + 1, high - 1).map((w) => c + w + c) : [], why: kinds === 2 && get(low + 1, high - 1) ? [`trùng ${get(low + 1, high - 1)}`, `${get(low + 1, high - 1)} repeated`] : null });
        if (kinds === 0) { val = 2 * inner + 2; calc = `2 × ${inner} + 2`; if (small) groups.push({ c: "g2", t: ["thêm mới: 2", "new: 2"], w: [c, c + c] }); text = [`${inner ? "Giữ các chuỗi ở giữa, rồi bọc chúng. " : ""}Ở giữa không có chữ ${c}, nên cả <b>${c}</b> và <b>${c}${c}</b> đều là chuỗi mới: cộng 2.`, `${inner ? "Keep the middle ones, then wrap them. " : ""}There is no ${c} in the middle, so both <b>${c}</b> and <b>${c}${c}</b> are new: add 2.`]; }
        else if (kinds === 1) { marks = [low, high]; val = 2 * inner + 1; calc = `2 × ${inner} + 1`; if (small) groups.push({ c: "g2", t: ["thêm mới: 1", "new: 1"], w: [c + c] }); text = [`Ở giữa có đúng một chữ ${c}, nên “${c}” đã được đếm. Chỉ <b>${c}${c}</b> là chuỗi mới: cộng 1.`, `The middle has exactly one ${c}, so “${c}” is already counted. Only <b>${c}${c}</b> is new: add 1.`]; }
        else { marks = [low, high]; const cut = get(low + 1, high - 1); if (cut) from.push([low + 1, high - 1, "g3"]); val = 2 * inner - cut; calc = `2 × ${inner} − ${cut}`; text = cut ? [`Chữ ${c} ở vị trí ${low} và ${high} đã bọc được các chuỗi nằm giữa chúng rồi. Bọc lại lần nữa là <b>trùng</b>, nên trừ dp[${low + 1}][${high - 1}] = ${cut}.`, `The letters ${c} at ${low} and ${high} already wrap whatever lies between them. Wrapping again <b>repeats</b> those, so subtract dp[${low + 1}][${high - 1}] = ${cut}.`] : [`Ở giữa đã có hai chữ ${c}, nên “${c}” và “${c}${c}” đều đã đếm. Giữa hai chữ đó không có gì, nên không phải trừ.`, `The middle already has two letters ${c}, so “${c}” and “${c}${c}” are counted. Nothing lies between them, so there is nothing to subtract.`]; }
        lines = [2, 3, 6, 7, 8 + kinds, 11];
      }
      dp[i][j] = (val % MOD + MOD) % MOD; order[i][j] = k++;
      if (small && dp[i][j] !== pals(i, j).length) throw new Error(`${S}: ${dp[i][j]} differs from listing the palindromes`);
      push(2, c === s[j] ? [`Đoạn ${i} đến ${j}: hai đầu cùng là ${c}`, `Letters ${i} to ${j}: both ends are ${c}`] : [`Đoạn ${i} đến ${j}: ${c} khác ${s[j]}`, `Letters ${i} to ${j}: ${c} and ${s[j]} differ`], text, { cell: [i, j], from, groups, marks, calc: [{ c: "red", t: `dp[${i}][${j}] = ${calc} = <strong>${dp[i][j]}</strong>` }], lines });
    }
    const answer = dp[0][n - 1], end = { corner: true, groups: all };
    push(3, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Ô góc trên bên phải là đoạn dài nhất, tức cả chuỗi: <b>${answer}</b>.`, `The top right cell stands for the longest piece, the whole string: <b>${answer}</b>.`], { ...end, lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Có khoảng n²/2 ô, mỗi ô chỉ vài phép tính vì low và high đã tra sẵn: thời gian <b>O(n²)</b>, bộ nhớ <b>O(n²)</b>.", "About n²/2 cells with a few operations each, since low and high are looked up: <b>O(n²)</b> time, <b>O(n²)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Với chuỗi đối xứng, hãy làm trên <b>đoạn [i, j]</b> và nhìn hai đầu. Đếm “khác nhau” thì luôn tự hỏi: <b>cái nào vừa bị đếm hai lần?</b>", "For palindromes, work on <b>pieces [i, j]</b> and look at the two ends. When counting different things, always ask: <b>what was just counted twice?</b>"], end);
    return { s, n, dp, order, answer, steps };
  },

  draw(st, g, { s, n, dp, order }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 52 : 35, ((side ? W * .42 : W) - 44) / n), gridW = 40 + n * c, x0 = side ? Math.max(0, W * .25 - gridW / 2) : (W - gridW) / 2, top = 62, X = (j) => x0 + 40 + (j + .5) * c, Y = (i) => top + (i + .5) * c;
    const [ci, cj] = st.cell || [-1, -1];
    // Letters over the columns and beside the rows.
    [...s].forEach((ch, k) => {
      const end = k === ci || k === cj, mid = k > ci && k < cj, mark = st.marks?.includes(k);
      g.box("h" + k, X(k), top - 20, c - 4, 30, { t: ch, size: 19, c: end ? "red" : mark ? "g3" : mid ? "g0" : "line", fill: end || mid ? "tint" : "pane", on: end || mark });
      if (c > 45 || !st.marks || st.marks[0] !== st.marks[1] || Math.abs(k - st.marks[0]) !== 1) g.text("hi" + k, X(k), top - 46, mark ? st.marks[0] === st.marks[1] ? "low=high" : k === st.marks[0] ? "low" : "high" : String(k), { size: mark && c < 45 ? 13 : 14, c: mark ? "g3" : "soft", bold: !!mark });
      if (!st.word) { g.text("vi" + k, x0 + 8, Y(k), String(k), { size: 13 }); g.text("v" + k, x0 + 27, Y(k), ch, { size: 18, c: k === ci ? "red" : "ink", bold: k === ci }); }
    });
    if (!st.word) for (let i = 0; i < n; i++) for (let j = i; j < n; j++) {
      const on = i === ci && j === cj || st.corner && !i && j === n - 1, src = st.from.find((f) => f[0] === i && f[1] === j), done = order[i][j] < st.k;
      g.box(`c${i}-${j}`, X(j), Y(i), c - 4, c - 4, { t: done ? String(dp[i][j]) : "", size: Math.min(20, c * .5), c: on ? "red" : src ? src[2] : "line", fill: on || src ? "tint" : done ? "pane" : "none", on: on || !!src, pop: on });
    }
    // The real strings behind the numbers.
    const lx = side ? W * .52 : 0, lw = W - lx, size = side ? 17 : 15, wide = (w) => Math.max(26, w.length * size * .56 + 14);
    let y = side ? 26 : st.word ? top + 26 : top + n * c + 16;
    st.groups.forEach((q, a) => {
      g.text(`gt${a}`, lx, y, q.t, { a: "start", size: 14, c: q.c, bold: true });
      if (q.why) g.text(`gw${a}`, lx + g.t(q.t).length * 7.6 + 18, y, q.why, { a: "start", size: 14, c: "red", bold: true });
      y += 24;
      let x = lx;
      q.w.forEach((w, b) => {
        const ww = wide(w), cut = q.cut?.includes(w);
        if (x + ww > lx + lw) { x = lx; y += 30; }
        g.box(`w${a}-${b}`, x + ww / 2 + 1, y, ww - 2, 26, { t: w, size, c: cut ? "red" : q.c, fill: cut ? "none" : "tint", dash: cut });
        if (cut) g.line(`x${a}-${b}`, x + 5, y + 7, x + ww - 5, y - 7, { c: "red", w: 2, layer: 2 });
        x += ww + 3;
      });
      y += 30;
    });
    g.text("floor", 0, Math.max(y - 16, top + n * c - 4), "");
  },
};
