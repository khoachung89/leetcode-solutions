const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1239, Maximum Length of a Concatenated String with Unique Characters. Drop words that repeat a letter themselves, then try each word as taken or skipped. A set of letters fits in one number, so a clash test is a single AND. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["abcd", "abe", "cdf", "gg", "g"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["cha", "r", "act", "ers"]] },
    ex1: { name: ["Không từ nào dùng được", "No usable word"], input: [["aa", "bb"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => Array.from({ length: r(1, 4) }, () => "abcdefgh"[r(0, 7)]).join(""))];
  },
  code: [
    ["bỏ các từ tự lặp chữ,     mỗi từ còn lại đổi thành một dãy bit", "drop words that repeat a letter,     turn the others into bit patterns"],
    ["thử(từ vị trí i, các chữ đã dùng):", "try(from position i, letters used):"],
    ["    ghi lại số chữ đã dùng nếu nhiều hơn", "    record the number of letters used if larger"],
    ["    với mỗi từ w từ vị trí i trở đi:", "    for each word w from position i on:"],
    ["        w có chữ đã dùng          (dùng AND w ≠ 0):     bỏ qua", "        w shares a letter          (used AND w ≠ 0):     skip it"],
    ["        không trùng:     thử(sau w, dùng OR w)", "        no clash:     try(after w, used OR w)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ok = A.map((w) => new Set(w).size === w.length), ids = A.map((_, i) => i).filter((i) => ok[i]), mk = (w) => [...w].reduce((m, c) => m | (1 << (c.charCodeAt(0) - 97)), 0), M = A.map((w, i) => (ok[i] ? mk(w) : 0)), pc = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; }, T = []; let answer = 0, best = [], cnt = 0; const go = (i, u, ch) => { for (let q = i; q < ids.length; q++) { const w = ids[q]; cnt++; if (u & M[w]) { if (T.length < 60) T.push({ ch: [...ch], w, x: 1 }); continue; } const nu = u | M[w], nc = [...ch, w], len = pc(nu), up = len > answer; if (up) { answer = len; best = nc; } if (T.length < 60) T.push({ ch: nc, w, len, up, bs: answer }); go(q + 1, nu, nc); } }; go(0, 0, []); const L = [...new Set(A.join(""))].sort(), sm = A.length <= 7 && L.length <= 12, show = T.length <= 14 ? T : T.filter((t) => t.up || t.x).slice(0, 11), txt = (c) => c.map((i) => A[i]).join(" + ");
    push(0, ["Nối các từ, không chữ nào lặp lại", "Join words with no letter repeated"], ["Chọn vài từ sao cho <b>mỗi chữ cái xuất hiện nhiều nhất một lần</b>. Chuỗi dài nhất có mấy chữ?", "Pick words so that <b>each letter appears at most once</b>. How long can the result be?"], { s: 0 });
    push(0, [`Dài nhất ${num(answer)} chữ`, `The longest has ${numE(answer)} letter${es(answer)}`], best.length && sm ? [`${txt(best)}.`, `${txt(best)}.`] : ["Xem lời giải để biết cách chọn.", "The solution shows how."], { s: 0, ch: sm ? best : [] });
    const lg = ids.length ? ids.reduce((a, i) => (A[i].length > A[a].length ? i : a), ids[0]) : -1; let gu = 0; const gc = []; [...ids].sort((p, q) => A[q].length - A[p].length || p - q).forEach((i) => { if (!(gu & M[i])) { gu |= M[i]; gc.push(i); } });
    push(1, ["Cứ lấy từ dài nhất trước?", "Take the longest word first?"], pc(gu) < answer && sm ? [`${txt(gc)} chỉ được ${pc(gu)} chữ, vì ${A[lg]} <b>chặn mất</b> nhiều từ khác.`, `${txt(gc)} gives just ${pc(gu)}, because ${A[lg]} <b>blocks</b> several other words.`] : ["Không chắc: một từ dài có thể <b>chặn mất</b> nhiều từ khác. Phải thử các cách chọn.", "Not safe: a long word may <b>block</b> several others. Choices must be tried."], { s: 0, ch: pc(gu) < answer && sm ? gc : [] });
    push(2, ["Mỗi từ là một dãy ô bật tắt", "Each word is a row of switches"], [ids.length < A.length ? `${A.length - ids.length} từ tự lặp chữ, bỏ ngay. Với các từ còn lại, trùng chữ là có <b>cột cùng bật</b>: chỉ một phép AND.` : "Hai từ trùng chữ khi có <b>cột cùng bật</b>: chỉ một phép AND là biết.", ids.length < A.length ? `${A.length - ids.length} repeat${A.length - ids.length === 1 ? "s a letter and goes" : " a letter and go"} at once. For the rest, a clash means <b>a column on in both</b>: a single AND.` : "Two words clash when <b>a column is on in both</b>: a single AND tells."], { s: 1, ch: [], lines: [0] });
    if (sm && show.length) show.forEach((t) => push(2, t.x ? [`${txt(t.ch)} + ${A[t.w]}: trùng chữ`, `${txt(t.ch)} + ${A[t.w]}: a clash`] : [`${txt(t.ch)}: ${t.len} chữ`, `${txt(t.ch)}: ${t.len} letter${es(t.len)}`], t.x ? ["Bỏ qua, và mọi cách chọn chứa cả hai cũng khỏi xét.", "Skip it, along with every choice containing both."] : t.up ? ["<b>Tốt nhất</b> tới giờ. Thử thêm các từ phía sau.", "<b>Best</b> so far. Try adding later words."] : [`Không hơn ${t.bs}.`, `Not better than ${t.bs}.`], { s: 1, ch: t.ch, w: t.x ? t.w : -1, bs: t.x ? undefined : t.bs, lines: t.x ? [3, 4] : [5, 2] })); else push(2, ids.length ? ["Thử lấy hoặc bỏ từng từ", "Try taking or skipping each word"] : ["Không còn từ nào để thử", "No word left to try"], [`Xét ${num(cnt)} lần ghép.`, `${numE(cnt)} combination${es(cnt)} looked at.`], { s: 1, ch: [], lines: [1, 2, 3, 4, 5] });
    end([best.length && sm ? `<b>${num(answer)}</b> chữ: ${txt(best)}.` : `<b>${num(answer)}</b> chữ.`, best.length && sm ? `<b>${numE(answer)}</b> letter${es(answer)}: ${txt(best)}.` : `<b>${numE(answer)}</b> letter${es(answer)}.`], ["Nhiều nhất 16 từ: tới <b>2ⁿ = 65.536</b> cách chọn, mỗi cách một phép AND.", "At most 16 words: up to <b>2ⁿ = 65,536</b> choices, one AND each."], ["Một tập con của bảng chữ cái nằm gọn trong <b>một số nguyên</b>: kiểm tra trùng bằng AND, gộp bằng OR.", "A set of letters fits in <b>one integer</b>: AND tests a clash, OR merges."], { s: 1, ch: sm ? best : [], lines: [] });
    return { answer, steps, A: sm ? A : [], ok, L: sm ? L : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, ok, L, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const sw = 62, u = Math.min(34, (W - sw - 10) / L.length), x0 = sw + (W - sw - L.length * u) / 2, h = 34, y0 = y + 12, ch = st.ch || [], used = new Set(ch.flatMap((i) => [...A[i]])); L.forEach((c, j) => g.text("h" + j, x0 + (j + 0.5) * u, y0, c, { size: 14.5, bold: true, c: used.has(c) ? "g2" : "soft" })); A.forEach((w, i) => { const cy = y0 + 28 + i * h, off = st.s && !ok[i], on = ch.includes(i), bad = st.w === i; g.text("w" + i, x0 - 8, cy, w, { size: 14.5, bold: on || bad, c: off ? "line" : bad ? "red" : on ? "g2" : "ink", a: "end" }); L.forEach((c, j) => { const has = w.includes(c), cl = bad && has && used.has(c); g.box("c" + i + "_" + j, x0 + (j + 0.5) * u, cy, u - 4, h - 7, { t: cl ? "✗" : "", size: 14, bold: true, r: 5, c: !has ? "line" : off ? "soft" : cl ? "red" : bad ? "g1" : on ? "g2" : "g0", fill: !has ? "pane" : off ? "none" : on || cl ? "solid" : "tint", dash: off && has, dim: !!off, on: cl }); }); }); const yu = y0 + 28 + A.length * h + 8; if (st.s || ch.length) { g.text("ul", x0 - 8, yu, ["đã dùng", "used"], { size: 13, c: "soft", a: "end" }); L.forEach((c, j) => g.box("u" + j, x0 + (j + 0.5) * u, yu, u - 4, h - 7, { t: used.has(c) ? c : "", size: 14, bold: true, r: 5, c: used.has(c) ? "g3" : "line", fill: used.has(c) ? "tint" : "pane" })); } y = yu + 22; }
    if (st.done) ans([`${out} chữ`, `${outE} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
