const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1160, Find Words That Can Be Formed by Characters. Each word spends letters from a fresh supply; running short rules it out. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a letter counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cat", "bt", "hat", "tree"], "atach"] },
    twice: { name: ["Thiếu một chữ", "One letter short"], input: [["aa", "a"], "a"] },
    all: { name: ["Ghép được nhiều", "Many work"], input: [["abc", "cba", "bca", "abcd"], "cab"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), w = (k) => Array.from({ length: k }, () => "abcde"[f(5)]).join(""); return [Array.from({ length: 3 + f(3) }, () => w(1 + f(4))), w(5 + f(4))]; },
  code: [
    "have = count of each letter in chars",
    "total = 0",
    "for w in words:",
    "    need = count of each letter in w",
    "    if need[c] <= have[c] for every c:",
    "        total += len(w)",
    "return total",
  ],

  record([words, chars]) {
    const steps = [], state = words.map(() => "");
    // Reference answer: cross letters out of a copy of chars.
    const plain = words.reduce((sum, w) => { const box = [...chars]; for (const c of w) { const k = box.indexOf(c); if (k < 0) return sum; box.splice(k, 1); } return sum + w.length; }, 0), many = (s, c) => [...s].filter((x) => x === c).length;
    let total = 0;
    const calc = () => [{ c: "g2", t: [`tổng độ dài <strong>${total}</strong>`, `total length <strong>${total}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: [...state], ...extra });

    push(0, ["Từ nào ghép được từ các chữ này?", "Which words can these letters make?"], [`Có các chữ <b>${chars}</b>. Trong một từ, mỗi chữ dùng <b>một lần</b>. Cộng độ dài những từ ghép được.`, `The letters are <b>${chars}</b>. Within one word each is used <b>once</b>. Add up the lengths of the words that work.`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Từ xanh lá ghép được, từ đỏ thì không.", "Green words work, red ones do not."], { state: words.map((w) => [...w].every((c) => many(w, c) <= many(chars, c)) ? "ok" : "no") });
    push(1, ["Chỉ xem chữ đó có hay không?", "Just check that each letter exists?"], ["Chưa đủ: từ có <b>hai chữ a</b> thì phải có <b>hai chữ a</b> trong tay.", "Not enough: a word with <b>two a's</b> needs <b>two a's</b> in hand."]);
    push(1, ["So số lượng từng chữ", "Compare how many of each"], ["Đếm chars <b>một lần</b>. Với mỗi từ, chữ nào cần cũng phải <b>không vượt quá số đang có</b>. Từ sau lại dùng đủ bộ chữ.", "Count chars <b>once</b>. For each word, no letter may be needed <b>more often than we have it</b>. The next word starts with the full set again."]);

    const have = [...new Set(chars)].sort().map((c) => `${c} × ${many(chars, c)}`).join(", ");
    push(2, ["Đếm các chữ đang có", "Count the letters we have"], [`<b>${have}</b>.`, `<b>${have}</b>.`], { calc: calc(), lines: [0, 1] });
    words.forEach((w, i) => {
      const used = [], miss = [];
      [...w].forEach((c, k) => { let j = 0; while (j < chars.length && (chars[j] !== c || used.includes(j))) j++; if (j < chars.length) used.push(j); else miss.push(k); });
      const ok = !miss.length, bad = ok ? "" : w[miss[0]];
      if (ok) total += w.length;
      state[i] = ok ? "ok" : "no";
      push(2, ok ? [`“${w}” ghép được`, `“${w}” works`] : [`“${w}” không ghép được`, `“${w}” does not work`], ok ? [`Cộng ${w.length}.`, `Add ${w.length}.`] : [`Cần <b>${many(w, bad)}</b> chữ ${bad}, chỉ có <b>${many(chars, bad)}</b>.`, `It needs <b>${many(w, bad)}</b> × ${bad}, but we have <b>${many(chars, bad)}</b>.`], { i, used, miss, calc: calc(), lines: ok ? [2, 3, 4, 5] : [2, 3, 4] });
    });
    if (total !== plain) throw new Error("recorded run differs from crossing out letters");

    push(3, ["Xong", "Done"], [`Trả về <b>${total}</b>.`, `Return <b>${total}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ đọc một lần: thời gian <b>O(tổng số chữ)</b>. Chỉ 26 ô đếm: bộ nhớ <b>O(1)</b>.", "Each letter is read once: <b>O(total letters)</b> time. Just 26 counters: <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Ghép được từ kho chữ” nghĩa là <b>so bảng đếm</b>. Bài 383 là đúng một lần so như vậy.", "“Can be built from these letters” means <b>comparing counts</b>. 383 is exactly one such comparison."]);
    return { words, chars, answer: total, steps };
  },

  draw(st, g, { words, chars }) {
    const { W } = g, n = chars.length, p = Math.min(52, (W - 12) / Math.max(n, 5)), s = p - Math.min(7, p * .15), y1 = 34 + s / 2, y2 = y1 + s + 34, X = (i, m) => W / 2 + (i - (m - 1) / 2) * p, w = st.i === undefined ? "" : words[st.i];
    g.text("lc", W / 2, 13, ["các chữ đang có", "letters we have"], { size: 14, c: "soft" });
    [...chars].forEach((c, j) => { const u = st.used?.includes(j); g.box("c" + j, X(j, n), y1, s, s, { t: c, size: s * .54, c: u ? "g2" : "g0", fill: u ? "tint" : "pane", on: u, dim: w && !u && .5 }); });
    const q = Math.min(p, (W - 12) / Math.max(w.length, 1)), sq = q - (p - s);
    [...w].forEach((c, k) => { const bad = st.miss.includes(k); g.box(`w${st.i}_${k}`, W / 2 + (k - (w.length - 1) / 2) * q, y2, sq, sq, { t: c, size: sq * .54, c: bad ? "red" : "g2", fill: "tint", dash: bad }); });
    const wide = (x) => Math.min(W - 12, x.length * 12 + 22), rows = [[]]; let x = 0;
    words.forEach((v, i) => { if (x && x + wide(v) > W - 12) { rows.push([]); x = 0; } rows[rows.length - 1].push([i, x]); x += wide(v) + 10; });
    const y3 = y2 + s / 2 + 38;
    rows.forEach((r, k) => { const [li, lx] = r[r.length - 1], len = lx + wide(words[li]); r.forEach(([i, a]) => { const v = words[i], t = st.state[i]; g.box("v" + i, W / 2 - len / 2 + a + wide(v) / 2, y3 + k * 44, wide(v), 34, { t: v, size: Math.min(18, (wide(v) - 10) / v.length * 1.7), c: t === "ok" ? "g2" : t === "no" ? "red" : "soft", fill: t ? "tint" : "pane", on: st.i === i, r: 17 }); }); });
    g.text("floor", 0, y3 + (rows.length - 1) * 44 + 28, "");
  },
};
