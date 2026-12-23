const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 745, Prefix and Suffix Search. Each word opens into a grid of all its prefix and suffix pairs, every cell becomes a key of one hash map, and later words overwrite earlier ones. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: { words: ["ape", "apple", "axe", "apt"], queries: [["a", "e"], ["ap", "e"], ["ap", "pt"], ["b", "e"]] } },
    twice: { name: ["Từ lặp lại", "A repeated word"], input: { words: ["abc", "bab", "abc"], queries: [["a", "c"], ["abc", "abc"], ["b", "b"]] } },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), word = (n) => Array.from({ length: n }, () => "abe"[R(3)]).join("");
    const words = Array.from({ length: 3 + R(2) }, () => word(2 + R(3)));
    const queries = Array.from({ length: 3 }, () => { const w = words[R(words.length)]; return R(4) ? [w.slice(0, 1 + R(2)), w.slice(-1 - R(2))] : [word(1 + R(2)), word(1)]; });
    return { words, queries };
  },
  input: ([, args]) => ({ words: args[0][0], queries: args.slice(1) }),
  expected: (c) => c.output.slice(1),
  code: [
    "def __init__(self, words):",
    "    self.index = {}",
    "    for i, w in enumerate(words):",
    ["        for p in range(len(w) + 1):         # mọi tiền tố", "        for p in range(len(w) + 1):         # every prefix"],
    ["            for s in range(len(w) + 1):     # mọi hậu tố", "            for s in range(len(w) + 1):     # every suffix"],
    '                key = w[:p] + "#" + w[s:]',
    ["                self.index[key] = i         # từ sau ghi đè từ trước", "                self.index[key] = i         # a later word overwrites"],
    "def f(self, pref, suff):",
    '    return self.index.get(pref + "#" + suff, -1)',
  ],

  record({ words, queries }) {
    const steps = [], index = new Map(), Q = queries.length, N = words.length, keys = [...new Set(queries.map(([a, b]) => a + "#" + b))];
    const watch = () => keys.map((k) => index.has(k) ? index.get(k) : null);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, now: watch(), ...extra });
    const brute = ([a, b]) => { let r = -1; words.forEach((w, i) => { if (w.startsWith(a) && w.endsWith(b)) r = i; }); return r; };
    const [pa, su] = queries[0], first = brute(queries[0]), list = (x) => x.length ? x.join(", ") : null;
    const hits = words.flatMap((w, i) => w.startsWith(pa) && w.endsWith(su) ? [i] : []), heads = words.flatMap((w, i) => w.startsWith(pa) ? [i] : []), tails = words.flatMap((w, i) => w.endsWith(su) ? [i] : []);

    push(0, ["Tìm từ theo đầu và đuôi", "Find a word by both ends"], [`Có ${N} từ, đánh số từ 0. Hỏi f(đầu, đuôi): từ nào <b>bắt đầu</b> bằng phần đầu và <b>kết thúc</b> bằng phần đuôi?`, `There ${N === 1 ? "is 1 word" : `are ${N} words`}, numbered from 0. A query f(prefix, suffix) asks: which word <b>starts</b> with the prefix and <b>ends</b> with the suffix?`]);
    push(0, [`Ví dụ: f("${pa}", "${su}")`, `Example: f("${pa}", "${su}")`], hits.length > 1 ? [`Các từ số ${list(hits)} đều hợp. Lấy số <b>lớn nhất</b>: ${first}.`, `Words ${list(hits)} all fit. Take the <b>largest</b> number: ${first}.`] : hits.length ? [`Chỉ có từ số ${first} hợp. Nếu nhiều từ hợp thì lấy số <b>lớn nhất</b>.`, `Only word ${first} fits. If several fit, take the <b>largest</b> number.`] : [`Không từ nào hợp cả hai đầu, nên trả về <b>-1</b>. Nếu nhiều từ hợp thì lấy số lớn nhất.`, `No word fits at both ends, so return <b>-1</b>. If several fit, take the largest number.`], { ask: [pa, su], best: first });

    push(1, ["Mỗi lần hỏi lại dò hết từ?", "Scan every word per query?"], [`Ở đây là ${N} từ × ${Q} câu hỏi = <b>${N * Q}</b> lượt so. Với 10 000 từ và 10 000 câu hỏi là <b>100 triệu</b> lượt, mỗi lượt lại so nhiều chữ.`, `Here that is ${N} word${N === 1 ? "" : "s"} × ${Q} quer${Q === 1 ? "y" : "ies"} = <b>${N * Q}</b> check${N * Q === 1 ? "" : "s"}. With 10,000 words and 10,000 queries it is <b>100 million</b>, each comparing several letters.`], { ask: [pa, su] });
    push(1, ["Tách riêng đầu và đuôi?", "Look up the ends separately?"], [`Hợp đầu "${pa}": ${list(heads) || "không có"}. Hợp đuôi "${su}": ${list(tails) || "không có"}. Vẫn phải <b>tìm phần chung</b> của hai danh sách, mà chúng có thể rất dài.`, `Prefix "${pa}" fits: ${list(heads) || "none"}. Suffix "${su}" fits: ${list(tails) || "none"}. We still have to <b>intersect</b> two lists, and they can be very long.`], { ask: [pa, su], split: true });

    const w0 = words[0], L0 = w0.length + 1;
    push(2, ["Từ ngắn thì ít cặp đầu, đuôi", "Short words have few pairs"], [`Từ dài nhất chỉ 7 chữ: tối đa 8 đầu × 8 đuôi = <b>64 cặp</b>, kể cả rỗng. Vậy hãy ghi sẵn <b>mọi cặp</b> vào một bảng băm.`, `A word has at most 7 letters: 8 prefixes × 8 suffixes = <b>64 pairs</b>, empty ones included. So store <b>every pair</b> in one hash map beforehand.`], { word: 0, lines: [0, 1] });
    push(2, ["Mỗi ô của lưới là một khóa", "Every grid cell is one key"], [`Hàng là phần đầu của "${w0}", cột là phần đuôi. Ô được tô có khóa <b>${w0[0]}#${w0.at(-1)}</b>. Dấu # giữ ranh giới: thiếu nó, "ab" + "c" và "a" + "bc" sẽ trùng nhau.`, `Rows are the prefixes of "${w0}", columns are its suffixes. The marked cell has the key <b>${w0[0]}#${w0.at(-1)}</b>. The # keeps the border: without it, "ab" + "c" and "a" + "bc" would clash.`], { word: 0, cell: [1, w0.length - 1], calc: [{ t: `"${w0[0]}" + "#" + "${w0.at(-1)}" = <strong>${w0[0]}#${w0.at(-1)}</strong>`, c: "g3" }], lines: [3, 4, 5] });
    words.forEach((w, i) => {
      const L = w.length + 1, over = {}, before = watch();
      for (let p = 0; p < L; p++) for (let s = 0; s < L; s++) {
        const k = w.slice(0, p) + "#" + w.slice(s);
        if (index.has(k)) over[p + "," + s] = index.get(k);
        index.set(k, i);
      }
      const n = Object.keys(over).length, hit = keys.filter((k, x) => watch()[x] === i).length;
      if (i && N <= 6) steps.push({ part: 2, title: [`Từ ${i}: ${w}`, `Word ${i}: ${w}`], text: [`${w.length} chữ cho lưới ${L} × ${L}. Có <b>${n}</b> khóa đã xuất hiện ở từ trước (viền nét đứt, kèm số cũ).`, `${w.length} letters give a ${L} × ${L} grid. <b>${n}</b> key${n === 1 ? " was" : "s were"} already stored by an earlier word (dashed, with the old number).`], now: before, word: i, over, lines: [2, 3, 4, 5] });
      push(2, i ? [`Ghi số ${i} vào mọi ô`, `Write ${i} in every cell`] : [`Ghi ${L * L} khóa của ${w}`, `Store the ${L * L} keys of ${w}`], i ? [n ? `Khóa cũ bị <b>ghi đè</b>. Từ đến sau có số lớn hơn, nên giá trị còn lại luôn là số lớn nhất.` : "Không khóa nào trùng, tất cả là khóa mới.", n ? `Old keys are <b>overwritten</b>. A later word has a larger number, so what remains is always the largest.` : "No key was there before, so all of them are new."] : [`Cả ${L * L} ô nhận giá trị 0, là số của từ này. Bảng bên cạnh theo dõi ${keys.length === 1 ? "khóa" : `${keys.length} khóa`} sẽ được hỏi.`, `All ${L * L} cells get the value 0, the number of this word. The table beside it follows the ${keys.length === 1 ? "key" : `${keys.length} keys`} that will be asked.`], { word: i, full: i, over, was: before, calc: [{ t: [`Tổng số khóa: <strong>${index.size}</strong>`, `Keys in total: <strong>${index.size}</strong>`], c: "g3" }, ...(hit ? [{ t: [`Khóa sẽ hỏi mang số ${i}: <strong>${hit}</strong>`, `Asked keys holding ${i}: <strong>${hit}</strong>`], c: "g2" }] : [])], lines: [6] });
    });
    const answer = queries.map(([a, b], q) => {
      const k = a + "#" + b, r = index.has(k) ? index.get(k) : -1;
      if (r !== brute([a, b])) throw new Error("the map differs from a full scan");
      if (q < 8) push(2, [`f("${a}", "${b}") = ${r}`, `f("${a}", "${b}") = ${r}`], r < 0 ? [`Ghép khóa <b>${k}</b> rồi tra bảng: không có. Vậy không từ nào hợp, trả về <b>-1</b>.`, `Build the key <b>${k}</b> and look it up: it is not there. So no word fits, return <b>-1</b>.`] : [`Ghép khóa <b>${k}</b> rồi tra bảng <b>một lần</b>: được ${r}, là từ "${words[r]}". Đúng ô hàng "${a}", cột "${b}" của từ đó.`, `Build the key <b>${k}</b> and look it up <b>once</b>: it holds ${r}, the word "${words[r]}". It is row "${a}", column "${b}" of that word.`], { word: r < 0 ? undefined : r, full: r < 0 ? undefined : r, cell: r < 0 ? undefined : [a.length, words[r].length - b.length], ask: [a, b], best: r, key: k, lines: [7, 8] });
      return r;
    });
    const last = { end: true };
    push(3, ["Kết quả", "Result"], [`${Q === 1 ? "Câu hỏi" : `${Q} câu hỏi`} được trả lời bằng ${Q} lần tra bảng, không phải dò lại từ nào.`, `${Q === 1 ? "The query was" : `The ${Q} queries were`} answered with ${Q} lookup${Q === 1 ? "" : "s"}, without scanning any word again.`], last);
    push(3, ["Chi phí", "Cost"], ["N từ, mỗi từ dài tối đa L: dựng bảng tốn <b>O(N · L³)</b> thời gian và bộ nhớ, vì có L² khóa, mỗi khóa dài cỡ L. Mỗi câu hỏi chỉ tốn <b>O(L)</b>.", "N words of length up to L: building takes <b>O(N · L³)</b> time and memory, as there are L² keys of length about L. Each query takes only <b>O(L)</b>."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một giới hạn rất nhỏ (ở đây là 7 chữ), hãy thử <b>tính sẵn mọi câu hỏi có thể</b>. Ghi theo thứ tự thì số lớn nhất tự ở lại.", "When one limit is tiny (7 letters here), try to <b>precompute every possible question</b>. Writing in order makes the largest number stay by itself."], last);
    return { answer, steps, words, queries, keys, most: Math.max(...words.map((w) => w.length)) };
  },

  draw(st, g, { words, keys, queries, answer, most }) {
    const { W } = g, side = W > 640, big = W > 900, z = big ? 1.25 : 1, tile = 25 * z, row = 39 * z, N = words.length;
    const listW = 24 + most * tile, cw = side ? Math.min(52 * z, (W - listW - 190 * z - 100) / (most + 1)) : Math.min(50, (W - 58) / (most + 1)), ch = 30 * z, gridW = 54 + (most + 1) * cw, tabW = 176 * z;
    const space = side ? (W - listW - gridW - tabW) / 4 : (W - listW - tabW) / 3;
    const xl = space, xg = side ? xl + listW + space : (W - gridW) / 2, xt = side ? xg + gridW + space : xl + listW + space, y0 = 46;

    g.text("wh", xl + 24 + most * tile / 2, 12, ["Các từ", "Words"], { bold: true, c: "ink" });
    words.forEach((w, i) => {
      const y = y0 + i * row, a = st.ask, ok = a && w.startsWith(a[0]), end = a && w.endsWith(a[1]), act = st.word === i, fits = ok && end;
      const off = a ? st.split ? !ok && !end : !fits : st.word !== undefined && !act;
      g.text("wi" + i, xl + 8, y, String(i), { c: act || st.best === i ? "red" : "soft", bold: act || st.best === i });
      [...w].forEach((c, k) => g.box(`w${i}_${k}`, xl + 24 + (k + .5) * tile, y, tile - 3, tile - 1, { t: c, size: 16 * z, c: st.best === i ? "g2" : "line", fill: st.best === i ? "tint" : "pane", on: st.best === i, dim: off ? .45 : 0, r: 4 }));
      if (ok) g.line("wp" + i, xl + 25, y - tile / 2 - 2, xl + 23 + a[0].length * tile, y - tile / 2 - 2, { c: "g0", w: 4 });
      if (end) g.line("ws" + i, xl + 25 + (w.length - a[1].length) * tile, y + tile / 2 + 2, xl + 23 + w.length * tile, y + tile / 2 + 2, { c: "g1", w: 4 });
    });
    // The keys that will be asked, with their value so far.
    g.text("th", xt + tabW / 2, 12, st.end ? ["Câu trả lời", "Answers"] : st.part < 2 ? ["Câu hỏi", "Queries"] : ["Khóa sẽ hỏi", "Keys to be asked"], { bold: true, c: "ink" });
    keys.forEach((k, i) => {
      const y = y0 + i * row, v = st.now[i], old = st.was?.[i], changed = st.was && old !== v, hit = st.key === k, r = st.end ? answer[queries.findIndex(([a, b]) => a + "#" + b === k)] : v;
      g.box("k" + i, xt + 46 * z, y, 92 * z, 28 * z, { t: st.part < 2 ? k.replace("#", " … ") : k, size: 15 * z, c: hit ? "red" : "line", on: hit });
      g.text("ka" + i, xt + 103 * z, y, "→", { size: 15 * z });
      g.box("kv" + i, xt + 132 * z, y, 36 * z, 28 * z, { t: st.part < 2 ? "?" : r === null ? hit ? "-1" : "–" : String(r), size: 16 * z, c: changed ? "g3" : hit || st.end ? "g2" : "line", fill: changed || hit || st.end ? "tint" : "pane", on: changed || hit, bold: changed || hit });
      if (changed && old !== null) { g.text("ko" + i, xt + 163 * z, y, String(old), { size: 14 * z }); g.line("kx" + i, xt + 157 * z, y + 7, xt + 169 * z, y - 7, { c: "red", layer: 2 }); }
    });
    if (st.ask && (side || st.word === undefined)) { g.text("lp", xl, y0 + N * row - 4, ["vạch trên: đúng đầu", "bar above: prefix fits"], { c: "g0", size: 14, a: "start" }); g.text("ls", side ? xl : W - 4, y0 + N * row - 4 + (side ? 22 : 0), ["vạch dưới: đúng đuôi", "bar below: suffix fits"], { c: "g1", size: 14, a: side ? "start" : "end" }); }

    const yg = side ? 46 : y0 + Math.max(N, keys.length) * row + 22;
    if (st.word !== undefined) {
      const w = words[st.word], L = w.length + 1, x0 = xg + 54 + (most + 1 - L) * cw / 2 - (side ? 0 : 8);
      g.text("gt", side ? x0 + L * cw / 2 : W / 2, yg - 34 + (side ? 0 : 8), [`Lưới của ${w}: hàng = đầu, cột = đuôi`, `Grid of ${w}: row = prefix, column = suffix`], { size: 14, c: "ink", bold: true });
      for (let p = 0; p < L; p++) {
        const hr = st.cell?.[0] === p, hc = st.cell?.[1] === p;
        g.text("gr" + p, x0 - 6, yg + 14 + (p + .5) * ch, p ? w.slice(0, p) : ["rỗng", "empty"], { c: p ? "g0" : "soft", size: 14 * (p ? z : 1), a: "end", bold: hr });
        g.text("gc" + p, x0 + (p + .5) * cw, yg, p < L - 1 ? w.slice(p) : ["rỗng", "empty"], { c: p < L - 1 ? "g1" : "soft", size: Math.min(14 * (p < L - 1 ? z : 1), 14 * z), bold: hc });
        for (let s = 0; s < L; s++) {
          const old = st.over?.[p + "," + s], on = hr && st.cell[1] === s, line = st.cell && (hr || st.cell[1] === s), full = st.full !== undefined;
          g.box(`g${p}_${s}`, x0 + (s + .5) * cw, yg + 14 + (p + .5) * ch, cw - 4, ch - 4, { t: full ? String(st.full) : old !== undefined ? String(old) : "", size: 16 * z, c: on ? full ? "g2" : "g3" : old !== undefined ? "g3" : "line", fill: on || full && old !== undefined ? "tint" : "pane", on, dash: old !== undefined && !full, bold: on, dim: st.cell && !line ? .5 : 0 });
        }
      }
    }
    g.text("floor", 0, yg + 6 + (most + 1) * ch, "");
  },
};
