const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 943, Find the Shortest Superstring. Three words are glued in the order that hides the most letters, found with a table over sets of words and the last word used. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a bitmask dynamic-programming visualizer.",
  samples: {
    main: { name: ["Tham lam thì thua", "Greedy loses"], input: [["anant", "manan", "nana"]] },
    inside: { name: ["Từ nằm trong từ", "A word inside another"], input: [["bacnam", "nam", "ambac"]] },
    none: { name: ["Không gối nhau", "No overlap"], input: [["mot", "hai", "ba"]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), words = new Set();
    const base = Array.from({ length: 8 }, () => "anb"[R(3)]).join("");
    while (words.size < 3) { const k = 3 + R(3), i = R(9 - k); words.add(R(6) ? base.slice(i, i + k) : Array.from({ length: k }, () => "anb"[R(3)]).join("")); }
    return [[...words]];
  },
  // Any shortest string is accepted, so record() checks the length against every order.
  expected: (c) => typeof c.output === "string" ? c.output : undefined,
  raw: (x) => x,
  code: [
    ["words = [w not inside another word]    # bỏ từ nằm trong", "words = [w not inside another word]"],
    ["ov[a][b] = end of a that starts b      # số chữ gối nhau", "ov[a][b] = end of a that starts b      # letters shared"],
    ["dp[{a}][a] = 0                         # mới có một từ", "dp[{a}][a] = 0                         # one word only"],
    ["for S in sets, small to large:", "for S in sets, small to large:"],
    "    for a in S, b not in S:",
    "        dp[S + b][b] = max(dp[S][a] + ov[a][b])",
    ["last = best end in dp[all]             # rồi lần ngược lại", "last = best end in dp[all]             # then walk back"],
    ["glue words in that order, minus overlaps", "glue words in that order, minus overlaps"],
  ],

  record([input]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), L = (i) => String.fromCharCode(65 + i);
    const kept = input.map((_, i) => i).filter((i) => !input.some((v, j) => j !== i && v.includes(input[i]) && (input[i] !== v || j < i)));
    const words = kept.map((i) => input[i]), n = words.length, full = (1 << n) - 1, name = (i) => L(kept[i]);
    const overlap = (a, b) => { for (let k = Math.min(a.length, b.length) - 1; k > 0; k--) if (a.endsWith(b.slice(0, k))) return k; return 0; };
    const ov = words.map((a) => words.map((b) => overlap(a, b))), dp = Array.from({ length: full + 1 }, () => Array(n).fill(-1)), par = dp.map((r) => [...r]);
    for (let i = 0; i < n; i++) dp[1 << i][i] = 0;
    for (let S = 1; S <= full; S++) for (let i = 0; i < n; i++) if (dp[S][i] >= 0) for (let j = 0; j < n; j++) if (!(S >> j & 1)) { const T = S | 1 << j, v = dp[S][i] + ov[i][j]; if (v > dp[T][j]) { dp[T][j] = v; par[T][j] = i; } }
    const best = Math.max(...dp[full]), order = [], path = [];
    for (let i = dp[full].indexOf(best), S = full; i !== -1;) { order.unshift(i); path.unshift([S, i]); const p = par[S][i]; S ^= 1 << i; i = p; }
    // glue(order) lays the words out with their offsets.
    const glue = (ord) => { let text = "", at = []; ord.forEach((w, k) => { const o = k ? ov[ord[k - 1]][w] : 0; at.push([w, text.length - o]); text += words[w].slice(o); }); return { text, at }; };
    const sol = glue(order), answer = sol.text, sum = words.reduce((s, w) => s + w.length, 0);
    const perms = (a) => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r]));
    if (n <= 6) { const all = perms(words.map((_, i) => i)).map((o) => glue(o).text.length); if (Math.min(...all) !== answer.length || input.some((w) => !answer.includes(w))) throw new Error("brute force disagrees"); }
    // Greedy: keep merging the two pieces that overlap the most.
    let parts = words.map((w, i) => ({ s: w, o: [i] })), firstPair = null;
    while (parts.length > 1) {
      let b = null;
      parts.forEach((x, i) => parts.forEach((y, j) => { const k = i !== j ? ov[x.o.at(-1)][y.o[0]] : -1; if (k > (b?.k ?? -1)) b = { k, i, j }; }));
      firstPair = firstPair || [parts[b.i].o[0], parts[b.j].o[0], b.k];
      const x = parts[b.i], y = parts[b.j]; parts = parts.filter((p) => p !== x && p !== y).concat({ s: "", o: [...x.o, ...y.o] });
    }
    const greedy = glue(parts[0].o), asis = glue(words.map((_, i) => i)), all = input.map((w, i) => `${L(i)} = "${w}"`).join(", ");
    const gone = input.map((_, i) => i).filter((i) => !kept.includes(i)), P = (c, w) => `${c} ${w}${c === 1 ? "" : "s"}`;
    const plain = { text: input.join(""), at: input.reduce((r, w, i) => { r.push([i, r.length ? r.at(-1)[1] + input[i - 1].length : 0]); return r; }, []), raw: true };

    push(0, ["Vài từ cần chứa", "Some words to contain"], [`Hãy viết một chuỗi <b>chứa đủ mọi từ</b>, mỗi từ nằm liền một mạch: ${all}.`, `Write one string that <b>contains every word</b>, each in one unbroken piece: ${all}.`], { shown: plain });
    push(0, ["Càng ngắn càng tốt", "As short as possible"], asis.text.length < plain.text.length ? [`Viết nối đuôi thì dài ${plain.text.length}. Cho các từ <b>gối lên nhau</b> thì ngắn hơn, như cách này còn ${asis.text.length}.`, `End to end it takes ${plain.text.length} letters. Let the words <b>overlap</b> and it shrinks, here to ${asis.text.length}.`] : [`Viết nối đuôi thì dài ${plain.text.length}. Nếu các từ <b>gối lên nhau</b> được thì chuỗi sẽ ngắn hơn.`, `End to end it takes ${plain.text.length} letters. If words can <b>overlap</b>, the string gets shorter.`], { shown: asis });
    push(1, ["Ghép cặp gối nhiều nhất trước?", "Merge the best pair first?"], greedy.text.length > answer.length ? [`${name(firstPair[0])} và ${name(firstPair[1])} gối nhau ${firstPair[2]} chữ, nhiều nhất. Ghép chúng trước thì được ${greedy.text.length} chữ, <b>chưa phải ngắn nhất</b>.`, `${name(firstPair[0])} and ${name(firstPair[1])} share ${firstPair[2]} letters, the most of any pair. Merging them first gives ${greedy.text.length} letters, <b>not the shortest</b>.`] : ["Với các từ này thì cách đó may mắn đúng. Nhưng lấy cặp tốt nhất trước có thể <b>phá mất hai chỗ gối khá tốt</b> khác.", "For these words it happens to work. But taking the best pair first can <b>ruin two other good overlaps</b>."], { shown: greedy });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["Với 12 từ có 12!, tức <b>479 triệu</b> thứ tự. Quá nhiều.", "With 12 words there are 12!, or <b>479 million</b> orders. Too many."], { shown: greedy });
    if (gone.length) push(2, ["Bỏ từ nằm trong từ khác", "Drop words inside others"], [`${gone.map((i) => `${L(i)} = "${input[i]}"`).join(", ")} đã nằm trọn trong từ khác, nên <b>tự động có mặt</b>. Chỉ cần xếp ${n} từ còn lại.`, `${gone.map((i) => `${L(i)} = "${input[i]}"`).join(", ")} already sit${gone.length === 1 ? "s" : ""} inside another word, so it <b>comes for free</b>. Only ${P(n, "word")} left to order.`], { gone, lines: [0] });
    const base = { gone };
    push(2, ["Tính số chữ gối nhau", "Measure the overlaps"], n > 1 ? ["Đặt từ ở <b>hàng</b> trước, từ ở <b>cột</b> sau: ô ghi số chữ dùng chung nhiều nhất. Giờ chỉ còn việc chọn thứ tự để tổng này lớn nhất.", "Put the <b>row</b> word first and the <b>column</b> word next: the cell holds the most letters they can share. Now pick the order with the largest total."] : ["Chỉ còn <b>một từ</b>, nên không có gì để gối.", "Only <b>one word</b> is left, so nothing overlaps."], { ...base, ov: true, lines: [1] });
    const vals = {}, put = (S, i) => { vals[S + "_" + i] = dp[S][i]; }, names = (S) => words.map((_, i) => i).filter((i) => S >> i & 1).map(name).join(""), bits = (S) => { let c = 0; for (; S; S &= S - 1) c++; return c; };
    for (let i = 0; i < n; i++) put(1 << i, i);
    push(2, ["Bảng: đã dùng từ nào, từ nào cuối", "Table: words used, and the last"], ["Từ sau chỉ quan tâm <b>từ ngay trước nó</b>. Nên chỉ cần nhớ tập từ đã dùng, từ cuối cùng và số chữ tiết kiệm được. Một từ thì được 0.", "The next word cares only about <b>the one just before it</b>. So remember just the set used, the last word, and the letters saved. One word saves 0."], { ...base, ov: true, vals: { ...vals }, cur: words.map((_, i) => `${1 << i}_${i}`), lines: [2] });
    const from = (S, j) => words.map((_, i) => i).filter((i) => i !== j && S >> i & 1).map((i) => ({ i, a: dp[S ^ 1 << j][i], o: ov[i][j], v: dp[S ^ 1 << j][i] + ov[i][j] }));
    if (n > 4) for (let c = 2; c <= n; c++) push(2, [`Các tập ${c} từ`, `Sets of ${c} words`], [`Thêm một từ vào mỗi tập ${c - 1} từ và giữ cách <b>tiết kiệm nhất</b>.`, `Add one word to every set of ${c - 1} and keep the way that <b>saves the most</b>.`], { ...base, lines: [3, 4, 5] });
    else for (let c = 2; c <= n; c++) for (let S = 1; S <= full; S++) if (bits(S) === c) {
      const ends = words.map((_, i) => i).filter((i) => S >> i & 1);
      if (c === 2) {
        const [a, b] = ends; put(S, a); put(S, b);
        push(2, [`Dùng ${name(a)} và ${name(b)}`, `Using ${name(a)} and ${name(b)}`], [`${name(a)} rồi ${name(b)} tiết kiệm <b>${ov[a][b]}</b> chữ. ${name(b)} rồi ${name(a)} tiết kiệm <b>${ov[b][a]}</b>.`, `${name(a)} then ${name(b)} saves <b>${ov[a][b]}</b>. ${name(b)} then ${name(a)} saves <b>${ov[b][a]}</b>.`], { ...base, ov: true, vals: { ...vals }, cur: [`${S}_${a}`, `${S}_${b}`], src: [`${1 << a}_${a}`, `${1 << b}_${b}`], hot: [[a, b], [b, a]], lines: [3, 4, 5] });
      } else for (const j of ends) {
        put(S, j);
        const opt = from(S, j), win = opt.find((x) => x.v === dp[S][j]), show = (f) => opt.map((x) => f(x)).join(", ");
        push(2, [`Dùng ${names(S)}, cuối là ${name(j)}`, `Using ${names(S)}, ending in ${name(j)}`], [`Từ ngay trước có thể là: ${show((x) => `${name(x.i)} được ${x.a} + ${x.o} = ${x.v}`)}. Giữ <b>${dp[S][j]}</b>.`, `The word before can be: ${show((x) => `${name(x.i)} for ${x.a} + ${x.o} = ${x.v}`)}. Keep <b>${dp[S][j]}</b>.`], { ...base, ov: true, vals: { ...vals }, cur: [`${S}_${j}`], src: opt.map((x) => `${S ^ 1 << j}_${x.i}`), hot: opt.map((x) => [x.i, j]), win: win && `${S ^ 1 << j}_${win.i}`, lines: [3, 4, 5] });
      }
    }
    const ordN = order.map(name).join(" → ");
    if (n > 1) push(2, ["Lần ngược để ra thứ tự", "Walk back to get the order"], [`Ở hàng đủ ${n} từ, lớn nhất là <b>${best}</b>. Lần ngược từng từ cuối thì được thứ tự <b>${ordN}</b>.`, `In the row with all ${n} words the largest is <b>${best}</b>. Tracing each last word back gives the order <b>${ordN}</b>.`], { ...base, ov: true, vals: { ...vals }, path: path.map((p) => p.join("_")), hot: order.slice(1).map((j, k) => [order[k], j]), lines: [6] });
    const end = { gone, shown: sol };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Xếp <b>${ordN}</b>: ${sum} chữ trừ đi ${best} chữ dùng chung còn <b>${answer.length}</b>.`, `In the order <b>${ordN}</b>, ${sum} letters minus ${best} shared leaves <b>${answer.length}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Có 2ⁿ tập, mỗi tập thử n từ cuối và n từ kế: <b>O(2ⁿ · n²)</b>. Với 12 từ là khoảng 590.000 phép, thay vì 479 triệu thứ tự.", "There are 2ⁿ sets, each with n last words and n next ones: <b>O(2ⁿ · n²)</b>. For 12 words that is about 590,000 steps, not 479 million orders."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thứ tự quan trọng mà chỉ có ít món, hãy nhớ <b>tập đã dùng và món cuối</b>. Đó là cách giải của bài toán người giao hàng.", "When order matters and there are few items, remember <b>the set used and the last item</b>. This is how the travelling salesman problem is solved."], end);
    return { answer, steps, input, words, kept, n, full, ov, order: kept.map(name) };
  },

  draw(st, g, { input, words, kept, n, full, ov, order }) {
    const { W } = g, side = W > 640, col = ["g0", "g1", "g3", "g4"], bw = Math.min(W, 640), slot = bw / input.length, x0 = (W - bw) / 2, L = (i) => String.fromCharCode(65 + i);
    input.forEach((w, i) => {
      const out = st.gone?.includes(i), cx = x0 + (i + .5) * slot, k = Math.max(44, w.length * 11 + 16);
      g.text("wl" + i, cx - k / 2 - 6, 18, L(i), { size: 17, bold: true, c: col[i % 4], dim: out && .5 });
      g.box("wb" + i, cx + 6, 18, k, 30, { t: w, size: 17, c: out ? "line" : col[i % 4], fill: out ? "none" : "tint", dash: out, dim: out && .5, r: 6 });
    });
    const top = 56, rows = Array.from({ length: full }, (_, k) => k + 1).sort((a, b) => bit(a) - bit(b) || a - b), mh = n * 28 + 50, dh = full * 27 + 44;
    g.text("floor", 0, top + (n > 4 ? 200 : Math.max(side ? Math.max(mh, dh) : mh + dh, 60 + input.length * 32)), "");
    if (st.shown) {
      const { text, at, raw } = st.shown, u = Math.min(34, (W - 30) / text.length), X = (i) => W / 2 + 10 + (i + .5 - text.length / 2) * u, y = top + 30, who = (w) => raw ? w : kept[w];
      [...text].forEach((c, i) => {
        const k = at.filter(([w, s]) => i >= s && i < s + (raw ? input : words)[w].length).length;
        g.box("s" + i, X(i), y, u - 3, 34, { t: c, size: Math.min(20, u * .72), bold: true, c: k > 1 ? "g2" : "ink", fill: k > 1 ? "tint" : "pane", r: 4 });
      });
      at.forEach(([w, s], k) => {
        const yy = y + 42 + k * 32, word = (raw ? input : words)[w], c = col[who(w) % 4];
        g.text("al" + who(w), X(s) - u / 2 - 10, yy, L(who(w)), { size: 15, bold: true, c });
        [...word].forEach((ch, j) => g.box(`a${who(w)}_${j}`, X(s + j), yy, u - 3, 26, { t: ch, size: Math.min(17, u * .66), c, fill: "tint", r: 4 }));
      });
      g.text("sl", W / 2, y + 42 + at.length * 32 + 4, [`${text.length} chữ`, `${text.length} letters`], { size: 16, bold: true });
      return;
    }
    if (n > 4) return;
    const cw = Math.min(60, (W - 90) / Math.max(n, 3)), half = side ? 230 : W / 2;
    if (st.ov) {
      const mx = half + 24 - n * cw / 2;
      g.text("mt", half, top + 6, ["Số chữ gối: hàng trước, cột sau", "Overlap: row first, column next"], { size: 14, bold: true });
      for (let a = 0; a < n; a++) {
        g.text("mr" + a, mx - 18, top + 48 + a * 28 + 7, order[a], { size: 16, bold: true, c: col[kept[a] % 4] });
        g.text("mc" + a, mx + (a + .5) * cw, top + 30, order[a], { size: 16, bold: true, c: col[kept[a] % 4] });
        for (let b = 0; b < n; b++) { const hot = st.hot?.some((h) => h[0] === a && h[1] === b); g.box(`m${a}_${b}`, mx + (b + .5) * cw, top + 55 + a * 28, cw - 4, 25, { t: a === b ? "" : String(ov[a][b]), size: 16, bold: hot || ov[a][b] > 0, c: a === b ? "line" : hot ? "g1" : "line", fill: a === b ? "none" : hot ? "tint" : "pane", on: hot, dash: a === b, r: 5 }); }
      }
    }
    if (st.vals) {
      const ty = side ? top : top + mh, hx = side ? W - 250 : W / 2, mx = hx + 32 - n * cw / 2;
      g.text("dt", hx, ty + 6, ["Tiết kiệm nhiều nhất, theo từ cuối", "Most letters saved, by last word"], { size: 14, bold: true });
      for (let a = 0; a < n; a++) g.text("dc" + a, mx + (a + .5) * cw, ty + 27, order[a], { size: 16, bold: true, c: col[kept[a] % 4] });
      rows.forEach((S, r) => {
        const y = ty + 54 + r * 27;
        g.text("dr" + S, mx - 12, y, order.filter((_, i) => S >> i & 1).join(" "), { size: 15, bold: true, a: "end" });
        for (let i = 0; i < n; i++) if (S >> i & 1) {
          const k = `${S}_${i}`, v = st.vals[k], cur = st.cur?.includes(k) || st.path?.includes(k), src = st.src?.includes(k);
          g.box("d" + k, mx + (i + .5) * cw, y, cw - 4, 24, { t: v === undefined ? "" : String(v), size: 16, bold: cur || src, c: cur ? "g2" : src ? "g1" : "line", fill: v === undefined ? "none" : cur || src ? "tint" : "pane", on: cur || st.win === k, dash: v === undefined, r: 5 });
        }
      });
    }
  },
};

function bit(s) {
  let c = 0;
  for (; s; s &= s - 1) c++;
  return c;
}
