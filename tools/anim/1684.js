const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1684, Count the Number of Consistent Strings. Put the allowed letters in a set. A word counts when all its letters are in it, and one bad letter settles the matter. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 5 words of 1 to 5 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ab", ["ad", "bd", "aaab", "baa", "badab"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cad", ["cc", "acd", "b", "ba", "bac"]] },
    ex1: { name: ["Không từ nào hợp lệ", "No word qualifies"], input: ["a", ["b", "c", "ab"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [["ab", "abc", "ac", "bd"][r(0, 3)], arr(r(3, 5), () => arr(r(1, 5), () => "aabbcd"[r(0, 5)]).join(""))];
  },
  code: [
    "ok = set(allowed)",
    "count = 0",
    "for word in words:",
    "    if all(ch in ok for ch in word):",
    "        count += 1",
    "return count",
  ],

  record([al, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = L.length, H = new Set(al), S = []; let c = 0; L.forEach((w, i) => { const b = [...w].findIndex((x) => !H.has(x)); if (b < 0) c++; S.push({ i, w, b, c }); }); const answer = c, toy = m <= 8 && al.length <= 12; { let mask = 0; for (const x of al) mask |= 1 << (x.charCodeAt(0) - 97); if (L.filter((w) => [...w].every((x) => (mask >> (x.charCodeAt(0) - 97)) & 1)).length !== answer) throw new Error("differs from the bit mask"); }
    const any = L.filter((w) => [...w].some((x) => H.has(x))).length, bad = any !== answer, eg = S.find((e) => e.b >= 0 && [...e.w].some((x) => H.has(x)));
    push(0, ["Từ nào chỉ dùng chữ được phép?", "Which words use only allowed letters?"], [`Chữ được phép: <b>${[...al].join(", ")}</b>. Đếm số từ mà <b>mọi</b> chữ đều nằm trong đó.`, `Allowed letters: <b>${[...al].join(", ")}</b>. Count the words whose letters are <b>all</b> among them.`], {});
    push(0, [`Có ${num(answer)} từ`, `${numE(answer)} word${es(answer)}`], answer ? ["Từ xanh ngọc là từ hợp lệ.", "Teal words qualify."] : ["Từ nào cũng có một chữ lạ.", "Every word has some other letter."], { k: m, all: true });
    push(1, ["Chỉ cần có chữ được phép?", "Is one allowed letter enough?"], bad ? [`Đếm ra <b>${num(any)}</b>, sai. “${eg.w}” có chữ được phép nhưng lẫn chữ “<b>${eg.w[eg.b]}</b>”.`, `That counts <b>${numE(any)}</b>, which is wrong. “${eg.w}” has allowed letters but also “<b>${eg.w[eg.b]}</b>”.`] : ["Ở đây tình cờ đúng, nhưng chỉ <b>một</b> chữ lạ cũng đủ làm hỏng cả từ.", "It happens to work here, but <b>one</b> other letter is enough to spoil a word."], bad ? { badW: eg.i, badC: eg.b } : {});
    push(1, ["Cho chữ được phép vào một tập hợp", "Put the allowed letters in a set"], ["Hỏi “chữ này có được phép không?” chỉ tốn <b>một bước</b>, và dừng ngay ở <b>chữ lạ đầu tiên</b>.", "“Is this letter allowed?” then takes <b>one step</b>, and we stop at the <b>first bad letter</b>."], {});
    if (toy) S.forEach((e) => push(2, e.b < 0 ? [`“${e.w}” hợp lệ`, `“${e.w}” qualifies`] : [`“${e.w}” có chữ “${e.w[e.b]}”`, `“${e.w}” contains “${e.w[e.b]}”`], e.b < 0 ? [`Mọi chữ đều được phép. Đếm được <b>${num(e.c)}</b>.`, `All letters are allowed. Count: <b>${numE(e.c)}</b>.`] : [`Không được phép: ${e.b < e.w.length - 1 ? "bỏ, khỏi xem tiếp" : "bỏ"}.`, `Not allowed: ${e.b < e.w.length - 1 ? "drop it without reading on" : "drop it"}.`], { k: e.i + 1, now: e.i, c: e.c, lines: e.b < 0 ? [...(e.i ? [] : [0, 1]), 2, 3, 4] : [...(e.i ? [] : [0, 1]), 2, 3] }));
    else push(2, ["Xét từng từ", "Check each word"], [`${num(m)} từ.`, `${numE(m)} words.`], { lines: [0, 1, 2, 3, 4] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi chữ tra một lần: <b>O(tổng số chữ)</b>.", "One lookup per letter: <b>O(total letters)</b>."], ["Hỏi “có thuộc tập này không” nhiều lần thì dùng <b>tập hợp</b>. Chỉ 26 chữ cái thì một số nguyên <b>26 bit</b> cũng đủ.", "Asking “is it in this group?” many times calls for a <b>set</b>. With 26 letters, one <b>26-bit</b> integer will do."], { k: m, all: true });
    return { answer, steps, al, L, S, m, toy };
  },

  draw(st, g, { al, L, S, m, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều từ quá, không vẽ)", "(too many words to draw)"]); else {
      note("h", ["chữ được phép", "allowed letters"], { size: 13 }); const now = st.now !== undefined ? S[st.now] : null; cells("al", [...al], () => "g3", { idx: false, h: 32, max: 36 }); y += 4;
      const mx = Math.max(...L.map((w) => w.length)), h = Math.min(40, 200 / m), c = Math.min(34, (W - 70) / mx), x0 = W / 2 - (mx * c + 30) / 2;
      L.forEach((w, i) => { const e = S[i], seen = i < (st.k || 0), Y = y + h / 2 + i * h, bad = st.badW === i; [...w].forEach((ch, j) => { const L0 = bad ? (j === st.badC ? "red#" : "red") : !seen ? "g0" : e.b < 0 ? (i === st.now ? "g2#" : "g2") : j === e.b ? "red#" : j < e.b ? "g0" : "line"; g.box("w" + i + "-" + j, x0 + (j + .5) * c, Y, c - 4, h - 7, { t: ch, size: Math.min(17, h * .5), bold: true, r: 5, ...look(L0) }); }); if (seen) g.text("m" + i, x0 + mx * c + 18, Y, e.b < 0 ? "✓" : "✗", { size: 17, bold: true, c: e.b < 0 ? "g2" : "red" }); });
      y += m * h + 4; if (st.c !== undefined) note("c", [`đếm được: ${st.c}`, `count: ${st.c}`], { size: 15, bold: true, c: "g2" }); else if (!st.done) y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
