const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 212, Word Search II. All words are packed into a trie, and one walk on the letter grid moves through the trie at the same time; finished branches are cut off. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a trie and backtracking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["c", "a", "r"], ["o", "t", "s"], ["d", "e", "a"]], ["cat", "cats", "car", "coat", "tea"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], ["oath", "pea", "eat", "rain"]] },
    twin: { name: ["Không dùng lại ô", "No cell twice"], input: [[["a", "a"]], ["aaa", "aa", "a"]] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], R = 3, C = 3 + Math.floor(Math.random() * 2);
    const board = Array.from({ length: R }, () => Array.from({ length: C }, () => pick("aceorstn"))), words = new Set();
    while (words.size < 4) {
      let r = Math.floor(Math.random() * R), c = Math.floor(Math.random() * C), w = "";
      const used = new Set(), long = 2 + Math.floor(Math.random() * 3);
      while (w.length < long) {
        w += board[r][c]; used.add(r * C + c);
        const next = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && a < R && b >= 0 && b < C && !used.has(a * C + b));
        if (!next.length) break;
        [r, c] = pick(next);
      }
      words.add(Math.random() < .35 ? w.slice(0, -1) + pick("aceorstn") : w);
    }
    return [board, [...words]];
  },
  code: [
    ["# đưa mọi từ vào trie; nút cuối giữ cả từ", "# put every word in a trie; its last node keeps the word"],
    "def dfs(r, c, parent):",
    "    ch = board[r][c]; node = parent.children[ch]",
    "    if node.word:",
    "        found.append(node.word); node.word = None",
    '    board[r][c] = "#"',
    "    for nr, nc in neighbours(r, c):",
    "        if board[nr][nc] in node.children:",
    "            dfs(nr, nc, node)",
    "    board[r][c] = ch",
    "    if not node.children and not node.word:",
    "        del parent.children[ch]",
    "for r, c in every_cell:",
    "    if board[r][c] in root.children: dfs(r, c, root)",
  ],

  record([board, words]) {
    const R = board.length, C = board[0].length, steps = [], cells = board.flat(), near = (k) => [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b]) => [Math.floor(k / C) + a, k % C + b]).filter(([r, c]) => r >= 0 && r < R && c >= 0 && c < C).map(([r, c]) => r * C + c);
    const list = (x) => [...new Set(x)].map((v) => `<b>${v}</b>`).join(", ");
    // Trie nodes, numbered as they are made; x is the leaf column, set afterwards.
    const T = [{ id: 0, ch: "", up: null, kids: {}, word: null, d: 0 }];
    for (const w of words) {
      let n = T[0];
      for (const ch of w) { if (!n.kids[ch]) { const m = { id: T.length, ch, up: n.id, kids: {}, word: null, d: n.d + 1 }; T.push(m); n.kids[ch] = m; } n = n.kids[ch]; }
      n.word = w;
    }
    let leaves = 0;
    const put = (n) => { const k = Object.values(n.kids); n.x = k.length ? k.map(put).reduce((a, b, i, l) => a + b / l.length, 0) : leaves++; return n.x; };
    put(T[0]);
    const nodes = T.map((n) => ({ id: n.id, ch: n.ch, up: n.up, x: n.x, d: n.d, word: n.word })), depth = Math.max(...nodes.map((n) => n.d));

    // One search per word (problem 79), counting every letter read on the grid.
    let naiveReads = 0;
    const alone = words.map((w) => {
      let reads = 0, path = null;
      const go = (k, i, used) => {
        reads++;
        if (used.has(k) || cells[k] !== w[i]) return false;
        used.add(k);
        if (i === w.length - 1) { path = [...used]; return true; }
        for (const q of near(k)) if (go(q, i + 1, used)) return true;
        used.delete(k);
        return false;
      };
      for (let k = 0; k < R * C; k++) if (go(k, 0, new Set())) break;
      naiveReads += reads;
      return { reads, path };
    });

    let path = [], at = 0, found = [], cut = [], got = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: [...path], at, cut: [...cut], got: [...got], found: [...found], ...extra });
    const chips = () => ({ calc: [{ c: "g0", t: [`đường đi <strong>${path.map((k) => cells[k]).join("") || "rỗng"}</strong>`, `path <strong>${path.map((k) => cells[k]).join("") || "empty"}</strong>`] }, { c: "g2", t: [`tìm được <strong>${found.length}</strong>`, `found <strong>${found.length}</strong>`] }] });
    const W1 = words.length;
    push(0, ["Tìm từ trong bảng chữ", "Find words in a letter grid"], [`Có ${W1} từ. Từ nào có thể <b>đọc được</b> bằng cách đi qua các ô kề nhau, lên, xuống, trái, phải?`, `There ${W1 === 1 ? "is 1 word" : `are ${W1} words`}. Which can be <b>traced</b> through neighbouring cells, going up, down, left or right?`]);
    const show = alone.map((a, i) => ({ ...a, w: words[i] })).filter((a) => a.path).sort((a, b) => b.path.length - a.path.length)[0], miss = words.find((w, i) => !alone[i].path);
    push(0, show ? [`Có từ ${show.w}`, `The word ${show.w} is here`] : ["Ở đây không có từ nào", "None of them is here"], show ? [`Đi theo đường nối. Trong một từ, <b>không được dùng lại một ô</b>.${miss ? ` Còn ${miss} thì không đọc được.` : ""}`, `Follow the line. Within one word, <b>a cell cannot be used twice</b>.${miss ? ` But ${miss} cannot be traced.` : ""}`] : [`Ví dụ ${miss}: không có đường nào đọc ra nó mà <b>không dùng lại ô</b>.`, `Take ${miss}: no path spells it <b>without using a cell twice</b>.`], { path: show ? show.path : [] });
    push(1, ["Cách dễ nghĩ: tìm từng từ một", "The obvious way: one word at a time"], [`Mỗi từ lại dò cả bảng từ đầu. Số dưới mỗi từ là số lần đọc một ô. Tổng cộng: <b>${naiveReads}</b>.`, `Every word scans the grid from scratch. The number under each word counts the cells read. In total: <b>${naiveReads}</b>.`], { reads: alone.map((a) => a.reads) });
    let share = "";
    words.forEach((a, i) => words.slice(i + 1).forEach((b) => { let q = 0; while (q < a.length && a[q] === b[q]) q++; if (q > share.length) share = a.slice(0, q); }));
    const same = words.filter((w) => share && w.startsWith(share));
    push(1, share ? [`Đi lại cùng đoạn “${share}”`, `Walking “${share}” again and again`] : ["Mỗi từ dò lại cả bảng", "Every word scans it all again"], share ? [`${list(same).replace(/, (?=[^,]*$)/, " và ")} cùng bắt đầu bằng “${share}”, nên cách cũ lặp lại đoạn này ${same.length} lần. Đề cho tới <b>30.000 từ</b>.`, `${list(same).replace(/, (?=[^,]*$)/, " and ")} all start with “${share}”, so the old way repeats that part ${same.length} times. There can be <b>30,000 words</b>.`] : [`Với ${W1} từ còn chịu được, nhưng đề cho tới <b>30.000 từ</b>. Phải tìm mọi từ trong một lần đi.`, `With ${W1} word${W1 === 1 ? "" : "s"} that is bearable, but there can be <b>30,000 words</b>. We want to look for all of them in one walk.`], { mark: same });

    const onPath = (w) => { const out = []; let n = T[0]; for (const ch of w) { n = n.kids[ch]; out.push(n.id); } return out; };
    push(2, ["Gộp mọi từ vào một cây: trie", "Pack all words into one tree: a trie"], [`Mỗi nút là một chữ. Từ nào chung phần đầu thì <b>chung nhánh</b>. Nút viền dày có ghi từ là nơi một từ kết thúc.`, `Each node is a letter. Words with the same beginning <b>share a branch</b>. A thick node with a word beside it is where that word ends.`], { trie: true, lines: [0], glow: share ? onPath(share) : [] });
    push(2, ["Đi trên bảng và trên cây cùng lúc", "Walk the grid and the tree together"], ["Chỉ bước sang ô kề nếu chữ của nó là <b>con của nút hiện tại</b>. Không có thì dừng ngay, vì không từ nào bắt đầu như vậy.", "Step to a neighbour only if its letter is a <b>child of the current node</b>. If not, stop at once: no word starts that way."], { trie: true, lines: [6, 7, 8] });

    let reads = 0, skipped = [], back = null, fast = false, hidden = 0;
    const add = (title, text, extra) => { if (steps.length >= 38) { fast = true; hidden++; return; } push(2, title, text, { trie: true, ...chips(), ...extra }); };
    const flushSkip = () => {
      if (!skipped.length) return;
      const s = skipped, many = s.length > 1;
      skipped = [];
      const none = !Object.keys(T[0].kids).length;
      add([`Bỏ qua ${s.length} ô bắt đầu`, `Skip ${s.length} starting cell${many ? "s" : ""}`], none ? ["Cây đã trống, không còn từ nào để tìm. Các ô này <b>không cần dò nữa</b>.", "The tree is empty, so no word is left to find. These cells <b>need no search</b>."] : [`Gốc cây không có nhánh ${list(s.map((k) => cells[k]))}, nên không từ nào còn cần tìm bắt đầu ở ${many ? "các ô" : "ô"} này.`, `The root has no branch ${list(s.map((k) => cells[k]))}, so no word still wanted starts at ${many ? "these cells" : "this cell"}.`], { skip: s, lines: [12, 13] });
    };
    const flushBack = () => {
      if (!back) return;
      const b = back, now = path.map((k) => cells[k]).join("");
      back = null;
      add(now ? [`Lùi về “${now}”`, `Step back to “${now}”`] : ["Lùi về gốc", "Step back to the root"], b.cut.length ? [`Nhánh ${list(b.cut)} không còn từ nào bên dưới, nên <b>cắt khỏi cây</b>. Lần sau khỏi đi vào nữa.`, `Nothing is left to find under ${list(b.cut)}, so <b>cut ${b.cut.length > 1 ? "them" : "it"} off the tree</b>. We never go in there again.`] : ["Trả các ô vừa rời đi lại như cũ. Nhánh này vẫn còn từ chưa tìm được, nên giữ lại.", "Free the cells we leave. This branch still has a word to find, so it stays."], { lines: b.cut.length ? [9, 10, 11] : [9, 10], cutNow: b.ids });
    };
    const used = new Set();
    const dfs = (k, parent) => {
      const ch = cells[k], node = parent.kids[ch];
      flushBack();
      path.push(k); used.add(k); at = node.id;
      const hit = node.word;
      if (hit) { found.push(hit); got.push(node.id); node.word = null; }
      const wanted = Object.keys(node.kids), next = near(k).filter((q) => !used.has(q) && node.kids[cells[q]]), str = path.map((q) => cells[q]).join("");
      const then = !wanted.length ? ["Nút này không có con: hết đường.", "This node has no children: the path ends."] : next.length ? [`Cây cho đi tiếp ${list(wanted)}, và ô kề có ${list(next.map((q) => cells[q]))}.`, `The tree allows ${list(wanted)} next, and a neighbour has ${list(next.map((q) => cells[q]))}.`] : [`Cây cần ${list(wanted)}, mà không ô kề nào còn dùng được có chữ đó: <b>dừng</b>.`, `The tree needs ${list(wanted)}, but no free neighbour has it: <b>stop</b>.`];
      add(hit ? [`Tìm được từ ${hit}`, `Found the word ${hit}`] : path.length === 1 ? [`Bắt đầu từ ô ${ch}`, `Start at a cell with ${ch}`] : [`Đi tiếp sang ${ch}`, `Move on to ${ch}`], hit ? [`Nút này là cuối của <b>${hit}</b>. Ghi lại, rồi xóa từ khỏi nút để không ghi hai lần. ${then[0]}`, `This node ends <b>${hit}</b>. Note it and clear it, so it is reported once. ${then[1]}`] : [`Đang có “${str}”. ${then[0]}`, `We have “${str}”. ${then[1]}`], { next, lines: hit ? [2, 3, 4, 5, 6, 7] : path.length === 1 ? [13, 2, 5, 6, 7] : [8, 2, 5, 6, 7], hit: !!hit });
      for (const q of near(k)) { reads++; if (!used.has(q) && node.kids[cells[q]]) dfs(q, node); }
      path.pop(); used.delete(k); at = parent.id;
      back ??= { cut: [], ids: [] };
      if (!Object.keys(node.kids).length && !node.word) { delete parent.kids[ch]; cut.push(node.id); back.cut.push(ch); back.ids.push(node.id); }
    };
    for (let k = 0; k < R * C; k++) {
      reads++;
      if (T[0].kids[cells[k]]) { flushBack(); flushSkip(); dfs(k, T[0]); } else { flushBack(); skipped.push(k); }
    }
    flushBack(); flushSkip();
    if (fast) push(2, ["Tua nhanh", "Fast forward"], [`${hidden} bước còn lại vẫn là đi tiếp, lùi lại và cắt nhánh. Cuối cùng tìm được <b>${found.length}</b> từ.`, `The remaining ${hidden} step${hidden === 1 ? "" : "s"} are the same moves: go on, step back, cut. In the end <b>${found.length}</b> word${found.length === 1 ? " is" : "s are"} found.`], { trie: true, ...chips(), lines: [6, 7, 8, 9, 10, 11] });
    if (found.length !== alone.filter((a) => a.path).length || found.some((w) => !alone[words.indexOf(w)].path)) throw new Error("the trie walk and the single searches disagree");
    const end = { trie: true };
    push(3, [`Tìm được ${found.length} trong ${W1} từ`, `Found ${found.length} of ${W1} word${W1 === 1 ? "" : "s"}`], [`${found.length ? `Kết quả: ${list(found)}.` : "Không từ nào đọc được trên bảng này."} Đọc ${reads} ô, còn tìm từng từ thì đọc ${naiveReads}.${reads < naiveReads ? "" : " Với ít từ như thế này chưa thấy lợi, nhiều từ mới thấy."}`, `${found.length ? `The result: ${list(found)}.` : "No word can be traced on this grid."} We read ${reads} cells; one word at a time reads ${naiveReads}.${reads < naiveReads ? "" : " With so few words there is no gain yet; it shows with many."}`], end);
    push(3, ["Chi phí", "Cost"], ["Xấu nhất <b>O(R·C·4·3^(L−1))</b>, L là độ dài từ dài nhất: <b>không phụ thuộc số từ</b>. Dựng cây tốn O(tổng số chữ), cả thời gian lẫn bộ nhớ.", "At worst <b>O(R·C·4·3^(L−1))</b>, where L is the longest word: <b>the number of words is not in it</b>. Building the tree costs O(total letters), in time and memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Phải tìm <b>nhiều từ cùng lúc</b>? Gộp chúng vào trie để phần đầu chung chỉ đi một lần, và cắt nhánh nào đã xong.", "Looking for <b>many words at once</b>? Put them in a trie so a shared beginning is walked once, and cut every finished branch."], end);
    return { answer: found, steps, R, C, cells, words, nodes, depth, leaves };
  },

  draw(st, g, { R, C, cells, words, nodes, depth, leaves }) {
    const { W } = g, side = W >= 700, wc = Math.min(120, W / words.length), wx = (W - wc * words.length) / 2;
    words.forEach((w, i) => {
      const ok = st.found.includes(w), hot = st.mark?.includes(w), x = wx + (i + .5) * wc;
      g.box("w" + i, x, 18, wc - 8, 30, { t: (ok ? "✓ " : "") + w, size: Math.min(17, (wc - 10) / (w.length + 2) * 1.9), c: ok ? "g2" : hot ? "g1" : "line", fill: ok || hot ? "tint" : "pane", on: ok || hot });
      if (st.reads) g.text("r" + i, x, 46, String(st.reads[i]), { size: 15, c: "red", bold: true });
    });
    const c = Math.min(side ? 58 : R > 3 ? 40 : 46, W / C), bw = c * C, mid = W > 900 ? 90 : 44, tcw = Math.min(side ? 120 : 84, (side ? W - bw - mid - 24 : W) / leaves), tw = tcw * leaves, all = bw + mid + tw;
    const top = 62, bx = side && st.trie ? (W - all) / 2 : (W - bw) / 2, X = (k) => bx + (k % C + .5) * c, Y = (k) => top + (Math.floor(k / C) + .5) * c;
    st.path.forEach((k, i) => { if (i) g.line("p" + i, X(st.path[i - 1]), Y(st.path[i - 1]), X(k), Y(k), { c: "g0", w: 6 }); });
    cells.forEach((ch, k) => {
      const i = st.path.indexOf(k), here = st.trie && i >= 0 && i === st.path.length - 1, next = st.next?.includes(k), skip = st.skip?.includes(k);
      g.box("c" + k, X(k), Y(k), c - 10, c - 10, { t: ch, size: c * .44, c: here ? "red" : i >= 0 ? "g0" : next ? "g1" : skip ? "soft" : "line", fill: here || i >= 0 || next ? "tint" : skip ? "none" : "pane", on: here || i >= 0 || next, dash: next || skip, pop: here, dim: skip && .5 });
    });
    const x0 = side ? (W - all) / 2 + bw + mid : (W - tw) / 2, lift = side ? Math.min(54, 270 / depth) : Math.min(44, 190 / Math.max(depth, 1)), ty = side ? top + 14 : top + R * c + 24, NX = (n) => x0 + (n.x + .5) * tcw - (tcw > 100 ? 0 : 20), NY = (n) => ty + n.d * lift, s = Math.min(30, lift - 12);
    g.text("floor", 0, ty + depth * lift + s / 2, "");
    if (!st.trie) return;
    const line = new Set();
    for (let n = nodes[st.at]; n && n.up !== null; n = nodes[n.up]) line.add(n.id);
    for (const n of nodes) {
      const gone = st.cut.includes(n.id), fresh = st.cutNow?.includes(n.id), here = n.id === st.at && st.path.length > 0, on = line.has(n.id), end = n.word, got = st.got.includes(n.id), glow = st.glow?.includes(n.id);
      const color = here ? "red" : fresh ? "red" : on ? "g0" : glow ? "g1" : end ? "g2" : "soft";
      if (n.d) {
        const p = nodes[n.up];
        g.line("e" + n.id, NX(p), NY(p) + (p.d ? s / 2 : 12), NX(n), NY(n) - s / 2, { c: on ? "g0" : fresh ? "red" : "line", w: on ? 4 : 2, dash: gone, dim: gone && !fresh });
      }
      if (n.d) g.box("n" + n.id, NX(n), NY(n), s, s, { t: n.ch, r: s / 2, size: s * .58, c: color, fill: here || on || glow ? "tint" : gone ? "none" : "pane", on: here || on || !!end || glow, dash: gone, dim: gone && (fresh ? .7 : .32), pop: here });
      else g.box("n0", NX(n), NY(n), 48, 24, { t: ["gốc", "root"], size: 14, r: 12, c: here || !st.path.length && st.skip ? "red" : "soft" });
      if (end) g.text("t" + n.id, NX(n) + s / 2 + 6, NY(n), (got ? "✓ " : "") + n.word, { a: "start", size: 14, c: "g2", bold: got, dim: gone && .6 });
    }
  },
};
