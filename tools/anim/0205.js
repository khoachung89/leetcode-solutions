const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 205, Isomorphic Strings. Two maps record which letter turns into which, in both directions, and the first contradiction ends the check. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a hash map visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["paper", "title"] },
    split: { name: ["Một chữ thành hai", "One letter, two targets"], input: ["foo", "bar"] },
    merge: { name: ["Hai chữ thành một", "Two letters, one target"], input: ["badc", "baba"] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 5), s = Array.from({ length: n }, () => "abcd"[Math.floor(Math.random() * 4)]), to = [..."wxyz"].sort(() => Math.random() - .5), t = s.map((c) => to["abcd".indexOf(c)]);
    if (Math.random() < .5) t[Math.floor(Math.random() * n)] = "wxyz"[Math.floor(Math.random() * 4)];
    return [s.join(""), t.join("")];
  },
  code: [
    "s_to_t, t_to_s = {}, {}",
    "for a, b in zip(s, t):",
    "    if s_to_t.setdefault(a, b) != b:",
    "        return False",
    "    if t_to_s.setdefault(b, a) != a:",
    "        return False",
    "return True",
  ],

  record([s, t]) {
    const n = s.length, steps = [], pairs = [], sh = (c) => c === " " ? "␣" : c.replace("&", "&amp;").replace("<", "&lt;"), shape = (x) => [...x].map((c) => x.indexOf(c)).join(), plain = shape(s) === shape(t);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: 0, pairs: pairs.map((p) => [...p]), ...extra });

    push(0, ["Đổi chữ này thành chữ kia", "Swap letters for letters"], ["Có thể thay từng chữ của chuỗi trên để ra chuỗi dưới không? Một chữ luôn đổi thành <b>cùng một chữ</b>, và hai chữ khác nhau <b>không được đổi thành một</b>.", "Can the letters of the top string be replaced to give the bottom one? A letter always becomes <b>the same letter</b>, and two letters <b>may not become one</b>."]);
    push(0, plain ? ["Ở đây là được", "Here it works"] : ["Ở đây là không", "Here it does not"], plain ? ["Mỗi cột đều theo đúng <b>một bảng đổi chữ</b>.", "Every column follows <b>one table of swaps</b>."] : ["Có một cột <b>mâu thuẫn</b> với cột trước đó.", "One column <b>contradicts</b> an earlier one."], { done: plain ? n : 0 });
    push(1, ["Chỉ ghi nhớ một chiều?", "Remember just one direction?"], ["Với <b>ab</b> và <b>cc</b>: a → c, b → c. Từ trên xuống không thấy gì sai, nhưng hai chữ đã <b>nhập thành một</b>.", "Take <b>ab</b> and <b>cc</b>: a → c, b → c. Top to bottom nothing looks wrong, yet two letters have <b>merged into one</b>."]);
    push(1, ["Giữ hai bảng, cả hai chiều", "Keep two maps, both ways"], ["Bảng thứ nhất: chữ trên đổi thành gì. Bảng thứ hai: chữ dưới <b>đến từ đâu</b>. Cả hai phải luôn khớp.", "The first map: what a top letter becomes. The second: where a bottom letter <b>came from</b>. Both must always agree."]);

    const go = {}, back = {};
    push(2, ["Hai bảng còn trống", "Both maps are empty"], ["Xét từng cột từ trái sang phải.", "Check the columns from left to right."], { maps: true, lines: [0] });
    let answer = true, bad;
    for (let i = 0; i < n; i++) {
      const a = s[i], b = t[i], known = a in go;
      if (known && go[a] !== b) {
        answer = false;
        push(2, [`${sh(a)} đã đổi thành ${sh(go[a])}`, `${sh(a)} already became ${sh(go[a])}`].map((x) => x.replace("&amp;", "&").replace("&lt;", "<")), [`Giờ lại đòi thành <b>${sh(b)}</b>. Một chữ không thể thành hai chữ. <b>Dừng.</b>`, `Now it would have to be <b>${sh(b)}</b>. One letter cannot become two. <b>Stop.</b>`], { maps: true, done: i, i, bad: ["go", a], lines: [1, 2, 3] });
        bad = i;
        break;
      }
      if (b in back && back[b] !== a) {
        answer = false;
        push(2, [`${sh(b)} đã đến từ ${sh(back[b])}`, `${sh(b)} already came from ${sh(back[b])}`].map((x) => x.replace("&amp;", "&").replace("&lt;", "<")), [`Giờ <b>${sh(a)}</b> cũng muốn thành ${sh(b)}. Hai chữ không thể nhập làm một. <b>Dừng.</b>`, `Now <b>${sh(a)}</b> wants to become ${sh(b)} too. Two letters cannot merge. <b>Stop.</b>`], { maps: true, done: i, i, bad: ["back", b], lines: [1, 4, 5] });
        bad = i;
        break;
      }
      go[a] = b;
      back[b] = a;
      if (!known) pairs.push([a, b]);
      push(2, [`Cột ${i + 1}: ${a === " " ? "␣" : a} và ${b === " " ? "␣" : b}`, `Column ${i + 1}: ${a === " " ? "␣" : a} and ${b === " " ? "␣" : b}`], known ? [`Đúng như đã ghi: <b>${sh(a)} → ${sh(b)}</b>. Khớp.`, `Just as noted: <b>${sh(a)} → ${sh(b)}</b>. It agrees.`] : [`Cặp mới. Ghi <b>${sh(a)} → ${sh(b)}</b> và chiều ngược lại.`, `A new pair. Note <b>${sh(a)} → ${sh(b)}</b> and the way back.`], { maps: true, done: i + 1, i, use: a, lines: [1, 2, 4] });
    }
    if (answer !== plain) throw new Error("recorded run differs from comparing the shapes");

    const end = { maps: true, done: answer ? n : bad, i: bad, badEnd: !answer };
    push(3, ["Xong", "Done"], answer ? ["Mọi cột đều khớp. Trả về <b>true</b>.", "Every column agreed. Return <b>true</b>."] : ["Có mâu thuẫn. Trả về <b>false</b>.", "There was a contradiction. Return <b>false</b>."], { ...end, lines: [answer ? 6 : steps[steps.length - 1].lines[2]] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cột xét một lần: thời gian <b>O(n)</b>. Hai bảng chứa nhiều nhất số ký tự khác nhau: bộ nhớ <b>O(k)</b>.", "Each column is checked once: <b>O(n)</b> time. The maps hold at most the distinct characters: <b>O(k)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần ghép <b>một đối một</b>? Hãy kiểm tra <b>cả hai chiều</b>.", "Need a <b>one-to-one</b> match? Check <b>both directions</b>."], end);
    return { s, t, answer, steps };
  },

  draw(st, g, { s, t }) {
    const { W } = g, n = s.length, pitch = Math.min(68, (W - 4) / Math.max(4, n)), c = Math.min(52, pitch - 5), y0 = c / 2 + 12, y1 = y0 + c + 34, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, sh = (ch) => ch === " " ? "␣" : ch;
    for (let k = 0; k < n; k++) {
      const now = st.i === k, bad = now && (st.bad || st.badEnd), ok = k < st.done, dim = st.i !== undefined && !ok && !now && .6;
      g.box("s" + k, X(k), y0, c, c, { t: sh(s[k]), size: c * .5, c: bad ? "red" : ok ? "g2" : "g0", fill: ok || bad ? "tint" : "pane", on: now, pop: now && !st.badEnd, dim });
      g.box("t" + k, X(k), y1, c, c, { t: sh(t[k]), size: c * .5, c: bad ? "red" : ok ? "g2" : "g1", fill: ok || bad ? "tint" : "pane", on: now, pop: now && !st.badEnd, dim });
      g.line("l" + k, X(k), y0 + c / 2 + 3, X(k), y1 - c / 2 - 5, { arrow: true, w: now ? 4 : 2, c: bad ? "red" : ok ? "g2" : "line" });
    }
    const m = y1 + c / 2 + 48, uniq = Math.max(1, new Set(s).size), w = Math.min(84, (W - 4) / Math.max(4, uniq)), left = W / 2 - w * Math.max(uniq, 2) / 2;
    if (st.maps) [["go", ["trên → dưới", "top → bottom"], "g0"], ["back", ["dưới → trên", "bottom → top"], "g1"]].forEach(([name, label, col], r) => {
      const y = m + r * 72 + 14;
      g.text("h" + name, left, y - 34, label, { a: "start", size: 15, c: col, bold: true });
      if (!st.pairs.length) g.text("e" + name, left, y, ["trống", "empty"], { a: "start", size: 15 });
      st.pairs.forEach(([a, b], k) => {
        const hit = st.bad?.[0] === name && st.bad[1] === (r ? b : a), use = st.use === a;
        g.box(name + k, left + (k + .5) * w, y, w - 6, 34, { t: r ? `${sh(b)}→${sh(a)}` : `${sh(a)}→${sh(b)}`, size: Math.min(17, w * .3), c: hit ? "red" : col, fill: "tint", on: hit || use });
      });
    });
    g.text("floor", 0, m + 72 + 36, "");
  },
};
