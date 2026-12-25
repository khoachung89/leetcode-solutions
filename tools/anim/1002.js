const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1002, Find Common Characters. Keep the smallest count of each letter while reading the words one by one. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a letter count visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["bella", "label", "roller"]] },
    two: { name: ["Còn hai chữ", "Two letters left"], input: [["cool", "lock", "cook"]] },
    none: { name: ["Không có chữ chung", "Nothing in common"], input: [["abc", "def"]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 3 + f(2) }, () => Array.from({ length: 4 + f(3) }, () => "aabel"[f(5)]).join(""))]; },
  code: [
    "common = [inf] * 26",
    "for w in words:",
    "    cnt = counts of each letter in w",
    "    for i in range(26):",
    "        common[i] = min(common[i], cnt[i])",
    "return each letter common[i] times",
  ],

  record([words]) {
    const steps = [], count = (w) => { const m = {}; for (const c of w) m[c] = (m[c] ?? 0) + 1; return m; };
    // Reference answer: cross letters off a copy of every word.
    let left = [...words[0]];
    for (const w of words.slice(1)) { const pool = [...w]; left = left.filter((c) => { const k = pool.indexOf(c); if (k < 0) return false; pool.splice(k, 1); return true; }); }
    const plain = left.sort(), list = (m) => Object.keys(m).sort().flatMap((c) => Array(m[c]).fill(c)), show = (a) => a.length ? a.join(", ") : "–";
    let common = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, common: common && { ...common }, done: 0, ...extra });

    push(0, ["Chữ nào có trong mọi từ?", "Which letters are in every word?"], ["<b>Tính cả số lần lặp</b>: mọi từ đều có hai chữ l thì l được ghi hai lần.", "<b>Repeats count</b>: if every word has two l's, then l is listed twice."]);
    push(0, plain.length ? [`Ở đây là ${show(plain)}`, `Here: ${show(plain)}`] : ["Ở đây không có chữ nào", "Here there is none"], ["Thứ tự không quan trọng.", "The order does not matter."], { all: count(plain) });
    push(1, ["Dùng tập hợp chữ cái?", "Use sets of letters?"], ["Tập hợp <b>quên mất số lần lặp</b>: hai chữ l chỉ còn một.", "A set <b>forgets repeats</b>: two l's become one."]);
    push(1, ["Từ có ít nhất quyết định", "The poorest word decides"], ["Mỗi chữ dùng được đúng bằng <b>số lần ít nhất</b> nó xuất hiện trong một từ.", "Each letter can be used as often as its <b>smallest count</b> in any word."]);

    words.forEach((w, i) => {
      const cnt = count(w), old = common, lost = {};
      common = old ? Object.fromEntries(Object.entries(old).map(([c, k]) => [c, Math.min(k, cnt[c] ?? 0)]).filter(([, k]) => k)) : cnt;
      if (old) for (const c in old) if (old[c] > (common[c] ?? 0)) lost[c] = old[c] - (common[c] ?? 0);
      push(2, old ? [`So với “${w}”`, `Against “${w}”`] : [`Từ đầu tiên: “${w}”`, `The first word: “${w}”`], old ? Object.keys(lost).length ? [`Mất <b>${show(list(lost))}</b>. Còn ${show(list(common))}.`, `Lose <b>${show(list(lost))}</b>. Left: ${show(list(common))}.`] : ["Không mất chữ nào.", "Nothing is lost."] : ["Chưa có gì để so, nên giữ mọi chữ.", "Nothing to compare with yet, so keep every letter."], { now: i, done: i + 1, lost, lines: old ? [1, 2, 3, 4] : [0, 1, 2, 3, 4] });
    });
    const answer = list(common);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from crossing letters off");

    const end = { all: common, done: words.length };
    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ đọc một lần: thời gian <b>O(tổng độ dài)</b>. Bảng đếm chỉ 26 ô: bộ nhớ <b>O(1)</b>.", "Each letter is read once: <b>O(total length)</b> time. The table has 26 cells: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Phần chung có tính số lần” chính là <b>lấy min của các bảng đếm</b>. Bài 350 làm vậy với hai mảng.", "“Common, counting repeats” means <b>the minimum of the counts</b>. 350 does it for two arrays."], end);
    return { words, answer, steps };
  },

  draw(st, g, { words }) {
    const { W } = g, most = Math.max(...words.map((w) => w.length)), p = Math.min(46, (W - 12) / Math.max(most, 5)), s = p - 6, Y = (i) => 10 + s / 2 + i * (p + 6), low = Y(words.length - 1) + p + 40;
    words.forEach((w, i) => { const left = { ...(st.all ?? (st.now === i ? st.common : {})) }, now = st.now === i; [...w].forEach((c, k) => { const hit = left[c] > 0; if (hit) left[c]--; g.box(`w${i}_${k}`, W / 2 + (k - (w.length - 1) / 2) * p, Y(i), s, s, { t: c, size: s * .54, c: hit ? "g2" : "g0", fill: hit ? "tint" : "pane", on: now && hit, dim: (st.now !== undefined && !now || st.all && !hit) && .45 }); }); });
    if (st.common) {
      const keys = [...new Set([...Object.keys(st.common), ...Object.keys(st.lost ?? {})])].sort(), chips = keys.flatMap((c) => Array.from({ length: (st.common[c] ?? 0) + (st.lost?.[c] ?? 0) }, (_, k) => [c, k, k >= (st.common[c] ?? 0)]));
      g.text("lab", W / 2, low - s / 2 - 18, ["chữ chung tới giờ", "common so far"], { size: 15, c: "g2" });
      chips.forEach(([c, k, gone], i) => g.box("c" + c + k, W / 2 + (i - (chips.length - 1) / 2) * p, low, s, s, { t: c, size: s * .54, r: s / 2, c: gone ? "red" : "g2", fill: gone ? "pane" : "tint", dash: gone, dim: gone && .7 }));
    }
    g.text("floor", 0, low + s / 2 + 10, "");
  },
};
