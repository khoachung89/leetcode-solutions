const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 709, To Lower Case. Capital letters sit exactly 32 places before their small twins, so adding 32 converts them. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a character code visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["Hello"] },
    mixed: { name: ["Có dấu và số", "Signs and digits"], input: ["MiX 7!"] },
    none: { name: ["Toàn chữ thường", "All small already"], input: ["here"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), all = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz09!? "; return [Array.from({ length: 4 + f(6) }, () => all[Math.random() < .5 ? f(26) : f(all.length)]).join("").trim() || "Abc"]; },
  code: [
    "out = []",
    "for ch in s:",
    "    if \"A\" <= ch <= \"Z\":",
    "        ch = chr(ord(ch) + 32)",
    "    out.append(ch)",
    "return \"\".join(out)",
  ],

  record([s]) {
    const plain = s.toLowerCase(), n = s.length, steps = [], safe = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), name = (c) => c === " " ? ["khoảng trắng", "space"] : [safe(c), safe(c)], caps = [...s].filter((c) => c >= "A" && c <= "Z").length, out = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: 0, ...extra });

    push(0, ["Đổi hết chữ hoa thành chữ thường", "Turn capitals into small letters"], ["Các ký tự khác, như chữ số, dấu câu, khoảng trắng, <b>giữ nguyên</b>.", "Everything else, such as digits, signs and spaces, <b>stays as it is</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${safe(plain)}</b>`, `<b>${safe(plain)}</b>`], { done: n });
    push(1, ["Lập bảng 26 cặp chữ?", "A table of 26 letter pairs?"], ["Được, nhưng dài dòng. Bảng mã ký tự đã <b>sắp sẵn giúp ta</b>.", "It works, but it is wordy. The character codes are <b>already arranged for us</b>."]);
    push(1, ["Hoa và thường cách nhau đúng 32", "Capital and small are 32 apart"], ["A là 65, a là 97. B là 66, b là 98. Cứ thế tới Z và z. Vậy chỉ cần <b>cộng 32</b>.", "A is 65, a is 97. B is 66, b is 98. And so on up to Z and z. So just <b>add 32</b>."], { gap: true });

    push(2, ["Kết quả còn trống", "The result is empty"], ["Xét từng ký tự.", "Take the characters one by one."], { lines: [0] });
    if (n > 14) { out.push(...plain); push(2, [`Xét cả ${n} ký tự`, `Go through all ${n}`], [`${caps} chữ hoa được cộng 32.`, `${caps} capital${caps === 1 ? "" : "s"} had 32 added.`], { done: n, lines: [1, 2, 3, 4] }); }
    else [...s].forEach((c, i) => {
      const up = c >= "A" && c <= "Z", code = c.charCodeAt(0), to = up ? String.fromCharCode(code + 32) : c, [vi, en] = name(c);
      out.push(to);
      push(2, up ? [`${vi}: ${code} + 32 = ${code + 32}`, `${en}: ${code} + 32 = ${code + 32}`] : [`${vi}: giữ nguyên`, `${en}: keep it`], up ? [`Mã ${code + 32} là <b>${to}</b>.`, `Code ${code + 32} is <b>${to}</b>.`] : [`Mã ${code} không nằm trong khoảng 65 tới 90.`, `Code ${code} is not within 65 to 90.`], { i, up, done: i + 1, lines: up ? [1, 2, 3, 4] : [1, 2, 4] });
    });
    const answer = out.join("");
    if (answer !== plain) throw new Error("recorded run differs from the built-in function");

    push(3, ["Xong", "Done"], [`Trả về <b>${safe(answer)}</b>.`, `Return <b>${safe(answer)}</b>.`], { done: n, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự một lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b> cho kết quả.", "Each character once: <b>O(n)</b> time, <b>O(n)</b> memory for the result."], { done: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["32 là một bit: hoa và thường chỉ khác nhau <b>bit thứ 5</b>. Nhớ kiểm tra khoảng A–Z trước khi cộng.", "32 is a single bit: capital and small differ only in <b>bit 5</b>. Check the A–Z range before adding."], { done: n });
    return { s, answer, steps };
  },

  draw(st, g, { s, answer }) {
    const { W } = g, n = s.length, cols = Math.min(n, W < 500 ? 10 : 20), p = Math.min(62, (W - 12) / Math.max(cols, 5)), c = p - Math.min(7, p * .14), rows = Math.ceil(n / cols), X = (i) => W / 2 + (i % cols - (cols - 1) / 2) * p, Y = (i) => 36 + Math.floor(i / cols) * p, low = 36 + rows * p + 44, cap = (ch) => ch >= "A" && ch <= "Z", vis = (ch) => ch === " " ? "␣" : ch;
    [...s].forEach((ch, i) => g.box("a" + i, X(i), Y(i), c, c, { t: vis(ch), size: c * .52, c: cap(ch) ? "g1" : "g0", fill: st.i === i ? "tint" : "pane", on: st.i === i, dim: st.part === 2 && st.i !== undefined && st.i !== i && .5 }));
    if (st.gap) {
      const q = Math.min(64, (W - 20) / 5);
      [["A", 65], ["B", 66], ["C", 67], ["…", ""], ["Z", 90]].forEach(([t, v], k) => { const x = W / 2 + (k - 2) * q, y = low, small = t === "…" ? "…" : t.toLowerCase(); g.box("u" + k, x, y, q - 8, 40, { t: v === "" ? t : `${t} ${v}`, size: 17, c: "g1", fill: "tint" }); g.box("w" + k, x, y + 84, q - 8, 40, { t: v === "" ? t : `${small} ${v + 32}`, size: 17, c: "g2", fill: "tint" }); if (v !== "") g.line("d" + k, x, y + 24, x, y + 58, { arrow: true, c: "soft", w: 2 }); });
      g.text("p32", W / 2 + q, low + 42, "+32", { size: 17, bold: true, c: "g3" });
    } else [...answer].slice(0, st.done).forEach((ch, i) => g.box("b" + i, X(i), low + Y(i) - 36 + 14, c, c, { t: vis(ch), size: c * .52, c: ch !== s[i] ? "g2" : "g0", fill: "tint", on: st.i === i, from: [X(i), Y(i)], layer: 2 }));
    g.text("floor", 0, low + Math.max(112, rows * p + 20), "");
  },
};
