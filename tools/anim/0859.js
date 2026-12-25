const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 859, Buddy Strings. One swap can only repair two places, and only if they cross over. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a string comparison visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["converse", "conserve"] },
    three: { name: ["Ba chỗ lệch", "Three differences"], input: ["leetcode", "lestcoed"] },
    equal: { name: ["Đã giống nhau", "Already equal"], input: ["aab", "aab"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 4 + f(5), a = Array.from({ length: n }, () => "abcdefg"[f(7)]), b = [...a], i = f(n), j = f(n); if (f(5)) [b[i], b[j]] = [b[j], b[i]]; if (!f(3)) b[f(n)] = "abcdefg"[f(7)]; return [a.join(""), b.join("")]; },
  code: [
    "if len(s) != len(goal): return False",
    "if s == goal:",
    "    return len(set(s)) < len(s)",
    "diff = [i for i in range(len(s)) if s[i] != goal[i]]",
    "if len(diff) != 2: return False",
    "i, j = diff",
    "return s[i] == goal[j] and s[j] == goal[i]",
  ],

  record([s, goal]) {
    const n = s.length, steps = [];
    // Reference answer: try every swap.
    let plain = false;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = [...s]; [a[i], a[j]] = [a[j], a[i]]; if (a.join("") === goal) plain = true; }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Đổi chỗ đúng hai chữ là giống?", "Does exactly one swap do it?"], ["Phải đổi chỗ <b>đúng một lần</b>, hai chữ ở hai vị trí khác nhau trong s, để ra goal.", "Swap <b>exactly once</b>, two letters at two different places of s, to get goal."]);
    push(0, plain ? ["Ở đây là được", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Có một cách đổi.", "There is such a swap."] : ["Không cách đổi nào cho ra goal.", "No swap gives goal."]);
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Có ${n * (n - 1) / 2} cặp, mỗi cặp so lại cả chuỗi: <b>O(n³)</b>.`, `There ${n * (n - 1) / 2 === 1 ? "is 1 pair" : `are ${n * (n - 1) / 2} pairs`}, each needs a full comparison: <b>O(n³)</b>.`]);
    push(1, ["Một lần đổi sửa đúng hai chỗ", "One swap repairs two places"], ["Nên phải có <b>đúng hai chỗ lệch</b>. Riêng khi hai chuỗi đã giống nhau, cần <b>hai chữ trùng nhau</b> để đổi mà như không.", "So there must be <b>exactly two differences</b>. If the strings are already equal, we need <b>two equal letters</b> to swap without effect."]);

    let answer, end = {}, last;
    if (n !== goal.length) { answer = false; last = 0; push(2, [`Độ dài ${n} và ${goal.length}`, `Lengths ${n} and ${goal.length}`], ["Khác độ dài thì đổi chỗ <b>không cứu được</b>.", "Different lengths: a swap <b>cannot help</b>."], { lines: [0] }); }
    else {
      push(2, ["Độ dài bằng nhau", "The lengths are equal"], ["So từng cột.", "Compare column by column."], { lines: [0] });
      const diff = [...s].map((c, i) => c !== goal[i] ? i : -1).filter((i) => i >= 0);
      if (!diff.length) {
        const j = [...s].findIndex((c, k) => s.indexOf(c) < k), i = j < 0 ? -1 : s.indexOf(s[j]);
        answer = j >= 0; last = 2; end = { eq: true, twin: answer ? [i, j] : undefined };
        push(2, ["Hai chuỗi đã giống nhau", "The strings are already equal"], ["Nhưng vẫn <b>bắt buộc phải đổi</b> một lần. Có hai chữ nào trùng nhau không?", "Yet we <b>must still swap</b> once. Are there two equal letters?"], { eq: true, lines: [1] });
        push(2, answer ? [`Có hai chữ ${s[i]}`, `There are two ${s[i]}'s`] : ["Mọi chữ đều khác nhau", "All letters differ"], answer ? [`Đổi vị trí ${i} với ${j}: chuỗi <b>không thay đổi</b>.`, `Swap places ${i} and ${j}: the string <b>stays the same</b>.`] : ["Đổi hai chữ nào cũng <b>làm hỏng</b> chuỗi.", "Any swap <b>spoils</b> the string."], { ...end, lines: [2] });
      } else {
        push(2, [`Có ${diff.length} chỗ lệch`, `${diff.length} difference${diff.length === 1 ? "" : "s"}`], [`Ở vị trí ${diff.join(", ")}.`, `At place${diff.length === 1 ? "" : "s"} ${diff.join(", ")}.`], { diff, lines: [3] });
        if (diff.length !== 2) { answer = false; last = 4; end = { diff }; push(2, ["Không phải đúng 2 chỗ", "Not exactly 2"], diff.length === 1 ? ["Đổi chỗ luôn đụng tới hai vị trí, nên <b>một chỗ lệch là không sửa được</b>.", "A swap touches two places, so <b>a single difference cannot be repaired</b>."] : ["Một lần đổi chỉ sửa được hai chỗ: <b>không đủ</b>.", "One swap repairs only two: <b>not enough</b>."], { diff, lines: [4] }); }
        else { const [i, j] = diff, a = s[i] === goal[j], b = s[j] === goal[i]; answer = a && b; last = 6; end = { diff, cross: [a, b] }; push(2, answer ? ["So chéo: khớp cả hai", "Crosswise: both agree"] : ["So chéo: không khớp", "Crosswise: no match"], [`${s[i]} ${a ? "=" : "≠"} ${goal[j]} và ${s[j]} ${b ? "=" : "≠"} ${goal[i]}. ${answer ? "<b>Đổi chỗ là xong.</b>" : "Đổi chỗ vẫn sai."}`, `${s[i]} ${a ? "=" : "≠"} ${goal[j]} and ${s[j]} ${b ? "=" : "≠"} ${goal[i]}. ${answer ? "<b>The swap works.</b>" : "The swap still fails."}`], { ...end, lines: [5, 6] }); }
      }
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every swap");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [last] });
    push(3, ["Chi phí", "Cost"], ["Một lượt so: thời gian <b>O(n)</b>. Chỉ cần nhớ hai chỗ lệch: bộ nhớ <b>O(1)</b>.", "One comparison pass: <b>O(n)</b> time. Two places are all we need: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng quên trường hợp <b>hai chuỗi giống hệt nhau</b>: đáp án là có hay không tùy vào <b>chữ lặp lại</b>.", "Do not forget <b>two identical strings</b>: the answer then depends on <b>a repeated letter</b>."], end);
    return { s, goal, answer, steps };
  },

  draw(st, g, { s, goal }) {
    const { W } = g, n = Math.max(s.length, goal.length), lab = 46, p = Math.min(58, (W - lab - 14) / Math.max(n, 4)), c = p - Math.min(8, p * .16), x0 = W / 2 - (n * p + lab) / 2 + lab, X = (i) => x0 + (i + .5) * p, y1 = 58, y2 = y1 + p + 58, z = c * .52, off = (i) => st.diff?.includes(i), tw = (i) => st.twin?.includes(i);
    g.text("ls", x0 - lab / 2, y1, "s", { size: 18, bold: true, c: "g0" });
    g.text("lg", x0 - lab / 2, y2, "goal", { size: 16, bold: true, c: "g1" });
    const cell = (key, ch, i, y, base) => { const bad = off(i), good = bad && st.cross && st.cross[0] && st.cross[1], same = st.eq || st.diff && !bad; g.box(key + i, X(i), y, c, c, { t: ch, size: z, c: tw(i) && key === "a" || good ? "g2" : bad ? "red" : base, fill: bad || tw(i) && key === "a" ? "tint" : "pane", on: bad || tw(i) && key === "a", dim: same && !(tw(i) && key === "a") && .45 }); };
    [...s].forEach((ch, i) => cell("a", ch, i, y1, "g0"));
    [...goal].forEach((ch, i) => cell("b", ch, i, y2, "g1"));
    if (st.cross) { const [i, j] = st.diff, e = c / 2 + 5; g.line("x1", X(i), y1 + e, X(j), y2 - e, { c: st.cross[0] ? "g2" : "red", w: 3, dash: !st.cross[0] }); g.line("x2", X(j), y1 + e, X(i), y2 - e, { c: st.cross[1] ? "g2" : "red", w: 3, dash: !st.cross[1] }); }
    if (st.twin) g.line("tw", X(st.twin[0]), y1 - c / 2 - 6, X(st.twin[1]), y1 - c / 2 - 6, { bend: 18, arrow: true, c: "g2", w: 3 });
    g.text("floor", 0, y2 + c / 2 + 12, "");
  },
};
