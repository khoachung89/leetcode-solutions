const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 72, Edit Distance. A table of prefixes fills cell by cell, with arrows for replace, delete and insert showing which neighbour each answer comes from, and the cheapest path is then read back as a list of edits. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["horse", "ros"] },
    shift: { name: ["Lệch một chữ", "Shifted by one"], input: ["abcd", "bcd"] },
    swap: { name: ["Đổi chỗ hai chữ", "Two letters swapped"], input: ["ab", "ba"] },
  },
  random() {
    const w = () => Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => "abc"[Math.floor(Math.random() * 3)]).join("");
    return [w(), w()];
  },
  code: [
    ["dp = list(range(n + 1))  # hàng đầu", "dp = list(range(n + 1))  # first row"],
    "for i in range(1, m + 1):",
    ["    diag, dp[0] = dp[0], i  # cột đầu", "    diag, dp[0] = dp[0], i  # first column"],
    "    for j in range(1, n + 1):",
    "        up, left = dp[j], dp[j - 1]",
    "        if word1[i - 1] == word2[j - 1]:",
    ["            dp[j] = diag  # giữ nguyên", "            dp[j] = diag  # keep it"],
    "        else:",
    "            dp[j] = 1 + min(diag, up, left)",
    "        diag = up",
    "return dp[n]",
  ],

  record([a, b]) {
    const m = a.length, n = b.length, steps = [], q = (x) => x ? `“${x}”` : null, qv = (x) => q(x) || "chuỗi rỗng", qe = (x) => q(x) || "the empty word", s = (x) => x === 1 ? "" : "s";
    const num = (x, k) => x.toLocaleString(k ? "en" : "vi");
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null));
    let shown = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, view: "table", known: shown.map((r) => [...r]), ...extra });

    // The answer first, for the opening words. It is computed by the same rule the steps show.
    const T = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => i ? j ? 0 : i : j));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) T[i][j] = a[i - 1] === b[j - 1] ? T[i - 1][j - 1] : 1 + Math.min(T[i - 1][j - 1], T[i - 1][j], T[i][j - 1]);

    push(0, ["Biến từ này thành từ kia", "Turn one word into the other"], [`Cần biến <b>${qv(a)}</b> thành <b>${qv(b)}</b> với <b>ít lần sửa nhất</b>. Mỗi lần chỉ được động vào một chữ.`, `Turn <b>${qe(a)}</b> into <b>${qe(b)}</b> with the <b>fewest edits</b>. Each edit touches a single letter.`], { view: "words", rows: [a, b] });
    push(0, ["Ba kiểu sửa", "Three kinds of edit"], ["<b>Đổi</b> một chữ, <b>xóa</b> một chữ, hoặc <b>chèn</b> một chữ. Kiểu nào cũng tính là 1 lần sửa.", "<b>Replace</b> a letter, <b>delete</b> a letter, or <b>insert</b> a letter. Each of them counts as 1 edit."], { view: "ops" });

    // Letter by letter in the same position. Use this input when that is too expensive, else a small word pair.
    const flat = (x, y) => Array.from({ length: Math.max(x.length, y.length) }, (_, k) => x[k] !== y[k]);
    const cost = (x, y) => flat(x, y).filter(Boolean).length, own = cost(a, b) > T[m][n], x = own ? a : "abcd", y = own ? b : "bcd", bad = cost(x, y), best = own ? T[m][n] : 1;
    push(1, ["So từng vị trí thẳng hàng?", "Compare position by position?"], [`${own ? "" : "Thử với abcd và bcd. "}Đặt hai từ thẳng hàng rồi sửa mọi chỗ lệch: <b>${bad}</b> lần. Nhưng thật ra chỉ cần <b>${best}</b>: một lần chèn hay xóa làm các chữ sau dịch đi và lại khớp.`, `${own ? "" : "Try abcd and bcd. "}Line the words up and fix every mismatch: <b>${bad}</b> edits. Yet <b>${best}</b> ${best === 1 ? "is" : "are"} enough: one insert or delete shifts the later letters so that they match again.`], { view: "flat", rows: [x, y], off: flat(x, y), bad });
    const calls = [3, 5, 10].map((k) => {
      const c = Array.from({ length: k + 1 }, () => Array(k + 1).fill(1));
      for (let i = 1; i <= k; i++) for (let j = 1; j <= k; j++) c[i][j] = 1 + c[i - 1][j - 1] + c[i - 1][j] + c[i][j - 1];
      return [k, c[k][k], (k + 1) ** 2];
    });
    push(1, ["Thử cả ba cách ở mọi chỗ?", "Try all three edits everywhere?"], [`Đệ quy thử mọi cách thì đúng, nhưng hỏi đi hỏi lại. Hai từ 10 chữ khác hẳn nhau: <b>${num(calls[2][1], 0)}</b> lần gọi, trong khi chỉ có <b>121</b> câu hỏi khác nhau.`, `Recursion over every choice is right, but it repeats itself. Two words of 10 letters with none in common: <b>${num(calls[2][1], 1)}</b> calls for only <b>121</b> different questions.`], { view: "calls", calls });

    push(2, ["Mỗi ô là một câu hỏi nhỏ", "Every cell is a small question"], [`Ô (hàng i, cột j) hỏi: biến <b>i chữ đầu</b> của từ thứ nhất thành <b>j chữ đầu</b> của từ thứ hai cần mấy lần sửa? Ô góc dưới bên phải là đáp án.`, `Cell (row i, column j) asks: how many edits turn the <b>first i letters</b> of word 1 into the <b>first j letters</b> of word 2? The bottom right cell is the answer.`], { at: [m, n], goal: true });
    for (let j = 0; j <= n; j++) dp[0][j] = shown[0][j] = j;
    for (let i = 0; i <= m; i++) dp[i][0] = shown[i][0] = i;
    push(2, ["Viền: một bên là chuỗi rỗng", "Borders: one side is empty"], ["Từ rỗng thành j chữ: <b>chèn j lần</b>. Từ i chữ thành rỗng: <b>xóa i lần</b>. Điền được ngay hàng đầu và cột đầu.", "From empty to j letters: <b>insert j times</b>. From i letters to empty: <b>delete i times</b>. That fills the first row and column at once."], { border: true, lines: [0, 2] });
    let told = 0, kept = false;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const d = dp[i - 1][j - 1], u = dp[i - 1][j], l = dp[i][j - 1], p = a[i - 1], r = b[j - 1], title = [`${a.slice(0, i)} → ${b.slice(0, j)}`, `${a.slice(0, i)} → ${b.slice(0, j)}`];
      if (p === r) {
        dp[i][j] = shown[i][j] = d;
        push(2, title, [`Hai chữ cuối đều là <b>${p}</b>: giữ nguyên, không tốn gì. Chép ô chéo: <b>${d}</b>.${kept ? "" : " Sửa một chữ đã khớp không bao giờ lợi hơn."}`, `Both end in <b>${p}</b>: keep it, for free. Copy the diagonal cell: <b>${d}</b>.${kept ? "" : " Editing letters that already match never does better."}`], { at: [i, j], keep: [p, d], opts: [d], win: 0, lines: [5, 6, 9] });
        kept = true;
      } else {
        const opts = [d + 1, u + 1, l + 1], v = Math.min(...opts), win = opts.indexOf(v), ties = opts.filter((o) => o === v).length;
        dp[i][j] = shown[i][j] = v;
        const act = [[`đổi ${p} thành ${r}`, `replace ${p} with ${r}`], [`xóa ${p}`, `delete ${p}`], [`chèn ${r}`, `insert ${r}`]][win];
        push(2, title, told++ ? [`<b>${p}</b> khác <b>${r}</b>. Rẻ nhất: ${act[0]}, tổng <b>${v}</b>.${ties > 1 ? " Có cách khác bằng giá, chọn cách nào cũng được." : ""}`, `<b>${p}</b> is not <b>${r}</b>. Cheapest: ${act[1]}, <b>${v}</b> in total.${ties > 1 ? " Another way costs the same, and either is fine." : ""}`]
          : [`<b>${p}</b> khác <b>${r}</b>, nên lần sửa cuối là đổi, xóa hoặc chèn. Mỗi cách dựa vào <b>một ô đã có</b>, cộng thêm 1. Lấy số nhỏ nhất: <b>${v}</b>.`, `<b>${p}</b> is not <b>${r}</b>, so the last edit is a replace, a delete or an insert. Each relies on <b>one finished cell</b>, plus 1. Take the smallest: <b>${v}</b>.`], { at: [i, j], opts, win, pair: [p, r], lines: [4, 5, 7, 8, 9] });
      }
    }
    // Walk back from the corner to read one cheapest script.
    const path = [[m, n]], ops = [];
    for (let i = m, j = n; i || j;) {
      if (i && j && a[i - 1] === b[j - 1]) { i--; j--; }
      else if (i && j && dp[i][j] === dp[i - 1][j - 1] + 1) { ops.unshift(["r", i, j]); i--; j--; }
      else if (i && dp[i][j] === dp[i - 1][j] + 1) { ops.unshift(["d", i, j]); i--; }
      else { ops.unshift(["i", i, j]); j--; }
      path.push([i, j]);
    }
    const script = ops.map(([o, i, j]) => o === "r" ? { c: "g0", t: [`đổi ${a[i - 1]} → ${b[j - 1]}`, `replace ${a[i - 1]} → ${b[j - 1]}`], w: b.slice(0, j) + a.slice(i) } : o === "d" ? { c: "g1", t: [`xóa ${a[i - 1]}`, `delete ${a[i - 1]}`], w: b.slice(0, j) + a.slice(i) } : { c: "g3", t: [`chèn ${b[j - 1]}`, `insert ${b[j - 1]}`], w: b.slice(0, j) + a.slice(i) });
    const answer = dp[m][n];
    if (script.length !== answer || script.length && script.at(-1).w !== b) throw new Error("the script does not match the answer");
    const look = { at: [m, n], path, script };
    push(3, [`Đáp án: ${answer} lần sửa`, `Answer: ${answer} edit${s(answer)}`], answer ? ["Từ ô góc, đi ngược về ô đầu theo nơi mỗi số được lấy. Bước chéo giữa hai số bằng nhau là giữ chữ, các bước khác là một lần sửa.", "From the corner, walk back to the first cell, following where each number came from. A diagonal step between equal numbers keeps a letter, any other step is one edit."] : ["Hai từ giống hệt nhau nên không phải sửa gì.", "The two words are identical, so nothing needs an edit."], { ...look, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ xem 3 ô: thời gian <b>O(m·n)</b>. Hình giữ cả bảng cho dễ nhìn, còn code chỉ giữ <b>một hàng</b> và biến diag: bộ nhớ O(n).", "Each cell reads 3 others: <b>O(m·n)</b> time. The picture keeps the whole table, while the code keeps <b>one row</b> and the variable diag: O(n) memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["So sánh hai chuỗi, hãy nghĩ tới bảng <b>đoạn đầu × đoạn đầu</b> và hỏi: chuyện gì xảy ra với <b>chữ cuối</b>?", "To compare two strings, think of a <b>prefix × prefix</b> table and ask: what happens to the <b>last letter</b>?"], look);
    return { a, b, m, n, answer, most: Math.max(3, script.length), steps };
  },

  draw(st, g, { a, b, m, n, most }) {
    const { W } = g, phone = W < 500;
    if (st.view === "words" || st.view === "flat") {
      const len = Math.max(...st.rows.map((x) => x.length), 1), c = Math.min(phone ? 50 : 64, (W - 20) / len), gap = st.view === "flat" ? 66 : 74, x = (k) => W / 2 + (k - (len - 1) / 2) * c, ys = [62, 62 + c + gap];
      st.rows.forEach((w, r) => {
        g.text("wl" + r, W / 2, r ? ys[1] + c / 2 + 16 : 12, r ? ["từ thứ hai", "word 2"] : ["từ thứ nhất", "word 1"], { size: 15, bold: true, c: "ink" });
        if (!w) g.text("we" + r, W / 2, ys[r], ["(rỗng)", "(empty)"], { size: 20 });
        [...w].forEach((ch, k) => g.box(`w${r},${k}`, x(k), ys[r], c - 6, c - 6, { t: ch, size: c * .48, c: st.off?.[k] ? "red" : st.off ? "g2" : "line", fill: st.off ? "tint" : "pane", on: st.off?.[k] }));
      });
      if (st.off) st.off.forEach((o, k) => { g.line("wk" + k, x(k), ys[0] + c / 2 + 2, x(k), ys[0] + c / 2 + (o ? 14 : gap - 2), { c: o ? "red" : "g2", w: 3, dash: o }); if (o) g.text("wx" + k, x(k), ys[0] + c / 2 + gap / 2 - 2, "+1", { c: "red", bold: true, size: 17 }); });
      else g.line("wd", W / 2, ys[0] + c / 2 + 8, W / 2, ys[1] - c / 2 - 8, { arrow: true, w: 3 });
      return;
    }
    if (st.view === "ops") {
      const c = Math.min(46, (W - 112) / 8);
      [["cat", "cut", 1, "g0", ["đổi", "replace"]], ["cart", "cat", 2, "g1", ["xóa", "delete"]], ["cat", "cart", 2, "g3", ["chèn", "insert"]]].forEach(([p, q, k, col, name], r) => {
        const y = 34 + r * (c + 34), x0 = W / 2 - (4 * c + 24) + (phone ? 42 : 30);
        g.text("on" + r, x0 - 8, y, name, { a: "end", c: col, bold: true, size: phone ? 15 : 18 });
        [...p].forEach((ch, i) => { const hit = i === k && r < 2; g.box(`oa${r},${i}`, x0 + (i + .5) * c, y, c - 4, c - 4, { t: ch, size: c * .5, c: hit ? col : "line", fill: hit ? "tint" : "pane", on: hit }); });
        g.line("ol" + r, x0 + 4 * c + 4, y, x0 + 4 * c + 30, y, { arrow: true });
        [...q].forEach((ch, i) => { const hit = i === k && r !== 1; g.box(`ob${r},${i}`, x0 + 4 * c + 36 + (i + .5) * c, y, c - 4, c - 4, { t: ch, size: c * .5, c: hit ? col : "line", fill: hit ? "tint" : "pane", on: hit }); });
      });
      return;
    }
    if (st.view === "calls") {
      const cols = [W / 2 - (phone ? 120 : 230), W / 2 - (phone ? 6 : 20), W / 2 + (phone ? 118 : 210)], bw = phone ? 104 : 170;
      [["số chữ", "letters"], ["số lần gọi", "calls"], ["câu hỏi khác nhau", "different ones"]].forEach((h, k) => g.text("ch" + k, k === 2 && phone ? W - 60 : cols[k], 16, k === 2 && phone ? ["khác nhau", "different"] : h, { size: 15, bold: true, c: ["ink", "red", "g2"][k] }));
      st.calls.forEach((row, r) => row.forEach((v, k) => g.box(`cc${r},${k}`, k === 2 && phone ? W - 60 : cols[k], 60 + r * 56, k ? bw : 56, 42, { t: [v.toLocaleString("vi"), v.toLocaleString("en")], size: phone ? 16 : 18, c: ["line", "red", "g2"][k], fill: k ? "tint" : "pane", on: k === 1 && r === 2, bold: k > 0 })));
      return;
    }
    // The table, and beside it (under it on a phone) the three choices of this cell.
    const side = W > 640, label = 34, rh = side ? Math.min(46, 300 / (m + 1)) : 35, cw = Math.min(side ? 72 : 60, ((side ? W * .54 : W) - label - 6) / (n + 1)), tw = label + cw * (n + 1), pw = side ? 300 : Math.min(W - 6, 320), all = side ? tw + 60 + pw : tw;
    const x0 = (W - all) / 2 + label, top = 40, X = (j) => x0 + (j + .5) * cw, Y = (i) => top + (i + .5) * rh, [ai, aj] = st.at || [], run = st.opts;
    for (let j = 0; j <= n; j++) { const on = aj !== undefined && !st.path && j <= aj && j > 0; g.text("h" + j, X(j), 20, j ? b[j - 1] : "∅", { size: 21, bold: on, c: j && j === aj && run ? "red" : on ? "ink" : "soft" }); }
    for (let i = 0; i <= m; i++) { const on = ai !== undefined && !st.path && i <= ai && i > 0; g.text("v" + i, x0 - 17, Y(i), i ? a[i - 1] : "∅", { size: 21, bold: on, c: i && i === ai && run ? "red" : on ? "ink" : "soft" }); }
    const COL = ["g0", "g1", "g3"], from = run ? [[ai - 1, aj - 1], [ai - 1, aj], [ai, aj - 1]].slice(0, run.length) : [];
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
      const v = st.known[i][j], here = i === ai && j === aj, k = from.findIndex(([p, q]) => p === i && q === j), on = st.path?.some(([p, q]) => p === i && q === j), edge = st.border && (!i || !j);
      g.box(`c${i},${j}`, X(j), Y(i), cw - 5, rh - 5, { t: v === null ? here && st.goal ? "?" : "" : String(v), size: Math.min(20, rh * .5), bold: here || on, c: here ? "red" : on ? "g2" : k >= 0 ? COL[k] : edge ? !i ? "g3" : "g1" : "line", fill: here || on || k >= 0 || edge && i + j ? "tint" : "pane", on: here || on || k >= 0 && k === st.win });
    }
    from.forEach(([p, q], k) => {
      const dx = X(aj) - X(q), dy = Y(ai) - Y(p), l = dx ? .32 : .37;
      g.line("d" + k, X(q) + dx * l, Y(p) + dy * l, X(aj) - dx * l, Y(ai) - dy * l, { arrow: true, c: COL[k], w: k === st.win ? 4 : 2, layer: 2, dim: k !== st.win });
    });
    if (st.path) for (let k = 0; k + 1 < st.path.length; k++) {
      const [i, j] = st.path[k + 1], [p, q] = st.path[k], dx = X(q) - X(j), dy = Y(p) - Y(i), e = dx ? .32 : .37;
      g.line("p" + k, X(j) + dx * .32, Y(i) + dy * e, X(q) - dx * .32, Y(p) - dy * e, { c: dx && dy ? st.known[i][j] === st.known[p][q] ? "g2" : "g0" : dy ? "g1" : "g3", w: 4, layer: 2, arrow: true });
    }
    const px = side ? x0 + cw * (n + 1) + 60 : (W - pw) / 2, ph = side ? 40 : 27, step = ph + (side ? 12 : 5), py = side ? top + 40 : top + (m + 1) * rh + 38;
    const head = (t) => g.text("ph", px, py - ph / 2 - (side ? 18 : 14), t, { a: "start", size: side ? 16 : 14, c: "ink", bold: true });
    const row = (k, c, words, right, on) => { const y = py + k * step; g.box("o" + k, px + pw / 2, y, pw, ph, { c, fill: on ? "tint" : "pane", on, r: 5 }); g.text("ot" + k, px + 12, y, words, { a: "start", c, bold: true, size: side ? 17 : 15 }); g.text("ov" + k, px + pw - 12, y, right, { a: "end", c: "ink", bold: on, size: side ? 17 : 15 }); };
    if (st.keep) { head(["hai chữ cuối giống nhau", "the last letters match"]); row(0, "g0", [`giữ ${st.keep[0]} (ô chéo)`, `keep ${st.keep[0]} (diag)`], `${st.keep[1]} + 0 = ${st.keep[1]}`, true); }
    else if (run) {
      head(["lần sửa cuối cùng", "the last edit"]);
      const [p, r] = st.pair;
      [[`đổi ${p} → ${r} (ô chéo)`, `replace ${p} → ${r} (diag)`], [`xóa ${p} (ô trên)`, `delete ${p} (up)`], [`chèn ${r} (ô trái)`, `insert ${r} (left)`]].forEach((t, k) => row(k, COL[k], t, `${run[k] - 1} + 1 = ${run[k]}`, k === st.win));
    } else if (st.script?.length) { head([`bắt đầu: ${a || "(rỗng)"}`, `start: ${a || "(empty)"}`]); st.script.forEach((o, k) => row(k, o.c, o.t, o.w || ["(rỗng)", "(empty)"], k === st.script.length - 1)); }
    else if (st.border) { head(["∅ là chuỗi rỗng", "∅ is the empty word"]); row(0, "g3", ["hàng đầu", "first row"], ["chèn từng chữ", "insert each letter"], false); row(1, "g1", ["cột đầu", "first column"], ["xóa từng chữ", "delete each letter"], false); }
    g.text("floor", 0, py + (most - 1) * step + ph / 2 - 8, "");
  },
};
