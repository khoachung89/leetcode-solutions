const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4142, Smallest Balanced Split Queries. A cut moves over the string while the count of different letters on the left rises and the count on the right falls, so only first and last occurrences need a look. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabcabedcb", ["ac", "be", "ee"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcba", ["ac", "aa", "bb", "yz"]] },
    twice: { name: ["Lặp hai lần", "Said twice"], input: ["abcabc", ["ac", "cc", "az"]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n);
    return [Array.from({ length: 7 + R(4) }, () => "abcde"[R(5)]).join(""), Array.from({ length: 3 }, () => { const a = R(5), b = a + R(5 - a); return "abcde"[a] + "abcde"[b]; })];
  },
  code: [
    ["first, last = ...                 # của mỗi chữ cái", "first, last = ...                 # of every letter"],
    "def solve(lo, hi):",
    ["    letters = [c for c in range(lo, hi + 1) if c in s]", "    letters = [c for c in range(lo, hi + 1) if c in s]"],
    "    cands = {0} | {first[c], last[c] for c in letters}",
    "    for i in sorted(cands):",
    "        if i > n - 2: break",
    "        left  = sum(first[c] <= i for c in letters)",
    "        right = sum(last[c] > i for c in letters)",
    "        if left == right: return i",
    ["        if left > right: break    # chỉ có tăng thêm", "        if left > right: break    # it only grows from here"],
    "    return -1",
    ["# mỗi khoảng chữ chỉ giải một lần, rồi ghi nhớ", "# each letter range is solved once, then remembered"],
  ],

  record([s, queries]) {
    const n = s.length, steps = [], done = [], memo = {}, es = (x) => (x === 1 ? "" : "s");
    const kept = (q) => [...new Set(s)].filter((c) => c >= q[0] && c <= q[1]).sort(), L = (q, i) => kept(q).filter((c) => s.indexOf(c) <= i), Rr = (q, i) => kept(q).filter((c) => s.lastIndexOf(c) > i);
    const slow = (q) => { for (let i = 0; i < n - 1; i++) if (new Set([...s.slice(0, i + 1)].filter((c) => c >= q[0] && c <= q[1])).size === new Set([...s.slice(i + 1)].filter((c) => c >= q[0] && c <= q[1])).size) return i; return -1; };
    const answer = queries.map(slow), push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: [...done], ...extra });
    const cut = (q, i) => ({ q, i, left: L(q, i), right: Rr(q, i) });
    const k0 = Math.max(0, answer.findIndex((x, k) => x > 0 && kept(queries[k]).length > 1)), q0 = queries[k0], a0 = answer[k0], ab = (q) => q[0] === q[1] ? q[0] : `${q[0]}–${q[1]}`, keep = kept(q0);

    push(0, [`Truy vấn ${q0}: chỉ giữ chữ ${ab(q0)}`, `Query ${q0}: keep only ${ab(q0)}`], [`Mỗi truy vấn chỉ quan tâm một khoảng chữ cái, các chữ khác coi như không có. Ở đây còn lại ${keep.length ? `<b>${keep.join(", ")}</b>` : "không chữ nào"}.`, `Each query cares about one range of letters and ignores the rest. Here that leaves ${keep.length ? `<b>${keep.join(", ")}</b>` : "no letters at all"}.`], { q: q0, now: k0 });
    push(0, ["Cắt sao cho hai bên bằng nhau", "Cut so that both sides match"], a0 < 0 ? ["Cắt chuỗi thành hai phần, rồi đếm số chữ <b>khác nhau</b> ở mỗi phần. Truy vấn này không có chỗ cắt nào cho hai số bằng nhau, nên trả về <b>-1</b>.", "Cut the string in two and count the <b>different</b> letters on each side. For this query no cut makes the counts equal, so it returns <b>-1</b>."] : [`Cắt chuỗi thành hai phần, rồi đếm số chữ <b>khác nhau</b> ở mỗi phần. Cắt sau vị trí <b>${a0}</b> là chỗ đầu tiên hai số bằng nhau.`, `Cut the string in two and count the <b>different</b> letters on each side. The cut after position <b>${a0}</b> is the first where the counts are equal.`], { ...cut(q0, Math.max(0, a0)), now: k0 });
    push(1, ["Thử mọi chỗ cắt cho từng truy vấn?", "Try every cut for every query?"], ["Chuỗi dài tới 100.000, truy vấn cũng tới 100.000: ít nhất <b>10 tỉ</b> lần thử. Phải bỏ bớt cả chỗ cắt lẫn truy vấn.", "The string has up to 100,000 letters and there are up to 100,000 queries: at least <b>10 billion</b> tries. We must drop both cuts and queries."], { q: q0, now: k0, table: "all" });
    push(2, ["Trái chỉ tăng, phải chỉ giảm", "Left only rises, right only falls"], ["Dời chỗ cắt sang phải thì bên trái <b>không mất</b> chữ nào, bên phải <b>không được thêm</b> chữ nào. Nên khi trái đã vượt phải thì không bao giờ bằng lại nữa.", "Moving the cut right, the left side <b>never loses</b> a letter and the right side <b>never gains</b> one. So once left is above right, they can never be equal again."], { q: q0, now: k0, table: "all", lines: [6, 7, 9] });
    push(2, ["Chỉ đổi ở lần đầu và lần cuối", "Changes happen only at a first or last"], ["Bên trái chỉ tăng ở <b>lần đầu</b> một chữ xuất hiện. Bên phải chỉ giảm ở <b>lần cuối</b> của một chữ. Vậy chỉ cần thử vị trí 0 và các vị trí đó: nhiều nhất <b>53</b> chỗ.", "The left count rises only at the <b>first</b> time a letter appears. The right count falls only at the <b>last</b> time. So only position 0 and those places need a try: at most <b>53</b>."], { q: q0, now: k0, table: "some", ends: true, lines: [0, 3] });

    queries.forEach((q, k) => {
      const now = k, letters = kept(q);
      if (q in memo) { done.push(memo[q]); push(2, [`Truy vấn ${q}: đã giải rồi`, `Query ${q}: already solved`], [`Khoảng chữ này gặp rồi, lấy lại kết quả <b>${memo[q]}</b>. Chỉ có 351 khoảng khác nhau, nên phần lớn truy vấn sẽ rơi vào đây.`, `This range was seen before, so reuse <b>${memo[q]}</b>. Only 351 different ranges exist, so most queries end here.`], { q, now, lines: [11] }); return; }
      const cands = [...new Set([0, ...letters.flatMap((c) => [s.indexOf(c), s.lastIndexOf(c)])])].sort((a, b) => a - b), tries = cands.filter((i) => i <= n - 2);
      push(2, [`Truy vấn ${q}: ${tries.length} chỗ cần thử`, `Query ${q}: ${tries.length} place${es(tries.length)} to try`], letters.length ? [`Giữ lại <b>${letters.join(", ")}</b>. Vị trí 0 cùng các lần đầu, lần cuối của chúng: <b>${tries.join(", ")}</b>.${cands.length > tries.length ? ` Bỏ ${n - 1} vì cắt ở đó thì bên phải rỗng.` : ""}`, `Keep <b>${letters.join(", ")}</b>. Position 0 with their firsts and lasts gives <b>${tries.join(", ")}</b>.${cands.length > tries.length ? ` Drop ${n - 1}, since a cut there leaves the right side empty.` : ""}`] : ["Không chữ nào trong khoảng này có mặt trong chuỗi. Chỉ cần thử vị trí <b>0</b>.", "None of the letters in this range is in the string. Only position <b>0</b> needs a try."], { q, now, ends: true, tries, lines: [2, 3] });
      let res = -1, over = false;
      for (const i of tries) {
        const c = cut(q, i), a = c.left.length, b = c.right.length, base = { ...c, now, ends: true, tries };
        if (a === b) { res = i; done.push(i); push(2, [`Cắt sau ${i}: ${a} và ${b}, bằng nhau`, `Cut after ${i}: ${a} and ${b}, equal`], [`Đi từ nhỏ tới lớn nên đây là chỗ cắt <b>nhỏ nhất</b>. Truy vấn ${q} trả về <b>${i}</b>.`, `We go from small to large, so this is the <b>smallest</b> cut. Query ${q} returns <b>${i}</b>.`], { ...base, good: true, lines: [4, 6, 7, 8] }); break; }
        if (a > b) { over = true; done.push(-1); push(2, [`Cắt sau ${i}: ${a} và ${b}, trái đã vượt`, `Cut after ${i}: ${a} and ${b}, left is above`], [`Bên trái nhiều hơn rồi, càng đi càng lệch. ${i ? "Nó đã <b>nhảy qua</b> mức bằng nhau, nên" : "Nên"} truy vấn ${q} trả về <b>-1</b>.`, `The left side has more, and the gap only grows. ${i ? "It <b>jumped over</b> the equal point, so" : "So"} query ${q} returns <b>-1</b>.`], { ...base, bad: true, lines: [4, 6, 7, 9, 10] }); break; }
        push(2, [`Cắt sau ${i}: ${a} và ${b}`, `Cut after ${i}: ${a} and ${b}`], [`Bên trái còn ít hơn bên phải. Thử chỗ kế tiếp.`, `The left side still has fewer than the right. Try the next place.`], { ...base, lines: [4, 6, 7] });
      }
      if (res < 0 && !over) { done.push(-1); push(2, ["Hết chỗ để thử", "No places left"], [`Bên trái chưa bao giờ đuổi kịp bên phải, nên truy vấn ${q} trả về <b>-1</b>.`, `The left side never caught up with the right, so query ${q} returns <b>-1</b>.`], { q, now, ends: true, tries, lines: [5, 10] }); }
      memo[q] = res;
    });
    if (JSON.stringify(done) !== JSON.stringify(answer)) throw new Error("few cuts differ from all cuts");
    push(3, ["Xong mọi truy vấn", "Every query is answered"], [`Kết quả là <b>[${answer.join(", ")}]</b>.`, `The result is <b>[${answer.join(", ")}]</b>.`]);
    push(3, ["Chi phí", "Cost"], ["Đọc chuỗi một lần: O(n). Có nhiều nhất 351 khoảng chữ, mỗi khoảng thử tối đa 53 chỗ, mỗi chỗ đếm 26 chữ. Còn lại mỗi truy vấn chỉ tra bảng: <b>O(n + q)</b>.", "Reading the string once is O(n). There are at most 351 letter ranges, each with up to 53 places and 26 letters to count. Every other query is a lookup: <b>O(n + q)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một số đếm <b>chỉ đi một chiều</b>, hãy hỏi nó đổi ở đâu. Với “số chữ khác nhau”, câu trả lời luôn là <b>lần đầu và lần cuối</b> của mỗi chữ.", "When a count <b>only moves one way</b>, ask where it changes. For “how many different letters”, the answer is always the <b>first and last</b> place of each letter."]);
    return { s, n, queries, answer, steps, letters: [...new Set(s)].sort(), full: Array.from({ length: n - 1 }, (_, i) => [L(q0, i).length, Rr(q0, i).length]), spots: new Set([0, ...keep.flatMap((c) => [s.indexOf(c), s.lastIndexOf(c)])]) };
  },

  draw(st, g, { s, n, queries, letters, full, spots }) {
    const { W } = g, side = W >= 640, hue = (c) => "g" + letters.indexOf(c) % 5, qw = Math.min(side ? 120 : 92, W / queries.length);
    queries.forEach((q, k) => {
      const res = st.done[k], now = st.now === k, words = res === undefined ? q : `${q} → ${res}`;
      g.box("q" + k, W / 2 + (k - (queries.length - 1) / 2) * qw, 18, qw - 6, 30, { t: words, size: Math.min(16, (qw - 10) / (words.length * .56)), c: now ? "red" : "line", on: now, fill: now ? "tint" : "pane", bold: now });
    });
    const cw = Math.min(side ? 72 : 52, (W - 4) / n), x0 = W / 2 - n * cw / 2, X = (i) => x0 + (i + .5) * cw, ch = Math.min(cw - 4, 50), y = 74 + ch / 2, inQ = (c) => !st.q || c >= st.q[0] && c <= st.q[1];
    [...s].forEach((c, i) => {
      const on = st.q && inQ(c);
      g.box("s" + i, X(i), y, cw - 6, ch, { t: c, size: ch * .5, c: on ? hue(c) : "line", fill: on ? "tint" : "pane", edge: on ? 1.5 : 1, dim: st.q && !on });
      g.text("i" + i, X(i), y - ch / 2 - 10, i, { size: 13, bold: st.i === i || st.tries?.includes(i), c: st.i === i ? "red" : st.tries?.includes(i) ? "ink" : "soft" });
      if (st.ends && on) {
        const f = s.indexOf(c) === i, l = s.lastIndexOf(c) === i, y1 = y + ch / 2 + 11;
        if (f) g.text("f" + i, X(i), y1, ["đầu", "first"], { size: 13, c: hue(c) });
        if (l) g.text("l" + i, X(i), y1 + (f ? 15 : 0), ["cuối", "last"], { size: 13, c: hue(c) });
      }
    });
    const y2 = y + ch / 2 + 58, half = Math.min(W / 2 - 8, 300);
    if (st.i !== undefined) {
      const x = X(st.i) + cw / 2;
      g.line("cut", x, y - ch / 2 - 18, x, y + ch / 2 + 18, { c: "red", w: 3, layer: 2 });
      [["left", -1, ["bên trái", "left side"]], ["right", 1, ["bên phải", "right side"]]].forEach(([k, d, words]) => {
        const list = st[k], cx = W / 2 + d * (half / 2 + 4), w = Math.min(38, (half - 60) / Math.max(1, list.length)), c = st.good ? "g2" : st.bad ? "red" : "line";
        g.box("B" + k, cx, y2 + 26, half, 74, { layer: 0, c, on: st.good || st.bad, r: 10 });
        g.text("T" + k, cx, y2 + 3, words, { size: 14 });
        g.text("N" + k, cx + half / 2 - 24, y2 + 38, list.length, { size: 26, bold: true, c: st.good ? "g2" : st.bad ? "red" : "ink" });
        list.forEach((l, q) => g.box(k + l, cx - half / 2 + 10 + (q + .5) * w, y2 + 38, w - 6, 30, { t: l, size: 17, c: hue(l), fill: "tint" }));
      });
    }
    if (st.table) {
      g.text("t0", W / 2, y2 - 18, ["cắt sau mỗi vị trí: số chữ khác nhau bên trái, bên phải", "cut after each place: different letters left, right"], { size: side ? 14 : 12.5 });
      full.forEach(([a, b], i) => {
        const skip = st.table === "some" && !spots.has(i), same = a === b;
        g.box("ta" + i, X(i), y2 + 10, cw - 6, 28, { t: a, size: 17, c: same ? "g2" : "g0", fill: "tint", on: same, dim: skip && .25 });
        g.box("tb" + i, X(i), y2 + 42, cw - 6, 28, { t: b, size: 17, c: same ? "g2" : "g1", fill: "tint", on: same, dim: skip && .25 });
      });
      g.text("ta", W / 2 - 10, y2 + 72, ["trên: trái", "top: left"], { size: 14, c: "g0", a: "end" });
      g.text("tb", W / 2 + 10, y2 + 72, ["dưới: phải", "bottom: right"], { size: 14, c: "g1", a: "start" });
    }
    g.text("floor", 0, y2 + 74, "");
  },
};
