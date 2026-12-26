const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 318, Maximum Product of Word Lengths. Only the set of letters matters, and 26 letters fit in one whole number. Two words share nothing exactly when the AND of their numbers is zero, which makes every pair a single quick check. Viewers play, pause, step or scrub, switch language, change speed and try random three to six short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["tenet", "mess", "bee", "sum", "moss"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abcw", "baz", "foo", "bar", "xtfn", "abcdef"]] },
    ex1: { name: ["Cặp nào cũng chung chữ", "Every pair shares a letter"], input: [["a", "aa", "aaa", "aaaa"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => arr(r(1, 5), () => "abcdefgh"[r(0, 7)]).join(""))];
  },
  code: [
    ["với mỗi từ:     mặt nạ = số có bit k bật nếu từ chứa chữ thứ k", "for each word:     mask = a number with bit k on if letter k occurs"],
    ["với mỗi cặp từ (i, j):", "for each pair of words (i, j):"],
    ["    nếu mặt_nạ[i] & mặt_nạ[j] = 0:          (không chung chữ nào)", "    if mask[i] & mask[j] = 0:          (no letter in common)"],
    ["        lớn nhất = max(lớn nhất,     dài[i] × dài[j])", "        best = max(best,     len[i] × len[j])"],
    ["trả về lớn nhất,     hoặc 0", "return best,     or 0"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = Q.length, M = Q.map((s) => [...s].reduce((a, c) => a | (1 << (c.charCodeAt(0) - 97)), 0)), all = M.reduce((a, b) => a | b, 0), C = [...Array(26).keys()].filter((k) => (all >> k) & 1), B = M.map((m) => C.map((k) => (m >> k) & 1)), S = []; let best = 0, bp = []; for (let i = 0; i < n; i++) { const ok = [], no = []; let up = false; for (let j = i + 1; j < n; j++) { if (M[i] & M[j]) { no.push(j); continue; } ok.push(j); const v = Q[i].length * Q[j].length; if (v > best) { best = v; bp = [i, j]; up = true; } } if (i < n - 1) S.push({ i, ok, no, best, bp: [...bp], up }); } const answer = best, sm = C.length <= 14 && n <= 7 && Q.every((s) => s.length <= 7), q = (s) => (s.length > 14 ? `“${s.slice(0, 10)}…”` : `“${s}”`), lg = Q.map((_, i) => i).sort((a, b) => Q[b].length - Q[a].length || a - b).slice(0, 2).sort((a, b) => a - b), sh = lg.length > 1 ? C.filter((k) => (M[lg[0]] >> k) & (M[lg[1]] >> k) & 1).map((k) => String.fromCharCode(97 + k)) : [], fs = (s) => { let m = M[Q.indexOf(s)]; return m; };
    push(0, ["Hai từ không chung chữ nào, tích độ dài lớn nhất", "Two words sharing no letter, largest product of lengths"], ["Chọn một cặp từ <b>không có chữ cái chung</b> sao cho độ dài nhân nhau lớn nhất. Không có cặp nào thì đáp án là 0.", "Pick a pair with <b>no common letter</b> whose lengths multiply to the most. If there is no such pair the answer is 0."], {});
    push(0, best ? [`Lớn nhất là ${num(best)}`, `The largest is ${numE(best)}`] : ["Không có cặp nào: 0", "No such pair: 0"], best ? [`${q(Q[bp[0]])} và ${q(Q[bp[1]])}: ${num(Q[bp[0]].length)} × ${num(Q[bp[1]].length)} = <b>${num(best)}</b>.`, `${q(Q[bp[0]])} and ${q(Q[bp[1]])}: ${numE(Q[bp[0]].length)} × ${numE(Q[bp[1]].length)} = <b>${numE(best)}</b>.`] : ["Từ nào cũng chung chữ với mọi từ khác.", "Every word shares a letter with every other."], { bp });
    push(1, ["Lấy hai từ dài nhất?", "Take the two longest words?"], sh.length ? [`${q(Q[lg[0]])} và ${q(Q[lg[1]])} chung chữ <b>${sh.join(", ")}</b>. Phải xét <b>mọi cặp</b>, nhưng so từng chữ cho cả triệu cặp thì chậm.`, `${q(Q[lg[0]])} and ${q(Q[lg[1]])} share <b>${sh.join(", ")}</b>. We must try <b>every pair</b>, but comparing letters for a million pairs is slow.`] : ["Ở đây được, nhưng hai từ dài nhất thường <b>chung chữ</b>. Phải xét mọi cặp, mà so từng chữ cho cả triệu cặp thì chậm.", "It works here, but the two longest often <b>share a letter</b>. We must try every pair, and comparing letters for a million pairs is slow."], { i: sh.length ? lg[0] : -1, no: sh.length ? [lg[1]] : [], ok: [] });
    push(2, ["Mỗi từ thành một dãy bit", "Turn each word into bits"], ["Chỉ cần biết từ <b>có những chữ nào</b>, lặp lại hay thứ tự không quan trọng. 26 chữ vừa trong <b>một số nguyên</b>.", "Only <b>which letters occur</b> matters, not repeats or order. 26 letters fit in <b>one whole number</b>."], { mk: 1, lines: [0] });
    const nm = (L, f) => L.map((j) => q(Q[j])).join(", ");
    if (sm) S.forEach((s) => push(2, s.ok.length ? [`${q(Q[s.i])}: ghép được ${s.ok.length} từ phía sau`, `${q(Q[s.i])}: fits ${s.ok.length} later word${es(s.ok.length)}`] : [`${q(Q[s.i])}: không ghép được từ nào phía sau`, `${q(Q[s.i])}: fits no later word`], s.ok.length ? [`${s.ok.map((j) => `${q(Q[j])}: ${Q[s.i].length} × ${Q[j].length} = ${Q[s.i].length * Q[j].length}`).join("; ")}. Lớn nhất: <b>${s.best}</b>.`, `${s.ok.map((j) => `${q(Q[j])}: ${Q[s.i].length} × ${Q[j].length} = ${Q[s.i].length * Q[j].length}`).join("; ")}. Best: <b>${s.best}</b>.`] : ["Từ nào cũng có ô đỏ: AND khác 0.", "Every row has a red cell: the AND is not 0."], { mk: 1, i: s.i, ok: s.ok, no: s.no, bs: s.best, lines: s.ok.length ? [1, 2, 3] : [1, 2] })); else push(2, ["Xét mọi cặp bằng một phép AND", "Check every pair with one AND"], [`${num((n * (n - 1)) / 2)} cặp, lớn nhất <b>${num(best)}</b>.`, `${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)}, best <b>${numE(best)}</b>.`], { lines: [1, 2, 3] });
    end([best ? `Lớn nhất: <b>${num(best)}</b>.` : "Không có cặp nào: <b>0</b>.", best ? `The largest: <b>${numE(best)}</b>.` : "No pair: <b>0</b>."], ["Đọc các chữ một lần, rồi mỗi cặp một phép AND: <b>O(L + n²)</b>.", "Read the letters once, then one AND per pair: <b>O(L + n²)</b>."], ["Tập con của vài chục thứ thì cất vào <b>các bit của một số</b>: giao, hợp chỉ tốn một phép tính.", "Keep a subset of a few dozen things in <b>the bits of a number</b>: intersecting takes one operation."], { mk: 1, bp });
    return { answer, steps, Q, B, L: C.map((k) => String.fromCharCode(97 + k)), n, sm, as: num(answer), answer };
  },

  draw(st, g, { Q, B, L, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các từ quá dài để vẽ)", "(words too long to draw)"]); else { const ok = new Set(st.ok || []), no = new Set(st.no || []), bp = new Set(st.bp || []), I = st.i >= 0 ? st.i : -1, wl = Math.max(...Q.map((s) => s.length)), sw = Math.max(40, wl * 9.4 + 14), m = L.length, cw = Math.min(34, (W - sw - 4) / m), x0 = (W - sw - m * cw) / 2 + sw, X = (j) => x0 + (j + 0.5) * cw, rh = 34, t0 = y + 40, Y = (i) => t0 + i * rh; L.forEach((c, j) => g.text("h" + j, X(j), y + 10, c, { size: 15, bold: true, c: I >= 0 && B[I][j] ? "g0" : "soft" })); Q.forEach((s, i) => { const c = bp.has(i) || ok.has(i) ? "g2" : no.has(i) ? "red" : i === I ? "g0" : "ink"; g.text("s" + i, x0 - 8, Y(i), s, { size: 15.5, bold: true, a: "end", c }); L.forEach((_, j) => { const b = B[i][j], cl = b && no.has(i) && B[I][j]; g.box("c" + i + "_" + j, X(j), Y(i), cw - 3, rh - 6, { t: st.mk || b ? (b ? (st.mk ? "1" : L[j]) : "0") : "", size: 13.5, bold: !!b, r: 4, c: !b ? "line" : cl ? "red" : bp.has(i) || ok.has(i) ? "g2" : i === I ? "g0" : "soft", fill: !b ? "none" : cl || i === I ? "solid" : "tint" }); }); }); if (I >= 0) g.box("fr", (x0 + X(m - 1) + cw / 2) / 2, Y(I), m * cw + 3, rh, { t: "", r: 6, c: "g0", fill: "none", layer: 0 }); y = Y(n - 1) + rh / 2 + 6; note("bs", st.bs != null ? [`lớn nhất tới giờ: ${st.bs}`, `best so far: ${st.bs}`] : [" ", " "], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
