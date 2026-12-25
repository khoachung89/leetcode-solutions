const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3035, Maximum Palindromes After Operations. Swapping anything anywhere leaves one shared pool of letters. A word of length L needs only L / 2 equal pairs, so spend the pairs on the shortest words first. Viewers play, pause, step or scrub, switch language, change speed and try random a few short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["acb", "dabc", "ea", "ebfdg"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abbb", "ba", "aa"]] },
    ex1: { name: ["Không có cặp nào", "There are no pairs"], input: [["ab", "cd"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => arr(r(1, 5), () => "abcde"[r(0, 4)]).join(""))];
  },
  code: [
    ["đếm mọi chữ trong tất cả các từ", "count all letters of all words"],
    ["cặp = tổng của ⌊đếm / 2⌋", "pairs = sum of ⌊count / 2⌋"],
    ["với mỗi từ từ ngắn đến dài:", "for each word from short to long:"],
    ["    cần = ⌊độ dài / 2⌋          (ô giữa điền chữ gì cũng được)", "    need = ⌊length / 2⌋          (any letter fits the middle)"],
    ["    cần > cặp:   dừng", "    need > pairs:   stop"],
    ["    cặp −= cần,     được += 1", "    pairs −= need,     made += 1"],
    ["trả về được", "return made"],
  ],

  record([W]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = W.length, sm = n <= 6 && W.every((w) => w.length <= 9), C = {}; for (const w of W) for (const c of w) C[c] = (C[c] || 0) + 1; const U = Object.keys(C).sort(), P = U.reduce((a, c) => a + (C[c] >> 1), 0), pool = []; U.forEach((c) => { for (let i = 0; i < C[c] >> 1; i++) pool.push(c); }); const S = [...W].sort((a, b) => a.length - b.length), T = []; let left = P, answer = 0, stop = null, u = 0; const rows = S.map((w) => Array(w.length).fill("")); for (let i = 0; i < n; i++) { const L = S[i].length, q = L >> 1; if (q > left) { stop = { i, q, left }; break; } if (sm) { for (let j = 0; j < q; j++) rows[i][j] = rows[i][L - 1 - j] = pool[u++]; if (L % 2) rows[i][q] = "?"; } left -= q; answer++; if (sm) T.push({ i, q, left, u, rows: rows.map((w) => [...w]), odd: L % 2 }); }
    push(0, ["Đổi chỗ chữ tùy ý giữa các từ", "Swap letters freely between words"], ["Độ dài mỗi từ giữ nguyên. Muốn <b>nhiều từ đọc xuôi ngược như nhau</b> nhất.", "Word lengths stay. Make as many words as possible <b>read the same both ways</b>."], {});
    push(0, [`Nhiều nhất ${num(answer)} từ`, `At most ${numE(answer)} word${es(answer)}`], ["Ô ? nhận một chữ lẻ bất kỳ.", "A ? cell takes any leftover letter."], sm ? { rows: T.length ? T.at(-1).rows : null, mk: answer } : {});
    push(1, ["Xem từ nào gần đúng sẵn?", "Which words are nearly there?"], ["Không quan trọng: đổi chỗ được <b>mọi vị trí</b>, nên chữ là <b>của chung</b>.", "It does not matter: <b>any</b> positions can be swapped, so letters are <b>shared</b>."], {});
    push(2, ["Đếm các cặp chữ giống nhau", "Count the pairs of equal letters"], [`Có <b>${num(P)}</b> cặp. Từ dài L cần <b>⌊L / 2⌋</b> cặp đặt đối xứng.`, `There ${P === 1 ? "is" : "are"} <b>${numE(P)}</b> pair${es(P)}. A word of length L needs <b>⌊L / 2⌋</b> mirrored ones.`], { CC: true, u: 0, lines: [0, 1] });
    push(2, ["Ô giữa của từ lẻ thì sao?", "What about middle cells?"], ["Tổng số chữ <b>bằng</b> tổng số ô, nên luôn còn chữ lẻ để lấp. Không phải lo.", "There are <b>as many</b> letters as cells, so something is always left for them."], { CC: true, u: 0, lines: [3] });
    T.forEach((t) => push(2, [`Từ dài ${S[t.i].length}: cần ${t.q} cặp`, `Length ${S[t.i].length}: needs ${t.q} pair${es(t.q)}`], [`Đủ. Còn <b>${t.left}</b> cặp.`, `Enough. <b>${t.left}</b> pair${es(t.left)} left.`], { CC: true, sr: true, ...t, mk: t.i + 1, lines: [2, 3, 5] })); if (sm && stop) push(2, [`Từ dài ${S[stop.i].length}: cần ${stop.q} cặp`, `Length ${S[stop.i].length}: needs ${stop.q} pair${es(stop.q)}`], [`Chỉ còn <b>${stop.left}</b>. Các từ sau còn dài hơn: <b>dừng</b>.`, `Only <b>${stop.left}</b> left. Later words are no shorter: <b>stop</b>.`], { CC: true, sr: true, i: stop.i, bad: true, u, rows, mk: answer, lines: [3, 4] }); if (!sm) push(2, ["Từ ngắn trước", "Short words first"], ["Từ ngắn tốn ít cặp hơn.", "Short words cost fewer pairs."], { lines: [2, 3, 4, 5] });
    end([`Nhiều nhất <b>${num(answer)}</b> từ.`, `At most <b>${numE(answer)}</b> word${es(answer)}.`], ["Đếm chữ và xếp theo độ dài: <b>O(tổng độ dài + n log n)</b>.", "Count letters, sort by length: <b>O(total length + n log n)</b>."], ["Muốn được <b>nhiều món nhất</b> với ngân sách có hạn? Mua món <b>rẻ nhất</b> trước.", "Want the <b>most items</b> on a budget? Buy the <b>cheapest</b> first."], sm ? { sr: true, rows, mk: answer, lines: [6] } : { lines: [6] });
    return { answer, steps, Z0: W, S, sm, U, C, pool, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { Z0, S, sm, U, C, pool, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều chữ để vẽ)", "(too many letters to draw)"]); else { const D = st.rows || Z0.map((w) => [...w]), mx = Math.max(...D.map((w) => w.length)), co = ["g0", "g1", "g3", "g4", "soft"], cl = (c) => co[Math.max(0, U.indexOf(c)) % 5]; if (st.CC) { chips("c", U.map((c) => `${c}: ${C[c]}`), (_, i) => cl(U[i]) + (C[U[i]] > 1 ? "" : "-"), { size: 13, h: 24, min: 38 }); note("pn", ["các cặp có được:", "pairs available:"], { size: 13 }); if (pool.length) chips("p", pool.map((c) => c + c), (_, i) => (i < st.u ? "-" : cl(pool[i])), { size: 15 }); else chips("p", [["không có", "none"]], () => "red"); } note("wn", st.rows ? ["các từ, ngắn trước:", "words, short first:"] : ["các từ:", "words:"], { size: 13 }); table("w", D.map((w) => Array.from({ length: mx }, (_, j) => (j < w.length ? w[j] : null))), (v, i, j) => (v === null ? "" : st.rows ? (v === "" ? (st.bad && i === st.i ? "red" : "") : v === "?" ? "soft~" : cl(v) + (i === st.i ? "!" : "")) : cl(v)), { max: 38, h: 28, size: 16 }); if (st.mk != null) chips("z", [[`được: ${st.mk}`, `made: ${st.mk}`]], () => "g2", { size: 13 }); }
    if (st.done) ans([`${out} từ`, `${outE} ${one ? "word" : "words"}`]);
    g.text("floor", 0, y, "");
  },
};
