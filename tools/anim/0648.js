const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 648, Replace Words. Put all roots into a letter tree and walk each word down it. The first marked node on the way is the shortest root, and falling off the tree means the word stays as it is. Viewers play, pause, step or scrub, switch language, change speed and try random short words over a few letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["car", "care", "be", "rat"], "the cars were better rated"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["cat", "bat", "rat"], "the cattle was rattled by the battery"] },
    ex1: { name: ["Gốc này nằm trong gốc kia", "One root inside another"], input: [["a", "aa", "aaa"], "aaaa aaa aa a"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (a, b) => arr(r(a, b), () => "ab"[r(0, 1)] ).join("").replace(/bb/g, "bc"); return [arr(r(1, 4), () => w(1, 4)), arr(r(1, 6), () => w(1, 6)).join(" ")];
  },
  code: [
    ["đưa mọi từ gốc vào cây chữ cái,     đánh dấu nút cuối", "put all roots into a letter tree,     mark their last nodes"],
    ["với mỗi từ trong câu:", "for each word of the sentence:"],
    ["    đứng ở gốc cây,     đi xuống theo từng chữ", "    stand at the top,     walk down letter by letter"],
    ["    không có đường:     giữ nguyên từ", "    no way on:     keep the word"],
    ["    gặp nút đánh dấu:     thay từ bằng phần đã đi", "    a marked node:     replace the word by the part walked"],
    ["ghép các từ lại", "join the words again"],
  ],

  record([D, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ c: "", p: -1, k: {}, e: 0 }]; for (const w of D) { let u = 0; for (const ch of w) { if (!(ch in N[u].k)) { N[u].k[ch] = N.length; N.push({ c: ch, p: u, k: {}, e: 0 }); } u = N[u].k[ch]; } N[u].e = 1; } const W0 = s.split(" "), S = W0.map((w) => { let u = 0; const path = []; let to = w, hit = 0, cut = 0; for (let i = 0; i < w.length; i++) { if (!(w[i] in N[u].k)) { cut = 1; break; } u = N[u].k[w[i]]; path.push(u); if (N[u].e) { to = w.slice(0, i + 1); hit = 1; break; } } return { w, path, to, hit, cut }; }), answer = S.map((t) => t.to).join(" "), n = N.length, pos = Array(n), px = { k: 0 }; const go = (u, d) => { const c = Object.keys(N[u].k).sort().map((x) => N[u].k[x]); if (!c.length) { pos[u] = [px.k++, d]; return pos[u][0]; } const xs = c.map((x) => go(x, d + 1)); pos[u] = [(xs[0] + xs.at(-1)) / 2, d]; return pos[u][0]; }; const sm = n <= 18 && W0.length <= 9 && W0.every((w) => w.length <= 14) && D.length <= 8; if (sm) go(0, 0); const ch = S.filter((t) => t.to !== t.w).length, cmp = W0.length * D.length, two = S.find((t) => D.filter((d) => t.w.startsWith(d)).length > 1), alt = two && [...new Set(D.filter((d) => two.w.startsWith(d)))].sort((a, b) => a.length - b.length);
    push(0, ["Rút mỗi từ về từ gốc ngắn nhất", "Shorten each word to its shortest root"], [`${sm ? `Các từ gốc: ${D.map((d) => `<b>${d}</b>`).join(", ")}. ` : ""}Từ nào <b>bắt đầu bằng</b> một từ gốc thì thay bằng từ gốc đó, có nhiều thì lấy cái <b>ngắn nhất</b>.`, `${sm ? `The roots: ${D.map((d) => `<b>${d}</b>`).join(", ")}. ` : ""}A word that <b>starts with</b> a root is replaced by it; if there are several, by the <b>shortest</b>.`], { k: -1 });
    push(0, [`Thay ${num(ch)} từ`, `${numE(ch)} word${es(ch)} replaced`], [sm ? `“${answer}”` : `${num(W0.length)} từ.`, sm ? `“${answer}”` : `${numE(W0.length)} words.`], { k: W0.length - 1, fi: 1 });
    push(1, ["So mỗi từ với mọi từ gốc?", "Compare every word with every root?"], [`Ở đây ${num(cmp)} lần so; 1.000 từ và 1.000 từ gốc là <b>một triệu</b> lần.${alt && alt.length > 1 ? ` Và phải nhớ lấy cái ngắn nhất: “${two.w}” hợp với ${alt.slice(0, 3).join(", ")}.` : ""}`, `That is ${numE(cmp)} comparison${es(cmp)} here; 1,000 words and 1,000 roots make <b>a million</b>.${alt && alt.length > 1 ? ` And we must remember the shortest: “${two.w}” fits ${alt.slice(0, 3).join(", ")}.` : ""}`], { k: -1 });
    push(2, ["Dồn các từ gốc vào một cây chữ cái", "Merge the roots into one letter tree"], ["Từ gốc cùng phần đầu đi chung đường. Nút <b>xanh lá</b> là chỗ một từ gốc kết thúc. Đi một từ xuống cây, nút xanh <b>gặp đầu tiên</b> chính là từ gốc ngắn nhất.", "Roots with the same start share a path. A <b>green</b> node is where a root ends. Walking a word down, the <b>first</b> green node met is the shortest root."], { k: -1, tr: 1, lines: [0] });
    if (sm) S.forEach((t, k) => push(2, t.hit ? [t.to === t.w ? `“${t.w}”: chính là từ gốc` : `“${t.w}” → “${t.to}”`, t.to === t.w ? `“${t.w}”: a root itself` : `“${t.w}” → “${t.to}”`] : [`“${t.w}”: giữ nguyên`, `“${t.w}”: stays`], t.hit ? [`Đi ${t.path.length} chữ thì gặp nút xanh, <b>dừng ngay</b>.`, `After ${t.path.length} letter${es(t.path.length)} we meet a green node and <b>stop</b>.`] : t.cut ? [t.path.length ? `Đi được “${t.w.slice(0, t.path.length)}” thì hết đường, chưa gặp nút xanh.` : `Không từ gốc nào bắt đầu bằng “${t.w[0]}”.`, t.path.length ? `The way ends after “${t.w.slice(0, t.path.length)}”, no green node yet.` : `No root starts with “${t.w[0]}”.`] : ["Hết từ mà chưa gặp nút xanh.", "The word ends before any green node."], { k, tr: 1, cur: 1, lines: t.hit ? [1, 2, 4] : [1, 2, 3] })); else push(2, ["Đi từng từ xuống cây", "Walk each word down"], [`${num(W0.length)} từ, cây có ${num(n - 1)} nút.`, `${numE(W0.length)} words, the tree has ${numE(n - 1)} nodes.`], { k: -1, tr: 1, lines: [1, 2, 3, 4] });
    end([sm ? `“${answer}”` : `Đã thay ${num(ch)} từ.`, sm ? `“${answer}”` : `${numE(ch)} words replaced.`], ["Mỗi chữ của các từ gốc và của câu xem nhiều nhất một lần: <b>O(tổng độ dài)</b>.", "Every letter of roots and sentence is read at most once: <b>O(total length)</b>."], ["Hỏi nhiều lần về <b>phần đầu của từ</b>: dùng <b>cây chữ cái</b> (trie).", "Many questions about <b>how words start</b>: use a <b>letter tree</b> (trie)."], { k: W0.length - 1, fi: 1 });
    return { answer, steps, C: sm ? N.map((t) => [t.c, t.p, t.e]) : [], pos, W1: px.k, S: sm ? S : [], sm, ch, D: sm ? D : [], answer };
  },

  draw(st, g, { C, pos, W1, S, sm, ch, D }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const t = st.cur ? S[st.k] : null; if (st.tr || st.fi) { const cw = Math.min(64, (W - 14) / W1), x0 = (W - W1 * cw) / 2, Dp = Math.max(...pos.map((p) => p[1])) + 1, dy = Dp > 5 ? 42 : 47, r = Math.min(15, cw / 2 - 1), y1 = y + r + 6, X = (i) => x0 + (pos[i][0] + 0.5) * cw, Y = (i) => y1 + pos[i][1] * dy, on = new Set(t ? t.path : []); C.forEach(([, p], i) => { if (p >= 0) g.line("e" + i, X(p), Y(p), X(i), Y(i), { c: on.has(i) ? "g1" : "soft", w: on.has(i) ? 4 : 1.8, layer: 0 }); }); C.forEach(([c, , e], i) => g.box("n" + i, X(i), Y(i), 2 * r, 2 * r, { t: c || "●", size: c ? Math.min(15, r) : 11, bold: true, r, c: e ? "g2" : on.has(i) ? "g1" : i ? "g0" : "soft", fill: on.has(i) ? "solid" : i ? "tint" : "pane", on: e || on.has(i), layer: 1 })); y = y1 + (Dp - 1) * dy + r + 14; } else { note("rt", ["từ gốc", "roots"], { size: 12.5, c: "soft" }); chips("rc", D, () => "g2", { size: 14, h: 28 }); y += 4; } note("st", ["câu", "sentence"], { size: 12.5, c: "soft" }); chips("wd", S.map((x, i) => (i <= st.k ? x.to : x.w)), (v, i) => (i <= st.k ? (S[i].hit ? "g2" : "soft") : "g0") + (t && i === st.k ? "!" : ""), { size: 14.5, h: 28 }); }
    if (st.done) ans([`thay ${ch} từ`, `${ch} replaced`]);
    g.text("floor", 0, y, "");
  },
};
