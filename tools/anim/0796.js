const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 796, Rotate String. Writing the string twice in a row makes every rotation appear inside it. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a string matching visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcde", "cdeab"] },
    no: { name: ["Không xoay được", "Not a rotation"], input: ["abcde", "abced"] },
    length: { name: ["Khác độ dài", "Different lengths"], input: ["ab", "abab"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 4 + f(4), s = Array.from({ length: n }, () => "abc"[f(3)]).join(""), k = f(n), r = [...s.slice(k), ...s.slice(0, k)]; if (!f(3)) { const i = f(n - 1); [r[i], r[i + 1]] = [r[i + 1], r[i]]; } return [s, r.join("")]; },
  code: [
    "if len(s) != len(goal):",
    "    return False",
    "return goal in s + s",
  ],

  record([s, goal]) {
    const n = s.length, twice = s + s, same = n === goal.length, steps = [];
    // Reference answer: really rotate, one letter at a time.
    let turn = s, plain = false;
    for (let i = 0; i < n; i++) { if (turn === goal) plain = true; turn = turn.slice(1) + turn[0]; }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Xoay s có ra goal không?", "Can s be rotated into goal?"], ["Mỗi lần xoay là chuyển <b>chữ đầu xuống cuối</b>. Được xoay bao nhiêu lần cũng được.", "One rotation moves <b>the first letter to the end</b>. Rotate as often as you like."]);
    push(0, plain ? ["Ở đây là được", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? [`Xoay ${twice.indexOf(goal)} lần thì ra.`, `${twice.indexOf(goal)} rotation${twice.indexOf(goal) === 1 ? " does" : "s do"} it.`] : same ? ["Không lần xoay nào khớp.", "No rotation matches."] : ["Độ dài đã khác nhau.", "Even the lengths differ."]);
    push(1, ["Xoay thật từng lần rồi so?", "Really rotate and compare?"], [`Được: ${n} lần xoay, mỗi lần tạo <b>một chuỗi mới</b> dài ${n}.`, `It works: ${n} rotation${n === 1 ? "" : "s"}, each making <b>a new string</b> of length ${n}.`]);
    push(1, ["Viết s hai lần liền nhau", "Write s twice in a row"], [`Trong s + s = <b>${twice}</b>, đoạn dài ${n} bắt đầu ở vị trí k chính là <b>s sau k lần xoay</b>.`, `In s + s = <b>${twice}</b>, the piece of length ${n} starting at place k is <b>s after k rotations</b>.`], { twice: true });

    let answer = false, at = -1;
    if (!same) push(2, [`Độ dài ${n} và ${goal.length}`, `Lengths ${n} and ${goal.length}`], ["Khác nhau thì <b>không bao giờ</b> xoay ra được.", "If they differ, rotation can <b>never</b> help."], { lines: [0, 1] });
    else {
      push(2, ["Độ dài bằng nhau", "The lengths are equal"], ["Tìm goal trong s + s.", "Look for goal in s + s."], { twice: true, lines: [0, 2] });
      for (let k = 0; k < n && !answer; k++) {
        let m = 0;
        while (m < n && twice[k + m] === goal[m]) m++;
        answer = m === n;
        if (answer) at = k;
        if (n <= 12 || answer || k === n - 1) push(2, answer ? [`Bắt đầu ở ${k}: khớp hết`, `Start at ${k}: all equal`] : [`Bắt đầu ở ${k}: lệch`, `Start at ${k}: no match`], answer ? [`goal là s xoay <b>${k}</b> lần.`, `goal is s rotated <b>${k}</b> time${k === 1 ? "" : "s"}.`] : [`Cần <b>${goal[m]}</b> nhưng gặp <b>${twice[k + m]}</b>.`, `We need <b>${goal[m]}</b> but find <b>${twice[k + m]}</b>.`], { twice: true, k, m, lines: [2] });
      }
    }
    if (answer !== plain) throw new Error("recorded run differs from real rotation");

    const end = { twice: same, k: answer ? at : undefined, m: n };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [same ? 2 : 1] });
    push(3, ["Chi phí", "Cost"], ["Thử từng vị trí tốn nhiều nhất <b>O(n²)</b>. Thuật toán KMP (bài 28) tìm trong <b>O(n)</b>. Bộ nhớ <b>O(n)</b>.", "Trying each start costs at most <b>O(n²)</b>. KMP (problem 28) searches in <b>O(n)</b>. Memory is <b>O(n)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài về <b>vòng tròn</b>: thử <b>viết hai lần liền nhau</b> để biến vòng thành đường thẳng. Nhớ so độ dài trước.", "For <b>circular</b> tasks, <b>write it twice</b> to turn the circle into a line. Check the lengths first."], end);
    return { s, goal, answer, steps };
  },

  draw(st, g, { s, goal }) {
    const { W } = g, n = s.length, total = Math.max(2 * n, goal.length), p = Math.min(52, (W - 12) / Math.max(total, 5)), c = p - Math.min(6, p * .14), y1 = 48, y2 = y1 + p + 40, tw = st.twice, X0 = (len) => W / 2 - (len - 1) / 2 * p, xs = X0(tw ? 2 * n : n), xg = tw ? X0(2 * n) + (st.k ?? 0) * p : X0(goal.length), z = Math.min(24, c * .56), hit = (j) => st.k !== undefined && j < st.m, miss = (j) => st.k !== undefined && j === st.m && st.m < n;
    g.text("ls", W / 2, 12, tw ? "s + s" : "s", { size: 16, c: "g0" });
    [...s].forEach((ch, i) => { g.box("a" + i, xs + i * p, y1, c, c, { t: ch, size: z, c: hit(i - st.k) && i >= st.k ? "g2" : miss(i - st.k) ? "red" : "g0", fill: hit(i - st.k) && i >= st.k || miss(i - st.k) ? "tint" : "pane" }); if (tw) { const j = i + n - st.k; g.box("b" + i, xs + (i + n) * p, y1, c, c, { t: ch, size: z, c: hit(j) ? "g2" : miss(j) ? "red" : "g3", fill: hit(j) || miss(j) ? "tint" : "pane", from: [xs + i * p, y1] }); } });
    [...goal].forEach((ch, j) => g.box("g" + j, xg + j * p, y2, c, c, { t: ch, size: z, c: hit(j) ? "g2" : miss(j) ? "red" : "g1", fill: hit(j) || miss(j) ? "tint" : "pane", on: miss(j) }));
    g.text("lg", xg + (goal.length - 1) / 2 * p, y2 + p / 2 + 14, "goal", { size: 16, c: "g1" });
    g.text("floor", 0, y2 + p / 2 + 28, "");
  },
};
