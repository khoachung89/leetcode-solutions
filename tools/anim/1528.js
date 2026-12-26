const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1528, Shuffle String. indices[k] says where letter k goes, not where it comes from. So drop each letter straight into its target cell. Viewers play, pause, step or scrub, switch language, change speed and try random words of 4 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["codeleet", [4, 5, 6, 7, 0, 2, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["art", [1, 0, 2]] },
    ex1: { name: ["Không đổi gì", "Nothing moves"], input: ["abc", [0, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = ["code", "animal", "stack", "queue", "planet", "letter", "tree"][r(0, 6)], n = s.length, I = arr(n, (i) => i); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [I[i], I[j]] = [I[j], I[i]]; } return [s, I];
  },
  code: [
    "out = [\"\"] * len(s)",
    "for c, i in zip(s, indices):",
    "    out[i] = c               # c goes to cell i",
    "return \"\".join(out)",
  ],

  record([s, I]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, out = Array(n).fill(""), toy = n <= 9; I.forEach((i, k) => (out[i] = s[k])); const answer = out.join(""), wrong = I.map((i) => s[i]).join(""), bad = wrong !== answer;
    if (I.map((i, k) => [i, s[k]]).sort((a, b) => a[0] - b[0]).map((p) => p[1]).join("") !== answer) throw new Error("differs from sorting by target");
    push(0, ["Đưa mỗi chữ về chỗ của nó", "Send each letter to its place"], ["Số dưới mỗi chữ cho biết nó phải đứng ở <b>ô nào</b> trong kết quả.", "The number below a letter says <b>which cell</b> of the result it belongs in."]);
    push(0, [`Kết quả: “${answer}”`, `The result: “${answer}”`], ["Mọi chữ đã về đúng ô.", "Every letter is in its cell."], { upto: n });
    push(1, ["Ô k lấy chữ ở vị trí indices[k]?", "Does cell k take the letter at indices[k]?"], bad ? [`Đọc ngược chiều: ra “<b>${wrong}</b>” thay vì “${answer}”. Số ấy nói <b>đi tới đâu</b>, không phải <b>lấy từ đâu</b>.`, `That reads it backwards: “<b>${wrong}</b>” instead of “${answer}”. The number says <b>where to go</b>, not <b>where from</b>.`] : ["Ở đây hai cách đọc cho cùng kết quả, nhưng thường thì không. Số ấy nói <b>đi tới đâu</b>.", "Both readings agree here, but usually they do not. The number says <b>where to go</b>."], bad ? { w: wrong } : {});
    push(1, ["Chuẩn bị ô trống rồi thả từng chữ", "Make empty cells and drop letters in"], ["Không ô nào bị ghi hai lần, vì các chỗ đến <b>đều khác nhau</b>.", "No cell is written twice, because all targets are <b>different</b>."], { upto: 0 });
    if (toy) I.forEach((i, k) => push(2, [`“${s[k]}” vào ô ${num(i)}`, `“${s[k]}” goes to cell ${numE(i)}`], [k === n - 1 ? "Chữ cuối cùng đã về chỗ." : `Chữ thứ ${num(k + 1)} trong ${num(n)}.`, k === n - 1 ? "The last letter is in place." : `Letter ${numE(k + 1)} of ${numE(n)}.`], { upto: k + 1, now: k, lines: k ? [1, 2] : [0, 1, 2] }));
    else push(2, ["Thả từng chữ vào ô", "Drop the letters in"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { lines: [0, 1, 2] });
    end([`“<b>${answer}</b>”.`, `“<b>${answer}</b>”.`], ["Mỗi chữ đặt một lần: <b>O(n)</b> thời gian và bộ nhớ.", "Each letter is placed once: <b>O(n)</b> time and memory."], ["Mảng chỉ số: hỏi ngay nó nói <b>đi tới đâu</b> hay <b>lấy từ đâu</b>. Bài 1920 là chiều ngược lại.", "With an index array, first ask: <b>where to</b> or <b>where from</b>? Problem 1920 is the other direction."], { upto: n });
    return { answer, steps, s, I, n, toy };
  },

  draw(st, g, { s, I, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(string too long to draw)"]); else {
      const c = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, w = c - 6, sz = Math.min(18, c * .5), Y0 = y + 19, Y1 = y + 128;
      [...s].forEach((ch, k) => { const moved = st.upto > k; g.box("s" + k, X(k), Y0, w, 36, { t: ch, size: sz, bold: true, r: 6, layer: 0, ...look(k === st.now ? "g1#" : moved ? "line" : "g0") }); g.text("t" + k, X(k), Y0 + 31, I[k], { size: 14, bold: true, c: k === st.now ? "g1" : "g3" }); });
      if (st.upto !== undefined || st.w) for (let i = 0; i < n; i++) { g.box("o" + i, X(i), Y1, w, 36, { r: 6, layer: 0, ...look("line~") }); g.text("i" + i, X(i), Y1 + 29, i, { size: 12.5 }); }
      if (st.w) [...st.w].forEach((ch, i) => g.box("w" + i, X(i), Y1, w, 36, { t: ch, size: sz, bold: true, r: 6, ...look(ch === answer[i] ? "g0" : "red#") }));
      for (let k = 0; k < (st.upto || 0); k++) g.box("r" + k, X(I[k]), Y1, w, 36, { t: s[k], size: sz, bold: true, r: 6, ...look(k === st.now ? "g1#" : "g2") });
      if (st.now !== undefined) g.line("ar", X(st.now), Y0 + 43, X(I[st.now]), Y1 - 22, { c: "g1", w: 2.4, arrow: true });
      y = Y1 + 42;
    }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
