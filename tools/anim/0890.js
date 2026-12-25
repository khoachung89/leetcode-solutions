const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 890, Find and Replace Pattern. No guessing of the renaming is needed: position by position it is forced. Just watch for clashes, and check both ways, or two letters may slip into one. Viewers play, pause, step or scrub, switch language, change speed and try random short words and a pattern.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["noon", "abab", "cccc", "deed", "aqqz"], "abba"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abc", "deq", "mee", "aqq", "dkd", "ccc"], "abb"] },
    ex1: { name: ["Mẫu một chữ", "A one-letter pattern"], input: [["a", "b", "c"], "a"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = r(1, 5), w = () => arr(L, () => "abc"[r(0, 2)]).join(""); return [arr(r(1, 6), w), w()];
  },
  code: [
    ["với mỗi từ:", "for each word:"],
    ["    đi = bảng rỗng (mẫu → từ),     về = bảng rỗng (từ → mẫu)", "    go = empty (pattern → word),     back = empty (word → pattern)"],
    ["    với mỗi vị trí,     p = chữ của mẫu,     c = chữ của từ:", "    at each position,     p = pattern letter,     c = word letter:"],
    ["        đi[p] đã là chữ khác c:     loại", "        go[p] is already another letter than c:     reject"],
    ["        về[c] đã là chữ khác p:     loại", "        back[c] is already another letter than p:     reject"],
    ["        ghi đi[p] = c,     về[c] = p", "        write go[p] = c,     back[c] = p"],
    ["    không mâu thuẫn:     nhận từ này", "    no clash:     accept the word"],
  ],

  record([P, pt]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, m = pt.length, R = P.map((w) => { const f = {}, b = {}; for (let i = 0; i < m; i++) { const p = pt[i], c = w[i]; if (f[p] && f[p] !== c) return { ok: false, i, t: 1, p, c, q: f[p], f }; if (b[c] && b[c] !== p) return { ok: false, i, t: 2, p, c, q: b[c], f }; f[p] = c; b[c] = p; } return { ok: true, f }; }), answer = P.filter((_, i) => R[i].ok), sm = n <= 8 && m <= 9, o1 = R.filter((x) => x.ok || (x.t === 2)).length;
    push(0, [`Từ nào có cùng hình dạng với "${pt}"?`, `Which words share the shape of "${pt}"?`], ["Đổi tên các chữ của mẫu để ra đúng từ đó: <b>cùng chữ thì đổi thành cùng chữ, khác chữ thì đổi thành khác chữ</b>.", "Rename the letters of the pattern to get the word: <b>same letters become the same, different letters stay different</b>."], {});
    push(0, [`Nhận ${num(answer.length)} trong ${num(n)} từ`, `${numE(answer.length)} of ${numE(n)} accepted`], [!answer.length ? "Không từ nào khớp." : answer.length <= 8 ? `${answer.join(", ")}.` : "Xem các bước sau.", !answer.length ? "No word matches." : answer.length <= 8 ? `${answer.join(", ")}.` : "See the next steps."], { k: n });
    push(1, ["Thử mọi cách đổi tên chữ cái?", "Try every renaming?"], ["Có 26! cách, không bao giờ thử hết. Còn chỉ nhớ <b>một chiều</b> (mẫu → từ) thì lọt lưới: mẫu <b>ab</b> và từ <b>cc</b> không mâu thuẫn mà vẫn sai.", "There are 26! ways, far too many. And remembering <b>one direction only</b> (pattern → word) lets errors through: pattern <b>ab</b> and word <b>cc</b> show no clash, yet it is wrong."], {});
    push(2, ["Mỗi vị trí ép một cách đổi", "Each position forces one renaming"], ["Chữ thứ i của mẫu <b>phải</b> thành chữ thứ i của từ. Chỉ cần đi qua từng vị trí và xem có <b>mâu thuẫn</b> không, ở cả hai chiều.", "Letter i of the pattern <b>must</b> become letter i of the word. Just go through the positions and look for a <b>clash</b>, in both directions."], { k: 0, lines: [0, 1] });
    if (sm) P.forEach((w, i) => { const x = R[i]; push(2, x.ok ? [`"${w}": khớp, nhận`, `"${w}": fits, accept`] : [`"${w}": mâu thuẫn, loại`, `"${w}": a clash, reject`], x.ok ? [`Đổi ${Object.keys(x.f).map((p) => `${p} → ${x.f[p]}`).join(", ")}.`, `Rename ${Object.keys(x.f).map((p) => `${p} → ${x.f[p]}`).join(", ")}.`] : x.t === 1 ? [`Chữ <b>${x.p}</b> của mẫu đã thành ${x.q}, giờ lại đòi thành ${x.c}.`, `Pattern letter <b>${x.p}</b> already became ${x.q}, now it wants ${x.c}.`] : [`Chữ <b>${x.c}</b> đã là của ${x.q}, giờ ${x.p} cũng đòi: hai chữ khác nhau thành một.`, `Letter <b>${x.c}</b> already belongs to ${x.q}, now ${x.p} wants it too: two letters become one.`], { k: i + 1, u: i, w, x: x.ok ? m : x.i, bad: !x.ok, lines: x.ok ? [2, 5, 6] : [2, x.t + 2] }); }); else push(2, ["Kiểm tra từng từ", "Check each word"], [`${num(n)} từ.`, `${numE(n)} words.`], { k: 0, lines: [0, 1, 2, 3, 4, 5, 6] });
    end([!answer.length ? "Không từ nào khớp: <b>[]</b>." : answer.length <= 8 ? `<b>${answer.join(", ")}</b>` : `Nhận <b>${num(answer.length)}</b> từ.`, !answer.length ? "No word matches: <b>[]</b>." : answer.length <= 8 ? `<b>${answer.join(", ")}</b>` : `<b>${numE(answer.length)}</b> accepted.`], ["Mỗi chữ xem một lần: <b>O(tổng số chữ)</b>.", "Each letter is seen once: <b>O(total letters)</b>."], ["Ghép <b>một đối một</b> thì luôn kiểm tra <b>cả hai chiều</b>.", "For a <b>one-to-one</b> match always check <b>both directions</b>."], { k: n });
    return { answer, steps, P: sm ? P : [], pt, okk: R.map((x) => x.ok), m, sm, out: num(answer.length), outE: numE(answer.length), answer };
  },

  draw(st, g, { P, pt, okk, m, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const K = ["g0", "g1", "g3", "g4", "soft"], ks = [...new Set(pt)], co = (p) => K[ks.indexOf(p) % 5], sw = 56, u = Math.min(44, (W - sw - 20) / m), x0 = sw + (W - sw - 20 - m * u) / 2, X = (j) => x0 + (j + 0.5) * u, y1 = y + 19, y2 = y1 + 58; g.text("l1", x0 - 8, y1, ["mẫu", "pattern"], { size: 13, c: "soft", a: "end" }); [...pt].forEach((p, j) => g.box("p" + j, X(j), y1, u - 6, 34, { t: p, size: 17, bold: true, r: 7, c: co(p), fill: "tint" })); g.text("l2", x0 - 8, y2, ["từ", "word"], { size: 13, c: "soft", a: "end" }); for (let j = 0; j < m; j++) { const on = st.w && j <= st.x, cl = st.bad && j === st.x; if (st.w && (on || cl)) g.line("a" + j, X(j), y1 + 19, X(j), y2 - 20, { c: cl ? "red" : co(pt[j]), w: 2.6, arrow: true }); g.box("w" + j, X(j), y2, u - 6, 34, { t: st.w ? st.w[j] : "", size: 17, bold: true, r: 7, c: !st.w ? "line" : cl ? "red" : on ? co(pt[j]) : "line", fill: on ? "tint" : "pane", on: !!cl, dash: !st.w }); } y = y2 + 30; chips("q", P, (v, i) => (st.k != null && i < st.k ? (okk[i] ? "g2" : "red-") : "") + (st.u === i ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`nhận ${out} từ`, `${outE} word${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
