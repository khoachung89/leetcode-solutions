const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4148, Total Character Score. Which occurrences score does not matter, only how many: each listed letter gives the smaller of its count and its limit. Viewers play, pause, step or scrub, switch language, change speed and try random words, letters and limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aababcz", "abd", [2, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcode", "etc", [2, 1, 2]] },
    ex1: { name: ["Không được điểm nào", "No points at all"], input: ["zz", "a", [1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = ["a", "b", "c", "d", "e"].sort(() => Math.random() - 0.5).slice(0, r(2, 4)); return [arr(r(4, 9), () => "abcdez"[r(0, 5)]).join(""), L.join(""), L.map(() => r(1, 4))];
  },
  code: [
    "count = Counter(word)",
    "score = 0",
    "for ch, limit in zip(chars, limits):",
    "    score += min(count[ch], limit)",
    "return score",
  ],

  record([word, chars, limits]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = word.length, C = [...chars], used = {}; let answer = 0; for (const c of word) { const k = chars.indexOf(c); if (k >= 0 && (used[c] || 0) < limits[k]) { used[c] = (used[c] || 0) + 1; answer++; } }
    const cnt = C.map((c) => [...word].filter((x) => x === c).length), listed = cnt.reduce((a, b) => a + b, 0), pts = C.map((c, k) => Math.min(cnt[k], limits[k])), room = limits.reduce((a, b) => a + b, 0), sm = n <= 12 && C.length <= 6 && Math.max(...limits) <= 8;
    if (pts.reduce((a, b) => a + b, 0) !== answer) throw new Error("recorded run differs from the letter by letter score");
    push(0, ["Mỗi chữ được liệt kê: 1 điểm, có giới hạn", "Each listed letter: 1 point, up to a limit"], ["Mỗi lần một chữ trong danh sách xuất hiện thì được <b>1 điểm</b>, nhưng chữ đó không được quá <b>giới hạn</b> của nó. Chữ ngoài danh sách không có điểm.", "Every time a listed letter appears it earns <b>1 point</b>, but never more than its own <b>limit</b>. Letters off the list earn nothing."], { k: 0, bare: 1 });
    push(0, [`Ví dụ này được ${answer} điểm`, `This example scores ${answer}`], [answer ? `Ô xanh là lần được điểm${listed > answer ? ", ô đỏ là lần <b>vượt giới hạn</b>" : ""}.` : "Từ này không có chữ nào trong danh sách.", answer ? `Green squares score${listed > answer ? ", red ones are <b>over the limit</b>" : ""}.` : "The word has no listed letter."], { k: n, p: C.length });
    push(1, listed > answer ? [`Cứ đếm hết thì ra ${listed}, sai`, `Just counting gives ${listed}, which is wrong`] : ["Dễ quên: chữ nào cũng có giới hạn", "Easy to forget: every letter has a limit"], [`Trong từ có ${listed} chữ thuộc danh sách, còn các giới hạn cộng lại là ${room}. <b>Không số nào</b> tự nó là đáp án: phải so <b>riêng từng chữ</b>.`, `The word holds ${listed} listed letter${es(listed)}, and the limits add up to ${room}. <b>Neither number</b> is the answer by itself: compare <b>letter by letter</b>.`], { k: n, p: 0 });
    push(1, ["Lần nào được điểm không quan trọng", "Which occurrence scores does not matter"], ["Chỉ cần biết <b>bao nhiêu lần</b>. Mỗi chữ góp đúng <b>min(số lần, giới hạn)</b> điểm.", "Only <b>how many</b> matters. Each letter gives exactly <b>min(count, limit)</b> points."], { k: n, p: 0 });
    push(2, ["Bắt đầu đếm từng chữ của từ", "Start counting the letters"], ["Mỗi hàng là một chữ trong danh sách. Số ô nét đứt là giới hạn của nó.", "Each row is a listed letter. Its dashed slots are its limit."], { k: 0, lines: [0] });
    for (let i = 0; i < n && sm; i++) { const k = C.indexOf(word[i]), c = [...word.slice(0, i + 1)].filter((x) => x === word[i]).length; push(2, k < 0 ? [`${word[i]}: không có trong danh sách`, `${word[i]}: not on the list`] : [`${word[i]}: lần thứ ${c}`, `${word[i]}: ${c} so far`], k < 0 ? ["Bỏ qua, chữ này không bao giờ có điểm.", "Skip it, this letter never scores."] : [`Đặt vào hàng của <b>${word[i]}</b>.`, `It goes to the row of <b>${word[i]}</b>.`], { k: i + 1, i, lines: [0] }); }
    let sum = 0; C.forEach((c, k) => { sum += pts[k]; push(2, [`${c}: min(${cnt[k]}, ${limits[k]}) = ${pts[k]}`, `${c}: min(${cnt[k]}, ${limits[k]}) = ${pts[k]}`], !cnt[k] ? ["Chữ này không có trong từ nên không được điểm.", "This letter is not in the word, so no points."] : cnt[k] > limits[k] ? [`Có ${cnt[k]} lần nhưng chỉ tính <b>${limits[k]}</b>.`, `It appears ${cnt[k]} times but only <b>${limits[k]}</b> count${limits[k] === 1 ? "s" : ""}.`] : ["Chưa vượt giới hạn, được điểm <b>tất cả</b>.", "Within the limit, so <b>all</b> of them score."], { k: n, p: k + 1, now: k, lines: [2, 3], calc: [{ c: "g2", t: [`tổng <strong>${sum}</strong>`, `total <strong>${sum}</strong>`] }] }); });
    end([`${pts.join(" + ")} = <b>${answer}</b> điểm.`, `${pts.join(" + ")} = <b>${answer}</b> point${es(answer)}.`], ["Đọc từ một lần rồi đọc danh sách một lần: <b>O(n + m)</b>.", "One pass over the word, one over the list: <b>O(n + m)</b>."], ["Có <b>giới hạn cho từng loại</b>? Đếm trước, rồi cộng <b>min(số đếm, giới hạn)</b>.", "A <b>cap per kind</b>? Count first, then add <b>min(count, cap)</b>."], { k: n, p: C.length, lines: [4] });
    return { answer, steps, word, C, limits, cnt, pts, sm };
  },

  draw(st, g, { word, C, limits, cnt, pts, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu dài, không vẽ)", "(input too long to draw)"]); else {
    y += 6; const L = [...word], R = cells("w", L, (v, i) => (i === st.i ? "g1#" : i < st.k ? (C.includes(v) ? "g0-" : "soft-") : "g0"), { max: 42, h: 34, idx: false }); y += 10;
    g.text("h1", 6, y + 8, g.t(["chữ, giới hạn", "letter, limit"]), { size: 13, a: "start" }); g.text("h2", W - 6, y + 8, g.t(["điểm", "points"]), { size: 13, a: "end" }); y += 20;
    const most = Math.max(...limits, ...cnt), sw = Math.min(34, (W - 72 - 40) / most), at = {};
    C.forEach((c, k) => { const yy = y + 20 + k * 42, SX = (q) => 76 + (q + 0.5) * sw; g.box("c" + k, 22, yy, 32, 32, { t: c, size: 18, bold: true, r: 7, c: st.now === k ? "g1" : "g0", fill: st.now === k ? "solid" : "tint" }); g.text("l" + k, 56, yy, "≤ " + limits[k], { size: 14, bold: true });
    for (let q = 0; q < limits[k]; q++) g.box("s" + k + "_" + q, SX(q), yy, sw - 4, 30, { t: "", r: 5, c: "soft", fill: "none", dash: true, layer: 0 });
    let q = 0; L.forEach((x, i) => { if (x !== c || i >= st.k) return; const ok = q < limits[k], judged = st.p > k; g.box("t" + i, SX(q), yy, sw - 4, 30, { t: c, size: 16, bold: true, r: 5, c: judged ? (ok ? "g2" : "red") : "g0", fill: judged && ok ? "solid" : "tint", dash: judged && !ok, from: [R.X(i), R.y] }); q++; });
    if (st.p > k) g.text("p" + k, W - 16, yy, "+" + pts[k], { size: 17, bold: true, c: pts[k] ? "g2" : "soft", a: "end" }); });
    y += C.length * 42 + 8; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
