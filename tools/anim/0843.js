const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 843, Guess the Word. The words slide into rows by the reply each would give to a guess, the longest row shows how many words can survive in the worst case, and the minimax guess keeps that row shortest. Viewers play, pause, step or scrub, switch language, change speed and try random word lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["planet", "plants", "garden", "gander", "market", "marker", "silver", "sliver", "winter", "wonder", "hunter", "hunger"], "hunger", 10] },
    four: { name: ["Cần 4 lần đoán", "Four guesses"], input: [["silver", "dinner", "marker", "single", "planet", "castle", "sliver", "letter", "kettle", "carton", "corner", "wonder"], "letter", 10] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [["acckzz", "ccbazz", "eiowzz", "abcczz"], "acckzz", 10] },
  },
  random() {
    const pool = ["planet", "plants", "garden", "gander", "market", "marker", "silver", "sliver", "winter", "wonder", "hunter", "hunger", "banker", "barber", "carbon", "canyon", "castle", "candle", "handle", "tender", "single", "jungle", "finger", "ginger", "dinner", "letter", "better", "butter", "button", "cotton", "carton", "burden", "golden", "harden", "hidden", "sister", "porter", "corner", "border", "bottle", "battle", "cattle", "kettle"];
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const words = pool.slice(0, 8 + Math.floor(Math.random() * 5));
    return [words, words[Math.floor(Math.random() * words.length)], 10];
  },
  limit: 5000,
  code: [
    "candidates = list(words)",
    "while candidates:",
    "    pool = words if len(candidates) > 2 else candidates",
    "    best, best_key = None, None",
    "    for w in pool:",
    "        groups = [0] * (size + 1)",
    "        for v in candidates: groups[matches(w, v)] += 1",
    "        key = (max(groups), w not in candidates)",
    "        if best_key is None or key < best_key: best, best_key = w, key",
    "    m = master.guess(best)",
    "    if m == size: return",
    "    candidates = [v for v in candidates",
    "                  if v != best and matches(best, v) == m]",
  ],

  record([words, secret, allowed]) {
    const n = words.length, L = words[0].length, steps = [], goal = words.indexOf(secret);
    const matches = (a, b) => { let m = 0; for (let i = 0; i < L; i++) if (a[i] === b[i]) m++; return m; };
    const every = words.map((_, i) => i), history = [];
    let alive = [...every];
    const split = (w, from) => { const g = Array.from({ length: L + 1 }, () => []); for (const v of from) g[matches(words[w], words[v])].push(v); return g; };
    const worst = (w, from) => Math.max(...split(w, from).map((x) => x.length));
    const log = () => history.map(([w, m]) => ({ c: "g0", t: `${words[w]} → <strong>${m}</strong>` }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, view: "grid", alive: [...alive], probe: null, reply: null, ...extra });
    const left = (k) => [`${k} từ`, `${k} word${k === 1 ? "" : "s"}`];

    /* 1. the problem */
    push(0, ["Một từ bí mật trong danh sách", "One secret word in the list"], [`Có ${left(n)[0]}, một từ trong đó là <b>từ bí mật</b>. Ta phải đoán trúng nó, tối đa ${allowed} lần đoán.`, `${n > 1 ? `Among these ${n} words, one is` : "The only word here is"} the <b>secret</b>. We must guess it, using at most ${allowed} guesses.`]);
    const demo = every.filter((i) => i !== goal).sort((a, b) => matches(words[b], secret) - matches(words[a], secret))[0] ?? goal, dm = matches(words[demo], secret);
    push(0, ["Mỗi lần đoán được một con số", "Every guess returns one number"], [`Giả sử bí mật là “${secret}”. Đoán “${words[demo]}” thì được đáp <b>${dm}</b>: có ${dm} vị trí trùng chữ với từ bí mật.`, `Suppose the secret is “${secret}”. Guess “${words[demo]}” and the reply is <b>${dm}</b>: ${dm} position${dm === 1 ? " holds" : "s hold"} the same letter as the secret.`], { probe: demo, reply: dm, open: true });
    push(0, ["Chỉ có con số, không biết chỗ nào", "Only the number, not the places"], [`Thật ra ta không thấy từ bí mật. Ta chỉ nhận được số ${dm}, <b>không biết</b> những chữ nào trùng.`, `In truth we do not see the secret. We only get the number ${dm} and are <b>not told</b> which letters match.`], { probe: demo, reply: dm });

    /* 2. the trap */
    push(1, ["Đoán lần lượt từ đầu danh sách?", "Guess down the list, one by one?"], [`Xui thì từ bí mật nằm cuối, phải đoán ${left(n)[0]}. Với 100 từ mà chỉ được 10 lần đoán thì gần như chắc thua. Phải <b>tận dụng con số</b> được đáp.`, `In bad luck the secret is last, after ${n} guess${n > 1 ? "es" : ""}. With 100 words and only 10 guesses we would very likely lose. We must <b>use the reply</b>.`]);
    const g0 = split(0, every), w0 = worst(0, every), bestAll = Math.min(...every.map((w) => worst(w, every)));
    push(1, ["Xếp các từ theo câu trả lời", "Sort the words by reply"], [`Đoán thử “${words[0]}”. Mỗi hàng gồm các từ sẽ cho <b>cùng một câu trả lời</b>. Nghe đáp xong, chỉ còn giữ lại đúng một hàng.`, `Say we guess “${words[0]}”. Each row holds the words that would give <b>the same reply</b>. Once we hear the reply, only one row stays.`], { view: "rows", probe: 0 });
    push(1, w0 > bestAll ? ["Đoán bừa có thể giữ lại quá nhiều", "A careless guess can keep too many"] : ["Từ đầu tiên này lại ổn, nhưng đó là may", "This first word is fine, by luck"], [`Xui nhất còn tới <b>${left(w0)[0]}</b>. Với chữ ngẫu nhiên, khoảng 79% các cặp từ không trùng vị trí nào, nên đoán bừa hay nhận đáp 0 và <b>gần như không loại được ai</b>.`, `At worst <b>${left(w0)[1]}</b> can remain. With random letters about 79% of word pairs match nowhere, so a careless guess often gets a 0 and <b>rules out very little</b>.`], { view: "rows", probe: 0, big: g0.findIndex((x) => x.length === w0) });

    /* 3. the solution */
    push(2, ["Chìa khóa: tính cho trường hợp xui nhất", "The key: plan for the worst reply"], ["Với mỗi từ, xem <b>hàng dài nhất</b> có mấy từ: đó là số từ còn lại nếu xui nhất. Chọn từ có số này <b>nhỏ nhất</b>. Cách này gọi là minimax.", "For each word, look at its <b>longest row</b>: that many words remain if we are unlucky. Pick the word with the <b>smallest</b> such number. This is called minimax."], { view: "rows", probe: 0, big: g0.findIndex((x) => x.length === w0), lines: [0, 1] });
    let done = false, turn = 0;
    while (alive.length && !done) {
      turn++;
      const small = alive.length <= 2, pool = small ? alive : every, live = new Set(alive), before = [...alive];
      let best = null, key = null;
      const scores = {};
      for (const w of pool) {
        const k = scores[w] = worst(w, alive), out = live.has(w) ? 0 : 1;
        if (!key || k < key[0] || k === key[0] && out < key[1]) { best = w; key = [k, out]; }
      }
      if (pool.some((w) => scores[w] < key[0])) throw new Error("the guess is not the minimax one");
      const groups = split(best, alive), m = matches(words[best], secret), rest = groups[m].filter((v) => v !== best);
      if (!small) {
        const ties = pool.filter((w) => scores[w] === key[0]).length;
        push(2, [`Lần ${turn}: chấm điểm mọi từ`, `Guess ${turn}: score every word`], [`Số bên cạnh là số từ còn lại khi xui nhất. Nhỏ nhất là <b>${key[0]}</b>, chọn “${words[best]}”.${key[1] ? " Từ này đã bị loại, nhưng <b>vẫn dùng để đoán</b> được vì nó chia tốt hơn." : ties > 1 ? " Khi bằng điểm, ưu tiên từ còn có thể là bí mật, rồi tới từ đứng trước." : ""}`, `The number beside a word is how many remain at worst. The smallest is <b>${key[0]}</b>, so pick “${words[best]}”.${key[1] ? " It is already ruled out, yet it is <b>still a useful guess</b> because it splits better." : ties > 1 ? " On a tie, prefer a word that may still be the secret, then the earlier one." : ""}`], { scores, probe: best, calc: log(), lines: [2, 3, 4, 5, 6, 7, 8] });
        push(2, [`“${words[best]}” chia ${left(alive.length)[0]} thành hàng`, `“${words[best]}” splits ${left(alive.length)[1]}`], [`Dù đáp số nào, cũng chỉ còn <b>tối đa ${left(key[0])[0]}</b>.`, `Whatever the reply is, <b>at most ${left(key[0])[1]}</b> can remain.`], { view: "rows", probe: best, big: groups.findIndex((x) => x.length === key[0]), calc: log(), lines: [5, 6, 7] });
      }
      history.push([best, m]);
      if (m === L) {
        done = true;
        push(2, [`Lần ${turn}: đoán “${words[best]}”, trúng!`, `Guess ${turn}: “${words[best]}” is right!`], [small ? before.length === 1 ? `Chỉ còn đúng một từ nên cứ đoán nó. Được đáp <b>${L}</b>: mọi vị trí đều trùng.` : `Còn 2 từ thì cứ đoán thẳng một từ. Được đáp <b>${L}</b>: mọi vị trí đều trùng.` : `Được đáp <b>${L}</b>: mọi vị trí đều trùng. Trúng ngay từ bí mật.`, small ? before.length === 1 ? `Only one word is left, so guess it. The reply is <b>${L}</b>: every position matches.` : `With 2 words left, simply guess one. The reply is <b>${L}</b>: every position matches.` : `The reply is <b>${L}</b>: every position matches. We hit the secret itself.`], { view: "rows", probe: best, reply: m, keep: L, won: true, open: true, calc: log(), lines: [9, 10] });
      } else {
        push(2, [`Lần ${turn}: đáp ${m}`, `Guess ${turn}: the reply is ${m}`], [`${small ? `Còn 2 từ, đoán thử “${words[best]}”: không trúng. ` : ""}Từ bí mật phải trùng đúng ${m} vị trí với “${words[best]}”. Giữ hàng ${m}, loại phần còn lại: <b>còn ${left(rest.length)[0]}</b>.`, `${small ? `With 2 words left, we try “${words[best]}”: not it. ` : ""}The secret must match “${words[best]}” in exactly ${m} position${m === 1 ? "" : "s"}. Keep row ${m}, drop the rest: <b>${left(rest.length)[1]} left</b>.`], { view: "rows", probe: best, reply: m, keep: m, calc: log(), lines: [9, 10, 11, 12] });
        alive = rest;
        if (!alive.includes(goal)) throw new Error("the secret was dropped");
      }
    }

    /* 4. the result */
    const k = history.length, win = done && k <= allowed;
    if (!win && n <= 12) throw new Error("too many guesses");
    push(3, [`Tìm ra “${secret}” sau ${k} lần đoán`, `Found “${secret}” in ${k} guess${k > 1 ? "es" : ""}`], [`Được phép ${allowed} lần, ta dùng ${k}. Số từ còn lại giảm nhanh vì mỗi lần đoán đều chọn cách chia an toàn nhất.`, `We were allowed ${allowed} and used ${k}. The list shrinks fast because every guess is the one with the safest split.`], { alive: [goal], probe: history.at(-1)[0], reply: L, open: true, won: true, calc: log() });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần đoán so n từ với c từ còn lại, mỗi lần so L chữ: <b>O(n · c · L)</b>, tối đa O(n² · L). Bộ nhớ O(n). Với 100 từ chỉ là vài chục nghìn phép so.", "Each guess compares n words with the c words left, L letters each: <b>O(n · c · L)</b>, at most O(n² · L). Memory is O(n). For 100 words that is tens of thousands of comparisons."], { alive: [goal], probe: history.at(-1)[0], reply: L, open: true, won: true, calc: log() });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi mỗi câu hỏi chỉ cho một chút thông tin, hãy hỏi câu mà <b>dù câu trả lời xấu nhất</b> cũng loại được nhiều nhất.", "When each question gives only a little information, ask the one that rules out the most <b>even with the worst answer</b>."], { alive: [goal], probe: history.at(-1)[0], reply: L, open: true, won: true, calc: log() });
    return { history, answer: win ? "You guessed the secret word correctly." : "Either you took too many guesses, or you did not find the secret word.", steps, words, secret, L };
  },

  draw(st, g, { words, secret, L }) {
    const { W } = g, n = words.length, side = W >= 640, big = W >= 900, lp = big ? 14 : side ? 12 : 10, fs = big ? 19 : side ? 17 : 14, pw = L * lp + (side ? 16 : 7), ph = side ? 32 : 24, probe = st.probe === null ? null : words[st.probe];
    // The guess and the secret, letter over letter.
    const s = side ? 38 : 28, cp = s + 4, lab = side ? 90 : 62, tw = lab + L * cp + (side ? 120 : 76), tx = (W - tw) / 2, y1 = s / 2 + 3, y2 = y1 + s + (side ? 12 : 9), CX = (k) => tx + lab + (k + .5) * cp;
    g.text("lg", tx + lab - 10, y1, ["Từ đoán", "Guess"], { a: "end", size: side ? 16 : 14, c: probe ? "red" : "soft", bold: !!probe });
    g.text("ls", tx + lab - 10, y2, ["Bí mật", "Secret"], { a: "end", size: side ? 16 : 14 });
    for (let k = 0; k < L; k++) {
      const same = st.open && probe && probe[k] === secret[k];
      g.box("p" + k, CX(k), y1, s, s, { t: probe ? probe[k] : "", size: s * .54, c: same ? "g2" : probe ? "red" : "line", on: same, fill: same ? "tint" : "pane", bold: same });
      g.box("s" + k, CX(k), y2, s, s, { t: st.open ? secret[k] : "?", size: s * .54, c: same ? "g2" : "line", on: same, fill: same ? "tint" : "pane", ink: st.open ? "ink" : "soft", bold: same });
      if (same) g.line("j" + k, CX(k), y1 + s / 2, CX(k), y2 - s / 2, { c: "g2", w: 4 });
    }
    const ax = CX(L - 1) + s / 2 + (side ? 60 : 40), ay = (y1 + y2) / 2;
    g.text("la", ax, y1 - (side ? 4 : 2), ["đáp", "reply"], { size: side ? 16 : 14 });
    g.box("a", ax, ay + (side ? 13 : 11), side ? 46 : 36, side ? 46 : 36, { t: st.reply === null ? "" : String(st.reply), size: side ? 24 : 20, c: st.reply === null ? "line" : "g2", fill: st.reply === null ? "none" : "solid", r: 23, dash: st.reply === null });

    // Where each word stands: in the list, or in the row of the reply it would give.
    const same = (a, b) => [...a].filter((c, k) => c === b[k]).length, top = y2 + s / 2 + (side ? 24 : 16), spot = [], alive = new Set(st.alive);
    let end;
    if (st.view === "rows") {
      const step = pw + (side ? 8 : 4), head = side ? 96 : 56, per = Math.max(1, Math.floor((W - head + 4) / step)), rows = [];
      for (let m = 0; m <= L; m++) { const list = st.alive.filter((i) => same(words[i], probe) === m); if (list.length) rows.push([m, list]); }
      const out = words.map((_, i) => i).filter((i) => !alive.has(i));
      if (out.length) rows.push([null, out]);
      const wide = Math.max(...rows.map(([, l]) => Math.min(per, l.length))), x0 = Math.max(0, (W - head - Math.max(wide, side ? 4 : 0) * step) / 2);
      g.text("cap", W / 2, top, ["Mỗi hàng: các từ cho cùng câu trả lời", "Each row: words that give the same reply"], { size: 14 });
      let y = top + (side ? 36 : 29);
      for (const [m, list] of rows) {
        const lines = Math.ceil(list.length / per), id = m ?? "x", mid = y + (lines - 1) * (ph + 3) / 2, hot = st.big !== undefined && st.big === m, kept = st.keep === m && m !== null, off = m === null || st.keep !== undefined && !kept;
        if (hot || kept) g.box("back" + id, x0 + (head + wide * step) / 2 - 1, mid, Math.min(W - x0 - 2, head + wide * step) - 1, lines * (ph + 3) + 2, { c: hot ? "red" : "g2", fill: "none", on: true, layer: 0 });
        if (m === null) g.text("rx", x0 + head / 2, mid, ["đã loại", "out"], { size: 14 });
        else {
          g.box("r" + id, x0 + (side ? 28 : 16), mid, side ? 28 : 21, side ? 28 : 21, { t: String(m), size: side ? 17 : 14, r: 14, c: kept ? "g2" : hot ? "red" : "soft", fill: kept || hot ? "solid" : "pane", edge: 1.5, dim: off && .5 });
          g.text("rc" + id, x0 + (side ? 68 : 40), mid, "×" + list.length, { size: side ? 17 : 14, c: hot ? "red" : "ink", bold: hot || kept, dim: off && .5 });
        }
        list.forEach((i, k) => spot[i] = { x: x0 + head + (k % per + .5) * step - 2, y: y + Math.floor(k / per) * (ph + 3), off, mark: m !== null });
        y += lines * (ph + 3) + 5;
      }
      end = y - ph / 2;
    } else {
      const cw = pw + (side ? 60 : 38), per = Math.min(n, side ? big ? 6 : 4 : 3), sx = (W - per * cw) / 2;
      g.text("cap", W / 2, top, st.scores ? ["Số bên cạnh: xui nhất còn mấy từ", "Beside each word: how many remain at worst"] : st.part === 3 ? ["Danh sách từ, các từ mờ đã bị loại", "The word list, faded words are ruled out"] : ["Danh sách từ", "The word list"], { size: 14 });
      words.forEach((_, i) => spot[i] = { x: sx + (i % per) * cw + pw / 2 + (st.scores || side ? 4 : 18), y: top + (side ? 36 : 28) + Math.floor(i / per) * (ph + (side ? 14 : 8)), off: !alive.has(i) });
      end = top + (side ? 36 : 28) + (Math.ceil(n / per) - 1) * (ph + 8) + ph / 2;
      if (st.scores) for (const i in st.scores) g.box("k" + i, spot[i].x + pw / 2 + (side ? 20 : 15), spot[i].y, side ? 30 : 23, side ? 28 : 22, { t: String(st.scores[i]), size: side ? 17 : 14, r: 5, c: st.probe === +i ? "red" : "g0", fill: st.probe === +i ? "solid" : "pane", edge: 1.5, bold: true });
    }
    words.forEach((w, i) => {
      const { x, y, off, mark } = spot[i], me = st.probe === i, won = st.won && me, dim = off && !me && .45;
      g.box("w" + i, x, y, pw, ph, { c: won ? "g2" : me ? "red" : "soft", fill: me ? "tint" : "pane", on: me, dash: !alive.has(i), dim, r: 7 });
      [...w].forEach((c, k) => { const hit = mark && !me && c === probe[k]; g.text(`t${i}_${k}`, x + (k - (L - 1) / 2) * lp, y, c, { size: fs, c: hit ? "g2" : "ink", bold: hit || me, dim }); if (hit) g.line(`u${i}_${k}`, x + (k - (L - 1) / 2) * lp - lp * .32, y + fs * .56, x + (k - (L - 1) / 2) * lp + lp * .32, y + fs * .56, { c: "g2", w: 2, layer: 2, dim: !!dim }); });
    });
    g.text("floor", 0, end - 6, "");
  },
};
