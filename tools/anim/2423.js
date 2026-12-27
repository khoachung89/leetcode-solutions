const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2423, Remove Letter To Equalize Frequency. Removing a letter only lowers one count by 1, so there are at most 26 different removals. Try each one and test whether the remaining counts are equal. Viewers play, pause, step or scrub, switch language, change speed and try random words of 4 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabbc"] },
    ex1: { name: ["Đã đều sẵn", "Already equal"], input: ["aazz"] },
    ex2: { name: ["Một loại chữ", "One kind of letter"], input: ["zz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => "abcd"[r(0, r(1, 3))]).join("")];
  },
  code: [
    "def equalFrequency(word):",
    "    count = Counter(word)",
    "    for c in sorted(count):",
    "        count[c] -= 1",
    "        left = {f for f in count.values() if f > 0}",
    "        count[c] += 1",
    "        if len(left) <= 1:",
    "            return True",
    "    return False",
  ],

  record([T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...new Set(T)].sort(), C = L.map((c) => T.split(c).length - 1), S = []; for (let k = 0; k < L.length; k++) { const D = C.map((v, i) => v - (i === k)), left = [...new Set(D.filter(Boolean))].sort((p, q) => p - q), ok = left.length <= 1; S.push({ k, D, left, ok }); if (ok) break; } const answer = S.at(-1).ok;
    const plain = [...T].some((_, i) => { const w = T.slice(0, i) + T.slice(i + 1), f = [...new Set(w)].map((c) => w.split(c).length - 1); return f.every((v) => v === f[0]); }); if (plain !== answer) throw new Error("recorded run differs from deleting each position");
    const hit = S.at(-1).k, mx = Math.max(...C), even = C.every((v) => v === C[0]), mk = C.indexOf(mx), MD = C.map((v, i) => v - (i === mk)), mok = new Set(MD.filter(Boolean)).size <= 1, small = L.length <= 8 && mx <= 6, li = (l) => l.filter(Boolean).slice(0, 26).join(", ");
    push(0, ["Xóa đúng một chữ để số lần đều nhau", "Remove exactly one letter to even out the counts"], [`Sau khi xóa, mọi chữ còn lại trong “${T.slice(0, 20)}” phải xuất hiện <b>cùng số lần</b>. Có làm được không?`, `After that, every letter left in “${T.slice(0, 20)}” must appear <b>equally often</b>. Is it possible?`], { D: C });
    push(0, answer ? ["Được: true", "Yes: true"] : ["Không được: false", "No: false"], answer ? (S.at(-1).left.length ? [`Xóa một chữ <b>${L[hit]}</b>: ${S.at(-1).D.filter(Boolean).length === 1 ? `chỉ còn chữ ${L[S.at(-1).D.findIndex(Boolean)]}` : `các chữ còn lại đều xuất hiện ${S.at(-1).left[0]} lần`}.`, `Remove one <b>${L[hit]}</b>: ${S.at(-1).D.filter(Boolean).length === 1 ? `only the letter ${L[S.at(-1).D.findIndex(Boolean)]} is left` : `each letter left appears ${S.at(-1).left[0] === 1 ? "once" : S.at(-1).left[0] + " times"}`}.`] : ["Xóa xong thì không còn chữ nào.", "Nothing is left after that."]) : ["Xóa chữ nào thì các số lần cũng vẫn lệch nhau.", "Whichever letter goes, the counts still differ."], { D: answer ? S.at(-1).D : C, k: answer ? hit : -1, ok: answer });
    push(1, even && !answer ? ["Đang đều sẵn rồi thì trả lời true?", "The counts are equal already, so true?"] : ["Bớt chữ nhiều nhất là xong?", "Just trim the most frequent letter?"], even && !answer ? ["<b>Bắt buộc</b> phải xóa một chữ, và xóa xong thì lại <b>lệch</b>.", "One letter <b>must</b> be removed, and that <b>breaks</b> the balance."] : mok ? ["Ở đây thì được. Nhưng với “aabbc”, bớt chữ a còn 1, 2, 1: vẫn lệch, trong khi xóa chữ c lại đúng. Luật đoán <b>dễ sót trường hợp</b>.", "It works here. But in “aabbc” trimming a leaves 1, 2, 1, still uneven, while removing c works. Guessed rules <b>miss cases</b>."] : [`Bớt một chữ ${L[mk]} thì còn ${li(MD)}: <b>vẫn lệch</b>. ${answer ? `Nhưng xóa chữ ${L[hit]} thì được. ` : ""}Luật đoán <b>dễ sót trường hợp</b>.`, `Trimming one ${L[mk]} leaves ${li(MD)}: <b>still uneven</b>. ${answer ? `Yet removing ${L[hit]} works. ` : ""}Guessed rules <b>miss cases</b>.`], { D: even && !answer || !mok ? MD : C, k: even && !answer || !mok ? mk : -1, bad: even && !answer || !mok });
    push(1, ["Ý chính: chỉ có ít cách xóa khác nhau", "Key idea: there are few different removals"], [`Xóa chữ ${L[0]} nào cũng <b>như nhau</b>: số lần của nó giảm 1. Vậy nhiều nhất <b>26</b> cách, cứ thử hết.`, `Removing any ${L[0]} has <b>the same effect</b>: its count drops by 1. So there are at most <b>26</b> ways; try them all.`], { D: C });
    push(2, ["Đếm từng chữ", "Count each letter"], small ? [`${L.map((c, i) => `${c}: ${C[i]}`).join(", ")}.`, `${L.map((c, i) => `${c}: ${C[i]}`).join(", ")}.`] : ["Xong một lượt.", "One pass does it."], { D: C, lines: [1] });
    if (small) S.forEach((q) => push(2, q.ok ? [`Thử xóa ${L[q.k]}: đều rồi!`, `Try removing ${L[q.k]}: all equal!`] : [`Thử xóa ${L[q.k]}: vẫn lệch`, `Try removing ${L[q.k]}: still uneven`], q.ok ? (q.left.length ? [`Số lần còn lại: <b>${li(q.D)}</b>. Trả về true ngay.`, `The counts left: <b>${li(q.D)}</b>. Return true at once.`] : ["Không còn chữ nào nên cũng tính là đều.", "No letter is left, which counts as equal."]) : [`Còn lại <b>${li(q.D)}</b>, có cả ${q.left[0]} và ${q.left.at(-1)}. Trả chữ ${L[q.k]} về chỗ cũ.`, `That leaves <b>${li(q.D)}</b>, both ${q.left[0]} and ${q.left.at(-1)}. Put the ${L[q.k]} back.`], { D: q.D, k: q.k, ok: q.ok, bad: !q.ok, lines: q.ok ? [3, 4, 5, 6, 7] : [3, 4, 5, 6] })); else push(2, ["Thử từng chữ", "Try each letter"], [`${L.length} chữ khác nhau.`, `${L.length} different letter${es(L.length)}.`], { D: C, lines: [2, 3, 4, 5, 6] });
    if (!answer) push(2, ["Hết chữ để thử: false", "No letter left to try: false"], ["Đã thử <b>mọi</b> cách xóa nên chắc chắn là không được.", "<b>Every</b> removal has been tried, so it is certainly impossible."], { D: C, lines: [8] });
    end(answer ? [`Xóa một chữ ${L[hit]} là được: <b>true</b>.`, `Removing one ${L[hit]} does it: <b>true</b>.`] : ["Không cách xóa nào được: <b>false</b>.", "No removal works: <b>false</b>."], ["Đếm một lượt, rồi thử nhiều nhất 26 × 26 phép: <b>O(n)</b>.", "One pass to count, then at most 26 × 26 checks: <b>O(n)</b>."], ["Khi số lựa chọn <b>nhỏ và cố định</b>, thử hết còn chắc chắn hơn tự đặt luật cho từng trường hợp.", "When the choices are <b>few and fixed</b>, trying them all is safer than inventing a rule for each case."], { D: answer ? S.at(-1).D : C, k: answer ? hit : -1, ok: answer, lines: answer ? [7] : [8] });
    return { answer, steps, T, L, C, small };
  },

  draw(st, g, { T, L, C, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(từ dài, không vẽ)", "(word too long to draw)"]); return; }
    const kc = L[st.k], drop = kc ? T.indexOf(kc) : -1; cells("w", [...T], (v, i) => (i === drop ? (st.ok ? "g1#" : "red#") : "g0"), { max: 38, h: 34, idx: false });
    const mx = Math.max(...C), c = Math.min(66, (W - 12) / L.length), bh = 28, base = y + 8 + mx * bh, X = (i) => W / 2 + (i - (L.length - 1) / 2) * c;
    L.forEach((ch, i) => { for (let j = 0; j < C[i]; j++) { const gone = i === st.k && j === C[i] - 1; g.box("b" + i + "_" + j, X(i), base - (j + .5) * bh, c - 14, bh - 4, { t: gone ? "−1" : "", size: 14, bold: true, r: 5, c: gone ? (st.ok ? "g1" : "red") : st.ok ? "g2" : "g0", fill: gone ? "none" : "tint", dash: gone, ink: "ink" }); } g.text("l" + i, X(i), base + 13, ch, { size: 17, bold: true, c: "ink" }); g.text("n" + i, X(i), base + 34, "×" + st.D[i], { size: 15, bold: true, c: i === st.k ? (st.ok ? "g1" : "red") : "ink" }); });
    g.line("fl", W / 2 - L.length * c / 2, base, W / 2 + L.length * c / 2, base, { c: "soft" }); y = base + 50;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
