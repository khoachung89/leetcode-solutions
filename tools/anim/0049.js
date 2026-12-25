const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 49, Group Anagrams. The letters of each word slide into alphabetical order to make its key, and the word drops into the hash map row with that key. Viewers play, pause, step or scrub, switch language, change speed and try random word lists. It reads like a hash map grouping visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["eat", "tea", "tan", "ate", "nat", "bat"]] },
    counts: { name: ["Cùng chữ, khác số lượng", "Same letters, other counts"], input: [["aab", "abb", "aba", "ab", "bab"]] },
    alone: { name: ["Không có cặp nào", "No match at all"], input: [["cat", "dog", "sun"]] },
  },
  random() {
    const families = [["eat", "tea", "ate"], ["tan", "nat", "ant"], ["bat", "tab"], ["now", "own", "won"], ["dog", "god"], ["pot", "top", "opt"], ["car", "arc"], ["sun"], ["silo", "oils", "soil"], ["night", "thing"]];
    const mix = (a) => { for (let i = a.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    return [mix(mix(families).slice(0, 2 + Math.floor(Math.random() * 3)).flat()).slice(0, 6)];
  },
  code: [
    ["groups = defaultdict(list)  # khóa -> các từ", "groups = defaultdict(list)  # key -> words"],
    "for word in strs:",
    ["    # khóa = các chữ cái đã sắp xếp", "    # key = the letters in sorted order"],
    "    key = \"\".join(sorted(word))",
    "    groups[key].append(word)",
    "return list(groups.values())",
  ],

  record([words]) {
    const n = words.length, steps = [], q = (w) => w === "" ? "\"\"" : w, s = (x) => x === 1 ? "" : "s", num = (x, k) => x.toLocaleString(k ? "en" : "vi");
    const sorted = (w) => [...w].map((c, k) => [c, k]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]);
    const map = new Map();
    words.forEach((w, i) => { const key = sorted(w).map((x) => x[0]).join(""); map.set(key, [...(map.get(key) || []), i]); });
    const all = [...map].map(([key, ids]) => ({ key, ids }));
    // Independent check: two words share a group exactly when their letter counts agree.
    const count = (w) => { const c = {}; for (const x of w) c[x] = (c[x] || 0) + 1; return c; };
    const alike = (a, b) => { const x = count(a), y = count(b); return a.length === b.length && Object.keys(x).every((k) => x[k] === y[k]); };
    if (n <= 40) all.forEach((g, a) => g.ids.forEach((i) => all.forEach((h, b) => h.ids.forEach((j) => { if (alike(words[i], words[j]) !== (a === b)) throw new Error("wrong groups"); }))));

    let groups = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, groups: groups.map((x) => ({ key: x.key, ids: [...x.ids] })), ...extra });
    const names = (ids) => ids.map((i) => q(words[i])).join(", ");
    push(0, ["Gom các từ cùng bộ chữ cái", "Group words made of the same letters"], ["Hai từ là <b>anagram</b> nếu đổi chỗ các chữ cái của từ này thì được từ kia. Hãy gom các anagram vào chung một nhóm.", "Two words are <b>anagrams</b> if rearranging the letters of one gives the other. Put all anagrams into the same group."]);
    const big = all.reduce((a, b) => b.ids.length > a.ids.length ? b : a);
    push(0, [`Ở đây có ${all.length} nhóm`, `Here there ${all.length === 1 ? "is" : "are"} ${all.length} group${s(all.length)}`], big.ids.length > 1 ? [`Ví dụ <b>${names(big.ids)}</b> dùng đúng cùng các chữ cái, mỗi chữ cùng số lần.`, `For example <b>${names(big.ids)}</b> use exactly the same letters, each the same number of times.`] : ["Không có hai từ nào cùng bộ chữ cái, nên <b>mỗi từ một nhóm</b>.", "No two words share the same letters, so <b>each word is its own group</b>."], { groups: all, plain: true });

    const pairs = n * (n - 1) / 2;
    push(1, ["So từng cặp từ?", "Compare every pair of words?"], pairs ? [`${n} từ có <b>${num(pairs, 0)}</b> cặp. Với 10.000 từ là gần <b>50 triệu</b> cặp, mỗi cặp lại phải so các chữ cái.`, `${n} words make <b>${num(pairs, 1)}</b> pair${s(pairs)}. 10,000 words make almost <b>50 million</b>, and each pair needs its letters compared.`] : ["Một từ thì không có cặp nào. Nhưng 10.000 từ có gần <b>50 triệu</b> cặp, mỗi cặp lại phải so các chữ cái.", "One word makes no pair. But 10,000 words make almost <b>50 million</b>, and each pair needs its letters compared."], { pairs: "all" });
    push(1, ["Cùng một việc làm đi làm lại", "The same work again and again"], n > 1 ? [`Riêng từ <b>${q(words[0])}</b> đã phải đếm chữ cái lại ${n - 1} lần, mỗi lần với một từ khác. Bản thân nó thì <b>có thay đổi gì đâu</b>.`, `The word <b>${q(words[0])}</b> alone has its letters examined ${n - 1} time${s(n - 1)}, once per other word, although the word itself <b>never changes</b>.`] : ["Khi có nhiều từ, mỗi từ bị xem lại chữ cái với từng từ khác, dù bản thân nó <b>không hề thay đổi</b>.", "With many words, each has its letters examined once per other word, although it <b>never changes</b>."], { pairs: "first" });

    const two = big.ids.length > 1 ? big.ids.slice(0, 2) : null;
    push(2, ["Cho mỗi từ một chiếc khóa", "Give every word a key"], two && words[two[0]] !== words[two[1]] ? [`Sắp xếp chữ cái: ${q(words[two[0]])} và ${q(words[two[1]])} đều thành <b>${q(big.key)}</b>. Anagram luôn ra <b>cùng khóa</b>, từ khác nhóm luôn ra khóa khác.`, `Sort the letters: ${q(words[two[0]])} and ${q(words[two[1]])} both become <b>${q(big.key)}</b>. Anagrams always get the <b>same key</b>, and other words never do.`] : ["Sắp xếp các chữ cái của từ. Anagram luôn ra <b>cùng một khóa</b>, còn từ khác nhóm luôn ra khóa khác.", "Sort the letters of the word. Anagrams always get the <b>same key</b>, and other words never do."], { lines: [0], demo: two || [0] });
    words.forEach((w, i) => {
      const order = sorted(w).map((x) => x[1]), key = order.map((k) => w[k]).join("");
      if (w.length > 1) push(2, [`Lấy từ ${q(w)}`, `Take ${q(w)}`], i ? ["Tách từ thành từng chữ cái để sắp xếp.", "Split it into letters, ready to sort."] : ["Tách từ thành từng chữ cái, theo đúng thứ tự trong từ.", "Split the word into letters, in the order they appear."], { cur: i, order: [...w].map((_, k) => k), lines: [1], bench: true });
      let at = groups.findIndex((x) => x.key === key);
      const fresh = at < 0;
      if (fresh) { groups.push({ key, ids: [] }); at = groups.length - 1; }
      const mates = names(groups[at].ids);
      groups[at].ids.push(i);
      const same = key === w;
      push(2, [`${q(w)} có khóa ${q(key)}`, `The key of ${q(w)} is ${q(key)}`], fresh ? [`${same ? "Chữ cái đã đúng thứ tự sẵn. " : ""}Chưa có khóa <b>${q(key)}</b> trong bảng băm, nên mở <b>nhóm mới</b> và bỏ ${q(w)} vào.`, `${same ? "The letters are already in order. " : ""}The map has no key <b>${q(key)}</b> yet, so start a <b>new group</b> and put ${q(w)} in it.`]
        : [`Khóa <b>${q(key)}</b> đã có rồi. Bỏ ${q(w)} vào cùng nhóm với ${mates}, <b>không phải so với từ nào</b>.`, `The key <b>${q(key)}</b> is already there. ${q(w)} joins ${mates}, <b>with no word compared</b>.`], { cur: i, order, hit: at, lines: [2, 3, 4], bench: true });
    });
    push(3, [`Xong: ${all.length} nhóm`, `Done: ${all.length} group${s(all.length)}`], ["Trả về các nhóm trong bảng băm. Thứ tự các nhóm không quan trọng.", "Return the groups held in the map. Their order does not matter."], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["n từ, mỗi từ dài nhất k chữ: sắp xếp hết <b>O(n · k log k)</b>. Nếu khóa là số lần xuất hiện của 26 chữ cái thì còn O(n · k). Bộ nhớ O(n · k).", "For n words of up to k letters, sorting takes <b>O(n · k log k)</b>. Using the 26 letter counts as the key makes it O(n · k). Memory is O(n · k)."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn gom những thứ tương đương, hãy tìm một <b>dạng chuẩn</b> chung cho chúng rồi dùng nó làm khóa bảng băm. So từng cặp trở thành tra bảng.", "To group equivalent things, find one <b>standard form</b> they all share and use it as a hash map key. Pair comparisons become lookups."]);
    return { words, answer: all.map((x) => x.ids.map((i) => words[i])), steps, rows: all.length, most: big.ids.length };
  },

  draw(st, g, { words, rows, most }) {
    const { W } = g, n = words.length, phone = W < 500, side = W >= 900, q = (w) => w === "" ? "\"\"" : w, long = Math.max(3, ...words.map((w) => w.length));
    const pitch = Math.min(phone ? 60 : 96, (W - 4) / n), w = Math.min(pitch - 5, phone ? 54 : 84), h = phone ? 34 : 42, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    const flat = st.part === 1, y = flat ? 120 : phone ? 46 : 54, size = phone ? 17 : 22, keyW = phone ? Math.max(56, long * 13) : 96;
    const placed = new Map(), bw = side ? keyW + 40 + most * (w + 8) : 0, open = st.plain || st.part === 3, bx = side ? open ? (W - bw) / 2 : Math.max(W * .46, W * .72 - bw / 2) : (W - Math.min(W, keyW + 34 + Math.max(3, most) * (w + 5))) / 2, by = open ? 90 : side ? 146 : 214, bh = h + (phone ? 6 : 12), step = w + (phone ? 5 : 8);
    st.groups.forEach((x, r) => x.ids.forEach((i, k) => placed.set(i, [bx + keyW + (phone ? 26 : 40) + w / 2 + k * step, by + r * bh])));
    // The row of words, with the empty place left by a word already filed.
    if (!open) g.text("wt", W / 2, flat ? y + h / 2 + 20 : 13, "strs", { size: 16, bold: true, c: "ink" });
    words.forEach((word, i) => {
      const spot = placed.get(i), cur = i === st.cur, at = spot || [X(i), y];
      if (spot && !st.plain && st.part < 3) g.box("gap" + i, X(i), y, w, h, { dash: true, fill: "none", layer: 0 });
      g.box("w" + i, at[0], at[1], w, h, { t: q(word), size, c: cur || st.pairs === "first" && !i ? "red" : spot ? "g2" : "line", fill: cur || spot ? "tint" : "pane", on: cur || st.pairs === "first" && !i, layer: 2 });
    });
    if (flat) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (st.pairs === "all" || !i) {
      const first = st.pairs === "first";
      g.line(`p${i}-${j}`, X(i), y - h / 2 - 3, X(j), y - h / 2 - 3, { bend: Math.min(88, 14 + (X(j) - X(i)) * (phone ? .24 : .15)), c: first ? "red" : "soft", w: first ? 2.5 : 1.5 });
    }
    if (st.demo) st.demo.forEach((i, r) => {
      const yy = 140 + r * (h + 16), key = [...words[i]].sort().join(""), dx = phone ? 82 : 110;
      g.box("dw" + r, W / 2 - dx, yy, w + 10, h, { t: q(words[i]), size, c: "red", fill: "tint" });
      g.line("da" + r, W / 2 - dx + w / 2 + 11, yy, W / 2 + dx - keyW / 2 - 8, yy, { arrow: true, c: "g1", w: 3 });
      g.text("dt" + r, (W / 2 - dx + w / 2 + W / 2 + dx - keyW / 2) / 2, yy - 13, ["sắp xếp", "sort"], { size: 14, c: "g1" });
      g.box("dk" + r, W / 2 + dx, yy, keyW, h, { t: q(key), size, bold: true, c: "g1", fill: "tint", on: true });
    });
    if (st.bench && st.cur !== undefined) {
      const word = words[st.cur], cx = side ? W * .22 : W / 2, ty = side ? 200 : 122, tp = Math.min(phone ? 44 : 56, (phone ? W - 10 : 420) / Math.max(1, word.length)), done = st.hit !== undefined;
      g.text("bt", cx, ty - tp / 2 - 13, done ? ["chữ cái đã sắp xếp = khóa", "sorted letters = key"] : ["các chữ cái của từ", "letters of the word"], { size: 16, c: done ? "g1" : "soft", bold: done });
      if (!word.length) g.text("no", cx, ty, ["từ rỗng", "empty word"], { size: 16 });
      st.order.forEach((k, p) => g.box(`l${st.cur}-${k}`, cx + (p - (word.length - 1) / 2) * tp, ty, tp - 6, tp - 6, { t: word[k], size: tp * .5, bold: true, c: done ? "g1" : "red", fill: "tint", on: done }));
    }
    if (st.groups.length && !st.plain) {
      g.text("mk", bx + keyW / 2, by - h / 2 - 16, ["khóa", "key"], { size: 15, c: "g1", bold: true });
      g.text("mw", bx + keyW + (phone ? 26 : 40), by - h / 2 - 16, ["các từ trong nhóm", "words in the group"], { a: "start", size: 15 });
    }
    st.groups.forEach((x, r) => {
      const hot = r === st.hit, yy = by + r * bh;
      if (st.plain) g.text("gn" + r, bx + keyW / 2, yy, [`nhóm ${r + 1}`, `group ${r + 1}`], { size: 15 });
      else g.box("k" + x.key, bx + keyW / 2, yy, keyW, h, { t: q(x.key), size, bold: true, c: "g1", fill: hot ? "tint" : "pane", on: hot });
      g.line("a" + x.key, bx + keyW + 3, yy, bx + keyW + (phone ? 20 : 32), yy, { arrow: true, c: hot ? "g1" : "soft", w: hot ? 3 : 2 });
    });
    g.text("floor", 0, (side ? 146 : 214) + (rows - 1) * bh + h / 2 - 4, "");
  },
};
