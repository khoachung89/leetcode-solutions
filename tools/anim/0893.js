const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 893, Groups of Special-Equivalent Strings. A letter on an even place can only travel to other even places. So sort the even letters and the odd letters apart: words with the same pair belong together. Viewers play, pause, step or scrub, switch language, change speed and try random a few words of equal length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["abcd", "cdab", "bacd", "cbad", "adbc"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abcd", "cdab", "cbad", "xyzz", "zzxy", "zzyx"]] },
    ex1: { name: ["Hai chữ cái", "Two letters"], input: [["ab", "ba", "ab"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = r(1, 5), s = "abc".slice(0, r(1, 3)); return [arr(r(1, 7), () => arr(L, () => s[r(0, s.length - 1)]).join(""))];
  },
  code: [
    ["khóa = tập rỗng", "keys = empty set"],
    ["với mỗi từ:", "for each word:"],
    ["    c = các chữ ở vị trí chẵn,     xếp lại", "    e = letters on even places,     sorted"],
    ["    l = các chữ ở vị trí lẻ,     xếp lại", "    o = letters on odd places,     sorted"],
    ["    thêm (c, l) vào khóa", "    add (e, o) to keys"],
    ["trả về số khóa", "return the number of keys"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, m = P[0].length, K = P.map((w) => [[...w].filter((_, i) => i % 2 === 0).sort().join(""), [...w].filter((_, i) => i % 2).sort().join("")]), id = new Map(), G = K.map((k) => { const q = k.join("|"); if (!id.has(q)) id.set(q, id.size); return id.get(q); }), answer = id.size, sm = n <= 9 && m <= 10, an = new Set(P.map((w) => [...w].sort().join(""))).size, f1 = G.map((g0, i) => G.indexOf(g0));
    push(0, ["Từ nào đổi được thành từ nào?", "Which words can become which?"], ["Được đổi chỗ hai chữ nếu cả hai ở <b>vị trí chẵn</b>, hoặc cả hai ở <b>vị trí lẻ</b>. Hai từ đổi được sang nhau thì cùng nhóm. Có mấy nhóm?", "Two letters may swap if both stand on <b>even places</b>, or both on <b>odd places</b>. Words that can turn into each other share a group. How many groups?"], { k: 0 });
    push(0, [`Có ${num(answer)} nhóm`, `There ${answer === 1 ? "is 1 group" : `are ${numE(answer)} groups`}`], ["Cùng màu là cùng nhóm.", "Same colour, same group."], { k: n, fin: 1 });
    push(1, ["Cùng bộ chữ là cùng nhóm?", "Same letters, same group?"], an !== answer ? [`Xét như vậy chỉ có ${num(an)} nhóm, <b>sai</b>: chữ ở chỗ chẵn không bao giờ sang được chỗ lẻ.`, `That gives just ${numE(an)} group${es(an)}, <b>wrong</b>: a letter on an even place can never reach an odd one.`] : [`Lần này cũng ra ${num(an)}, nhưng <b>ab</b> và <b>ba</b> cùng bộ chữ mà khác nhóm: chữ ở chỗ chẵn không sang được chỗ lẻ.`, `It gives ${numE(an)} here too, but <b>ab</b> and <b>ba</b> have the same letters and differ in group: even places never reach odd ones.`], { k: 0 });
    push(2, ["Cái gì không bao giờ thay đổi?", "What never changes?"], ["<b>Bộ chữ ở chỗ chẵn</b> và <b>bộ chữ ở chỗ lẻ</b>. Mà trong mỗi bộ thì xếp kiểu nào cũng được. Vậy hai bộ đó, đem xếp lại, là <b>khóa</b> của nhóm.", "The <b>letters on even places</b> and the <b>letters on odd places</b>. Inside each, any order can be reached. So those two sets, sorted, are the group's <b>key</b>."], { k: 0, lines: [0] });
    if (sm) P.forEach((w, i) => push(2, f1[i] === i ? [`"${w}": nhóm mới, nhóm ${G[i] + 1}`, `"${w}": a new group, number ${G[i] + 1}`] : [`"${w}": đã có, nhóm ${G[i] + 1}`, `"${w}": known, group ${G[i] + 1}`], [`Chỗ chẵn: <b>${K[i][0]}</b>. Chỗ lẻ: <b>${K[i][1] || "(trống)"}</b>.${f1[i] === i ? "" : ` Giống "${P[f1[i]]}".`}`, `Even places: <b>${K[i][0]}</b>. Odd places: <b>${K[i][1] || "(none)"}</b>.${f1[i] === i ? "" : ` Same as "${P[f1[i]]}".`}`], { k: i + 1, u: i, lines: [1, 2, 3, 4] })); else push(2, ["Tính khóa cho từng từ", "Make a key for each word"], [`${num(n)} từ.`, `${numE(n)} words.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> nhóm.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> group${es(answer)}.`], ["Xếp lại các chữ của mỗi từ dài L: <b>O(n · L log L)</b>.", "Sorting the letters of each word of length L: <b>O(n · L log L)</b>."], ["Tìm <b>điều bất biến</b> qua mọi phép đổi, dùng nó làm khóa, rồi đếm số khóa.", "Find <b>what every move keeps the same</b>, use it as a key, and count the keys."], { k: n, fin: 1 });
    return { answer, steps, P: sm ? P : [], K: sm ? K : [], G, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, K, G, m, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const C = ["g2", "g3", "g4", "red", "g0", "g1", "soft"], kw = Math.max(54, m * 10 + 26), u = Math.min(32, (W - kw - 60) / m), h = 33, tw = m * u + 26 + kw, x0 = W / 2 - tw / 2 - 6; P.forEach((w, i) => { const cy = y + 16 + i * h, dn = i < st.k; [...w].forEach((c, j) => g.box("c" + i + "_" + j, x0 + (j + 0.5) * u, cy, u - 4, h - 7, { t: c, size: 15.5, bold: true, r: 5, c: j % 2 ? "g1" : "g0", fill: "tint", on: st.u === i })); if (dn) { const cg = C[G[i] % 7], kx = x0 + m * u + 22 + kw / 2; g.box("k" + i, kx, cy, kw, h - 7, { t: K[i][0] + " | " + K[i][1], size: 14, bold: true, r: 6, c: cg, fill: "tint", on: st.u === i }); g.text("n" + i, kx + kw / 2 + 12, cy, String(G[i] + 1), { size: 14, bold: true, c: cg }); } }); y += P.length * h + 6; note("lg", ["xanh: chỗ chẵn (0, 2, …), cam: chỗ lẻ", "blue: even places (0, 2, …), orange: odd"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} nhóm`, `${outE} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
