const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2451, Odd String Difference. The steps between neighbouring letters are the fingerprint of a word. Group the words by fingerprint; the group with a single word holds the odd one. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ace", "bdg", "kmp", "uwz"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["adc", "wzy", "abc"]] },
    ex1: { name: ["Bước đi lùi", "Steps backwards"], input: [["yxyz", "dcde", "bcba", "cbcd", "xwxy"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(3, 4), step = () => arr(k - 1, () => r(-3, 3)), low = (d) => { let s = 0, a = 0, b = 0; for (const x of d) { s += x; a = Math.min(a, s); b = Math.max(b, s); } return [a, b]; }, word = (d) => { const [a, b] = low(d); let c = r(-a, 25 - b), s = String.fromCharCode(97 + c); for (const x of d) { c += x; s += String.fromCharCode(97 + c); } return s; }; const p = step(); let q = step(); while (String(q) === String(p)) q = step(); const n = r(3, 5), o = r(0, n - 1); return [arr(n, (i) => word(i === o ? q : p))];
  },
  code: [
    "def oddString(words):",
    "    def key(w):",
    "        return tuple(ord(b) - ord(a) for a, b in zip(w, w[1:]))",
    "    groups = {}",
    "    for w in words:",
    "        groups.setdefault(key(w), []).append(w)",
    "    for ws in groups.values():",
    "        if len(ws) == 1:",
    "            return ws[0]",
  ],

  record([W0]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = W0.map((w) => [...w].slice(1).map((c, i) => c.charCodeAt(0) - w.charCodeAt(i))), sg = (x) => (x > 0 ? "+" + x : x < 0 ? "−" + -x : "0"), key = D.map((d) => d.map(sg).join(" ")), G = []; const n = W0.length, small = n <= 6 && W0[0].length <= 5;
    const at = W0.map((w, i) => { let k = G.findIndex((q) => q.key === key[i]); if (k < 0) { k = G.length; G.push({ key: key[i], m: [] }); } G[k].m.push(i); return k; }); const one = G.find((q) => q.m.length === 1).m[0], answer = W0[one];
    const same = (u, v) => [...u].every((c, i) => c.charCodeAt(0) - v.charCodeAt(i) === u.charCodeAt(0) - v.charCodeAt(0)), plain = W0.find((w, i) => W0.every((v, j) => j === i || !same(w, v))); if (plain !== answer) throw new Error("recorded run differs from comparing all pairs");
    const f1 = key.findIndex((k) => k !== key[0]), fool = f1 !== one, snap = (m) => G.map((q) => ({ key: q.key, m: q.m.filter((i) => i < m) })).filter((q) => q.m.length);
    push(0, ["Tìm từ đi lệch nhịp", "Find the word that is out of step"], ["Trong mỗi từ, đếm số bước trong bảng chữ cái từ mỗi chữ tới chữ kế tiếp. Mọi từ có <b>cùng dãy bước</b>, trừ đúng một từ.", "In each word, count the alphabet steps from every letter to the next. All words share the <b>same steps</b>, except exactly one."], { d: 0 });
    push(0, [`Từ lạc loài: “${answer}”`, `The odd one out: “${answer}”`], [`Dãy bước của nó là <b>${key[one]}</b>, các từ khác là <b>${key[one ? 0 : 1]}</b>.`, `Its steps are <b>${key[one]}</b>, the others have <b>${key[one ? 0 : 1]}</b>.`], { d: n, odd: one });
    push(1, ["Lấy từ đầu tiên khác từ số 0?", "Take the first word that differs from word 0?"], fool ? [`Từ khác đầu tiên là “${W0[f1]}”, nhưng đó là <b>đáp án sai</b>: chính từ số 0 mới lạc loài. So hai từ thì không biết từ nào lệch.`, `The first one that differs is “${W0[f1]}”, a <b>wrong answer</b>: word 0 itself is the odd one. Comparing two words does not tell which is off.`] : [`Lần này ra đúng “${W0[f1]}”. Nhưng nếu <b>chính từ số 0</b> lạc loài thì cách này trả về sai. So hai từ thì không biết từ nào lệch.`, `This time it does find “${W0[f1]}”. But if <b>word 0 itself</b> were odd, it would return the wrong word. Comparing two words does not tell which is off.`], { d: n, cmp: [0, f1], fool });
    push(1, ["Ý chính: dãy bước là dấu vân tay", "Key idea: the steps are a fingerprint"], ["Gom các từ có cùng dãy bước vào <b>một nhóm</b>. Nhóm nào chỉ có <b>một từ</b> thì đó là đáp án.", "Put words with the same steps into <b>one group</b>. The group with <b>just one word</b> is the answer."], { d: 0 });
    if (small) W0.forEach((w, i) => { const q = G[at[i]], fresh = q.m[0] === i, c = snap(i + 1)[at[i]].m.length; push(2, [`“${w}” có dãy bước ${key[i]}`, `“${w}” has the steps ${key[i]}`], fresh ? [i ? "Dãy này chưa gặp: <b>mở nhóm mới</b>." : "Mở nhóm đầu tiên.", i ? "These steps are new: <b>start a new group</b>." : "Start the first group."] : [`Đã có nhóm này: giờ có <b>${c}</b> từ.`, `This group exists already: it now has <b>${c}</b> words.`], { d: i + 1, now: i, gr: snap(i + 1), hot: at[i], lines: [4, 5] }); }); else push(2, ["Gom nhóm", "Group them"], [`${n} từ.`, `${n} words.`], { d: n, gr: snap(n), lines: [4, 5] });
    push(2, [`Nhóm chỉ có một từ: “${answer}”`, `The group with one word: “${answer}”`], ["Nhóm kia có từ hai từ trở lên, nên không thể là từ lạc loài.", "The other group has two or more words, so none of them is the odd one."], { d: n, gr: snap(n), odd: one, lines: [6, 7, 8] });
    end([`Từ lạc loài là <b>“${answer}”</b>.`, `The odd one out is <b>“${answer}”</b>.`], ["Đọc mỗi chữ cái một lần: <b>O(m · n)</b> với m từ dài n.", "Each letter is read once: <b>O(m · n)</b> for m words of length n."], ["Cần biết những thứ nào “giống nhau”? Tìm cho chúng một <b>khóa chung</b> rồi nhóm bằng bảng băm, như bài 49.", "Which things count as “the same”? Find a <b>common key</b> for them and group with a hash map, as in problem 49."], { d: n, gr: snap(n), odd: one, lines: [6, 7, 8] });
    return { answer, steps, W0, D, small, sg: D.map((d) => d.map(sg)) };
  },

  draw(st, g, { W0, small, sg, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(danh sách dài, không vẽ)", "(list too long to draw)"]); return; }
    const L = W0[0].length, c = Math.min(38, (W - 40) / (2 * L - 1)), X = (k) => W / 2 + 10 + (k - (L - 1)) * c;
    W0.forEach((w, i) => { const Yy = y + 20 + i * 40, odd = st.odd === i, now = st.now === i, cp = (st.cmp || []).includes(i), col = odd ? "g2" : now ? "g1" : cp ? "red" : "g0"; g.text("n" + i, X(0) - c / 2 - 12, Yy, String(i), { size: 13 }); [...w].forEach((ch, k) => g.box("l" + i + "_" + k, X(2 * k), Yy, c - 4, 32, { t: ch, size: 18, bold: true, r: 7, c: col, fill: odd || now ? "solid" : "tint", ink: odd || now ? undefined : "ink" })); if (i < st.d) sg[i].forEach((t, k) => g.text("s" + i + "_" + k, X(2 * k + 1), Yy, t, { size: 15.5, bold: true, c: odd ? "g2" : now ? "g1" : cp ? "red" : "ink" })); });
    y += W0.length * 40 + 8;
    if (st.gr) { note("gt", ["các nhóm theo dãy bước", "groups by steps"], { size: 13.5 }); st.gr.forEach((q, k) => { const yy = y + 18, t = q.key, one = st.odd !== undefined && q.m.length === 1, kw = L * 26 + 6, ww = L * 11 + 16, m0 = Math.max(1, W0.length - 1), e = Math.min(ww, (W - kw - 20) / m0), tw = kw + 14 + m0 * e, x0 = W / 2 - tw / 2; g.box("k" + k, x0 + kw / 2, yy, kw, 30, { t, size: 15, bold: true, r: 7, c: one ? "g2" : k === st.hot ? "g1" : "soft", fill: "tint", ink: "ink" }); q.m.forEach((i, j) => g.box("w" + i, x0 + kw + 14 + (j + .5) * e, yy, e - 4, 28, { t: W0[i], size: Math.min(15, (e - 10) / L * 1.28), bold: true, r: 6, c: one ? "g2" : i === st.now ? "g1" : "g0", fill: one || i === st.now ? "solid" : "tint", ink: one || i === st.now ? undefined : "ink" })); y += 38; }); }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
