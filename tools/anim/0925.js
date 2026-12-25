const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 925, Long Pressed Name. Each typed letter either matches the next letter of the name or repeats the key before it. Viewers play, pause, step or scrub, switch language, change speed and try random names. It reads like a two pointers visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["alex", "aaleex"] },
    no: { name: ["Thiếu một chữ e", "One e is missing"], input: ["saeed", "ssaaedd"] },
    short: { name: ["Gõ chưa hết tên", "Stopped too early"], input: ["abc", "ab"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), s = Array.from({ length: 3 + f(3) }, () => "abel"[f(4)]).join(""); let t = [...s].map((c) => c.repeat(1 + (f(3) ? 0 : 1 + f(2)))).join(""); if (!f(3)) { const k = f(t.length); t = t.slice(0, k) + "abel"[f(4)] + t.slice(k + 1); } return [s, t]; },
  code: [
    "i = 0",
    "for j, ch in enumerate(typed):",
    "    if i < len(name) and name[i] == ch:",
    "        i += 1",
    "    elif j == 0 or ch != typed[j - 1]:",
    "        return False",
    "return i == len(name)",
  ],

  record([name, typed]) {
    const n = name.length, steps = [], runs = (s) => s.match(/(.)\1*/g), a = runs(name), b = runs(typed), links = [];
    // Reference answer: compare the runs of equal letters.
    const plain = a.length === b.length && a.every((r, k) => r[0] === b[k][0] && r.length <= b[k].length);
    let i = 0, answer = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, links: links.map((l) => [...l]), i, ...extra });

    push(0, ["Phím bị giữ lâu quá?", "Was a key held too long?"], [`Bạn muốn gõ “${name}”, nhưng phím giữ lâu thì ra <b>nhiều chữ giống nhau</b>. Có thể ra “${typed}” không?`, `You type “${name}”, but a key held too long gives <b>the same letter several times</b>. Could “${typed}” come out?`]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Các chữ thừa đều là do giữ phím.", "Every extra letter comes from a held key."] : ["Giữ phím không giải thích được chuỗi này.", "Held keys cannot explain it."]);
    push(1, ["Bỏ hết chữ lặp rồi so?", "Drop all repeats, then compare?"], ["Sai: tên có thể <b>vốn đã có chữ đôi</b>. “saeed” cần hai chữ e, gõ một chữ e là thiếu.", "Wrong: the name <b>may have double letters itself</b>. “saeed” needs two e's; one is not enough."]);
    push(1, ["Mỗi chữ gõ ra có hai lý do", "A typed letter has two excuses"], ["Hoặc nó là <b>chữ tiếp theo của tên</b>, hoặc nó <b>lặp lại phím ngay trước</b>. Không phải cả hai thì sai.", "Either it is <b>the next letter of the name</b>, or it <b>repeats the key just before</b>. If neither, it is wrong."]);

    push(2, ["Chưa khớp chữ nào", "Nothing matched yet"], [`Đang chờ chữ “${name[0]}”.`, `Waiting for “${name[0]}”.`], { lines: [0] });
    for (let j = 0; j < typed.length; j++) {
      const ch = typed[j];
      if (i < n && name[i] === ch) { links.push([j, i]); i++; push(2, [`“${ch}”: khớp chữ thứ ${i}`, `“${ch}”: matches letter ${i}`], i < n ? [`Tiếp theo chờ “${name[i]}”.`, `Next we wait for “${name[i]}”.`] : ["<b>Đã khớp hết tên.</b>", "<b>The whole name is matched.</b>"], { j, lines: [1, 2, 3] }); }
      else if (j === 0 || ch !== typed[j - 1]) { answer = false; push(2, [`“${ch}”: không có lý do nào`, `“${ch}”: no excuse`], [`${i < n ? `Đang chờ “${name[i]}”` : "Tên đã hết"}, ${j ? `phím trước là “${typed[j - 1]}”` : "chưa có phím nào trước đó"}. <b>Sai.</b>`, `${i < n ? `We wait for “${name[i]}”` : "The name is over"}, and ${j ? `the key before was “${typed[j - 1]}”` : "no key came before"}. <b>Wrong.</b>`], { j, bad: true, lines: [1, 2, 4, 5] }); break; }
      else { links.push([j, i - 1, true]); push(2, [`“${ch}”: giữ phím`, `“${ch}”: a held key`], [`${i < n ? `Không phải “${name[i]}”, nhưng` : "Tên đã hết, nhưng"} giống phím ngay trước.`, `${i < n ? `Not “${name[i]}”, but` : "The name is over, but"} the same as the key before.`], { j, lines: [1, 2, 4] }); }
    }
    const early = answer === false;
    if (!early) answer = i === n;
    if (answer !== plain) throw new Error("recorded run differs from comparing runs");

    push(3, ["Xong", "Done"], early ? ["Trả về <b>false</b>.", "Return <b>false</b>."] : answer ? [`Đã khớp đủ ${n} chữ. Trả về <b>true</b>.`, `All ${n} letters matched. Return <b>true</b>.`] : [`Mới khớp ${i} trên ${n} chữ. Trả về <b>false</b>.`, `Only ${i} of ${n} letters matched. Return <b>false</b>.`], { lines: [early ? 5 : 6] });
    push(3, ["Chi phí", "Cost"], ["Một lượt qua chuỗi gõ: thời gian <b>O(m)</b>, bộ nhớ <b>O(1)</b>.", "One pass over the typed string: <b>O(m)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Luôn <b>ưu tiên khớp với tên trước</b>, rồi mới coi là lặp. Cuối cùng đừng quên kiểm tra <b>tên đã hết chưa</b>.", "Always <b>try the name first</b>, then call it a repeat. And check at the end that <b>the name is used up</b>."]);
    return { name, typed, answer, steps };
  },

  draw(st, g, { name, typed }) {
    const { W } = g, n = name.length, m = typed.length, p = Math.min(58, (W - 12) / Math.max(n, m, 4)), s = p - Math.min(10, p * .18), y1 = 34 + s / 2, y2 = y1 + s + 74, X = (k, len) => W / 2 + (k - (len - 1) / 2) * p, f = Math.min(24, s * .56);
    g.text("a", W / 2, 14, ["tên thật", "the name"], { size: 15, c: "g0" });
    g.text("b", W / 2, y2 + s / 2 + 18, ["đã gõ", "typed"], { size: 15, c: "g1" });
    [...name].forEach((c, k) => g.box("n" + k, X(k, n), y1, s, s, { t: c, size: f, c: k < st.i ? "g2" : "g0", fill: k < st.i ? "tint" : "pane", dash: st.part === 2 && k === st.i, on: st.part === 2 && k === st.i }));
    [...typed].forEach((c, k) => { const l = st.links.find((x) => x[0] === k), now = st.j === k; g.box("t" + k, X(k, m), y2, s, s, { t: c, size: f, c: now && st.bad ? "red" : !l ? "g1" : l[2] ? "g3" : "g2", fill: l || now ? "tint" : "pane", on: now }); if (l) g.line("l" + k, X(k, m), y2 - s / 2 - 4, X(l[1], n), y1 + s / 2 + 4, { c: l[2] ? "g3" : "g2", w: now ? 4 : 2, dash: !!l[2], layer: 0 }); });
    g.text("floor", 0, y2 + s / 2 + 34, "");
  },
};
