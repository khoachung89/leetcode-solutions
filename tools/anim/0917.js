const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 917, Reverse Only Letters. Two pointers walk inwards, skip every sign and swap the letters. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two pointers visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["a-bC-dE!"] },
    short: { name: ["Một dấu ở giữa", "One sign inside"], input: ["ab-cd"] },
    signs: { name: ["Không có chữ cái", "No letters"], input: ["7_28]"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), s = "abcdeXYZkm", o = "-_!=17"; return [Array.from({ length: 6 + f(5) }, () => f(3) ? s[f(s.length)] : o[f(o.length)]).join("")]; },
  code: [
    "chars = list(s)",
    "i, j = 0, len(chars) - 1",
    "while i < j:",
    "    if not chars[i].isalpha():",
    "        i += 1",
    "    elif not chars[j].isalpha():",
    "        j -= 1",
    "    else:",
    "        chars[i], chars[j] = chars[j], chars[i]",
    "        i += 1",
    "        j -= 1",
    "return \"\".join(chars)",
  ],

  record([s]) {
    const n = s.length, isL = (c) => /[a-z]/i.test(c), esc = (c) => c.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"), all = (t) => [...t].map(esc).join(""), steps = [], stack = [...s].filter(isL), pos = [...s].map((_, k) => k);
    // Reference answer: pour the letters back from a stack.
    const plain = [...s].map((c) => isL(c) ? stack.pop() : c).join("");
    const start = [...pos], goal = [...pos], ls = pos.filter((k) => isL(s[k]));
    ls.forEach((k, t) => { goal[k] = ls[ls.length - 1 - t]; });
    let i = 0, j = n - 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, pos: [...pos], ...extra });

    push(0, ["Đảo ngược, nhưng chỉ đảo chữ cái", "Reverse, but only the letters"], ["Chữ cái đổi thứ tự ngược lại. Các ký tự khác <b>đứng yên tại chỗ</b>.", "The letters go in reverse order. Everything else <b>stays where it is</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${all(plain)}</b>`, `<b>${all(plain)}</b>`], { pos: goal });
    push(1, ["Đảo cả chuỗi?", "Reverse the whole string?"], [`Ra ${all([...s].reverse().join(""))}: các dấu <b>cũng chạy theo</b>.`, `That gives ${all([...s].reverse().join(""))}: the signs <b>move as well</b>.`], { pos: [...start].reverse() });
    push(1, ["Hai con trỏ, gặp dấu thì bỏ qua", "Two pointers that skip the signs"], ["i đi từ trái, j đi từ phải. Chỉ khi <b>cả hai đứng ở chữ cái</b> mới đổi chỗ.", "i comes from the left, j from the right. Swap only when <b>both stand on letters</b>."]);

    push(2, ["Đặt hai con trỏ", "Place the pointers"], ["Ở hai đầu chuỗi.", "At both ends."], { i, j, lines: [0, 1] });
    while (i < j) {
      const a = s[pos[i]], b = s[pos[j]], I = i, J = j;
      if (!isL(a)) { push(2, [`i: “${esc(a)}” không phải chữ cái`, `i: “${esc(a)}” is not a letter`], ["Bỏ qua, i sang phải.", "Skip it, i moves right."], { i, j, skip: i, lines: [2, 3, 4] }); i++; }
      else if (!isL(b)) { push(2, [`j: “${esc(b)}” không phải chữ cái`, `j: “${esc(b)}” is not a letter`], ["Bỏ qua, j sang trái.", "Skip it, j moves left."], { i, j, skip: j, lines: [2, 5, 6] }); j--; }
      else { [pos[i], pos[j]] = [pos[j], pos[i]]; push(2, [`Đổi “${a}” và “${b}”`, `Swap “${a}” and “${b}”`], ["Cả hai đều là chữ cái. Xong thì cùng bước vào trong.", "Both are letters. Then both step inwards."], { i: I, j: J, swap: true, lines: [2, 7, 8, 9, 10] }); i++; j--; }
    }
    const answer = pos.map((k) => s[k]).join("");
    if (answer !== plain) throw new Error("recorded run differs from the stack");

    push(3, ["Xong", "Done"], [`Trả về <b>${all(answer)}</b>.`, `Return <b>${all(answer)}</b>.`], { lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vị trí được ghé một lần: thời gian <b>O(n)</b>. Bộ nhớ <b>O(n)</b> cho danh sách ký tự.", "Each place is visited once: <b>O(n)</b> time. <b>O(n)</b> memory for the character list."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Mỗi vòng <b>chỉ làm một việc</b>: bỏ qua bên trái, bỏ qua bên phải, hoặc đổi. Nhờ vậy khỏi lo vượt biên. Bài 345 y hệt.", "Each round <b>does one thing</b>: skip left, skip right, or swap. So nothing runs out of bounds. 345 is just the same."]);
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, p = Math.min(60, (W - 12) / Math.max(n, 4)), c = p - Math.min(8, p * .16), y = 84, X = (k) => W / 2 + (k - (n - 1) / 2) * p, isL = (x) => /[a-z]/i.test(x);
    st.pos.forEach((k, at) => { const ch = s[k], l = isL(ch), me = st.i === at || st.j === at, sw = st.swap && me, done = st.i !== undefined && (at < st.i || at > st.j); g.box("c" + k, X(at), y, c, c, { t: ch, size: Math.min(26, c * .6), c: sw ? "g2" : st.skip === at ? "red" : l ? "g0" : "soft", fill: sw ? "tint" : l ? "pane" : "none", dash: !l, on: me, dim: done && .55, layer: sw ? 2 : 1 }); });
    if (st.swap) g.line("sw", X(st.i), y - c / 2 - 8, X(st.j), y - c / 2 - 8, { bend: Math.min(34, 12 + (st.j - st.i) * 4), c: "g2", w: 3 });
    if (st.i !== undefined) [["i", st.i, "g1"], ["j", st.j, "g3"]].forEach(([t, k, col]) => g.tag(t, X(k), y + c / 2 + 5, y + c / 2 + 28, t, col));
    g.text("floor", 0, y + c / 2 + 42, "");
  },
};
