const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 10, Regular Expression Matching. A table of yes and no answers fills from its bottom right corner while arrows show which earlier answers each cell reads. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a dynamic programming visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aab", "c*a*b"] },
    dot: { name: ["Dấu chấm sao", "Dot star"], input: ["abb", "a.*b"] },
    no: { name: ["Không khớp", "No match"], input: ["aba", "a*b"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)];
    const s = Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => pick("ab")).join("");
    const p = Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () => pick("aab.") + pick(["", "*", "*"])).join("");
    return [s, p];
  },
  code: [
    "dp[m][n] = True",
    "for i in range(m, -1, -1):",
    "    for j in range(n - 1, -1, -1):",
    '        first = i < m and p[j] in (s[i], ".")',
    '        if p[j + 1] == "*":',
    "            dp[i][j] = dp[i][j + 2] or (first and dp[i + 1][j])",
    "        else:",
    "            dp[i][j] = first and dp[i + 1][j + 1]",
    "return dp[0][0]",
  ],

  record([s, p]) {
    const m = s.length, n = p.length, dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
    const known = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null)), steps = [];
    const q = (x) => `“${x}”`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, known: known.map((r) => [...r]), view: "table", ...extra });
    const star = (j) => p[j + 1] === "*";

    push(0, ["Chuỗi có khớp mẫu không?", "Does the text match the pattern?"], [`Chuỗi s = <b>${s}</b>, mẫu p = <b>${p}</b>. Mẫu phải khớp <b>toàn bộ</b> chuỗi, không phải chỉ một đoạn.`, `Text s = <b>${s}</b>, pattern p = <b>${p}</b>. The pattern must cover the <b>whole</b> text, not just a piece of it.`], { view: "strings" });
    push(0, ["Hai ký tự đặc biệt", "Two special characters"], ["Dấu <b>.</b> thay cho một ký tự bất kỳ. Dấu <b>*</b> đi liền với ký tự ngay trước nó: “x*” nghĩa là không có, có một, hoặc nhiều chữ x.", "A <b>.</b> stands for any one character. A <b>*</b> belongs to the character before it: “x*” means zero, one or many x."], { view: "strings", pairs: true });

    push(1, ["Cái bẫy: * ăn hết mức có thể", "The trap: let * eat all it can"], ["Thử với s = <b>aaa</b>, p = <b>a*a</b>. Nghe hợp lý: cứ để a* nuốt mọi chữ a.", "Try s = <b>aaa</b>, p = <b>a*a</b>. It sounds fair: let a* swallow every a."], { view: "greedy", eat: 3 });
    push(1, ["Không còn gì cho phần sau", "Nothing left for the rest"], ["a* đã ăn cả 3 chữ, nên chữ <b>a</b> cuối của mẫu không còn gì để khớp. Kết luận “không khớp” là <b>sai</b>.", "a* took all 3 letters, so the last <b>a</b> of the pattern has nothing to match. Answering “no match” is <b>wrong</b>."], { view: "greedy", eat: 3, bad: true });
    push(1, ["Ăn 2 chữ thì khớp", "Eating 2 works"], ["Chỉ cần a* nhả ra một chữ. Ta không biết trước nên ăn mấy chữ, vậy phải <b>xét cả hai khả năng</b>: bỏ qua, hoặc ăn thêm một.", "a* only had to give one back. We cannot know the right count in advance, so we must <b>consider both choices</b>: skip it, or eat one more."], { view: "greedy", eat: 2 });

    push(2, ["Mỗi ô là một câu hỏi", "Every cell is a question"], ["Ô (hàng i, cột j) hỏi: phần còn lại của s từ i có khớp phần còn lại của p từ j không? Chỉ có (m+1) × (n+1) câu hỏi khác nhau.", "Cell (row i, column j) asks: does the rest of s from i match the rest of p from j? There are only (m+1) × (n+1) different questions."], { at: [0, 0] });
    dp[m][n] = known[m][n] = true;
    for (let i = 0; i < m; i++) known[i][n] = false;
    push(2, ["Điền từ góc dưới bên phải", "Start at the bottom right"], ["Hết chuỗi và hết mẫu: <b>khớp</b>. Hết mẫu mà chuỗi còn chữ: không khớp. Đó là cột cuối cùng.", "Text and pattern both used up: a <b>match</b>. Pattern used up with text left over: no match. That is the last column."], { at: [m, n], lines: [0] });
    for (let i = m; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
      const first = i < m && (p[j] === s[i] || p[j] === ".");
      dp[i][j] = star(j) ? dp[i][j + 2] || first && dp[i + 1][j] : first && dp[i + 1][j + 1];
      if (p[j] === "*") continue; // no question ever starts at a '*'
      const yes = known[i][j] = dp[i][j];
      const title = i === m ? [`Chuỗi rỗng và mẫu ${q(p.slice(j))}`, `Empty text against ${q(p.slice(j))}`] : [`${q(s.slice(i))} và mẫu ${q(p.slice(j))}`, `${q(s.slice(i))} against ${q(p.slice(j))}`];
      const end = [yes ? "khớp" : "không khớp", yes ? "match" : "no match"];
      if (star(j)) {
        const skip = dp[i][j + 2], eat = first && dp[i + 1][j], x = `“${p[j]}*”`;
        const deps = [{ to: [i, j + 2], ok: skip }];
        if (first) deps.push({ to: [i + 1, j], ok: eat });
        const why = first ? [`Bỏ qua ${x} (sang phải 2 ô) hoặc ăn chữ ${s[i]} (xuống 1 ô).`, `Skip ${x} (2 cells right) or eat the ${s[i]} (1 cell down).`]
          : i === m ? [`Chuỗi đã hết, chỉ còn cách bỏ qua ${x}: nhìn sang phải 2 ô.`, `The text is used up, so all we can do is skip ${x}: look 2 cells right.`]
          : [`Chữ ${s[i]} không hợp với ${p[j]}, chỉ còn cách bỏ qua ${x}: nhìn sang phải 2 ô.`, `${s[i]} does not fit ${p[j]}, so all we can do is skip ${x}: look 2 cells right.`];
        const how = skip && eat ? ["Cả hai đều được", "Both work"] : skip ? ["Bỏ qua thì được", "Skipping works"] : eat ? ["Ăn thì được", "Eating works"] : first ? ["Không cách nào được", "Neither works"] : ["Cách đó không được", "That fails"];
        push(2, title, [0, 1].map((k) => `${why[k]} ${how[k]}: <b>${end[k]}</b>.`), { at: [i, j], deps, lines: [3, 4, 5] });
      } else {
        push(2, title, first
          ? [`${s[i]} hợp với ${p[j]}, bỏ mỗi bên một chữ rồi chép câu trả lời của ô chéo dưới: <b>${end[0]}</b>.`, `${s[i]} fits ${p[j]}, so drop one from each and copy the answer diagonally below: <b>${end[1]}</b>.`]
          : i === m ? [`Mẫu còn cần ký tự ${p[j]} nhưng chuỗi đã hết: <b>không khớp</b>.`, `The pattern still needs ${p[j]} but the text is used up: <b>no match</b>.`]
          : [`Chữ ${s[i]} không hợp với ${p[j]}: <b>không khớp</b>, khỏi cần xem ô khác.`, `${s[i]} does not fit ${p[j]}: <b>no match</b>, no need to look elsewhere.`], { at: [i, j], deps: first ? [{ to: [i + 1, j + 1], ok: yes }] : [], lines: [3, 6, 7] });
      }
    }
    const answer = dp[0][0], path = [[0, 0]], tale = [[], []];
    if (answer) for (let i = 0, j = 0; j < n;) {
      if (star(j)) {
        if (dp[i][j + 2]) { tale[0].push(`xong “${p[j]}*”`); tale[1].push(`done with “${p[j]}*”`); j += 2; }
        else { tale[0].push(`“${p[j]}*” ăn ${s[i]}`); tale[1].push(`“${p[j]}*” eats ${s[i]}`); i++; }
      } else { tale[0].push(`${p[j]} khớp ${s[i]}`); tale[1].push(`${p[j]} takes ${s[i]}`); i++; j++; }
      path.push([i, j]);
    }
    const look = { path: answer ? path : null, at: [0, 0] };
    push(3, answer ? ["Kết quả: khớp", "Result: match"] : ["Kết quả: không khớp", "Result: no match"], answer
      ? [`Ô góc trên bên trái là đáp án. Đi theo các ô “khớp” để thấy cách ghép: ${tale[0].join(", ")}.`, `The top left cell is the answer. Following the “match” cells shows how it fits: ${tale[1].join(", ")}.`]
      : ["Ô góc trên bên trái là đáp án: không có cách nào để mẫu phủ hết chuỗi.", "The top left cell is the answer: the pattern cannot cover the whole text in any way."], { ...look, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ nhìn nhiều nhất hai ô đã có: thời gian <b>O(m·n)</b>, bộ nhớ O(m·n), rút được còn hai hàng.", "Each cell reads at most two finished cells: <b>O(m·n)</b> time and O(m·n) memory, which can shrink to two rows."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi không thể biết trước lựa chọn nào đúng, hãy hỏi cả hai và <b>ghi lại câu trả lời</b> để không phải hỏi lần nữa.", "When you cannot tell which choice is right, ask both and <b>write the answers down</b> so nothing is asked twice."], look);
    return { s, p, m, n, answer, steps };
  },

  draw(st, g, { s, p, m, n }) {
    const { W } = g, yes = ["khớp", "match"], no = ["không", "no"];
    if (st.view !== "table") {
      const greedy = st.view === "greedy", S = greedy ? "aaa" : s, P = greedy ? "a*a" : p;
      const c = Math.min(62, (W - 40) / Math.max(S.length, P.length)), k = c - 6, y1 = 46, y2 = y1 + c + 74, size = k * .5;
      const x = (i, len) => W / 2 + 12 + (i - (len - 1) / 2) * c;
      const edge = x(0, Math.max(S.length, P.length)) - c / 2 - 16;
      g.text("ls", edge, y1, "s", { size: 20, bold: true, c: "ink" });
      g.text("lp", edge, y2, "p", { size: 20, bold: true, c: "ink" });
      [...S].forEach((ch, i) => g.box("s" + i, x(i, S.length), y1, k, k, { t: ch, size, c: greedy ? i < st.eat ? "g1" : "g0" : "line", fill: greedy ? "tint" : "pane" }));
      [...P].forEach((ch, j) => {
        const pair = ch === "*" || P[j + 1] === "*", bad = st.bad && j === 2, tint = st.pairs || greedy;
        g.box("p" + j, x(j, P.length), y2, k, k, { t: ch, size, c: bad ? "red" : tint ? pair ? "g1" : ch === "." ? "g3" : "g0" : "line", fill: tint ? "tint" : "pane", on: bad });
        if (st.pairs && ch === "*") g.text("cap" + j, x(j - .5, P.length), y2 + k / 2 + 18, ["0, 1, 2… lần", "0, 1, 2… times"], { c: "g1", size: 14 });
      });
      if (greedy) {
        for (let i = 0; i < st.eat; i++) g.line("e" + i, x(.5, 3), y2 - k / 2 - 3, x(i, 3), y1 + k / 2 + 3, { c: "g1", w: 3 });
        if (st.eat < 3) g.line("last", x(2, 3), y2 - k / 2 - 3, x(2, 3), y1 + k / 2 + 3, { c: "g0", w: 3 });
        g.text("mark", x(2, 3), y2 + k / 2 + 20, st.bad ? ["không còn chữ nào", "nothing left"] : st.eat < 3 ? ["vừa đủ", "just right"] : "", { c: st.bad ? "red" : "g2", bold: true });
      }
      return;
    }
    const phone = W < 500, label = phone ? 40 : 74, cw = Math.min(104, (W - label) / (n + 1)), ch = Math.min(phone ? 42 : 46, cw), top = 48, small = cw < 60;
    const x0 = (W - label - cw * (n + 1)) / 2 + label, X = (j) => x0 + (j + .5) * cw, Y = (i) => top + (i + .5) * ch;
    const [ai, aj] = st.at || [];
    for (let j = 0; j <= n; j++) {
      const hot = j === aj || p[j] === "*" && j === aj + 1;
      g.text("h" + j, X(j), 26, j < n ? p[j] : ["hết", "end"], { size: j < n ? 22 : 14, c: hot ? "red" : "ink", bold: hot });
    }
    for (let i = 0; i <= m; i++) g.text("v" + i, x0 - (i < m ? 18 : 8), Y(i), i < m ? s[i] : ["hết", "end"], { size: i < m ? 22 : 14, c: i === ai ? "red" : "ink", bold: i === ai, a: i < m ? "middle" : "end" });
    const onPath = (i, j) => st.path?.some(([a, b]) => a === i && b === j);
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
      const v = st.known[i][j], here = i === ai && j === aj, dep = st.deps?.some((d) => d.to[0] === i && d.to[1] === j), off = p[j] === "*", mark = here || onPath(i, j);
      g.box(`c${i},${j}`, X(j), Y(i), cw - 5, ch - 5, { t: off || v === null ? "" : small ? v ? "✓" : "✗" : v ? yes : no, size: small ? 17 : 15, c: mark ? "red" : dep ? "g1" : v ? "g2" : "line", fill: v && !off ? "tint" : "pane", on: mark || dep, ink: v ? "ink" : "soft", dim: off && .25, bold: v });
    }
    (st.deps || []).forEach((d, k) => {
      const dx = X(d.to[1]) - X(aj), dy = Y(d.to[0]) - Y(ai);
      // From the edge of the cell being read to the edge of the cell being filled.
      const cut = Math.min(dx ? (cw / 2 - 12) / Math.abs(dx) : 1, dy ? (ch / 2 - 8) / Math.abs(dy) : 1);
      g.line("d" + k, X(aj) + dx * (1 - cut), Y(ai) + dy * (1 - cut), X(aj) + dx * cut, Y(ai) + dy * cut, { arrow: true, c: d.ok ? "g2" : "soft", w: 3, layer: 2 });
    });
    g.text("legend", W / 2, top + (m + 1) * ch + 16, phone ? ["Cột * để trống: * luôn đi cùng ký tự trước nó.", "The * column stays empty: * goes with the letter before."] : ["Cột * để trống: dấu * luôn được xét cùng ký tự ngay trước nó.", "The * column stays empty: a * is always read together with the letter before it."], { size: phone ? 12.5 : 14 });
  },
};
