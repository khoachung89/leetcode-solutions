const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 336, Palindrome Pairs. Each word is cut in two; when one half is a palindrome, the mirror of the other half is looked up in a table of reversed words and slides into place. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["abcd", "dcba", "lls", "s", "sssll"]] },
    empty: { name: ["Có từ rỗng", "With an empty word"], input: [["a", "", "aba", "ab"]] },
    none: { name: ["Không có cặp nào", "No pairs"], input: [["ab", "cd", "efe"]] },
  },
  random() {
    const words = new Set();
    while (words.size < 4) words.add(Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => "abc"[Math.floor(Math.random() * 2.4)]).join(""));
    return [[...words]];
  },
  code: [
    "index = {w[::-1]: i for i, w in enumerate(words)}",
    "for i, w in enumerate(words):",
    "    for cut in range(len(w) + 1):",
    "        prefix, suffix = w[:cut], w[cut:]",
    "        if is_pal(prefix):",
    ["            j = index.get(suffix)        # từ kia đứng bên trái", "            j = index.get(suffix)        # partner goes on the left"],
    "            if j is not None and j != i:",
    "                res.append([j, i])",
    "        if cut < len(w) and is_pal(suffix):",
    ["            j = index.get(prefix)        # từ kia đứng bên phải", "            j = index.get(prefix)        # partner goes on the right"],
    "            if j is not None and j != i:",
    "                res.append([i, j])",
    "return res",
  ],

  record([words]) {
    const n = words.length, steps = [], flip = (s) => [...s].reverse().join(""), pal = (s) => s === flip(s), res = [];
    const q = (s) => [0, 1].map((l) => s ? `<b>${s}</b>` : `<b>${["chuỗi rỗng", "the empty string"][l]}</b>`), many = (k, one, more) => `${k} ${k === 1 ? one : more}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: res.map((x) => [...x]), ...extra });
    const all = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && pal(words[i] + words[j])) all.push([i, j]);
    const show = all.find(([i, j]) => words[i] && words[j] && words[i].length !== words[j].length) || all[0];

    push(0, ["Ghép hai từ thành palindrome", "Join two words into a palindrome"], [`Có ${n} từ. Tìm mọi cặp [i, j] sao cho từ i <b>viết liền</b> từ j đọc xuôi hay ngược đều giống nhau.`, `There ${n === 1 ? "is 1 word" : `are ${n} words`}. Find every pair [i, j] where word i <b>followed by</b> word j reads the same both ways.`], { plainRow: true });
    if (show) push(0, [`Ví dụ: cặp [${show}]`.replace(",", ", "), `For example: pair [${show}]`.replace(",", ", ")], [`Từ ${show[0]} rồi từ ${show[1]} cho <b>${words[show[0]] + words[show[1]]}</b>. Mỗi vòng cung nối hai chữ soi gương nhau, và chúng đều giống nhau.`, `Word ${show[0]} then word ${show[1]} gives <b>${words[show[0]] + words[show[1]]}</b>. Each arc ties two mirrored letters, and they are all equal.`], { plainRow: true, join: show });
    else push(0, ["Ở đây không có cặp nào", "Here there are none"], ["Ghép kiểu gì cũng không ra palindrome, nên đáp án là danh sách rỗng. Ta vẫn phải <b>chứng minh</b> điều đó.", "No way of joining gives a palindrome, so the answer is an empty list. We still have to <b>make sure</b> of that."], { plainRow: true });

    let bad = null;
    for (let i = 0; i < n && !bad; i++) for (let j = 0; j < n && !bad; j++) if (i !== j && !pal(words[i] + words[j])) bad = [i, j];
    const total = n * (n - 1);
    push(1, ["Ghép thử mọi cặp thì quá chậm", "Trying every pair is too slow"], [`Ở đây có ${total} cặp có thứ tự${bad ? `; cặp [${bad.join(", ")}] hỏng ngay ở vòng cung đỏ` : ""}. Với 5000 từ là <b>gần 25 triệu cặp</b>, mỗi cặp lại phải dò từng chữ.`, `Here there ${total === 1 ? "is 1 ordered pair" : `are ${total} ordered pairs`}${bad ? `; pair [${bad.join(", ")}] fails at the red arc` : ""}. With 5000 words that is <b>almost 25 million pairs</b>, each checked letter by letter.`], { plainRow: true, join: bad });
    push(1, ["Chỉ tìm từ viết ngược thì sót", "Looking only for the reversed word misses some"], ["Ví dụ <b>lls</b> viết ngược là sll. Nhưng <b>s + lls = slls</b> cũng là palindrome, dù hai từ dài ngắn khác nhau.", "Take <b>lls</b>, reversed it is sll. But <b>s + lls = slls</b> is a palindrome too, though the words differ in length."], { toy: { left: "s", w: "lls" } });

    push(2, ["Cắt từ dài thành hai nửa", "Cut the longer word in two"], ["Trong slls, từ <b>lls</b> gồm hai nửa: <b>s</b> ở cuối là bóng gương của từ kia, còn <b>ll</b> ở giữa phải tự nó là palindrome.", "In slls, the word <b>lls</b> has two halves: the final <b>s</b> mirrors the other word, and the <b>ll</b> in the middle must be a palindrome by itself."], { toy: { left: "s", w: "lls", cut: 2, mid: "prefix" } });
    push(2, ["Từ kia có thể đứng bên phải", "The partner may also go on the right"], ["Lật ngược lại: với <b>sll</b>, nửa sau ll là palindrome, nên từ kia (s) đứng <b>bên phải</b>. Vậy mỗi nhát cắt có hai khả năng.", "The other way round: in <b>sll</b> the second half ll is a palindrome, so the partner (s) goes on the <b>right</b>. Each cut gives two chances."], { toy: { right: "s", w: "sll", cut: 1, mid: "suffix" } });
    push(2, ["Lập bảng các từ viết ngược", "Build a table of reversed words"], ["Ghi mỗi từ <b>viết ngược</b> kèm số thứ tự. Muốn hỏi “có từ nào là bóng gương của nửa này?”, chỉ cần <b>tra đúng nửa đó</b> trong bảng.", "Store each word <b>reversed</b>, with its index. To ask “is some word the mirror of this half?”, just <b>look that half up</b> in the table."], { lines: [0], glow: true });

    const index = new Map(words.map((w, i) => [flip(w), i]));
    words.forEach((w, i) => {
      let skipped = [];
      for (let cut = 0; cut <= w.length; cut++) {
        const prefix = w.slice(0, cut), suffix = w.slice(cut), looks = [];
        if (pal(prefix)) looks.push(["prefix", suffix]);
        if (cut < w.length && pal(suffix)) looks.push(["suffix", prefix]);
        if (!looks.length) { skipped.push(cut); continue; }
        for (const [mid, half] of looks) {
          const j = index.get(half), found = j !== undefined && j !== i, left = mid === "prefix", middle = left ? prefix : suffix, H = q(half), need = flip(half);
          if (found) res.push(left ? [j, i] : [i, j]);
          const joined = left ? need + w : w + need;
          const intro = skipped.length ? [`Bỏ qua nhát cắt ${skipped.join(", ")}: không nửa nào tra được. `, `Skip cut${skipped.length > 1 ? "s" : ""} ${skipped.join(", ")}: neither half allows a look-up. `] : ["", ""];
          skipped = [];
          const halfName = left ? ["Nửa đầu", "The first half"] : ["Nửa sau", "The second half"], why = middle ? [`${halfName[0]} ${q(middle)[0]} là palindrome. `, `${halfName[1]} ${q(middle)[1]} is a palindrome. `] : [`${halfName[0]} rỗng, coi như palindrome. `, `${halfName[1]} is empty, which counts as a palindrome. `];
          const same = found && need.length === w.length;
          const outcome = found
            ? [`Tra ${H[0]}: thấy từ ${j}. Ghép được <b>${joined}</b>.${same ? (j > i ? " Chiều ngược lại sẽ gặp khi tới từ kia." : " Chiều ngược lại đã gặp ở từ kia rồi.") : ""}`, `Look up ${H[1]}: word ${j} is there. Together: <b>${joined}</b>.${same ? (j > i ? " The other order turns up at that word's turn." : " The other order already turned up at that word.") : ""}`]
            : j === i ? [`Tra ${H[0]}: chỉ thấy <b>chính nó</b>, mà một từ không được ghép với chính mình.`, `Look up ${H[1]}: it finds only <b>itself</b>, and a word cannot pair with itself.`]
            : [`Tra ${H[0]}: không có trong bảng, nên không có cặp.`, `Look up ${H[1]}: not in the table, so no pair.`];
          const title = found ? [`Được cặp [${left ? j : i}, ${left ? i : j}]`, `Found pair [${left ? j : i}, ${left ? i : j}]`] : [`Từ ${i} (${w || "rỗng"}), cắt ở ${cut}: không có`, `Word ${i} (${w || "empty"}), cut at ${cut}: nothing`];
          push(2, title, [0, 1].map((l) => intro[l] + why[l] + outcome[l]), { at: i, cut, mid, half, need, j: found || j === i ? j : undefined, found, lines: left ? (found ? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4, 5, 6]) : (found ? [3, 8, 9, 10, 11] : [3, 8, 9, 10]) });
        }
      }
    });
    const norm = (x) => x.map((v) => v.join()).sort().join(" ");
    if (norm(res) !== norm(all)) throw new Error("recorded run differs from trying every pair");
    push(3, res.length ? [`Xong: ${res.length} cặp`, `Done: ${many(res.length, "pair", "pairs")}`] : ["Xong: không có cặp nào", "Done: no pairs"], res.length ? ["Mỗi cặp được tìm thấy <b>đúng một lần</b>. Thứ tự các cặp không quan trọng.", "Each pair was found <b>exactly once</b>. The order of the pairs does not matter."] : ["Đã xét mọi nhát cắt của mọi từ mà không tra được từ nào phù hợp.", "Every cut of every word was tried, and no look-up found a partner."], { lines: [12], plainRow: true, end: true });
    push(3, ["Chi phí", "Cost"], ["n từ, mỗi từ dài tối đa k: có k + 1 nhát cắt, mỗi nhát tốn O(k). Tổng thời gian <b>O(n·k²)</b>, bộ nhớ O(n·k) cho bảng.", "n words of length up to k: k + 1 cuts each, O(k) per cut. In total <b>O(n·k²)</b> time, and O(n·k) memory for the table."], { plainRow: true, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay vì thử mọi cặp, hãy hỏi: “<b>với phần này, tôi cần người bạn trông như thế nào?</b>” rồi tra bảng băm.", "Instead of trying every pair, ask “<b>given this piece, what must its partner look like?</b>” and look it up in a hash table."], { plainRow: true, end: true });
    return { words, answer: res, steps };
  },

  draw(st, g, { words }) {
    const { W } = g, n = words.length, side = W >= 640, flip = (s) => [...s].reverse().join(""), long = Math.max(3, ...words.map((w) => w.length));
    // The table: the words, and under each the same word reversed.
    const lab = side ? 96 : 66, slot = Math.min(130, (W - lab) / n), tx = (W - lab - slot * n) / 2, dx = (i) => tx + lab + (i + .5) * slot, blank = ["(rỗng)", "(empty)"];
    g.text("lw", tx + lab - 10, 34, ["từ", "word"], { a: "end", size: 14 });
    if (!st.plainRow && !st.toy) g.text("lr", tx + lab - 10, 64, ["đảo ngược", "reversed"], { a: "end", size: side ? 14 : 13 });
    words.forEach((w, i) => {
      const cur = st.at === i, hit = st.j === i, size = side ? 18 : 15;
      g.text("ix" + i, dx(i), 13, i, { size: 13, c: cur ? "red" : "soft", bold: cur });
      g.text("w" + i, dx(i), 34, w || blank, { size: w ? size : 13, c: cur ? "red" : "ink", bold: cur, dim: st.toy && .5 });
      if (!st.plainRow && !st.toy) g.box("r" + i, dx(i), 64, slot - 6, 28, { t: flip(w) || blank, size: w ? size : 13, c: hit ? "g0" : st.glow ? "g0" : "line", fill: hit ? "tint" : "pane", on: hit });
    });

    // The joined word: partner, cut word, partner.
    const y = side ? 196 : 180, toy = st.toy;
    let left = "", right = "", w = null, cut = 0, ghost = false, id = "", from = null, mid = null, broken = false;
    if (toy) { left = toy.left || ""; right = toy.right || ""; w = toy.w; cut = toy.cut ?? -1; mid = toy.mid; id = "toy" + w; }
    else if (st.join) { left = words[st.join[0]]; w = words[st.join[1]]; cut = -1; id = "j" + st.join; from = st.join; broken = true; }
    else if (st.at !== undefined) { w = words[st.at]; cut = st.cut; mid = st.mid; id = "c" + st.at; ghost = !st.found; if (mid === "prefix") left = st.need; else right = st.need; }
    if (w !== null) {
      const text = left + w + right, L = text.length, slots = Math.max(L, 2 * long) + 1.2, c = Math.min(side ? 54 : 40, (W - 6) / slots), gap = c * .5, bars = (cut >= 0 ? 1 : 0);
      const splitAt = left.length + cut, seam = left ? left.length : L - right.length, x0 = W / 2 - (L * c + bars * gap) / 2, X = (k) => x0 + (k + .5) * c + (bars && k >= splitAt ? gap : 0);
      const miss = [...text].findIndex((ch, k) => ch !== text[L - 1 - k]);
      [...text].forEach((ch, k) => {
        const own = k >= left.length && k < left.length + w.length, o = k - left.length, middle = own && mid && (mid === "prefix" ? o < cut : o >= cut), color = middle ? "g2" : mid || (!own && toy) ? "g0" : "soft", missing = !own && ghost;
        const wrong = broken && (k === miss || k === L - 1 - miss);
        g.box(id + (own ? "w" + o : "p" + st.cut + (left ? "l" : "r") + k), X(k), y, c - 3, c - 3, { t: ch, size: c * .5, c: wrong ? "red" : missing ? "soft" : color, fill: missing ? "none" : mid || wrong || toy ? "tint" : "pane", dash: missing, dim: missing && .6, on: wrong, from: from ? [dx(from[own ? 1 : 0]), 34] : own ? (toy ? undefined : [dx(st.at), 34]) : st.found ? [dx(st.j), 64] : undefined });
      });
      // Mirror arcs: each letter with its opposite one. Stop at the first pair that differs.
      if (!ghost) for (let k = 0; k < Math.floor(L / 2); k++) {
        const same = text[k] === text[L - 1 - k], far = X(L - 1 - k) - X(k);
        g.line(id + st.cut + "a" + k, X(k), y - c / 2, X(L - 1 - k), y - c / 2, { bend: Math.min(side ? 60 : 46, 8 + far * .14), c: same ? (mid && k >= Math.min(left.length || right.length, L) ? "g2" : "g0") : "red", w: same ? 2 : 3 });
        if (!same) break;
      }
      if (cut >= 0) {
        const cx = x0 + splitAt * c + gap / 2;
        g.line("cut", cx, y - c / 2 - 6, cx, y + c / 2 + 6, { c: "red", w: 2, dash: true, layer: 1 });
        g.text("cutn", cx, y + c / 2 + 17, ["cắt", "cut"], { c: "red", size: 14, bold: true });
      }
      const under = (key, a, b, words, c2, at) => { if (b >= a) g.text(key, Math.max(44, Math.min(W - 44, (X(a) + X(b)) / 2)), at, words, { size: 14, c: c2, bold: true }); };
      if (ghost && st.need) under("pn", left ? 0 : L - right.length, left ? left.length - 1 : L - 1, st.j === undefined ? ["không có", "missing"] : ["chính nó", "itself"], "soft", y - c / 2 - 14);
      if (cut < 0 || st.found || toy) {
        if (left && right === "" && (st.join || toy)) { under("ln", 0, left.length - 1, st.join ? ["từ " + st.join[0], "word " + st.join[0]] : left, "soft", y + c / 2 + 38); under("rn", left.length, L - 1, st.join ? ["từ " + st.join[1], "word " + st.join[1]] : w, "soft", y + c / 2 + 38); }
      }
      const foot = y + c / 2 + (side ? 44 : 40);
      if (!toy && !st.join) g.text("look", W / 2, foot, [`tra “${st.half}” trong bảng → ${st.found ? "từ " + st.j : st.j === undefined ? "không có" : "chính nó"}`, `look up “${st.half}” → ${st.found ? "word " + st.j : st.j === undefined ? "missing" : "itself"}`], { size: 15, c: st.found ? "g0" : "soft", bold: st.found });
      if (toy && mid) { g.box("k1", W / 2 - 96, foot + 26, 14, 14, { c: "g0", fill: "tint", edge: 2, r: 3 }); g.text("k1t", W / 2 - 84, foot + 26, ["soi gương", "mirror"], { a: "start", size: 14 }); g.box("k2", W / 2 + 6, foot + 26, 14, 14, { c: "g2", fill: "tint", edge: 2, r: 3 }); g.text("k2t", W / 2 + 18, foot + 26, "palindrome", { a: "start", size: 14 }); }
    }

    // The question, before any word is picked.
    if (st.part === 0 && !st.join) {
      const bw = side ? 150 : 100, bh = side ? 50 : 40;
      g.box("qi", W / 2 - bw / 2 - 16, y, bw, bh, { t: ["từ i", "word i"], size: 18, dash: true, edge: 2, c: "g0", fill: "tint" });
      g.text("qp", W / 2, y, "+", { size: 22, c: "ink" });
      g.box("qj", W / 2 + bw / 2 + 16, y, bw, bh, { t: ["từ j", "word j"], size: 18, dash: true, edge: 2, c: "g0", fill: "tint" });
      g.line("qa", W / 2 - bw - 6, y + bh / 2 + 18, W / 2 + bw + 6, y + bh / 2 + 18, { arrow: true, c: "g0" });
      g.line("qb", W / 2 + bw + 6, y + bh / 2 + 34, W / 2 - bw - 6, y + bh / 2 + 34, { arrow: true, c: "g0" });
      g.text("qt", W / 2, y + bh / 2 + 56, ["đọc hai chiều như nhau?", "the same in both directions?"], { size: 15 });
    }

    // The pairs found so far.
    const ry = st.end ? (side ? 110 : 86) : side ? 296 : 266;
    if (st.part >= 2 && !toy) {
      const bw = side ? 152 : 104, per = Math.max(1, Math.floor((W + 6) / (bw + 6))), rows = Math.ceil(st.res.length / per);
      g.text("rt", W / 2, ry, st.res.length ? ["Các cặp đã tìm được", "Pairs found"] : ["Chưa có cặp nào", "No pairs yet"].map((x, l) => st.end ? ["Không có cặp nào", "No pairs"][l] : x), { size: 14 });
      st.res.forEach(([i, j], k) => {
        const row = Math.floor(k / per), len = Math.min(per, st.res.length - row * per), x = W / 2 + (k % per - (len - 1) / 2) * (bw + 6), fresh = st.found && k === st.res.length - 1, word = words[i] + words[j];
        g.box("res" + k, x, ry + 28 + row * 34, bw, 30, { t: `[${i}, ${j}]${side || word.length < 6 ? " " + word : ""}`, size: 14, c: fresh ? "red" : "g0", fill: "tint", on: fresh, from: [W / 2, y] });
      });
      g.text("floor2", 0, ry + 20 + rows * 34, "");
    }
    g.text("floor", 0, 300, "");
  },
};
