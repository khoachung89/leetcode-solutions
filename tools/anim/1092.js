const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1092, Shortest Common Supersequence. A table of longest common subsequences of the endings shows which letters can be shared, and a walk through it writes every shared letter once. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like an LCS table and reconstruction visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["brain", "bring"] },
    ties: { name: ["Nhiều đáp án", "Several answers"], input: ["abac", "cab"] },
    apart: { name: ["Không chung chữ nào", "Nothing shared"], input: ["me", "you"] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), w = () => Array.from({ length: 2 + R(4) }, () => "abcd"[R(4)]).join(""); return [w(), w()]; },
  expected: (c) => c.output.$check ? undefined : c.output,
  raw: (x) => x,
  code: [
    ["dp = bảng (m + 1) x (n + 1) toàn số 0", "dp = table (m + 1) x (n + 1) of zeros"],
    "for i in reversed(range(m)):",
    "    for j in reversed(range(n)):",
    "        if a[i] == b[j]: dp[i][j] = dp[i+1][j+1] + 1",
    "        else: dp[i][j] = max(dp[i+1][j], dp[i][j+1])",
    "i = j = 0",
    "while i < m and j < n:",
    "    if a[i] == b[j]: out.append(a[i]); i += 1; j += 1",
    "    elif dp[i+1][j] >= dp[i][j+1]: out.append(a[i]); i += 1",
    "    else: out.append(b[j]); j += 1",
    "out.append(a[i:]); out.append(b[j:])",
  ],

  record([a, b]) {
    const m = a.length, n = b.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const out = [], walk = []; let i = 0, j = 0;
    while (i < m && j < n) { const from = [i, j]; let who, ch; if (a[i] === b[j]) { who = 2; ch = a[i]; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) { who = 0; ch = a[i++]; } else { who = 1; ch = b[j++]; } out.push({ ch, who }); walk.push({ from, to: [i, j], ch, who }); }
    const rest = [i, j], restA = a.slice(i), restB = b.slice(j), tail = restA + restB, main = out.length;
    for (const ch of restA) out.push({ ch, who: 0 }); for (const ch of restB) out.push({ ch, who: 1 });
    const answer = out.map((o) => o.ch).join(""), L = dp[0][0], inside = (w) => { let k = 0; for (const ch of answer) if (ch === w[k]) k++; return k === w.length; };
    let prev = Array(n + 1).fill(0); for (const x of a) { const cur = [0]; for (let q = 1; q <= n; q++) cur.push(x === b[q - 1] ? prev[q - 1] + 1 : Math.max(prev[q], cur[q - 1])); prev = cur; }
    if (!inside(a) || !inside(b) || answer.length !== m + n - prev[n]) throw new Error("not a shortest supersequence: " + answer);
    const common = out.filter((o) => o.who === 2).map((o) => o.ch).join("");

    push(0, ["Hai chuỗi cho trước", "Two given strings"], [`Chuỗi một là <b>${a}</b>, chuỗi hai là <b>${b}</b>.`, `The first string is <b>${a}</b>, the second is <b>${b}</b>.`], { align: 0 });
    push(0, ["Chuỗi ngắn nhất chứa cả hai", "The shortest string holding both"], [`Trong <b>${answer}</b>, xóa bớt chữ sẽ ra được từng chuỗi, <b>đúng thứ tự</b>. Các chữ không cần đứng sát nhau.`, `Delete letters from <b>${answer}</b> and you can get either string, <b>in order</b>. The letters need not be adjacent.`], { align: 1 });
    push(1, ["Nối hai chuỗi lại?", "Just join the two?"], L ? [`<b>${a}${b}</b> chứa cả hai nhưng dài ${m + n}. ${L === 1 ? "Một chữ" : `${L} chữ`} <b>bị viết hai lần</b> dù có thể dùng chung.`, `<b>${a}${b}</b> holds both but has ${m + n} letters. ${L === 1 ? "One letter is" : `${L} letters are`} <b>written twice</b> though they could be shared.`] : [`<b>${a}${b}</b> dài ${m + n}. Muốn ngắn hơn phải có <b>chữ dùng chung</b>, mà ở đây không có chữ nào.`, `<b>${a}${b}</b> has ${m + n} letters. Going shorter needs <b>shared letters</b>, and here there are none.`], { join: true });
    push(2, ["Dùng chung càng nhiều càng tốt", "Share as many as possible"], L ? [`Các chữ dùng chung phải đúng thứ tự trong cả hai, nên chúng là <b>dãy con chung dài nhất</b>: <b>${common}</b>. Độ dài là ${m} + ${n} − ${L} = <b>${m + n - L}</b>.`, `Shared letters keep their order in both strings, so they form a <b>longest common subsequence</b>: <b>${common}</b>. The length is ${m} + ${n} − ${L} = <b>${m + n - L}</b>.`] : [`Các chữ dùng chung là <b>dãy con chung dài nhất</b>. Ở đây nó rỗng, nên độ dài là ${m} + ${n} = <b>${m + n}</b>.`, `Shared letters form a <b>longest common subsequence</b>. Here it is empty, so the length is ${m} + ${n} = <b>${m + n}</b>.`], { align: 1 });
    push(2, ["Bảng cho các phần đuôi", "A table for the endings"], ["Mỗi ô hỏi: <b>từ chữ này trở đi</b>, hai chuỗi còn chung được mấy chữ? Hết một chuỗi thì là <b>0</b>.", "Each cell asks: <b>from these letters on</b>, how many can the strings still share? Past an end it is <b>0</b>."], { table: "zero", lines: [0] });
    let hit, miss; for (let p = m - 1; p >= 0; p--) for (let q = n - 1; q >= 0; q--) { if (a[p] === b[q]) hit = hit || [p, q]; else if (!miss || (!dp[miss[0]][miss[1]] && dp[p][q])) miss = [p, q]; }
    if (miss) { const [p, q] = miss; push(2, [`${a[p]} khác ${b[q]}`, `${a[p]} and ${b[q]} differ`], [`Một trong hai chữ phải bỏ qua, nên lấy <b>số lớn hơn</b> giữa ô dưới (${dp[p + 1][q]}) và ô phải (${dp[p][q + 1]}): <b>${dp[p][q]}</b>.`, `One of them must be skipped, so take the <b>larger</b> of the cell below (${dp[p + 1][q]}) and the cell to the right (${dp[p][q + 1]}): <b>${dp[p][q]}</b>.`], { table: "part", upto: miss, src: [[p + 1, q], [p, q + 1]], lines: [4] }); }
    if (hit) { const [p, q] = hit; const st = { table: "part", upto: hit, src: [[p + 1, q + 1]], lines: [3] }; push(2, [`Trùng chữ ${a[p]}`, `Both are ${a[p]}`], [`Chữ này dùng chung được: lấy ô <b>chéo dưới</b> (${dp[p + 1][q + 1]}) cộng 1, được <b>${dp[p][q]}</b>.`, `This letter can be shared: the <b>diagonal</b> cell (${dp[p + 1][q + 1]}) plus 1 gives <b>${dp[p][q]}</b>.`], st); if (miss && (hit[0] > miss[0] || (hit[0] === miss[0] && hit[1] > miss[1]))) { const x = steps.pop(), y = steps.pop(); steps.push(x, y); } }
    push(2, ["Điền xong bảng", "The table is full"], [`Ô đầu tiên là <b>${dp[0][0]}</b>: hai chuỗi dùng chung được nhiều nhất ${dp[0][0]} chữ.`, `The first cell is <b>${dp[0][0]}</b>: the strings can share at most ${s(dp[0][0], "letter", "letters")}.`], { table: "full", cur: [0, 0], lines: [1, 2] });
    const cap = 14;
    walk.slice(0, cap).forEach((w, k) => { const [p, q] = w.from, ex = { table: "full", cur: w.from, path: walk.slice(0, k).map((x) => x.from), out: k + 1, next: w.to }, A = a[p], B = b[q];
      if (w.who === 2) push(2, [`Trùng ${A}: viết một lần`, `Both ${A}: write it once`], [`Chữ <b>${A}</b> phục vụ cả hai chuỗi, đi <b>chéo xuống</b>.`, `<b>${A}</b> serves both strings, so move <b>diagonally</b>.`], { ...ex, lines: [7] });
      else push(2, [`Viết ${w.ch} của chuỗi ${w.who ? "hai" : "một"}`, `Write ${w.ch} from the ${w.who ? "second" : "first"} string`], [`Bỏ qua ${A} thì còn chung ${dp[p + 1][q]}, bỏ qua ${B} thì còn ${dp[p][q + 1]}. ${dp[p + 1][q] === dp[p][q + 1] ? "Bằng nhau thì <b>chọn " + A + "</b>." : "Giữ số lớn, nên viết <b>" + w.ch + "</b>."}`, `Passing ${A} keeps ${dp[p + 1][q]} to share, passing ${B} keeps ${dp[p][q + 1]}. ${dp[p + 1][q] === dp[p][q + 1] ? "On a tie, <b>pick " + A + "</b>." : "Keep the larger, so write <b>" + w.ch + "</b>."}`], { ...ex, src: [[p + 1, q], [p, q + 1]], lines: [w.who ? 9 : 8] }); });
    if (walk.length > cap) push(2, ["Đi tiếp tới hết một chuỗi", "On to the end of one string"], [`${walk.length - cap} bước nữa theo <b>đúng luật đó</b>.`, `${s(walk.length - cap, "more step follows", "more steps follow")} the <b>same rule</b>.`], { table: "full", cur: rest, path: walk.map((x) => x.from), out: main, lines: [6] });
    push(2, tail ? [`Chép nốt phần thừa: ${tail}`, `Copy what is left: ${tail}`] : ["Hết cả hai chuỗi", "Both strings are used up"], tail ? [`Chuỗi ${restA ? "hai" : "một"} đã hết, nên phần còn lại của chuỗi ${restA ? "một" : "hai"} <b>chép nguyên</b>.`, `The ${restA ? "second" : "first"} string has run out, so the rest of the ${restA ? "first" : "second"} is <b>copied as is</b>.`] : ["<b>Không còn gì</b> để chép thêm.", "There is <b>nothing left</b> to copy."], { table: "full", cur: rest, path: walk.map((x) => x.from), out: out.length, lines: [10] });
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Dài <b>${answer.length} chữ</b>, không thể ngắn hơn. Có thể có đáp án khác <b>cùng độ dài</b>.`, `It has <b>${s(answer.length, "letter", "letters")}</b> and cannot be shorter. Other answers of the <b>same length</b> may exist.`], { align: 1, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Điền bảng một lần rồi đi một đường: thời gian và bộ nhớ đều <b>O(m · n)</b>.", "Fill the table once, then walk one path: <b>O(m · n)</b> time and memory."], { align: 1 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Gộp ngắn nhất nghĩa là <b>dùng chung nhiều nhất</b>. Lập bảng theo <b>phần đuôi</b> thì dựng lại đáp án được từ trái sang phải.", "Merging shortest means <b>sharing most</b>. A table over the <b>endings</b> lets you rebuild the answer from left to right."], { align: 1 });
    return { answer, steps, a, b, m, n, dp, out };
  },

  draw(st, g, { a, b, m, n, dp, out }) {
    const { W } = g, side = W > 640, cx = W / 2, col = ["g0", "g1", "g2"];
    g.text("floor", 0, 336, "");
    if (st.align !== undefined || st.join) {
      const join = st.join, cols = join ? m + n : out.length, lab = side ? 90 : 62, w = Math.min(side ? 54 : 42, (W - lab - 6) / cols), x0 = cx - (cols * w + lab) / 2, X = (k) => x0 + lab + (k + 0.5) * w, box = (key, k, y, t, c, on) => g.box(key, X(k), y, w - 5, 40, { t, size: Math.min(20, w * 0.55), c, fill: on ? "solid" : "tint", bold: true });
      const label = (key, y, t, c) => g.text(key, x0, y, t, { size: 14, a: "start", c, bold: true });
      label("l1", 50, ["Chuỗi 1", "First"], "g0"); label("l2", st.align || join ? 190 : 120, ["Chuỗi 2", "Second"], "g1");
      if (st.align || join) label("l3", 120, join ? ["Nối lại", "Joined"] : ["Kết quả", "Result"], "ink");
      let p = 0, q = 0;
      if (join) for (let k = 0; k < m + n; k++) { const one = k < m, y = one ? 50 : 190, c = one ? 0 : 1; box((one ? "a" : "b") + (one ? k : k - m), k, y, one ? a[k] : b[k - m], col[c]); g.line("v" + k, X(k), one ? 71 : 169, X(k), one ? 99 : 141, { c: col[c], w: 2 }); box("o" + k, k, 120, one ? a[k] : b[k - m], col[c], true); }
      else if (!st.align) { [...a].forEach((t, k) => box("a" + k, k, 50, t, "g0")); [...b].forEach((t, k) => box("b" + k, k, 120, t, "g1")); }
      else out.forEach((o, k) => { const c = col[o.who]; if (o.who !== 1) { box("a" + p++, k, 50, o.ch, c); g.line("v" + k, X(k), 71, X(k), 99, { c, w: 2 }); } if (o.who !== 0) { box("b" + q++, k, 190, o.ch, c); g.line("u" + k, X(k), 169, X(k), 141, { c, w: 2 }); } box("o" + k, k, 120, o.ch, c, true); });
      if (st.align || join) g.text("cap", cx, 240, join ? [`${m} + ${n} = ${m + n} chữ`, `${m} + ${n} = ${m + n} letters`] : [`${out.length} chữ, ô xanh lục là dùng chung`, `${out.length} letters, green ones are shared`], { size: 15 });
      return;
    }
    const w = Math.min(side ? 56 : 46, (W - 8) / (n + 2)), h = Math.min(36, 252 / (m + 2)), X = (j) => cx + (j + 1 - (n + 1) / 2) * w, Y = (i) => 6 + h / 2 + (i + 1) * h, fs = Math.min(18, h * 0.55, w * 0.5), is = (list, i, j) => (list || []).some((c) => c[0] === i && c[1] === j), cur = st.cur || st.upto || [-1, -1];
    [...b].forEach((t, j) => g.text("cb" + j, X(j), Y(-1), t, { size: fs + 2, c: "g1", bold: true })); [...a].forEach((t, i) => g.text("ca" + i, X(-1), Y(i), t, { size: fs + 2, c: "g0", bold: true }));
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
      const edge = i === m || j === n, known = edge || st.table === "full" || (st.table === "part" && (i > st.upto[0] || (i === st.upto[0] && j >= st.upto[1]))), me = cur[0] === i && cur[1] === j, src = is(st.src, i, j), way = is(st.path, i, j), same = i < m && j < n && a[i] === b[j];
      g.box(`c${i}_${j}`, X(j), Y(i), w - 4, h - 4, { t: known ? dp[i][j] : "", size: fs, bold: me || src || way, c: me ? "g1" : src ? "g3" : way || (same && known && !edge) ? "g2" : edge ? "soft" : "ink", fill: me || src || way ? "tint" : "pane", on: me });
    }
    const oy = 6 + (m + 2) * h + 34, u = Math.min(38, (W - 8) / out.length);
    if (st.out) out.slice(0, st.out).forEach((o, k) => g.box("o" + k, cx + (k - (out.length - 1) / 2) * u, oy, u - 4, 36, { t: o.ch, size: Math.min(18, u * 0.55), bold: true, c: col[o.who], fill: "solid", pop: k === st.out - 1 }));
    else g.text("cap", cx, oy, ["Viền xanh lục: hai chữ trùng nhau", "Green: the two letters match"], { size: 14 });
  },
};
