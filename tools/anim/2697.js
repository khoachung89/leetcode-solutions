const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2697, Lexicographically Smallest Palindrome. A palindrome is a set of independent mirror pairs. A pair that already matches costs nothing, a mismatched pair costs exactly one change, and copying the smaller letter gives the smallest string. Viewers play, pause, step or scrub, switch language, change speed and try random lowercase strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["egzbfe"] },
    ex1: { name: ["Có chữ ở giữa", "With a middle letter"], input: ["seven"] },
    ex2: { name: ["Đã đối xứng sẵn", "Already a palindrome"], input: ["racecar"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9); return [arr(n, () => "abcdefgh"[r(0, 7)]).join("")];
  },
  code: [
    "i, j = 0, len(chars) - 1",
    "while i < j:",
    "    smaller = min(chars[i], chars[j])",
    "    chars[i] = chars[j] = smaller",
    "    i += 1",
    "    j -= 1",
    "return \"\".join(chars)",
  ],

  record([T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, C = [...T], S = [], big = [...T]; let i = 0, j = n - 1, ch = 0; while (i < j) { const a = C[i], b = C[j], m = a < b ? a : b; if (a !== b) { ch++; big[i] = big[j] = a < b ? b : a; } C[i] = C[j] = m; S.push({ i, j, a, b, m, C: [...C], ch }); i++; j--; }
    const answer = C.join(""), other = big.join("");
    if (answer !== [...answer].reverse().join("") || [...answer].filter((c, q) => c !== T[q]).length !== ch) throw new Error("not a palindrome with the fewest changes");
    const chE = `${ch} change${es(ch)}`, aa = [...T].filter((c) => c !== "a").length, long = n > 40;
    push(0, ["Sửa thành chuỗi đối xứng", "Turn it into a palindrome"], ["Đổi <b>ít chữ nhất</b> để đọc xuôi ngược như nhau. Nếu có nhiều cách, chọn chuỗi <b>nhỏ nhất theo từ điển</b>.", "Change <b>as few letters as possible</b> so it reads the same both ways. Among several results, take the <b>alphabetically smallest</b>."], { C: [...T], n0: 1 });
    push(0, [`Kết quả: ${long ? "…" : answer}`, `The result: ${long ? "…" : answer}`], ch ? [`Đổi ${ch} chữ là đủ.`, `${chE} ${ch === 1 ? "is" : "are"} enough.`] : ["Chuỗi đã đối xứng, không cần đổi chữ nào.", "It is a palindrome already, so nothing changes."], { C, fin: 1 });
    push(1, ch ? ["Ít lần đổi thôi chưa đủ", "Few changes alone are not enough"] : ["Thử mọi cách đổi chữ?", "Try every way to change letters?"], ch ? [`Lấy chữ <b>lớn hơn</b> ở mỗi cặp lệch cũng chỉ đổi ${ch} chữ, nhưng ra "<b>${other}</b>", đứng sau "${answer}".`, `Copying the <b>larger</b> letter of each unequal pair also takes ${chE}, but gives "<b>${other}</b>", which comes after "${answer}".`] : ["Số khả năng tăng rất nhanh. Mà đổi hết thành chữ a cũng sai: đổi thừa trong khi không cần đổi gì.", "The possibilities explode. And turning everything into a is wrong too: it changes letters when none has to change."], { C: ch ? big : [...T], bad: ch ? 1 : 0, n0: ch ? 0 : 1 });
    push(1, ["Các cặp gương độc lập với nhau", "The mirror pairs are independent"], ["Chữ thứ i chỉ cần bằng chữ thứ i <b>tính từ cuối</b>. Cặp lệch cần đúng <b>một</b> lần đổi: chép chữ <b>nhỏ hơn</b> sang bên kia.", "Letter i only has to equal letter i <b>counted from the end</b>. An unequal pair needs exactly <b>one</b> change: copy the <b>smaller</b> letter across."], { C: [...T], n0: 1, arcs: 1 });
    push(2, ["Hai con trỏ ở hai đầu", "Two pointers at the two ends"], [`i = 0, j = ${n - 1}. Chúng sẽ đi dần vào giữa.`, `i = 0, j = ${n - 1}. They will walk toward the middle.`], { C: [...T], i: 0, j: n - 1, ch: 0, dn: 0, lines: [0] });
    S.forEach((q, k) => push(2, q.a === q.b ? [`${q.a} và ${q.b}: đã khớp`, `${q.a} and ${q.b}: a match`] : [`${q.a} và ${q.b}: giữ ${q.m}`, `${q.a} and ${q.b}: keep ${q.m}`], q.a === q.b ? ["Không phải đổi gì.", "Nothing to change."] : [`${q.m} đứng trước ${q.m === q.a ? q.b : q.a} trong bảng chữ cái, nên đổi ${q.m === q.a ? q.b : q.a} thành <b>${q.m}</b>.`, `${q.m} comes before ${q.m === q.a ? q.b : q.a} in the alphabet, so ${q.m === q.a ? q.b : q.a} becomes <b>${q.m}</b>.`], { C: q.C, i: q.i, j: q.j, ch: q.ch, dn: k, hot: 1, lines: [1, 2, 3] }));
    push(2, n % 2 ? [`Chữ ${T[(n - 1) / 2]} ở giữa tự khớp với nó`, `The middle ${T[(n - 1) / 2]} mirrors itself`] : ["Hai con trỏ đã qua nhau", "The pointers have crossed"], [`Xong: đã đổi <b>${ch}</b> chữ.`, `Finished, with <b>${chE}</b>.`], { C, ch, dn: S.length, fin: 1, lines: [1, 6] });
    end([`Chuỗi nhỏ nhất: "<b>${answer}</b>".`, `The smallest string: "<b>${answer}</b>".`], ["Mỗi cặp xét một lần: <b>O(n)</b> thời gian.", "Each pair is looked at once: <b>O(n)</b> time."], ["Bài toán tách được thành các phần <b>không ảnh hưởng nhau</b>? Chọn tốt nhất ở từng phần là tốt nhất toàn bộ.", "Does the problem split into parts that <b>do not affect each other</b>? The best choice in each part is the best overall."], { C, ch, dn: S.length, fin: 1 });
    return { answer, steps, T0: [...T], n };
  },

  draw(st, g, { T0, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const o = { max: 48, h: 36, idx: false }, on = (i) => i === st.i || i === st.j;
    if (!st.n0) { note("h0", ["ban đầu", "before"], { size: 13.5, bold: true }); cells("t", T0, (v, i) => (on(i) ? "g1!" : "line"), o); }
    note("h1", st.n0 ? ["chuỗi ban đầu", "the original string"] : ["sau khi đổi", "after"], { size: 13.5, bold: true });
    const R = cells("c", st.C, (v, i) => { const m = v !== T0[i]; return st.n0 ? "g0" : st.bad ? (m ? "red#" : "g0") : m ? "g2#" : st.fin || on(i) && st.hot || i < st.dn || i > n - 1 - st.dn ? "g2" : on(i) ? "g1!" : "g0"; }, o);
    const pair = (k, a, b, d, c) => { const yb = R.y + 22, q = yb + d; g.line(k + "l", R.X(a), yb, R.X(a), q, { c, w: 2.4 }); g.line(k + "m", R.X(a), q, R.X(b), q, { c, w: 2.4 }); g.line(k + "r", R.X(b), q, R.X(b), yb, { c, w: 2.4 }); };
    if (st.arcs) for (let i = 0; i < n >> 1; i++) pair("p" + i, i, n - 1 - i, 8 + ((n >> 1) - 1 - i) * 8, "g3"); else if (st.i !== undefined && st.i < st.j) pair("pp", st.i, st.j, 12, "g1");
    y += 8 + (n >> 1) * 8;
    note("c", st.ch === undefined ? [" ", " "] : [`số chữ đã đổi: ${st.ch}`, `letters changed: ${st.ch}`], { size: 14.5, bold: true, c: "ink" });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
