const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3076, Shortest Uncommon Substring in an Array. The words are short, so list every substring once per word and count how many words own it. A substring belongs to one word alone exactly when its count is 1; then look by length, smallest first. Viewers play, pause, step or scrub, switch language, change speed and try random a few short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cab", "ad", "bad", "cabd"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["cab", "ad", "bad", "c"]] },
    ex1: { name: ["Hai chuỗi giống hệt", "Two identical words"], input: [["aa", "aa"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => arr(r(1, 4), () => "abc"[r(0, 2)]).join(""))];
  },
  code: [
    ["với mỗi chuỗi:   gom mọi chuỗi con vào một tập,   rồi đếm[chuỗi con] += 1", "for each word:   collect its substrings in a set,   then count[substring] += 1"],
    ["với mỗi chuỗi w,   xét độ dài 1, 2, 3, …:", "for each word w,   lengths 1, 2, 3, …:"],
    ["    trong các chuỗi con dài như vậy có đếm = 1,   lấy cái nhỏ nhất", "    among substrings of that length with count 1,   take the smallest"],
    ["    tìm được thì dừng,     hết độ dài mà không có:   \"\"", "    stop when found,     if no length works:   \"\""],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = A.length <= 5 && A.every((w) => w.length <= 5), C = new Map(), T = []; for (const w of A) { const S = new Set(); for (let i = 0; i < w.length; i++) for (let j = i + 1; j <= w.length; j++) S.add(w.slice(i, j)); for (const t of S) C.set(t, (C.get(t) || 0) + 1); } const answer = [], q = (w) => (w ? `“${w}”` : "“”"); A.forEach((w, z) => { let b = ""; for (let l = 1; l <= w.length && !b; l++) { const L = [...new Set(Array.from({ length: w.length - l + 1 }, (_, i) => w.slice(i, i + l)))]; for (const t of L) if (C.get(t) === 1 && (!b || t < b)) b = t; if (sm) T.push({ z, l, b, L: L.map((t) => [t, C.get(t)]), end: b || l === w.length, out: [...answer, ...(b || l === w.length ? [b] : [])] }); } answer.push(b); }); const ok = answer.filter((x) => x).length;
    push(0, ["Chuỗi con riêng của mỗi chuỗi", "A substring all its own"], ["Với mỗi chuỗi, tìm chuỗi con <b>ngắn nhất</b> mà không chuỗi nào khác có. Bằng độ dài thì lấy cái nhỏ nhất.", "For each word find the <b>shortest</b> substring no other word has. On ties take the smallest."], {});
    push(0, [`${num(ok)} trên ${num(A.length)} chuỗi có đáp án`, `${numE(ok)} of ${numE(A.length)} words have one`], ["Chuỗi không có thì trả về chuỗi rỗng.", "Words without one get the empty string."], { out: sm ? answer : null });
    push(1, ["Tìm từng chuỗi con trong mọi chuỗi?", "Search each substring in all words?"], ["Chạy được nhưng lặp lại rất nhiều: <b>cỡ n² · L³</b>.", "It works but repeats itself a lot: <b>about n² · L³</b>."], {});
    push(2, ["Đếm trước: mấy chuỗi có nó?", "Count first: how many words own it?"], ["Mỗi chuỗi chỉ tính <b>một lần</b>, dù chuỗi con lặp lại bên trong. Đếm bằng <b>1</b> nghĩa là của riêng.", "Each word counts <b>once</b>, even if the substring repeats inside. A count of <b>1</b> means it is its own."], { out: [], z: -1, lines: [0] });
    T.forEach((t) => push(2, t.b ? [`${A[t.z]}: chọn ${t.b}`, `${A[t.z]}: take ${t.b}`] : [`${A[t.z]}, dài ${t.l}: không có`, `${A[t.z]}, length ${t.l}: none`], t.b ? [t.L.filter((x) => x[1] === 1).length > 1 ? "Có mấy cái của riêng, lấy cái <b>nhỏ nhất</b>." : "Chỉ mình nó có, <b>dừng</b>.", t.L.filter((x) => x[1] === 1).length > 1 ? "Several are its own; take the <b>smallest</b>." : "Only this word has it, <b>so stop</b>."] : t.end ? ["Đã hết độ dài: trả về <b>chuỗi rỗng</b>.", "No longer lengths: return <b>the empty string</b>."] : ["Chuỗi khác cũng có, thử <b>dài hơn</b>.", "Other words have them too; try <b>longer</b>."], { ...t, lines: t.end ? [1, 2, 3] : [1, 2] })); if (!sm) push(2, ["Từng chuỗi, từ ngắn tới dài", "Word by word, short to long"], ["Mỗi chuỗi có tối đa 210 chuỗi con.", "Each word has at most 210 substrings."], { lines: [1, 2, 3] });
    end(sm ? [`Đáp án: <b>${answer.map(q).join(", ")}</b>.`, `The answer: <b>${answer.map(q).join(", ")}</b>.`] : [`<b>${num(ok)}</b> chuỗi có chuỗi con riêng.`, `<b>${numE(ok)}</b> words have one of their own.`], ["L² chuỗi con dài tối đa L: <b>O(n · L³)</b>, L ≤ 20.", "L² substrings of length up to L: <b>O(n · L³)</b>, L ≤ 20."], ["Dữ liệu <b>ngắn</b>? Cứ liệt kê hết rồi đếm bằng bảng băm.", "Is the data <b>short</b>? List everything and count it in a map."], { out: sm ? answer : null, lines: [3] });
    return { answer, steps, A, sm, ok };
  },

  draw(st, g, { A, sm, ok }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(words too long to draw)"]); else { const out = st.out || [], h = 34, x0 = W / 2 - 120, u = 28; A.forEach((w, i) => { const yy = y + 16 + i * h, me = st.z === i, at = out[i] ? w.indexOf(out[i]) : -1; [...w].forEach((c, j) => g.box(`w${i}_${j}`, x0 + 14 + j * u, yy, u - 3, 27, { t: c, size: 16, bold: true, r: 5, ...look(at >= 0 && j >= at && j < at + out[i].length ? "g2" + (me || st.z == null ? "!" : "") : me ? "g1" : st.z != null && st.z >= 0 ? "-" : "g0") })); if (i < out.length) { g.line("ar" + i, W / 2 + 34, yy, W / 2 + 56, yy, { c: "soft", w: 2, arrow: true }); g.box("o" + i, W / 2 + 92, yy, 58, 27, { t: out[i] || "“”", size: 15, bold: true, r: 5, ...look(out[i] ? "g2" + (me ? "!" : "") : "red" + (me ? "!" : "")) }); } }); y += A.length * h + 4; if (st.L) { note("ln", [`chuỗi con dài ${st.l}, và số chuỗi có nó:`, `substrings of length ${st.l}, and how many words own it:`], { size: 12.5 }); chips("l", st.L.map(([t, c]) => `${t}: ${c}`), (_, i) => (st.L[i][0] === st.b ? "g2!" : st.L[i][1] === 1 ? "g2" : "red"), { size: 14 }); } }
    if (st.done) ans([`${ok} chuỗi có`, `${ok} found`]);
    g.text("floor", 0, y, "");
  },
};
