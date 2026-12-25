const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1078, Occurrences After Bigram. A window of three words slides along; when the first two match, the third is kept. Viewers play, pause, step or scrub, switch language, change speed and try random sentences. It reads like a sliding window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["we will we will rock you", "we", "will"] },
    girl: { name: ["Câu dài hơn", "A longer sentence"], input: ["alice is a good girl she is a good student", "a", "good"] },
    same: { name: ["Chồng lên nhau", "Overlapping"], input: ["a a a a", "a", "a"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), V = ["one", "two", "red"]; return [Array.from({ length: 6 + f(4) }, () => V[f(3)]).join(" "), V[f(3)], V[f(3)]]; },
  code: [
    "words = text.split()",
    "result = []",
    "for i in range(len(words) - 2):",
    "    if words[i] == first and words[i + 1] == second:",
    "        result.append(words[i + 2])",
    "return result",
  ],

  record([text, first, second]) {
    const words = text.split(" "), n = words.length, steps = [], got = [];
    // Reference answer: look at each word and check the two before it.
    const plain = words.filter((_, i) => i > 1 && words[i - 2] === first && words[i - 1] === second), show = (a) => a.length ? a.map((w) => `“${w}”`).join(", ") : "–";
    const push = (part, title, text2, extra = {}) => steps.push({ part, title, text: text2, got: [...got], ...extra }), ids = words.map((_, i) => i).filter((i) => i > 1 && words[i - 2] === first && words[i - 1] === second);

    push(0, [`Từ nào đứng sau “${first} ${second}”?`, `What follows “${first} ${second}”?`], [`Tìm mọi từ thứ ba trong bộ <b>“${first} ${second} ___”</b>, theo thứ tự xuất hiện.`, `Find every third word in <b>“${first} ${second} ___”</b>, in order of appearance.`]);
    push(0, plain.length ? [`Ở đây có ${plain.length} từ`, `Here there ${plain.length === 1 ? "is" : "are"} ${plain.length}`] : ["Ở đây không có", "Here there is none"], [`<b>${show(plain)}</b>`, `<b>${show(plain)}</b>`], { got: ids });
    push(1, [`Tìm chuỗi “${first} ${second}” trong câu?`, `Search the text for “${first} ${second}”?`], [`Dễ dính <b>giữa một từ khác</b>, và các lần <b>chồng lên nhau</b> dễ bị bỏ sót.`, "It may match <b>inside another word</b>, and <b>overlapping</b> hits are easily missed."]);
    push(1, ["Tách từ, trượt cửa sổ ba từ", "Split, then slide a window of three"], ["Hai từ đầu khớp thì <b>lấy từ thứ ba</b>. Rồi trượt sang <b>đúng một từ</b>, nên không bỏ sót lần nào.", "If the first two match, <b>keep the third</b>. Then move on by <b>just one word</b>, so nothing is missed."]);

    push(2, [`Tách thành ${n} từ`, `Split into ${n} word${n === 1 ? "" : "s"}`], n > 2 ? ["Kết quả còn trống.", "The result is empty."] : ["Không đủ ba từ cho một cửa sổ.", "Not enough for a window of three."], { lines: [0, 1] });
    for (let i = 0; i + 2 < n; i++) {
      const a = words[i] === first, b = words[i + 1] === second;
      if (a && b) got.push(i + 2);
      push(2, a && b ? [`Khớp: lấy “${words[i + 2]}”`, `A match: keep “${words[i + 2]}”`] : ["Không khớp", "No match"], a && b ? [`“${first} ${second}” đứng ngay trước nó.`, `“${first} ${second}” stands right before it.`] : a ? [`“${words[i]}” đúng, nhưng “${words[i + 1]}” khác “${second}”.`, `“${words[i]}” is right, but “${words[i + 1]}” is not “${second}”.`] : [`“${words[i]}” khác “${first}”.`, `“${words[i]}” is not “${first}”.`], { i, a, b, lines: a && b ? [2, 3, 4] : [2, 3] });
    }
    const answer = got.map((i) => words[i]);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from looking back");

    push(3, ["Xong", "Done"], [`Trả về <b>[${show(answer).replace("–", "")}]</b>.`, `Return <b>[${show(answer).replace("–", "")}]</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vị trí hai phép so: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b> cho danh sách từ.", "Two comparisons per place: <b>O(n)</b> time, <b>O(n)</b> memory for the words."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cửa sổ rộng 3 trên n từ thì có <b>n − 2 vị trí</b>. Sai một ở biên là lỗi hay gặp nhất.", "A window of 3 over n words has <b>n − 2 places</b>. Being off by one at the edge is the usual mistake."]);
    return { words, answer, steps };
  },

  draw(st, g, { words }) {
    const { W } = g, room = Math.min(W - 12, 720), wide = (w) => Math.min(room, w.length * 11.5 + 20), size = (w) => Math.min(18, (wide(w) - 10) / w.length * 1.7), rows = [[]];
    let x = 0;
    words.forEach((w, i) => { if (x && x + wide(w) > room) { rows.push([]); x = 0; } rows[rows.length - 1].push([i, x]); x += wide(w) + 8; });
    const at = {};
    rows.forEach((r, k) => { const [li, lx] = r[r.length - 1], len = lx + wide(words[li]); r.forEach(([i, a]) => { at[i] = [W / 2 - len / 2 + a + wide(words[i]) / 2, 24 + k * 48]; }); });
    words.forEach((w, i) => { const k = st.i === undefined ? -1 : i - st.i, inside = k >= 0 && k < 3, hit = st.a && st.b, c = k === 0 ? st.a ? "g2" : "red" : k === 1 ? st.b ? "g2" : "red" : k === 2 && hit ? "g3" : st.got.includes(i) ? "g3" : "g0"; g.box("w" + i, at[i][0], at[i][1], wide(w), 36, { t: w, size: size(w), c, fill: inside || st.got.includes(i) ? "tint" : "pane", on: inside && (k < 2 || hit), dash: k === 2 && !hit, dim: st.i !== undefined && !inside && .45 }); });
    const y2 = 24 + rows.length * 48 + 34, os = [[]]; x = 0;
    st.got.forEach((i) => { const w = words[i]; if (x && x + wide(w) > room) { os.push([]); x = 0; } os[os.length - 1].push([i, x]); x += wide(w) + 8; });
    if (st.part > 1) g.text("rl", W / 2, y2 - 26, ["kết quả", "result"], { size: 15, c: "g3" });
    if (st.part > 1 && st.got.length) os.forEach((r, k) => { const [li, lx] = r[r.length - 1], len = lx + wide(words[li]); r.forEach(([i, a]) => g.box("r" + i, W / 2 - len / 2 + a + wide(words[i]) / 2, y2 + 6 + k * 42, wide(words[i]), 34, { t: words[i], size: size(words[i]), c: "g3", fill: "tint", from: at[i] })); });
    g.text("floor", 0, y2 + 36 + (Math.max(1, os.length) - 1) * 42, "");
  },
};
