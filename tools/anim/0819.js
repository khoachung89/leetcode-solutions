const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 819, Most Common Word. Clean the text into small-letter words, skip the banned ones, and count the rest. Viewers play, pause, step or scrub, switch language, change speed and try random texts. It reads like a word count visualizer.",
  limit: 120,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["Bob hit a ball, the hit BALL flew far after it was hit.", ["hit"]] },
    marks: { name: ["Dính dấu câu", "Joined by signs"], input: ["Dog!dog?CAT;cat'cat", []] },
    two: { name: ["Hai từ bị cấm", "Two banned words"], input: ["x y y z z z", ["z", "x"]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), pool = ["cat", "dog", "sun", "red", "owl"].sort(() => Math.random() - .5).slice(0, 4), signs = [" ", " ", ", ", "! ", "; "];
    const list = [...Array(4).fill(pool[0]), ...Array(3).fill(pool[1]), ...Array(1 + f(2)).fill(pool[2]), pool[3]].sort(() => Math.random() - .5);
    return [list.map((w, i) => (f(3) ? w : f(2) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)) + (i < list.length - 1 ? signs[f(5)] : ".")).join(""), f(4) ? [pool[0]] : []];
  },
  code: [
    "banned_set = set(banned)",
    "cleaned = \"\".join(c.lower() if c.isalpha() else \" \" for c in paragraph)",
    "counts = Counter()",
    "for w in cleaned.split():",
    "    if w not in banned_set:",
    "        counts[w] += 1",
    "return max(counts, key=counts.get)",
  ],

  record([text, banned]) {
    const raw = text.match(/[a-z]+/gi), words = raw.map((w) => w.toLowerCase()), stop = new Set(banned), steps = [], counts = {}, safe = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;"), ok = words.filter((w) => !stop.has(w));
    // Reference answer: sort the allowed words and look for the longest run.
    const line = [...ok].sort();
    let plain = line[0], long = 0, run = 0;
    line.forEach((w, i) => { run = w === line[i - 1] ? run + 1 : 1; if (run > long) { long = run; plain = w; } });
    let done = 0;
    const push = (part, title, text2, extra = {}) => steps.push({ part, title, text: text2, done, counts: { ...counts }, ...extra }), ban = banned.length ? banned.map((w) => `“${w}”`).join(", ") : "";

    push(0, ["Từ nào xuất hiện nhiều nhất?", "Which word appears most?"], [`“${safe(text.trim())}”<br>${ban ? `Không tính từ bị cấm: <b>${ban}</b>.` : "Không có từ bị cấm."} Không phân biệt hoa thường.`, `“${safe(text.trim())}”<br>${ban ? `Leave out the banned: <b>${ban}</b>.` : "No word is banned."} Capitals do not matter.`]);
    push(0, [`Ở đây là “${plain}”`, `Here it is “${plain}”`], [`Xuất hiện ${long} lần.`, `It appears ${long} time${long === 1 ? "" : "s"}.`], { win: plain });
    push(1, ["Tách theo khoảng trắng rồi đếm?", "Split at spaces and count?"], ["Chưa đủ: “ball,” có <b>dấu phẩy dính theo</b>, còn “BALL” thì <b>viết hoa</b>. Chúng sẽ bị coi là khác nhau.", "Not enough: “ball,” has <b>a comma stuck on</b> and “BALL” is <b>in capitals</b>. They would count as different."]);
    push(1, ["Dọn sạch trước, đếm sau", "Clean first, count after"], ["Ký tự nào không phải chữ cái thì đổi thành <b>khoảng trắng</b>, mọi chữ đổi thành <b>chữ thường</b>. Từ cấm bỏ vào <b>tập hợp</b> để tra nhanh.", "Turn every non-letter into <b>a space</b> and every letter <b>small</b>. Put banned words in <b>a set</b> for quick lookup."]);

    push(2, [`Còn lại ${words.length} từ sạch`, `${words.length} clean word${words.length === 1 ? "" : "s"}`], ["Bộ đếm còn trống.", "The counter is empty."], { clean: true, lines: [0, 1, 2] });
    words.forEach((w, i) => { const no = stop.has(w); if (!no) counts[w] = (counts[w] ?? 0) + 1; done = i + 1; if (words.length > 16 && i < words.length - 1) return; push(2, no ? [`“${w}”: bị cấm`, `“${w}”: banned`] : [`“${w}”: ${counts[w]} lần`, `“${w}”: ${counts[w]} so far`], no ? ["Bỏ qua.", "Skip it."] : counts[w] === 1 ? ["Gặp lần đầu.", "Seen for the first time."] : ["Cộng thêm 1.", "Add 1."], { clean: true, i, lines: no ? [3, 4] : [3, 4, 5] }); });
    const answer = Object.keys(counts).reduce((a, b) => counts[b] > counts[a] ? b : a);
    if (answer !== plain && counts[answer] !== counts[plain]) throw new Error("recorded run differs from sorting");

    push(3, ["Xong", "Done"], [`Trả về <b>“${answer}”</b>.`, `Return <b>“${answer}”</b>.`], { clean: true, win: answer, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Đọc đoạn văn một lượt: thời gian <b>O(n + m)</b>, bộ nhớ <b>O(n + m)</b>, với m là độ dài danh sách cấm.", "One pass over the text: <b>O(n + m)</b> time and memory, where m is the size of the banned list."], { clean: true, win: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài về văn bản: phần lớn lỗi nằm ở <b>khâu dọn dẹp</b>. Đổi dấu câu thành khoảng trắng, đừng xóa: “cat;dog” là hai từ.", "In text tasks most mistakes are in <b>the cleaning</b>. Turn signs into spaces, do not delete them: “cat;dog” is two words."], { clean: true, win: answer });
    return { raw, words, stop: [...stop], kinds: [...new Set(ok)], answer, steps };
  },

  draw(st, g, { raw, words, stop, kinds }) {
    const { W } = g, room = Math.min(W - 10, 680), wide = (w) => Math.min(room, w.length * 12 + 18), rows = [[]];
    let x = 0;
    words.forEach((w, i) => { if (x + wide(w) > room && x) { rows.push([]); x = 0; } rows[rows.length - 1].push([i, x]); x += wide(w) + 6; });
    rows.forEach((r, q) => { const [li, lx] = r[r.length - 1], len = lx + wide(words[li]); r.forEach(([i, a]) => { const w = words[i], no = stop.includes(w), now = st.i === i, seen = i < st.done, win = st.win === w; g.box("w" + i, W / 2 - len / 2 + a + wide(w) / 2, 22 + q * 40, wide(w), 32, { t: st.clean ? w : raw[i], size: Math.min(17, (wide(w) - 10) / w.length * 1.6), c: win ? "g2" : no && st.part ? "red" : now ? "g1" : "g0", fill: now || win ? "tint" : "pane", on: now, dim: seen && !now && !win && .45 }); }); });
    // One row for each allowed word, a square for each time it was met.
    const y2 = 22 + rows.length * 40 + 20, h = Math.min(30, 270 / kinds.length), lw = Math.min(130, Math.max(...kinds.map((w) => w.length)) * 11 + 14), most = Math.max(...kinds.map((w) => words.filter((v) => v === w).length)), q = Math.min(28, (W - lw - 40) / most), x0 = W / 2 - (lw + most * q + 26) / 2;
    if (st.part >= 2) kinds.forEach((w, k) => { const c = st.counts[w] ?? 0, now = words[st.i] === w, win = st.win === w, col = win ? "g2" : now ? "g1" : "g0"; if (!c) return; g.text("k" + w, x0 + lw / 2, y2 + k * h, w, { size: Math.min(17, h * .62, (lw - 6) / w.length * 1.7), bold: now || win, c: col }); for (let j = 0; j < c; j++) g.box(`q${w}${j}`, x0 + lw + (j + .5) * q, y2 + k * h, q - 4, h - 7, { t: "", c: col, fill: "solid", r: 4 }); g.text("n" + w, x0 + lw + c * q + 12, y2 + k * h, String(c), { size: 16, bold: true, c: col }); });
    g.text("floor", 0, y2 + kinds.length * h - 4, "");
  },
};
