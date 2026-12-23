const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 140, Word Break II. Dictionary words lie as bars under the string, the search walks from bar to bar, and the sentences for each remaining part are written in a memo so that they are never worked out twice. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["catsanddog", ["cat", "cats", "and", "sand", "dog"]] },
    sun: { name: ["Ba câu", "Three sentences"], input: ["sunflowerpot", ["sun", "flower", "pot", "flowerpot", "sunflower"]] },
    none: { name: ["Không tách được", "No sentence"], input: ["catsandog", ["cats", "dog", "sand", "and", "cat"]] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)];
    for (;;) {
      const words = [...new Set(Array.from({ length: 4 }, () => Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => pick("abc")).join("")))];
      const s = Array.from({ length: 4 }, () => pick(words)).join("") + (Math.random() < .15 ? "c" : ""), M = this.map(s, words);
      if (s.length < 5 || s.length > 10 || M.lanes > 4) continue;
      const { memo } = this.solve(s, words), lines = memo.reduce((a, m) => a + Math.max(1, m[1].length), 0);
      if (lines <= 8) return [s, words];
    }
  },
  // Every place where a dictionary word fits, packed into lanes.
  map(s, words) {
    const bars = [], ends = [], set = new Set(words);
    for (let a = 0; a < s.length; a++) for (let e = a + 1; e <= s.length; e++) if (set.has(s.slice(a, e))) {
      let lane = ends.findIndex((x) => x <= a);
      if (lane < 0) lane = ends.length;
      ends[lane] = e;
      bars.push({ a, e, lane });
    }
    return { s, bars, lanes: ends.length };
  },
  // The memo in the order in which it is filled.
  solve(s, words) {
    const { bars } = this.map(s, words), memo = [], known = {};
    const from = (a) => {
      if (a === s.length) return [""];
      if (known[a]) return known[a];
      const out = [];
      for (const b of bars) if (b.a === a) for (const rest of from(b.e)) out.push(s.slice(a, b.e) + (rest ? " " + rest : ""));
      known[a] = out;
      memo.push([a, out]);
      return out;
    };
    return { all: from(0), memo };
  },
  code: [
    "def sentences_from(start):",
    ['    if start == n: return [""]   # một câu rỗng', '    if start == n: return [""]   # one empty sentence'],
    "    if start in memo: return memo[start]",
    "    result = []",
    "    for end in range(start + 1, n + 1):",
    "        word = s[start:end]",
    "        if word in words:",
    "            for rest in sentences_from(end):",
    '                result.append((word + " " + rest).strip())',
    "    memo[start] = result",
    "    return result",
    "return sentences_from(0)",
  ],

  record([s, dict]) {
    const steps = [], n = s.length, D = this.map(s, dict), sure = this.solve(s, dict).all, b = (w) => `<b>${w}</b>`, few = (k) => `${k} ${k === 1 ? "sentence" : "sentences"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, D, mark: {}, memo: [], ...extra });
    // How often each start is solved when nothing is remembered.
    const visits = (M) => { const v = Array(M.s.length + 1).fill(0); v[0] = 1; for (let a = 0; a < M.s.length; a++) for (const x of M.bars) if (x.a === a) v[x.e] += v[a]; return v; };
    const key = (x) => x.a + "-" + x.e;

    push(0, ["Chèn dấu cách để thành câu", "Add spaces to make a sentence"], [`Cắt ${b(s)} thành các từ có trong từ điển. Phải liệt kê <b>mọi cách cắt</b>, một từ được dùng nhiều lần.`, `Cut ${b(s)} into words of the dictionary. List <b>every way</b> to do it; a word may be used many times.`], { words: true });
    push(0, sure.length ? [`Ở đây có ${sure.length} câu`, `Here: ${few(sure.length)}`] : ["Ở đây không cắt được", "Here it cannot be done"], [`Mỗi thanh là một chỗ đặt vừa một từ. Một câu là chuỗi thanh <b>nối đuôi nhau</b> từ đầu tới cuối. ${sure.length ? `Ví dụ: ${b(sure[0])}.` : "Ở đây không có chuỗi nào như thế."}`, `Each bar is a place where a word fits. A sentence is a chain of bars, <b>end to end</b>, from start to finish. ${sure.length ? `For example: ${b(sure[0])}.` : "Here there is no such chain."}`], { mark: sure.length ? (() => { const m = {}; let a = 0; sure[0].split(" ").forEach((w) => { m[a + "-" + (a + w.length)] = "good"; a += w.length; }); return m; })() : {} });

    // Longest word first, without coming back.
    const long = {}, took = [];
    let at = 0;
    for (;;) { const x = D.bars.filter((y) => y.a === at).pop(); if (!x) break; long[key(x)] = "live"; took.push(s.slice(x.a, x.e)); at = x.e; }
    push(1, ["Tham: cứ lấy từ dài nhất", "Greedy: always take the longest word"], took.length ? [`Từ trái sang được: ${b(took.join(" "))}. ${at === n ? sure.length > 1 ? `Đó mới là <b>1 trong ${sure.length}</b> câu, các câu khác bị bỏ sót.` : "Lần này may mắn đủ, nhưng nếu còn câu khác thì sẽ <b>bỏ sót</b>." : `Rồi <b>kẹt</b> ở “${s.slice(at)}”. ${sure.length ? `Vậy mà thật ra có ${sure.length} câu.` : "Kẹt một lần chưa đủ để kết luận là không có câu nào."}`}`, `From the left this gives ${b(took.join(" "))}. ${at === n ? sure.length > 1 ? `That is only <b>1 of ${sure.length}</b> sentences; the others are missed.` : "Lucky this time, but if there were other sentences it would <b>miss</b> them." : `Then it is <b>stuck</b> at “${s.slice(at)}”. ${sure.length ? `Yet there ${sure.length > 1 ? `are ${sure.length} sentences` : "is 1 sentence"}.` : "Being stuck once does not prove that no sentence exists."}`}`] : ["Ngay đầu chuỗi đã không có từ nào vừa. Ở chuỗi khác, cách này lấy được nhiều nhất một câu và <b>bỏ sót</b> các câu còn lại.", "No word fits even at the start. On other strings this way finds at most one sentence and <b>misses</b> the rest."], { mark: long });
    const own = visits(D), many = own.slice(1, n).some((v) => v > 1), T = many ? D : this.map("aaaaab", ["a", "aa"]), v = visits(T), top = Math.max(...v.slice(0, T.s.length)), spot = v.indexOf(top);
    push(1, ["Thử hết thì làm đi làm lại", "Trying everything repeats work"], [`${many ? "" : "Thử aaaaab với từ a và aa. "}Số dưới mỗi vị trí là số lần phải cắt phần còn lại từ đó. “${T.s.slice(spot)}” bị làm tới <b>${top} lần</b>. Chuỗi dài hơn thì số lần có thể tăng theo cấp số nhân.`, `${many ? "" : "Take aaaaab with the words a and aa. "}The number under each position says how often the rest from there gets split. “${T.s.slice(spot)}” is worked out <b>${top} times</b>. On longer strings this can grow exponentially.`], { D: T, times: v });

    push(2, ["Hỏi một lần, ghi vào sổ", "Ask once, write it down"], ["Các câu cho phần còn lại <b>chỉ phụ thuộc vị trí bắt đầu</b>, không phụ thuộc ta đã tới đó bằng cách nào. Vậy làm xong vị trí nào thì ghi vào sổ (memo), lần sau chỉ việc đọc.", "The sentences for the rest <b>depend only on where it starts</b>, not on how we got there. So write each finished position in a memo and just read it next time."], { lines: [0] });
    const memo = [], known = {}, mark = {}, path = [], small = steps.length + D.bars.length < 60 && sure.length < 40;
    const now = (extra) => ({ memo: memo.map((m) => [...m]), mark: { ...mark }, path: path.map(key), ...extra });
    const add = (title, text, extra) => { if (small) push(2, title, text, now(extra)); };
    const from = (a) => {
      const rest = s.slice(a), mine = D.bars.filter((x) => x.a === a), out = [];
      if (!mine.length) add([`Vị trí ${a}: “${rest}” bị kẹt`, `Position ${a}: “${rest}” is stuck`], ["Không từ nào trong từ điển bắt đầu ở đây. Ghi vào sổ: <b>không có câu nào</b>. Lần sau tới đây sẽ biết ngay.", "No dictionary word fits here. Write in the memo: <b>no sentence</b>. Next time we will know at once."], { at: a, lines: [3, 4, 5, 6, 9] });
      else add([`Vị trí ${a}: còn “${rest}”`, `Position ${a}: “${rest}” is left`], [`Các từ đặt vừa ở đây: ${b(mine.map((x) => s.slice(a, x.e)).join(", "))}. Thử lần lượt từng từ.`, `Words that fit here: ${b(mine.map((x) => s.slice(a, x.e)).join(", "))}. Try them one by one.`], { at: a, open: mine.map(key), lines: [0, 3, 4, 5, 6] });
      for (const x of mine) {
        const word = s.slice(a, x.e), k = key(x);
        path.push(x);
        let got;
        if (x.e === n) { got = [""]; add([`${word}: chạm cuối chuỗi`, `${word}: reaches the end`], ["Không còn gì phải cắt, nên phần sau là <b>một câu rỗng</b>. Từ này tự nó đã thành câu cho phần còn lại.", "Nothing is left to split, so what follows is <b>one empty sentence</b>. This word alone completes the rest."], { at: a, lines: [1, 7, 8] }); }
        else if (known[x.e]) { got = known[x.e]; add([`${word}: vị trí ${x.e} đã có trong sổ`, `${word}: position ${x.e} is in the memo`], got.length ? [`Đọc luôn: ${b(got.join(" / "))}. <b>Không phải làm lại</b>.`, `Just read it: ${b(got.join(" / "))}. <b>No work repeated</b>.`] : ["Sổ ghi là không có câu nào, nên <b>bỏ qua ngay</b>.", "The memo says there is no sentence, so <b>skip it at once</b>."], { at: x.e, read: x.e, lines: [2, 7] }); }
        else { add([`Chọn ${word}, đi tiếp`, `Take ${word} and go on`], [`Giờ cần mọi câu cho phần còn lại, “${b(s.slice(x.e))}”, bắt đầu ở vị trí ${x.e}.`, `Now we need every sentence for the rest, “${b(s.slice(x.e))}”, starting at position ${x.e}.`], { at: x.e, lines: [6, 7] }); got = from(x.e); }
        got.forEach((r) => out.push(word + (r ? " " + r : "")));
        path.pop();
        mark[k] = got.length ? "good" : "dead";
      }
      known[a] = out;
      memo.push([a, out]);
      if (mine.length) add([`Xong vị trí ${a}, ghi vào sổ`, `Position ${a} is done: write it down`], out.length ? [`Ghép mỗi từ với từng câu của phần sau nó: được ${b(out.length + " câu")} cho “${rest}”.`, `Join each word with every sentence that can follow it: ${b(few(out.length))} for “${rest}”.`] : [`Từ nào đi tiếp cũng kẹt. Ghi: <b>không có câu nào</b> cho “${rest}”.`, `Every word leads to a dead end. Write: <b>no sentence</b> for “${rest}”.`], { at: a, fresh: a, lines: [8, 9, 10] });
      return out;
    };
    const answer = from(0);
    if (!small) push(2, ["Chạy hết chuỗi", "Run through the string"], ["Mỗi vị trí được làm đúng một lần.", "Each position is worked out exactly once."]);
    // Independent check: build forward, position by position.
    if (sure.length < 1000) {
      const ways = Array.from({ length: n + 1 }, () => []);
      ways[0] = [""];
      if (own[n] === answer.length && own[n] < 1000) for (let a = 0; a < n; a++) for (const x of D.bars) if (x.a === a && own[n]) ways[x.e].push(...ways[a].map((w) => (w ? w + " " : "") + s.slice(a, x.e)));
      if (own[n] !== answer.length || own[n] && ways[n].sort().join() !== [...answer].sort().join()) throw new Error("recorded run differs from building forward");
    }
    const look = { memo: small ? memo : [], mark, end: true };
    push(3, answer.length ? [`Đáp án: ${answer.length} câu`, `Answer: ${few(answer.length)}`] : ["Đáp án: danh sách rỗng", "Answer: an empty list"], answer.length ? [`Chính là dòng của vị trí 0 trong sổ: ${b(answer.slice(0, 4).join(" / "))}${answer.length > 4 ? "..." : ""}`, `It is the memo entry for position 0: ${b(answer.slice(0, 4).join(" / "))}${answer.length > 4 ? "..." : ""}`] : ["Vị trí 0 trong sổ ghi: không có câu nào.", "The memo entry for position 0 says: no sentence."], { ...look, fresh: 0, lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vị trí chỉ làm <b>một lần</b>, thử tối đa n điểm cuối: O(n²), cộng <b>tổng độ dài các câu</b> phải viết ra. Số câu có thể rất lớn, không cách nào tránh được.", "Each position is worked out <b>once</b>, trying up to n ends: O(n²), plus the <b>total length of the sentences</b> to write. There can be very many, and no method avoids that."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Nếu phần việc còn lại chỉ phụ thuộc <b>một con số</b>, hãy ghi đáp án theo con số đó. Đó là quay lui có nhớ (memoization).", "If the work that remains depends on <b>one number</b> only, store its answer under that number. That is backtracking with memoization."], look);
    return { n, dict, D, lines: small ? memo.reduce((a, m) => a + Math.max(1, m[1].length), 0) : 0, answer, steps };
  },

  draw(st, g, { dict, D: own, lines }) {
    const { W } = g, D = st.D, s = D.s, n = s.length, side = W >= 640, mapW = side ? Math.min(W * .62, 720) : W, x00 = side ? (W - mapW - 220) / 2 : 0;
    const p = Math.min(side ? 68 : 46, (mapW - 26) / n), x0 = x00 + (mapW - p * n) / 2, X = (k) => x0 + k * p, c = p - 3, y = side ? 38 : 28, my = y + c / 2 + 16, ly = my + 34, lh = side ? 44 : 34;
    const lit = (st.path || []).map((k) => k.split("-").map(Number));
    [...s].forEach((ch, i) => {
      const used = lit.some(([a, e]) => i >= a && i < e), hot = st.at !== undefined && i >= st.at && !used;
      g.box("c" + i, X(i) + p / 2, y, c, c, { t: ch, size: Math.min(24, c * .6), c: used ? "g0" : hot ? "red" : "line", fill: used ? "tint" : "pane", edge: used || hot ? 2 : 1 });
    });
    for (let k = 0; k <= n; k++) {
      const at = st.at === k, times = st.times?.[k];
      if (at) g.line("here", X(k), my + 12, X(k), ly + own.lanes * lh - 14, { c: "red", w: 2, dash: true });
      g.text("m" + k, X(k), my, k, { size: at ? 16 : 13, bold: at, c: at ? "red" : "soft" });
      if (times && k < n) g.text("t" + k, X(k), ly + D.lanes * lh - 4, "×" + times, { size: 15, bold: times > 1, c: times > 1 ? "red" : "soft" });
    }
    for (const b of D.bars) {
      const k = b.a + "-" + b.e, live = st.path?.includes(k) || st.mark[k] === "live", good = st.mark[k] === "good", dead = st.mark[k] === "dead", open = st.open?.includes(k);
      const word = s.slice(b.a, b.e), wide = (b.e - b.a) * p - 5;
      g.box("b" + s + k, (X(b.a) + X(b.e)) / 2, ly + b.lane * lh, wide, side ? 34 : 27, { t: word, size: Math.min(side ? 19 : 16, wide / word.length * 1.55), c: live ? "g0" : open ? "red" : good ? "g2" : dead ? "soft" : "line", on: live || open, edge: good || dead ? 2 : 1, dash: dead && !live, fill: live ? "solid" : good ? "tint" : "pane", bold: good, dim: dead && !live && .7 });
    }
    const low = ly + Math.max(own.lanes, D.lanes) * lh;
    if (st.words) g.text("dict", x00 + mapW / 2, low + 14, [`từ điển: ${dict.join(", ")}`, `dictionary: ${dict.join(", ")}`], { size: side ? 15 : 13.5 });
    // The memo: one line per sentence.
    const mx = side ? x00 + mapW + 36 : 8, top = side ? 14 : low + 18, row = side ? 30 : 23;
    if (!st.words && !st.times && lines) {
      let r = 1;
      g.text("mh", mx, top, st.memo.length ? ["sổ (memo): vị trí → các câu", "memo: position → sentences"] : ["sổ (memo): còn trống", "memo: still empty"], { a: "start", size: 14 });
      for (const [a, list] of st.memo) {
        const hot = st.read === a || st.fresh === a, start = r;
        (list.length ? list : [["không có câu nào", "no sentence"]]).forEach((t, i) => {
          g.text(`e${a}-${i}`, mx + 44, top + 6 + r * row, t, { a: "start", size: side ? 18 : 16, c: hot ? "red" : list.length ? "g2" : "soft", bold: hot });
          r++;
        });
        g.box("k" + a, mx + 16, top + 6 + start * row, 28, side ? 22 : 19, { t: a, size: 14, c: hot ? "red" : "g2", edge: 2, fill: hot ? "tint" : "pane", bold: true });
      }
    }
    g.text("floor", 0, Math.max(low + 14, lines ? top + 6 + lines * row : 0), "");
  },
};
