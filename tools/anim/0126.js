const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 126, Word Ladder II. Words leave the dictionary and settle level by level, each keeping arrows to all of its parents, and then every shortest chain is read off by walking the arrows back from the target. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["red", "tax", ["ted", "tex", "red", "tax", "tad", "den", "rex", "pee"]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]] },
    none: { name: ["Không tới được", "No way through"], input: ["hot", "dog", ["hit", "hat", "dog", "dig"]] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], word = () => pick("cbm") + pick("aou") + pick("tdg");
    for (;;) {
      const set = new Set();
      while (set.size < 9) set.add(word());
      const [begin, end, ...rest] = [...set], list = Math.random() < .92 ? [...rest, end] : rest, R = this.solve(begin, end, list);
      if (R.levels.length <= 5 && R.levels.every((r) => r.length <= 4) && R.chains.length <= 4) return [begin, end, list];
    }
  },
  // The two phases without pictures: levels, parents, chains.
  solve(begin, end, list) {
    const unseen = new Set(list), parents = {}, levels = [[begin]], chains = [];
    let found = false;
    if (!unseen.has(end)) return { levels, parents, chains };
    unseen.delete(begin);
    while (levels[levels.length - 1].length && !found) {
      const next = [];
      for (const word of levels[levels.length - 1]) for (let i = 0; i < word.length; i++) for (let c = 97; c <= 122; c++) {
        const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
        if (!unseen.has(cand)) continue;
        if (!next.includes(cand)) { next.push(cand); parents[cand] = []; }
        parents[cand].push(word);
        if (cand === end) found = true;
      }
      next.forEach((w) => unseen.delete(w));
      levels.push(next);
    }
    if (!levels[levels.length - 1].length) levels.pop();
    const back = (w, path) => w === begin ? chains.push([...path].reverse()) : parents[w].forEach((p) => back(p, [...path, p]));
    if (found) back(end, [end]);
    return { levels, parents, chains };
  },
  code: [
    "if end not in words: return []",
    "unseen, level = set(words) - {begin}, [begin]",
    "while level and not found:",
    "    nxt = defaultdict(list)",
    "    for word in level:",
    "        for cand in one_letter_changes(word) & unseen:",
    ["            nxt[cand].append(word)   # nhớ MỌI cha", "            nxt[cand].append(word)   # keep EVERY parent"],
    ["    unseen -= nxt.keys()   # hết mức mới xóa", "    unseen -= nxt.keys()   # only after the whole level"],
    "    parents.update(nxt); level = list(nxt)",
    "def back(word):",
    "    if word == begin: result.append(path[::-1])",
    "    for p in parents[word]:",
    "        path.append(p); back(p); path.pop()",
  ],

  record([begin, end, list]) {
    const steps = [], R = this.solve(begin, end, list), { levels, chains } = R, known = list.includes(end), b = (w) => `<b>${w}</b>`, size = chains.length ? chains[0].length : 0;
    const words = [...new Set(list)].filter((w) => w !== begin), level = {}, all = [];
    levels.forEach((r, d) => r.forEach((w) => { level[w] = d; (R.parents[w] || []).forEach((p) => all.push([w, p])); }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, placed: [begin], links: [], chains: [], path: [], ...extra });
    const everything = { placed: Object.keys(level), links: all };
    const say = (n, one, many) => `${n} ${n === 1 ? one : many}`;

    push(0, [`Mọi cách ngắn nhất từ ${begin} tới ${end}`, `All shortest ways from ${begin} to ${end}`], ["Mỗi bước đổi <b>một chữ cái</b>, từ mới phải có trong từ điển. Khác bài 127: không chỉ đếm, mà phải liệt kê <b>tất cả</b> chuỗi ngắn nhất.", "Each step changes <b>one letter</b>, and the new word must be in the dictionary. Unlike problem 127, do not just count: list <b>every</b> shortest chain."], { ends: true });
    push(0, chains.length ? [`Ở đây có ${chains.length} chuỗi, mỗi chuỗi ${size} từ`, `Here: ${say(chains.length, "chain", "chains")} of ${size} words`] : ["Ở đây không có chuỗi nào", "Here there is none"], chains.length ? [chains.length > 1 ? "Các chuỗi dùng chung nhiều đoạn. Xếp từ theo số bước tính từ đầu thì thấy rõ chúng <b>tách ra rồi nhập lại</b>." : "Xếp từ theo số bước tính từ đầu. Chỉ có một đường ngắn nhất tới đích.", chains.length > 1 ? "The chains share many pieces. Placed by distance from the start, we see them <b>split and join again</b>." : "The words are placed by distance from the start. Only one shortest route reaches the target."] : known ? [`Từ ${b(begin)} không thể đi tới ${b(end)}, nên trả về danh sách rỗng.`, `From ${b(begin)} we cannot get to ${b(end)}, so return an empty list.`] : [`${b(end)} không có trong từ điển, nên trả về danh sách rỗng.`, `${b(end)} is not in the dictionary, so return an empty list.`], chains.length ? { ...everything, chains, good: true } : { ends: true });

    const first = all.filter(([w, p]) => R.parents[w][0] === p), rest = all.filter(([w, p]) => R.parents[w][0] !== p), kept = chains.length ? chains.filter((c) => c.slice(1).every((w, i) => R.parents[w][0] === c[i])) : [];
    push(1, ["Mỗi từ chỉ nhớ một cha?", "Remember just one parent?"], chains.length > 1 ? [`Tìm theo chiều rộng thông thường chỉ nhớ nơi <b>đầu tiên</b> dẫn tới mỗi từ. Các mũi tên đứt nét bị quên, nên chỉ còn <b>${kept.length}/${chains.length}</b> chuỗi.`, `Ordinary breadth-first search remembers only the <b>first</b> word that led to each word. The dashed arrows are forgotten, leaving <b>${kept.length} of ${chains.length}</b> chains.`] : [`Tìm theo chiều rộng thông thường chỉ nhớ nơi <b>đầu tiên</b> dẫn tới mỗi từ. Đủ cho một chuỗi, nhưng khi có nhiều chuỗi thì sẽ <b>bỏ sót</b>.`, `Ordinary breadth-first search remembers only the <b>first</b> word that led to each word. Fine for one chain, but it <b>misses</b> the others when there are several.`], { placed: everything.placed, links: first, lost: rest, chains: kept });
    push(1, ["Giữ nguyên từng chuỗi trong hàng đợi?", "Keep whole chains in the queue?"], ["Mỗi lần tách làm hai rồi nhập lại, số chuỗi <b>nhân đôi</b>. Ba lần đã là 8 chuỗi, 20 lần là hơn <b>một triệu</b>, chép đi chép lại cùng một đoạn.", "Each time the routes split in two and join again, the chains <b>double</b>. Three times makes 8, twenty times over <b>a million</b>, copying the same pieces again and again."], { diamonds: true });

    push(2, ["Hai việc tách riêng", "Two separate jobs"], ["Việc 1: lan theo từng mức, mỗi từ nhớ <b>mọi cha</b> ở mức ngay trước. Việc 2: từ đích lần ngược theo cha. Mũi tên thì ít, dù số chuỗi có thể rất nhiều.", "Job 1: spread level by level, each word keeping <b>all its parents</b> on the level before. Job 2: walk back from the target. The arrows stay few even when the chains are many."], known ? { lines: [1] } : {});
    let result = [];
    if (!known) push(2, [`${end} có trong từ điển không?`, `Is ${end} in the dictionary?`], ["Không có, nên khỏi cần tìm.", "It is not, so there is nothing to search."], { ends: true, lines: [0] });
    else {
      const placed = [begin], links = [];
      levels.forEach((row, d) => {
        const next = levels[d + 1] || [], fresh = [];
        if (row.includes(end)) return;
        for (const word of row) {
          const mine = next.filter((w) => R.parents[w].includes(word)), old = mine.filter((w) => fresh.includes(w));
          mine.forEach((w) => { if (!fresh.includes(w)) fresh.push(w); links.push([w, word]); });
          push(2, [`Mức ${d}: từ ${word} đi tới đâu?`, `Level ${d}: where does ${word} lead?`], mine.length ? old.length ? [`Tới ${b(mine.join(", "))}. ${b(old.join(", "))} đã được gặp ở <b>chính mức này</b>, nên chỉ ghi thêm ${word} làm <b>một cha nữa</b>.`, `To ${b(mine.join(", "))}. ${b(old.join(", "))} ${old.length > 1 ? "were" : "was"} already met on <b>this same level</b>, so ${word} is added as <b>one more parent</b>.`] : [`Đổi một chữ và tra từ điển: gặp ${b(mine.join(", "))}. Ghi ${word} làm cha.`, `Change one letter and check the dictionary: ${b(mine.join(", "))}. Note ${word} as the parent.`] : [`Không có từ nào còn trong từ điển mà chỉ khác ${word} một chữ.`, `No word left in the dictionary differs from ${word} by one letter.`], { placed: [...placed, ...fresh], open: [...fresh], links: [...links], at: word, hit: mine, lines: [2, 4, 5, 6] });
        }
        placed.push(...next);
        const calc = next.filter((w) => R.parents[w].length > 1).map((w) => ({ c: "g1", t: `parents[${w}] = <strong>${R.parents[w].join(", ")}</strong>` }));
        if (next.length) push(2, [`Chốt mức ${d + 1}`, `Lock level ${d + 1}`], next.includes(end) ? [`Đã gặp ${b(end)}. Mức này xong thì <b>dừng</b>: đi thêm chỉ ra chuỗi dài hơn.`, `${b(end)} has been found. Once this level is complete, <b>stop</b>: going on only gives longer chains.`] : [`Giờ mới xóa ${next.join(", ")} khỏi từ điển. Xóa sớm hơn thì các từ cùng mức <b>không kịp</b> làm cha chung.`, `Only now remove ${next.join(", ")} from the dictionary. Any earlier, and other words of the level <b>could not</b> become parents too.`], { placed: [...placed], links: [...links], calc, lines: next.includes(end) ? [2, 7, 8] : [7, 8] });
      });
      if (!chains.length) push(2, ["Hết từ để lan tiếp", "Nothing left to spread to"], [`Mức mới rỗng mà chưa gặp ${b(end)}: không có chuỗi nào.`, `The next level is empty and ${b(end)} was never met: there is no chain.`], { placed: [...placed], links: [...links], lines: [2] });
      else {
        push(2, [`Giờ đi ngược từ ${end}`, `Now walk back from ${end}`], [`Mỗi mũi tên lùi đúng một mức, nên đường nào cũng về tới ${b(begin)}, <b>không có ngõ cụt</b>.`, `Every arrow goes back exactly one level, so each route ends at ${b(begin)}: <b>no dead ends</b>.`], { ...everything, path: [end], at: end, lines: [9] });
        const walk = (w, path) => {
          if (w === begin) {
            result.push([...path].reverse());
            if (steps.length < 200) push(2, [`Chuỗi thứ ${result.length}`, `Chain number ${result.length}`], [`Về tới ${b(begin)}. Đọc ngược lại: ${b([...path].reverse().join(" → "))}.`, `Back at ${b(begin)}. Read it in reverse: ${b([...path].reverse().join(" → "))}.`], { ...everything, path: [...path], chains: [...result], lines: [10] });
            return;
          }
          const ps = R.parents[w];
          ps.forEach((p, k) => {
            if (ps.length > 1 && steps.length < 200) push(2, k ? [`Quay lại ${w}, chọn cha khác`, `Back at ${w}, take another parent`] : [`${w} có ${ps.length} cha`, `${w} has ${ps.length} parents`], k ? [`Nhánh trước đã xong. Giờ thử ${b(p)}.`, `The previous branch is done. Now try ${b(p)}.`] : [`Các cha: ${ps.join(", ")}. Mỗi cha cho ra chuỗi riêng. Đi theo ${b(p)} trước.`, `The parents: ${ps.join(", ")}. Each leads to its own chains. Follow ${b(p)} first.`], { ...everything, path: [...path, p], at: p, chains: [...result], lines: [11, 12] });
            walk(p, [...path, p]);
          });
        };
        walk(end, [end]);
      }
    }
    if (words.length < 12) {
      // Independent check: every chain without repeats, keep the shortest ones.
      let out = [], len = Infinity;
      const near = (x, y) => [...x].filter((c, i) => c !== y[i]).length === 1;
      const go = (path) => { const w = path[path.length - 1]; if (path.length > len) return; if (w === end) { if (path.length < len) { len = path.length; out = []; } out.push(path.join()); return; } for (const y of words) if (!path.includes(y) && near(w, y)) go([...path, y]); };
      go([begin]);
      if (out.sort().join(";") !== result.map((c) => c.join()).sort().join(";")) throw new Error("recorded run differs from trying every chain");
    }
    const look = result.length ? { ...everything, chains: result, good: true } : { ...everything, ends: true };
    push(3, [`Đáp án: ${result.length} chuỗi`, `Answer: ${say(result.length, "chain", "chains")}`], result.length ? [`Đây là mọi chuỗi ${size} từ, và không có chuỗi nào ngắn hơn. Thứ tự liệt kê không quan trọng.`, `These are all the chains of ${size} words, and none is shorter. The order of the list does not matter.`] : ["Trả về danh sách rỗng.", "Return an empty list."], { ...look, lines: result.length ? [10] : known ? [2] : [0] });
    push(3, ["Chi phí", "Cost"], ["Lan theo mức: khoảng <b>26·N·L</b> lần tra từ điển (N từ, mỗi từ dài L). Lần ngược: chỉ tốn đúng bằng <b>độ dài đáp án</b>. Bộ nhớ O(N·L) cộng đáp án.", "The levels take about <b>26·N·L</b> dictionary lookups (N words of length L). Walking back costs only the <b>size of the answer</b>. Memory is O(N·L) plus the answer."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>mọi</b> đường ngắn nhất: đừng chép từng đường. Hãy lưu mọi cha của mỗi điểm, rồi dựng lại đường từ đích.", "To get <b>every</b> shortest route, do not copy routes around. Store all parents of each point, then rebuild the routes from the target."], look);
    return { begin, end, known, words, levels, level, most: Math.max(0, ...steps.map((s) => s.chains.length)), answer: result, steps };
  },

  draw(st, g, { begin, end, words, levels, level, most }) {
    const { W } = g, flat = W >= 600, count = levels.length, wide = Math.max(...levels.map((r) => r.length)), chars = begin.length;
    const k = flat ? 1.25 : 1, bw = Math.max(46, chars * 11 + 18) * k, bh = 32 * k, lead = flat ? 0 : 52, along = flat ? Math.min(190, (W - bw - 10) / Math.max(count - 1, 1)) : 58, across = flat ? 66 : Math.min(84, (W - lead) / Math.max(wide, 1));
    const top = flat ? 34 + bh / 2 : 6 + bh / 2, mid = flat ? top + (wide - 1) * across / 2 : (W + lead) / 2;
    const at = (w) => {
      const d = level[w], row = levels[d], i = row.indexOf(w), c = (i - (row.length - 1) / 2) * across;
      return flat ? [W / 2 + (d - (count - 1) / 2) * along, mid + c] : [mid + c, top + d * along];
    };
    const low = flat ? top + (wide - 1) * across + bh / 2 : top + (count - 1) * along + bh / 2, per = Math.max(1, Math.min(words.length, Math.floor((W - 4) / (bw + 6)))), lines = Math.ceil(words.length / per);
    const tray = low + 44, slot = (w) => { const i = words.indexOf(w), r = Math.floor(i / per), len = Math.min(per, words.length - r * per); return [W / 2 + (i % per - (len - 1) / 2) * (bw + 6), tray + bh / 2 + r * (bh + 6)]; };
    const floor = Math.max(tray + lines * (bh + 6), tray + most * 23 + 6);

    if (st.diamonds) {
      const gap = (W - 50) / 6, y = 78, X = (i) => 25 + i * gap;
      for (let i = 0; i < 6; i += 2) for (const s of [-1, 1]) {
        g.line(`q${i}${s}`, X(i), y, X(i + 1), y + s * 38, { c: "soft" });
        g.line(`r${i}${s}`, X(i + 1), y + s * 38, X(i + 2), y, { c: "soft" });
        g.box(`b${i}${s}`, X(i + 1), y + s * 38, 26, 26, { r: 13, c: "soft" });
      }
      for (let i = 0; i < 8; i += 2) {
        g.box("a" + i, X(i), y, 32, 32, { r: 16, t: 2 ** (i / 2), size: 17, c: "red", fill: "tint", edge: 2, bold: true });
      }
      g.text("dt", W / 2, y + 84, ["số chuỗi phải giữ tới mỗi điểm nhập", "chains to keep at each joining point"], { size: 15 });
      g.text("floor", 0, floor, "");
      return;
    }
    const on = (a, b, path) => { const i = path.indexOf(a); return i >= 0 && path[i + 1] === b; };
    const arrow = (w, p, o) => {
      const [x1, y1] = at(w), [x2, y2] = at(p);
      if (flat) g.line(`l${w}${p}`, x1 - bw / 2 - 3, y1, x2 + bw / 2 + 4, y2, { arrow: true, ...o }); else g.line(`l${w}${p}`, x1, y1 - bh / 2 - 2, x2, y2 + bh / 2 + 4, { arrow: true, ...o });
    };
    for (const [w, p] of st.links) {
      const now = on(w, p, st.path), hit = st.at === p && st.hit?.includes(w), good = st.good && st.chains.some((c) => on(p, w, c));
      arrow(w, p, { c: now || hit ? "red" : good ? "g2" : "g1", w: now || hit || good ? 4 : 2 });
    }
    for (const [w, p] of st.lost || []) arrow(w, p, { c: "red", w: 2, dash: true });
    for (let d = 0; d < count; d++) if (st.placed.length > 1 && levels[d].some((w) => st.placed.includes(w))) {
      const name = [`mức ${d}`, `level ${d}`];
      if (flat) g.text("m" + d, W / 2 + (d - (count - 1) / 2) * along, 12, name, { size: 15 }); else g.text("m" + d, 0, top + d * along, name, { a: "start", size: 14 });
    }
    const listing = st.chains.length > 0 || st.path.length > 0, left = words.filter((w) => !st.placed.includes(w));
    for (const w of [...new Set([begin, ...words, end])]) {
      const placed = st.placed.includes(w), here = w in level && placed;
      if (!here && (listing || !words.includes(w))) continue;
      const now = st.at === w, hit = st.hit?.includes(w) || st.path.includes(w), good = st.good && st.chains.some((c) => c.includes(w)), special = w === begin || w === end;
      g.box("w" + w, ...(here ? at(w) : slot(w)), bw, bh, { t: w, size: 17 * k, bold: special || now, c: now || hit ? "red" : good ? "g2" : special ? "g0" : here ? "g1" : "line", on: now || hit || good, edge: here || special ? 2 : 1, dash: st.open?.includes(w), fill: now ? "solid" : hit || good || special ? "tint" : "pane", r: 9 });
    }
    if (listing) {
      g.text("lt", W / 2, low + 26, st.chains.length ? ["các chuỗi tìm được", "chains found"] : ["chưa có chuỗi nào", "no chains yet"], { size: 14 });
      st.chains.forEach((c, i) => g.text("c" + i, W / 2, tray + 10 + i * 23, `${i + 1}.  ${c.join(" → ")}`, { size: 16, c: i === st.chains.length - 1 && st.path[st.path.length - 1] === begin ? "red" : "g2", bold: true }));
    } else g.text("lt", W / 2, low + 26, left.length ? ["còn trong từ điển (unseen)", "still in the dictionary (unseen)"] : ["từ điển đã hết từ", "no words left in the dictionary"], { size: 14 });
    g.text("floor", 0, floor, "");
  },
};
