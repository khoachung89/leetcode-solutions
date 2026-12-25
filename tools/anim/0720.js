const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 720, Longest Word in Dictionary. A word can be built exactly when the word without its last letter can. Go through the words from short to long, alphabetically within a length, and one look-up decides each. Viewers play, pause, step or scrub, switch language, change speed and try random short words over two or three letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["song", "me", "s", "ant", "son", "melon", "so", "m", "an", "sons"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["a", "banana", "app", "appl", "ap", "apply", "apple"]] },
    ex1: { name: ["Không xây được từ nào", "Nothing can be built"], input: [["xyz", "xy"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const k = r(2, 3), W = new Set(); for (let q = r(1, 11); q--;) { const b = [...W], p = b.length && r(0, 3) ? b[r(0, b.length - 1)] : ""; if (p.length < 5) W.add((r(0, 7) ? p : p + "a") + "abc"[r(0, k - 1)]); } const o = [...W]; for (let i = o.length - 1; i > 0; i--) { const j = r(0, i); [o[i], o[j]] = [o[j], o[i]]; } return [o];
  },
  code: [
    ["xây được = {từ rỗng},     tốt nhất = rỗng", "built = {empty word},     best = empty"],
    ["sắp các từ: ngắn trước,     cùng độ dài thì theo bảng chữ cái", "sort the words: short ones first,     alphabetically within a length"],
    ["với mỗi từ:", "for each word:"],
    ["    bỏ chữ cuối, phần còn lại có trong xây được:", "    without its last letter it is in built:"],
    ["        thêm từ vào xây được,     dài hơn tốt nhất thì nhận", "        add it to built,     longer than best: take it"],
    ["trả về tốt nhất", "return best"],
  ],

  record([W0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = [...new Set(W0)].sort((a, b) => a.length - b.length || (a < b ? -1 : 1)), ok = new Set([""]), S = []; let answer = ""; V.forEach((w, i) => { const p = w.slice(0, -1), y1 = ok.has(p); let nb = 0; if (y1) { ok.add(w); if (w.length > answer.length) { answer = w; nb = 1; } } S.push({ i, w, p, y1, nb, best: answer }); }); const mx = Math.max(...V.map((w) => w.length)), rows = {}; V.forEach((w) => { rows[w.length] = (rows[w.length] || 0) + 1; }); const sm = mx <= 6 && V.length <= 14 && Math.max(...Object.values(rows)) <= 6, lg = V.filter((w) => w.length === mx)[0], n = V.length, ms = Array.from({ length: lg.length }, (_, i) => lg.slice(0, i + 1)).find((x) => !V.includes(x)), fin = V.map((w) => ok.has(w)), pre = answer.length ? Array.from({ length: answer.length }, (_, i) => answer.slice(0, i + 1)) : [];
    push(0, ["Từ dài nhất xây được từng chữ", "The longest word built letter by letter"], ["Một từ <b>xây được</b> khi bỏ dần từng chữ cuối thì từ còn lại <b>luôn có trong danh sách</b>. Tìm từ dài nhất như vậy, bằng nhau thì lấy từ đứng trước trong từ điển.", "A word <b>can be built</b> if, taking off the last letter again and again, what is left is <b>always in the list</b>. Find the longest, and on a tie the one first in the dictionary."], { i: -1 });
    push(0, answer ? [`Đó là "${answer}"`, `It is "${answer}"`] : ["Không có từ nào", "There is none"], answer ? [`Xây qua ${pre.join(", ")}.`, `Built through ${pre.join(", ")}.`] : ["Trả về chuỗi rỗng.", "Return the empty string."], { i: -1, pr: pre });
    push(1, ["Cứ lấy từ dài nhất?", "Just take the longest word?"], ms ? [`"${lg}" dài nhất nhưng thiếu ngay "<b>${ms}</b>". Còn kiểm tra mọi phần đầu của mọi từ thì <b>tra đi tra lại</b> cùng những phần ấy.`, `"${lg}" is the longest, but "<b>${ms}</b>" is missing. And checking every beginning of every word <b>looks up the same ones</b> over and over.`] : ["Ở đây thì đúng, nhưng từ dài nhất có thể <b>thiếu một phần đầu</b>. Còn kiểm tra mọi phần đầu của mọi từ thì <b>tra đi tra lại</b> cùng những phần ấy.", "Right here, but the longest word may <b>lack one of its beginnings</b>. And checking every beginning of every word <b>looks up the same ones</b> over and over."], { i: -1, bw: ms ? lg : null });
    push(2, ["Chỉ cần nhìn lại đúng một chữ", "Look back just one letter"], ["Từ xây được khi <b>từ đó bỏ chữ cuối</b> cũng xây được. Xét từ ngắn trước thì lúc nào câu trả lời cho phần ngắn hơn cũng <b>đã có sẵn</b>.", "A word can be built if <b>it without its last letter</b> can. Take short words first, and the answer for the shorter part is <b>always ready</b>."], { i: -1, lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, t.y1 ? [`"${t.w}": xây được`, `"${t.w}": can be built`] : [`"${t.w}": không xây được`, `"${t.w}": cannot be built`], t.y1 ? [`${t.p ? `"${t.p}" đã xây được.` : "Một chữ thì luôn xây được."}${t.nb ? " Dài hơn trước: <b>nhận làm tốt nhất</b>." : ` Không dài hơn "${t.best}".`}`, `${t.p ? `"${t.p}" can be built.` : "One letter always can."}${t.nb ? " Longer than before: <b>the new best</b>." : ` Not longer than "${t.best}".`}`] : [`"${t.p}" ${V.includes(t.p) ? "không xây được" : "không có trong danh sách"}.`, `"${t.p}" ${V.includes(t.p) ? "cannot be built" : "is not in the list"}.`], { i: t.i, best: t.best, lines: t.y1 ? [2, 3, 4] : [2, 3] })); else push(2, ["Xét từng từ", "Word by word"], [`${num(n)} từ.`, `${numE(n)} words.`], { i: n - 1, best: answer, lines: [2, 3, 4] });
    end(answer ? [`Từ dài nhất: <b>${answer}</b>.`, `The longest word: <b>${answer}</b>.`] : ["<b>Chuỗi rỗng</b>: không từ nào xây được.", "<b>The empty string</b>: no word can be built."], ["Sắp xếp, rồi mỗi từ một lần tra: <b>O(S log n)</b>, S là tổng số chữ.", "Sort, then one look-up per word: <b>O(S log n)</b>, S being the total length."], ["Từ dài phụ thuộc vào từ ngắn hơn một chữ: <b>xét theo độ dài tăng dần</b>.", "A long word depends on the one a letter shorter: <b>go by increasing length</b>."], { i: n - 1, best: answer, pr: pre });
    return { answer, steps, V: sm ? V : [], fin, mx, sm, answer };
  },

  draw(st, g, { V, fin, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const cw = Math.min(82, (W - 8) / mx), x0 = (W - mx * cw) / 2, cnt = {}, mr = Math.max(...V.map((w) => w.length).map((l, _, a) => a.filter((x) => x === l).length)), rh = 34, t0 = y + 34, pos = {}; V.forEach((w) => { const l = w.length, k = cnt[l] || 0; cnt[l] = k + 1; pos[w] = [x0 + (l - 0.5) * cw, t0 + 12 + k * rh]; }); for (let l = 1; l <= mx; l++) g.text("l" + l, x0 + (l - 0.5) * cw, y + 12, String(l), { size: 12.5, c: "soft" }); const pr = new Set(st.pr || []); V.forEach((w, i) => { const [a, b] = pos[w], seen = i <= st.i, cur = i === st.i && !st.done, on = pr.has(w), bad = st.bw === w, wd = Math.max(26, w.length * 8.2 + 12), p = w.slice(0, -1), f = Math.min(wd, cw - 6); if (pos[p] && (seen || on)) { const [c, d] = pos[p], pw = Math.min(Math.max(26, p.length * 8.2 + 12), cw - 6); g.line("e" + w, c + pw / 2, d, a - f / 2, b, { c: on ? "g2" : cur ? "g1" : fin[i] ? "g0" : "soft", w: on || cur ? 3.4 : 1.8, layer: 0 }); } const c = bad ? "red" : on ? "g2" : cur ? (fin[i] ? "g1" : "red") : seen ? (fin[i] ? "g0" : "red") : "line"; g.box("w" + w, a, b, f, 26, { t: w, size: Math.min(14.5, (f - 6) / (w.length * 0.56)), bold: true, r: 7, c, fill: seen || on || bad ? "tint" : "pane", on: cur || on || bad, dim: seen && !fin[i] && !cur, layer: 1 }); }); y = t0 + 12 + mr * rh - 8; note("lg", ["cột: độ dài của từ", "columns: word length"], { size: 12.5, c: "soft" }); note("bs", st.best != null ? [`tốt nhất: ${st.best || "(rỗng)"}`, `best: ${st.best || "(empty)"}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans(answer || ["\"\" (rỗng)", "\"\" (empty)"]);
    g.text("floor", 0, y, "");
  },
};
