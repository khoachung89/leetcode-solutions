const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 844, Backspace String Compare. Reading from the right, a backspace tells in advance which letter to skip, so no extra memory is needed. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two-pointer visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bxj##tw", "bxo#j##tw"] },
    no: { name: ["Khác nhau", "Different"], input: ["a#c", "b"] },
    empty: { name: ["Xóa sạch", "Everything erased"], input: ["ab##", "c#d#"] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), base = Array.from({ length: 2 + f(3) }, () => "abc"[f(3)]).join(""), type = (w) => { let s = ""; for (const c of w) { if (!f(3)) s += "xyz"[f(3)] + (f(3) ? "" : "q#") + "#"; s += c; } return (f(5) ? "" : "#") + s; };
    return [type(base), type(f(3) ? base : base.slice(0, -1) + "abc"[f(3)])];
  },
  code: [
    "def next_kept(text, i):",
    "    skip = 0",
    "    while i >= 0:",
    "        if text[i] == \"#\": skip += 1",
    "        elif skip > 0: skip -= 1",
    "        else: return i",
    "        i -= 1",
    "    return -1",
    "i, j = len(s) - 1, len(t) - 1",
    "while True:",
    "    i, j = next_kept(s, i), next_kept(t, j)",
    "    if i < 0 or j < 0: return i < 0 and j < 0",
    "    if s[i] != t[j]: return False",
    "    i -= 1; j -= 1",
  ],

  record([s, t]) {
    // Reference answer: really type both strings.
    const typed = (x) => { const a = []; for (const c of x) if (c === "#") a.pop(); else a.push(c); return a.join(""); }, plain = typed(s) === typed(t), steps = [], out = [{}, {}], word = (x) => typed(x) === "" ? ["chuỗi rỗng", "nothing"] : [`“${typed(x)}”`, `“${typed(x)}”`];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, marks: out.map((m) => ({ ...m })), ...extra });

    push(0, ["Gõ xong có giống nhau không?", "The same after typing?"], ["Dấu <b>#</b> là phím xóa lùi: xóa chữ ngay trước nó. Hai chuỗi có cho ra <b>cùng một kết quả</b> không?", "A <b>#</b> is a backspace: it erases the letter before it. Do both strings give <b>the same text</b>?"]);
    push(0, plain ? ["Ở đây là giống", "Here they are the same"] : ["Ở đây là khác", "Here they differ"], [`s ra ${word(s)[0]}, t ra ${word(t)[0]}.`, `s gives ${word(s)[1]}, t gives ${word(t)[1]}.`]);
    push(1, ["Gõ thật bằng ngăn xếp?", "Really type them with a stack?"], ["Đúng và dễ viết, nhưng cần <b>O(n) bộ nhớ</b> để giữ hai kết quả.", "Right and easy, but it needs <b>O(n) memory</b> for the two results."]);
    push(1, ["Đọc từ cuối về đầu", "Read from the end"], ["Đọc xuôi thì không biết chữ nào sẽ bị xóa. Đọc ngược thì <b>gặp # trước</b>: biết ngay phải bỏ qua bao nhiêu chữ.", "Reading forward, we cannot know what gets erased. Backward, we <b>meet the # first</b> and know how many letters to skip."]);

    const next = (x, i, k) => { let skip = 0; while (i >= 0) { if (x[i] === "#") { skip++; out[k][i] = "hash"; } else if (skip > 0) { skip--; out[k][i] = "gone"; } else return i; i--; } return -1; };
    let i = s.length - 1, j = t.length - 1, answer;
    push(2, ["Hai con trỏ ở cuối", "Two pointers at the ends"], ["Một cho s, một cho t.", "One for s, one for t."], { at: [i, j], lines: [8] });
    for (let round = 0; ; round++) {
      i = next(s, i, 0); j = next(t, j, 1);
      if (i < 0 || j < 0) { answer = i < 0 && j < 0; push(2, answer ? ["Cả hai cùng hết", "Both run out together"] : ["Một bên hết trước", "One runs out first"], answer ? ["Không còn chữ nào sống sót: <b>giống nhau</b>.", "No letter is left on either side: <b>the same</b>."] : [`${i < 0 ? "t" : "s"} vẫn còn chữ <b>${i < 0 ? t[j] : s[i]}</b>: khác nhau.`, `${i < 0 ? "t" : "s"} still has <b>${i < 0 ? t[j] : s[i]}</b>: they differ.`], { at: [i, j], bad: !answer, lines: [9, 10, 11] }); break; }
      const same = s[i] === t[j];
      if (same) { out[0][i] = "ok"; out[1][j] = "ok"; } else answer = false;
      push(2, same ? [`${s[i]} = ${t[j]}`, `${s[i]} = ${t[j]}`] : [`${s[i]} ≠ ${t[j]}`, `${s[i]} ≠ ${t[j]}`], same ? ["Hai chữ sống sót giống nhau. Lùi tiếp.", "The two surviving letters agree. Step back."] : ["Khác nhau: <b>dừng ngay</b>.", "They differ: <b>stop at once</b>."], { at: [i, j], bad: !same, lines: same ? [9, 10, 12, 13] : [9, 10, 12] });
      if (!same) break;
      i--; j--;
    }
    if (answer !== plain) throw new Error("recorded run differs from typing");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { lines: [answer ? 11 : 12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự được đọc một lần: thời gian <b>O(n + m)</b>, bộ nhớ <b>O(1)</b>.", "Each character is read once: <b>O(n + m)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một ký tự ảnh hưởng tới <b>thứ đứng trước</b> nó, hãy thử <b>đọc ngược</b>. Nhớ rằng nhiều dấu # có thể dồn lại.", "When a character affects <b>what came before</b>, try <b>reading backward</b>. Remember that several # can pile up."]);
    return { s, t, answer, steps };
  },

  draw(st, g, { s, t }) {
    const { W } = g, n = Math.max(s.length, t.length, 1), lab = 26, p = Math.min(56, (W - lab - 14) / Math.max(n, 5)), c = p - Math.min(7, p * .15), xr = W / 2 + (n * p + lab) / 2, X = (len, i) => xr - (len - i - .5) * p, Y = [54, 54 + p + 74];
    [s, t].forEach((x, k) => {
      g.text("n" + k, xr - n * p - lab / 2, Y[k], k ? "t" : "s", { size: 19, bold: true, c: k ? "g1" : "g0" });
      if (!x.length) g.text("e" + k, xr - n * p / 2, Y[k], ["(rỗng)", "(empty)"], { size: 15, c: "soft" });
      [...x].forEach((ch, i) => { const m = st.marks[k][i], now = st.at && st.at[k] === i; g.box(`c${k}_${i}`, X(x.length, i), Y[k], c, c, { t: ch, size: c * .52, c: now && st.bad ? "red" : m === "ok" ? "g2" : ch === "#" ? "red" : k ? "g1" : "g0", fill: m === "ok" || now ? "tint" : "pane", on: now, dim: (m === "gone" || m === "hash") && .35 }); if (m === "gone") g.line(`x${k}_${i}`, X(x.length, i) - c * .3, Y[k] + c * .3, X(x.length, i) + c * .3, Y[k] - c * .3, { c: "red", w: 3, layer: 2 }); });
      if (st.at && st.at[k] >= 0) { const y = Y[k] + c / 2 + 8; g.tag("p" + k, X(x.length, st.at[k]), y, y + 22, k ? "j" : "i", k ? "g1" : "g0"); }
    });
    g.text("floor", 0, Y[1] + c / 2 + 44, "");
  },
};
