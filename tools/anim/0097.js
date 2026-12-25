const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 97, Interleaving String. The two strings become a map: a step down takes a letter of s1, a step right takes a letter of s2, and the string s3 is an interleaving when some road reaches the far corner. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabcc", "dbbca", "aadbbcbcac"] },
    no: { name: ["Không trộn được", "Not an interleaving"], input: ["aabcc", "dbbca", "aadbbbaccc"] },
    both: { name: ["Chọn nhầm chữ", "Picking the wrong one"], input: ["ab", "ac", "acab"] },
  },
  random() {
    const word = () => Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => "abc"[Math.floor(Math.random() * 3)]).join(""), a = word(), b = word();
    let i = 0, j = 0, c = "";
    while (i < a.length || j < b.length) c += j === b.length || i < a.length && Math.random() < .5 ? a[i++] : b[j++];
    if (Math.random() < .35) { const x = [...c], p = Math.floor(Math.random() * (x.length - 1)); [x[p], x[p + 1]] = [x[p + 1], x[p]]; c = x.join(""); }
    return [a, b, c];
  },
  code: [
    "m, n = len(s1), len(s2)",
    "if m + n != len(s3): return False",
    "ok = [False] * (n + 1)",
    "for i in range(m + 1):",
    "    for j in range(n + 1):",
    ["        if i == j == 0: ok[0] = True; continue  # điểm xuất phát", "        if i == j == 0: ok[0] = True; continue  # the start"],
    "        c = s3[i + j - 1]",
    ["        # từ trên xuống: lấy chữ của s1", "        # coming from above: a letter of s1"],
    "        down = i > 0 and ok[j] and s1[i-1] == c",
    ["        # từ trái sang: lấy chữ của s2", "        # coming from the left: a letter of s2"],
    "        right = j > 0 and ok[j-1] and s2[j-1] == c",
    "        ok[j] = down or right",
    "return ok[n]",
  ],

  record([a, b, c]) {
    const m = a.length, n = b.length, L = c.length, steps = [], fits = m + n === L, q = (s) => s ? s : "∅";
    // ok[i][j]: can the first i letters of a and the first j of b make the first i + j of c? The code keeps one row, the picture keeps all.
    const ok = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ok: ok.map((r) => [...r]), ...extra });
    // Independent check: walk over s3 with the set of all possible splits.
    let front = new Set([0]);
    if (fits) for (let k = 0; k < L; k++) { const next = new Set(); for (const i of front) { if (a[i] === c[k]) next.add(i + 1); if (k - i < n && b[k - i] === c[k]) next.add(i); } front = next; }
    const truth = fits && front.has(m);

    push(0, ["Trộn hai chuỗi như trộn bài", "Shuffle two strings together"], [`Có thể trộn <b>${q(a)}</b> và <b>${q(b)}</b> thành <b>${q(c)}</b> không? Mỗi chữ dùng đúng một lần.`, `Can <b>${q(a)}</b> and <b>${q(b)}</b> be shuffled into <b>${q(c)}</b>? Every letter is used exactly once.`], { view: "words" });
    push(0, ["Không được đảo thứ tự", "The order must be kept"], ["Chữ của s1 phải xuất hiện <b>đúng thứ tự</b> của s1, chữ của s2 cũng vậy. Ta chỉ được chọn mỗi lần lấy từ chuỗi nào.", "Letters of s1 must appear <b>in their own order</b>, and so must those of s2. We only choose which string to take from each time."], { view: "words" });

    if (!fits) {
      push(1, ["Cứ ghép thử xem?", "Just start matching?"], [`s1 và s2 có tất cả ${m + n} chữ, còn s3 có ${L}. Ghép kiểu nào cũng <b>thừa hoặc thiếu</b>, thử chỉ tốn công.`, `s1 and s2 have ${m + n} letter${m + n === 1 ? "" : "s"} in all, s3 has ${L}. Any matching ends with letters <b>missing or left over</b>, so trying is wasted work.`], { view: "words" });
      push(2, ["Đếm chữ trước tiên", "Count the letters first"], [`${m} + ${n} = ${m + n}, khác ${L}. Trả về <b>false</b> ngay.`, `${m} + ${n} = ${m + n}, which is not ${L}. Return <b>false</b> at once.`], { view: "words", lines: [0, 1] });
    } else {
      // The greedy way: take from s1 whenever it matches.
      let i = 0, j = 0, choice = -1;
      const src = [];
      while (i + j < L) {
        const x = i < m && a[i] === c[i + j], y = j < n && b[j] === c[i + j];
        if (x && y) choice = i + j;
        if (x) { src.push(0); i++; } else if (y) { src.push(1); j++; } else break;
      }
      const stuck = i + j < L;
      push(1, ["Khớp chữ nào lấy chữ đó?", "Take whichever letter matches?"], stuck
        ? [`Đi dọc s3, ưu tiên lấy từ s1. Tới chữ thứ ${i + j + 1} là <b>${c[i + j]}</b> thì kẹt: s1 ${i < m ? `đang ở ${a[i]}` : "đã hết"}, s2 ${j < n ? `đang ở ${b[j]}` : "đã hết"}.`, `Walk along s3, taking from s1 when possible. Letter ${i + j + 1}, <b>${c[i + j]}</b>, gets stuck: s1 ${i < m ? `is at ${a[i]}` : "is used up"}, s2 ${j < n ? `is at ${b[j]}` : "is used up"}.`]
        : [`Đi dọc s3, ưu tiên lấy từ s1. Lần này <b>may mắn</b> đi được tới cuối.`, "Walk along s3, taking from s1 when possible. This time we are <b>lucky</b> and reach the end."], { view: "words", src, stuck: stuck ? i + j : null, used: [i, j] });
      push(1, ["Có lúc cả hai cùng khớp", "Sometimes both match"], choice >= 0
        ? [`Ở chữ thứ ${choice + 1} (<b>${c[choice]}</b>), cả s1 và s2 đều khớp. Chọn sai có thể kẹt về sau, còn thử hết thì số cách <b>nhân đôi</b> mỗi lần.`, `At letter ${choice + 1} (<b>${c[choice]}</b>) both s1 and s2 match. The wrong pick may get stuck later, and trying both can <b>double</b> the work each time.`]
        : ["Ở đây chưa lúc nào cả hai cùng khớp. Nếu có, chọn sai có thể kẹt về sau, còn thử hết thì số cách <b>nhân đôi</b> mỗi lần.", "That did not happen on this walk. When it does, the wrong pick may get stuck later, and trying both can <b>double</b> the work each time."], { view: "words", src: src.slice(0, Math.max(0, choice)), stuck: null, pick: choice, used: choice >= 0 ? [src.slice(0, choice).filter((x) => !x).length, src.slice(0, choice).filter((x) => x).length] : [0, 0] });

      push(2, ["Biến hai chuỗi thành bản đồ", "Turn the strings into a map"], ["Bước <b>xuống</b> là lấy một chữ của s1, bước <b>sang phải</b> là lấy một chữ của s2. Từ góc trên trái, cần tới góc dưới phải.", "A step <b>down</b> takes a letter of s1, a step <b>right</b> takes a letter of s2. From the top left corner we must reach the bottom right."], { goal: true, lines: [0, 1, 2] });
      push(2, ["Mỗi điểm chỉ cần đúng hoặc sai", "Each point is just yes or no"], ["Tới điểm (i, j) là đã lấy i + j chữ, đi đường nào cũng vậy. Vậy mỗi điểm chỉ cần biết <b>có tới được không</b>.", "At point (i, j) we have taken i + j letters, whichever way we came. So all we need to know is <b>whether it can be reached</b>."], { goal: true, at: [Math.min(m, 1), Math.min(n, 1)], lines: [3, 4, 6] });
      ok[0][0] = true;
      push(2, ["Điểm xuất phát", "The start"], ["Chưa lấy chữ nào, tạo ra chuỗi rỗng: luôn <b>tới được</b>.", "Nothing taken yet, which makes the empty string: always <b>reachable</b>."], { at: [0, 0], lines: [5] });
      const cell = (i, j) => (i > 0 && ok[i - 1][j] && a[i - 1] === c[i + j - 1]) || (j > 0 && ok[i][j - 1] && b[j - 1] === c[i + j - 1]);
      let told = 0;
      for (let i = 0; i <= m; i++) {
        const row = [];
        for (let j = 0; j <= n; j++) {
          if (i + j === 0) { row.push(0); continue; }
          const ch = c[i + j - 1], up = i > 0 && ok[i - 1][j], left = j > 0 && ok[i][j - 1];
          ok[i][j] = !!cell(i, j);
          if (ok[i][j]) row.push(j);
          // Explain the first points of row 1 one by one, then go a row at a time.
          if (i === 1 && told < 3 && (up || left)) {
            told++;
            const say = (l) => [i > 0 && [["trên", "above"], up, a[i - 1], "s1"], j > 0 && [["trái", "the left"], left, b[j - 1], "s2"]].filter(Boolean).map(([w, r, x, s]) => !r ? [`Phía ${w[0]} không tới được.`, `${l && w[1] === "above" ? "Above" : "The left"} cannot be reached.`][l] : x === ch ? [`Từ ${w[0]}: ${s} có ${x}, <b>khớp</b>.`, `From ${w[1]}: ${s} has ${x}, a <b>match</b>.`][l] : [`Từ ${w[0]}: ${s} có ${x}, không khớp.`, `From ${w[1]}: ${s} has ${x}, no match.`][l]).join(" ");
            push(2, [`Điểm (${i}, ${j}): cần chữ ${ch}`, `Point (${i}, ${j}): needs ${ch}`], [`Chữ thứ ${i + j} của s3 là <b>${ch}</b>. ${say(0)}`, `Letter ${i + j} of s3 is <b>${ch}</b>. ${say(1)}`], { at: [i, j], letter: i + j - 1, lines: [6, 7, 8, 9, 10, 11] });
          }
        }
        const list = row.join(", "), alone = i === 0 ? [n ? `Chỉ lấy chữ của s2` : "s2 rỗng", n ? "Only letters of s2 are taken" : "s2 is empty"] : [`Đã lấy ${i} chữ của s1`, `${i} letter${i === 1 ? "" : "s"} of s1 taken`];
        if (i || n) push(2, i ? [`Hàng ${i}: tới được ${row.length} điểm`, `Row ${i}: ${row.length} point${row.length === 1 ? "" : "s"} reached`] : ["Hàng 0: chỉ đi sang phải", "Row 0: only going right"], !i && row.length === 1 ? [`Hàng này chỉ lấy chữ của s2. Chữ đầu của s3 là <b>${c[0]}</b>, không phải ${b[0]}, nên không rời được điểm xuất phát.`, `This row takes only letters of s2. s3 begins with <b>${c[0]}</b>, not ${b[0]}, so we cannot leave the start.`] : row.length ? [`${alone[0]}. Tới được khi lấy <b>${list}</b> chữ của s2. Mũi tên là những bước khớp với s3.`, `${alone[1]}. Reached with <b>${list}</b> letter${list === "1" ? "" : "s"} of s2. The arrows are the steps that match s3.`]
          : [`${alone[0]}. Không điểm nào tới được, nên các hàng dưới cũng <b>không thể</b> tới.`, `${alone[1]}. No point is reached, so the rows below <b>cannot</b> be reached either.`], { row: i, lines: [4, 6, 8, 10, 11] });
        if (!row.length && i < m) { for (let r = i + 1; r <= m; r++) ok[r].fill(false); break; }
      }
    }
    const answer = fits && ok[m][n];
    if (answer !== truth) throw new Error("the table differs from walking over s3");
    // One road back from the corner, and where each letter of s3 came from.
    const path = [], from = [];
    if (answer) for (let i = m, j = n; path.push([i, j]), i || j;) { if (i && ok[i - 1][j] && a[i - 1] === c[i + j - 1]) { from.unshift(0); i--; } else { from.unshift(1); j--; } }
    const end = fits ? { path, src: from, end: true } : { view: "words" };
    push(3, answer ? ["Tới được góc: true", "The corner is reached: true"] : ["Đáp án: false", "Answer: false"], answer ? ["Lần theo đường đi: màu của mỗi chữ trong s3 cho biết nó lấy từ <b>chuỗi nào</b>.", "Follow the road: the colour of each letter in s3 tells <b>which string</b> it came from."] : fits ? ["Không con đường nào tới góc dưới phải, nên <b>không thể</b> trộn thành s3.", "No road reaches the bottom right corner, so s3 <b>cannot</b> be made."] : ["Số chữ không khớp, nên <b>không thể</b> trộn thành s3.", "The number of letters does not fit, so s3 <b>cannot</b> be made."], { ...end, lines: fits ? [12] : [1] });
    push(3, ["Chi phí", "Cost"], ["Mỗi điểm chỉ nhìn 2 điểm bên cạnh: thời gian <b>O(m·n)</b>. Hình giữ cả bản đồ, còn code chỉ giữ <b>một hàng</b>: bộ nhớ O(n).", "Each point looks at just 2 neighbours: <b>O(m·n)</b> time. The picture keeps the whole map, the code only <b>one row</b>: O(n) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chưa biết nên chọn bên nào, đừng đoán. Hãy hỏi <b>trạng thái nào tới được</b>, và gộp các đường tới cùng một chỗ.", "When you cannot tell which to choose, do not guess. Ask <b>which states can be reached</b>, and merge the roads that meet."], end);
    return { a, b, c, m, n, answer, fits, steps };
  },

  draw(st, g, { a, b, c, m, n, fits }) {
    const { W } = g, phone = W < 500, L = c.length, COL = ["g0", "g1"];
    const rowOf = (key, word, y, size, off, col) => [...word].forEach((ch, k) => { const [cc, fill, on] = col(k); g.box(`${key}${k}`, off + (k + .5) * size, y, size - 4, size - 4, { t: ch, size: size * .5, c: cc, fill, on }); });
    if (fits) g.text("floor", 0, 90 + m * (phone ? 40 : 46) + 28, "");
    if (st.view === "words") {
      const big = Math.max(L, m, n, 1), s = Math.min(phone ? 44 : 54, (W - 34) / big), x0 = W / 2 - big * s / 2 + 15, used = st.used || [0, 0], gap = s + 26;
      [["s1", a, 0], ["s2", b, 1], ["s3", c, 2]].forEach(([name, word, r]) => {
        const y = 34 + r * gap + (r === 2 ? 12 : 0);
        g.text("wn" + r, x0 - 18, y, name, { size: 16, bold: true, c: r < 2 ? COL[r] : "ink" });
        if (!word) g.text("we" + r, x0 + 8, y, ["(rỗng)", "(empty)"], { a: "start", size: 16 });
        rowOf("w" + r + ",", word, y, s, x0, (k) => r < 2 ? [st.pick >= 0 && k === used[r] ? "red" : COL[r], st.src && k >= used[r] && !(st.pick >= 0 && k === used[r]) ? "pane" : "tint", st.pick >= 0 && k === used[r]] : k === st.stuck || k === st.pick ? ["red", "tint", true] : st.src && k < st.src.length ? [COL[st.src[k]], "tint", false] : ["line", "pane", false]);
      });
      const y = 34 + 2 * gap + 12 + s / 2 + 20;
      if (st.stuck != null) g.text("stk", Math.max(60, Math.min(W - 60, x0 + (st.stuck + .5) * s)), y, ["kẹt ở đây", "stuck here"], { c: "red", bold: true, size: 15 });
      else if (st.pick >= 0) g.text("stk", Math.max(80, Math.min(W - 80, x0 + (st.pick + .5) * s)), y, ["lấy từ s1 hay s2?", "from s1 or s2?"], { c: "red", bold: true, size: 15 });
      else g.text("cnt", x0, y, [`${m} + ${n} chữ, s3 có ${L} chữ`, `${m} + ${n} letters, s3 has ${L}`], { a: "start", size: 15, c: fits ? "soft" : "red", bold: !fits });
      return;
    }
    // s3 on top, the map under it. Letters stand between the points, on the step that takes them.
    const s = Math.min(phone ? 34 : 40, (W - 34) / Math.max(1, L)), sx = W / 2 - L * s / 2 + 14, lane = Math.min(phone ? 58 : 84, (W - 60) / Math.max(1, n)), rh = phone ? 40 : 46, d = phone ? 25 : 30, X = (j) => W / 2 + 12 + (j - n / 2) * lane, Y = (i) => 90 + i * rh;
    g.text("s3", sx - 16, 20, "s3", { size: 16, bold: true, c: "ink" });
    rowOf("t", c, 20, s, sx, (k) => k === st.letter ? ["red", "tint", true] : st.src && st.path?.length ? [COL[st.src[k]], "tint", false] : ["line", "pane", false]);
    for (let i = 0; i < m; i++) g.text("a" + i, X(0) - d / 2 - 16, Y(i + .5), a[i], { size: 19, bold: true, c: "g0" });
    for (let j = 0; j < n; j++) g.text("b" + j, X(j + .5), Y(0) - d / 2 - 14, b[j], { size: 19, bold: true, c: "g1" });
    g.text("la", X(0) - d / 2 - 16, Y(0), "s1", { size: 14, c: "g0" });
    g.text("lb", X(0), Y(0) - d / 2 - 14, "s2", { size: 14, c: "g1" });
    const on = (i, j) => st.path?.some(([p, q]) => p === i && q === j);
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
      const v = st.ok[i][j], here = st.at?.[0] === i && st.at?.[1] === j, ch = c[i + j - 1], road = on(i, j);
      // Steps into this point: a coloured arrow when the letter matches, a dashed grey line while the step is only being tried.
      [[i - 1, j, a[i - 1], 0], [i, j - 1, b[j - 1], 1]].forEach(([p, q, x, k]) => {
        if (p < 0 || q < 0) return;
        const good = st.ok[p][q] && v && x === ch, trial = here && st.letter !== undefined && st.ok[p][q], walk = road && on(p, q) && good;
        const e = d / 2 + 2, P = k ? [X(q) + e, Y(p), X(j) - e, Y(i)] : [X(q), Y(p) + e, X(j), Y(i) - e];
        if (good) g.line(`e${i},${j},${k}`, ...P, { c: COL[k], w: walk || trial ? 4 : 2.5, arrow: true, dim: st.path?.length > 0 && !walk });
        else if (trial) g.line(`e${i},${j},${k}`, ...P, { c: "red", w: 2.5, dash: true });
        else g.line(`e${i},${j},${k}`, ...P, { c: "line", w: 1.5 });
      });
      const goal = i === m && j === n && (st.goal || st.end && !st.path.length);
      g.box(`p${i},${j}`, X(j), Y(i), d, d, { r: d / 2, t: v ? "✓" : v === false ? "✗" : goal ? "★" : "", size: 14, c: here || goal ? "red" : v ? "g2" : "line", fill: v || here || goal ? "tint" : "pane", on: here || goal || road || st.row === i && v, ink: v === false && !goal ? "soft" : "ink" });
    }
  },
};
