const KEYS = { 2: "abc", 3: "def", 4: "ghi", 5: "jkl", 6: "mno", 7: "pqrs", 8: "tuv", 9: "wxyz" };
const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 17, Letter Combinations of a Phone Number. A phone keypad lights up while a tree of choices grows branch by branch, and every leaf is one finished word. Viewers play, pause, step or scrub, switch language, change speed and try random digits. It reads like a backtracking tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính: 23", "Main example: 23"], input: ["23"] },
    four: { name: ["Phím bốn chữ: 79", "Four-letter keys: 79"], input: ["79"] },
    one: { name: ["Một phím: 5", "One key: 5"], input: ["5"] },
  },
  random() {
    const key = () => String(2 + Math.floor(Math.random() * 8));
    return [Math.random() < .15 ? key() : key() + key()];
  },
  code: [
    "if not digits: return []",
    "result, path = [], []",
    "def backtrack(i):",
    "    if i == len(digits):",
    "        result.append(\"\".join(path))",
    "        return",
    "    for ch in KEYS[digits[i]]:",
    ["        path.append(ch)    # chọn", "        path.append(ch)    # choose"],
    ["        backtrack(i + 1)   # đi sâu", "        backtrack(i + 1)   # explore"],
    ["        path.pop()         # bỏ ra", "        path.pop()         # undo"],
    "backtrack(0)",
    "return result",
  ],

  record([digits]) {
    const n = digits.length, steps = [], result = [], path = [], seen = [], groups = [...digits].map((d) => KEYS[d]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: path.join(""), seen: [...seen], words: result.length, ...extra });
    // Another way to count and list the words, to check the run.
    const goal = n ? groups.reduce((list, letters) => list.flatMap((w) => [...letters].map((ch) => w + ch)), [""]) : [];
    const product = groups.map((x) => x.length).join(" × "), sample = groups.map((x) => x[0]).join("");

    push(0, ["Bàn phím điện thoại cũ", "An old phone keypad"], n
      ? [`Mỗi phím từ 2 tới 9 mang ba hoặc bốn chữ cái. Người ta bấm <b>${digits}</b>. Có thể là những từ nào?`, `Each key from 2 to 9 carries three or four letters. Someone presses <b>${digits}</b>. Which words could it be?`]
      : ["Mỗi phím từ 2 tới 9 mang ba hoặc bốn chữ cái. Ở đây <b>chưa bấm phím nào</b>.", "Each key from 2 to 9 carries three or four letters. Here <b>no key was pressed</b>."]);
    push(0, n ? ["Mỗi phím chọn một chữ", "One letter per key"] : ["Đáp án là danh sách rỗng", "The answer is an empty list"], n
      ? [`Ví dụ chọn chữ đầu của mỗi phím thì được <b>${sample}</b>. Phải liệt kê <b>tất cả</b> các từ như vậy, thứ tự nào cũng được.`, `Taking the first letter of each key gives <b>${sample}</b>, for example. We must list <b>all</b> such words, in any order.`]
      : ["Không có phím thì không có từ nào để ghép.", "No keys, so there is no word to spell."], n ? { path: sample } : {});

    push(1, ["Mỗi phím một vòng lặp?", "One loop per key?"], n
      ? [`${n} phím thì viết ${n} vòng lặp lồng nhau. Nhưng lúc viết code ta <b>chưa biết có mấy phím</b>, nên không biết phải lồng bao nhiêu vòng.`, `${n} key${n === 1 ? " needs 1 loop" : `s need ${n} nested loops`}. But when we write the code we <b>do not know how many keys</b> will come, so we cannot know how many loops to nest.`]
      : ["Lúc viết code ta <b>chưa biết có mấy phím</b>, nên không biết phải lồng bao nhiêu vòng lặp.", "When we write the code we <b>do not know how many keys</b> will come, so we cannot know how many loops to nest."], { loops: true });
    push(1, n ? ["Số từ nhân lên rất nhanh", "The number of words multiplies"] : ["Chuỗi rỗng dễ trả về sai", "The empty input is easy to get wrong"], n
      ? [`Ở đây là <b>${product}${n > 1 ? " = " + goal.length : ""}</b> từ. Bốn phím bốn chữ đã có 4 × 4 × 4 × 4 = <b>256</b> từ, viết tay rất dễ sót.`, `Here that is <b>${product}${n > 1 ? " = " + goal.length : ""}</b> words. Four keys of four letters already give 4 × 4 × 4 × 4 = <b>256</b>, so it is easy to miss some by hand.`]
      : ["Nếu không xét riêng, thuật toán sẽ trả về một từ dài 0 chữ, tức là <b>[\"\"]</b> thay vì <b>[]</b>.", "Without a special check, the algorithm would return one word of length 0: <b>[\"\"]</b> instead of <b>[]</b>."], { times: n > 0 });

    if (n) {
      push(2, ["Biến các lựa chọn thành cây", "Turn the choices into a tree"], ["Mỗi tầng của cây là một phím, mỗi nhánh là một chữ. Đi từ gốc tới lá là <b>một từ</b>. Đệ quy tự lồng đủ số tầng cần thiết.", "Each level of the tree is a key, each branch a letter. Root to leaf spells <b>one word</b>. Recursion nests exactly as many levels as needed."], { tree: true, lines: [1, 10] });
      let popped = [], deep = 0, leaves = 0;
      const backtrack = (i) => {
        if (i === n) { result.push(path.join("")); return; }
        for (const ch of KEYS[digits[i]]) {
          path.push(ch);
          const word = path.join(""), leaf = i + 1 === n, undo = popped.length, back = popped.join(", ");
          seen.push(word);
          if (leaf) {
            push(2, [`Được từ “${word}”`, `The word “${word}”`], undo > 1
              ? [`Bỏ ${back}, chọn <b>${ch}</b>. Đủ ${n} chữ nên ghi lại.`, `Take back ${back} and choose <b>${ch}</b>. That is ${n} letters, so write it down.`]
              : undo ? leaves++ ? [`Bỏ <b>${back}</b> ra, thay bằng <b>${ch}</b>.`, `Take <b>${back}</b> back and choose <b>${ch}</b> instead.`] : [`<b>Bỏ ${back} ra</b> khỏi đường đi rồi mới chọn <b>${ch}</b>. Nhờ vậy cả cây chỉ dùng chung một đường đi.`, `<b>Take ${back} back</b> off the path, then choose <b>${ch}</b>. That is how the whole tree shares a single path.`]
              : [`Chọn <b>${ch}</b> cho phím ${digits[i]}. Đã đủ ${n} chữ, bằng số phím, nên <b>ghi từ này lại</b>.`, `Choose <b>${ch}</b> for key ${digits[i]}. The path now has ${n} letter${n === 1 ? "" : "s"}, one per key, so <b>write the word down</b>.`],
              { tree: true, now: word, words: result.length + 1, lines: undo ? [9, 6, 7, 8, 3, 4, 5] : [6, 7, 8, 3, 4, 5] });
          } else push(2, [`Chọn ${ch} cho phím ${digits[i]}`, `Choose ${ch} for key ${digits[i]}`], undo
            ? [`Phím ${digits[i + 1]} đã thử hết chữ. Quay lại, bỏ ${back}, chọn <b>${ch}</b> và làm y như vậy.`, `Key ${digits[i + 1]} has no letters left to try. Go back, drop ${back}, choose <b>${ch}</b> and do the same again.`]
            : [deep++ ? `Rồi đi tiếp xuống phím ${digits[i + 1]}.` : `Đường đi hiện là <b>${word}</b>. Chưa đủ ${n} chữ nên đi sâu xuống phím ${digits[i + 1]}.`, deep > 1 ? `Then go down to key ${digits[i + 1]}.` : `The path is now <b>${word}</b>. It is shorter than ${n} letters, so go down to key ${digits[i + 1]}.`],
            { tree: true, now: word, lines: undo ? [9, 6, 7, 8] : [2, 6, 7, 8] });
          popped = [];
          backtrack(i + 1);
          path.pop();
          popped.push(ch);
        }
      };
      backtrack(0);
    } else push(2, ["Rỗng thì trả về ngay", "Return at once when empty"], ["Kiểm tra <b>trước khi</b> bắt đầu đệ quy: không có phím nào thì trả về danh sách rỗng.", "Check <b>before</b> the recursion starts: with no keys, return an empty list."], { lines: [0] });
    if (result.join() !== goal.join()) throw new Error("recorded run differs from the product of the letter groups");

    push(3, ["Xong", "Done"], n ? [`Đã đi hết cây: <b>${result.length}</b> từ, đúng bằng số lá.`, `The whole tree is explored: <b>${result.length}</b> words, one per leaf.`] : ["Kết quả là danh sách rỗng <b>[]</b>.", "The result is the empty list <b>[]</b>."], { tree: n > 0, lines: n ? [11] : [0] });
    push(3, ["Chi phí", "Cost"], ["Với n phím có nhiều nhất <b>4ⁿ</b> từ, mỗi từ chép n chữ: thời gian <b>O(4ⁿ · n)</b>. Ngoài đáp án chỉ cần đường đi và đệ quy: <b>O(n)</b>.", "n keys give at most <b>4ⁿ</b> words, each n letters to copy: <b>O(4ⁿ · n)</b> time. Besides the answer, only the path and the recursion: <b>O(n)</b>."], { tree: n > 0 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khuôn quay lui gồm ba bước: <b>chọn, đi sâu, bỏ ra</b>. Dùng được mỗi khi phải liệt kê mọi cách chọn.", "Backtracking has three moves: <b>choose, explore, undo</b>. Use it whenever you must list every way to choose."], { tree: n > 0 });
    return { digits, answer: result, steps };
  },

  draw(st, g, { digits, answer }) {
    const { W } = g, phone = W < 640, n = digits.length, tone = ["g0", "g1", "g3", "g4"], depth = st.path.length;
    // Keypad: 2 to 9 in two rows on a phone, a real 3 by 3 pad on a wide screen.
    const kw = phone ? 50 : 66, kh = phone ? 46 : 54, cols = phone ? 4 : 3, padW = cols * kw, left = phone ? 0 : Math.max(0, (W - 1000) / 2);
    const turn = st.now ? n && digits[st.now.length - 1] : null;
    for (let d = phone ? 2 : 1; d <= 9; d++) {
      const q = phone ? d - 2 : d - 1, x = left + (q % cols + .5) * kw, y = 26 + (Math.floor(q / cols) + .5) * kh, lv = digits.indexOf(String(d)), use = lv >= 0, level = turn === String(d) ? st.now.length - 1 : lv;
      g.box("k" + d, x, y, kw - 6, kh - 6, { c: use ? tone[level] : "line", fill: use ? "tint" : "pane", on: use && (turn ? turn === String(d) : true), r: 8 });
      g.text("kd" + d, x, y - (d === 1 ? 0 : 9), String(d), { size: 16, bold: true, c: use ? tone[level] : "ink" });
      if (d > 1) g.text("kl" + d, x, y + 10, KEYS[d], { size: 14, c: use ? "ink" : "soft" });
    }
    g.text("pad", left + padW / 2, 10, ["bàn phím", "keypad"], { size: 14 });

    // The keys pressed, with the letter chosen for each one below it.
    const mid = phone ? (padW + W) / 2 : left + padW / 2, sy = phone ? 26 : 26 + 3 * kh + 34, sw = 42;
    if (n) {
      g.text("sl", mid, sy - 16, ["phím đã bấm", "keys pressed"], { size: 14 });
      [...digits].forEach((d, i) => {
        const x = mid + (i - (n - 1) / 2) * (sw + 8);
        g.box("s" + i, x, sy + 15, sw, 30, { t: d, size: 18, c: tone[i], fill: "tint" });
        g.box("p" + i, x, sy + 57, sw, 36, { t: st.path[i] || "", size: 21, c: i < depth ? tone[i] : "line", dash: i >= depth, on: st.now && i === depth - 1, bold: true });
      });
      g.text("pl", mid, sy + 90, ["đường đi (path)", "path"], { size: 14 });
    } else g.text("sl", mid, sy + 30, ["chưa bấm phím nào", "nothing pressed"], { size: 14 });

    const x0 = phone ? 2 : left + padW + 50, x1 = phone ? W - 2 : W - left, cx = (x0 + x1) / 2, top = phone ? 150 : 24;
    if (st.loops) for (let i = 0; i <= n; i++) {
      const more = i === n, w = Math.min(330, x1 - x0) - i * 34, h = 150 - i * 40, y = top + i * 32 + h / 2 - 4;
      g.box("lp" + i, cx, y, w, h, { layer: 0, c: more ? "red" : tone[i], fill: "none", dash: more, on: more, r: 8 });
      g.text("lt" + i, cx - w / 2 + 12, y - h / 2 + 17, more ? ["còn mấy vòng nữa?", "how many more loops?"] : [`lặp qua ${KEYS[digits[i]]}`, `loop over ${KEYS[digits[i]]}`], { a: "start", size: 15, c: more ? "red" : tone[i], bold: more });
    }
    if (st.times) {
      const cell = 40, wide = n * 92 - 22;
      [...digits].forEach((d, i) => {
        const x = cx - wide / 2 + 35 + i * 92;
        [...KEYS[d]].forEach((ch, k) => g.box(`t${i}${k}`, x, top + 16 + k * 36, cell, 30, { t: ch, size: 18, c: tone[i], fill: "tint" }));
        if (i) g.text("x" + i, x - 46, top + 52, "×", { size: 22, bold: true, c: "ink" });
      });
      g.text("tt", cx, top + 172, [`${[...digits].map((d) => KEYS[d].length).join(" × ")}${n > 1 ? " = " + answer.length : ""} từ`, `${[...digits].map((d) => KEYS[d].length).join(" × ")}${n > 1 ? " = " + answer.length : ""} words`], { size: 18, bold: true, c: "red" });
    }
    const gap = n > 1 ? 72 : 90, low = top + gap * Math.max(1, n);
    if (st.tree) {
      const pitch = Math.min(78, (x1 - x0) / answer.length), r = Math.min(17, pitch * .45), at = (word) => {
        // The middle of the leaves that start with this prefix.
        const own = answer.map((w, k) => w.startsWith(word) ? k : -1).filter((k) => k >= 0);
        return cx + ((own[0] + own[own.length - 1]) / 2 - (answer.length - 1) / 2) * pitch;
      };
      g.box("root", cx, top, phone ? 70 : 84, 28, { t: ["bắt đầu", "start"], size: 14, r: 14, c: "soft" });
      // Branches not explored yet, as a faint outline.
      const later = new Set(answer.flatMap((w) => [...w].map((_, k) => w.slice(0, k + 1))).filter((w) => !st.seen.includes(w)));
      later.forEach((word) => {
        const i = word.length, x = at(word), y = top + gap * i, R = i === n ? r : 17, px = i > 1 ? at(word.slice(0, -1)) : cx;
        g.line("o" + word, px, y - gap + (i > 1 ? 17 : 15), x, y - R - 1, { c: "soft", w: 1, dim: true });
        g.box("m" + word, x, y, R * 2, R * 2, { r: R, c: "soft", fill: "none", dash: true, dim: true });
      });
      st.seen.forEach((word) => {
        const i = word.length, x = at(word), y = top + gap * i, on = st.now?.startsWith(word), now = word === st.now, px = i > 1 ? at(word.slice(0, -1)) : cx, py = y - gap;
        g.line("e" + word, px, py + (i > 1 ? 17 : 15), x, y - (i === n ? r : 17) - 1, { c: on ? "red" : tone[i - 1], w: on ? 4 : 2 });
        const R = i === n ? r : 17;
        g.box("n" + word, x, y, R * 2, R * 2, { t: word[i - 1], size: Math.max(13, R * 1.05), r: R, c: now ? "red" : tone[i - 1], fill: "tint", on, pop: now && pitch > 40 });
        if (i === n) g.text("w" + word, x, y + r + 16 + (pitch < 26 && answer.indexOf(word) % 2 ? 19 : 0), word, { size: pitch < 30 ? 14 : 16, bold: true, c: now ? "red" : "g2" });
      });
      g.text("count", cx, low + (phone ? 66 : 72), [`đã ghi ${st.words} từ`, st.words === 1 ? "1 word written down" : `${st.words} words written down`], { size: 15, c: "g2", bold: true });
    }
    g.text("floor", 0, Math.max(low + 66, sy + 92), "");
  },
};
