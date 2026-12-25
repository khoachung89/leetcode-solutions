const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 966, Vowel Spellchecker. Each rule is plain equality after rewriting the word: as it is, in small letters, with vowels blanked out. Prepare three columns once, then every query is at most three lookups. Viewers play, pause, step or scrub, switch language, change speed and try random short word lists and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Cat", "cat", "Moon", "bIrd"], ["cat", "CAT", "mean", "bord", "dog"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["KiTe", "kite", "hare", "Hare"], ["kite", "Kite", "KiTe", "Hare", "HARE", "Hear", "hear", "keti", "keet", "keto"]] },
    ex1: { name: ["Một chữ cái", "Single letters"], input: [["a"], ["a", "A", "e", "b"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => { const b = ["cat", "cot", "Cat", "ten", "Tin", "TAN", "bee", "Boo", "sun", "a"][r(0, 9)]; return r(0, 2) ? b : b.toUpperCase(); }; return [arr(r(1, 5), w), arr(r(1, 6), w)];
  },
  code: [
    ["với mỗi từ trong danh sách,     theo thứ tự:", "for each word of the list,     in order:"],
    ["    ghi vào 3 bảng: nguyên dạng,     chữ thường,     che nguyên âm", "    store it in 3 tables: as it is,     small letters,     vowels blanked"],
    ["    dạng nào đã có thì giữ từ cũ,     không ghi đè", "    if a form is taken,     keep the earlier word"],
    ["với mỗi truy vấn:", "for each query:"],
    ["    tra lần lượt 3 bảng,     gặp ở đâu thì dừng ở đó", "    look in the 3 tables in turn,     stop at the first hit"],
    ["    không gặp:     \"\"", "    no hit:     \"\""],
  ],

  record([D, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lo = (w) => w.toLowerCase(), mk = (w) => lo(w).replace(/[aeiou]/g, "*"), F = [(w) => w, lo, mk], M = [new Map(), new Map(), new Map()], R = D.map((w, i) => F.map((f, j) => { const k = f(w), nw = !M[j].has(k); if (nw) M[j].set(k, i); return [k, nw]; })), S = Q.map((q) => { for (let j = 0; j < 3; j++) { const k = F[j](q); if (M[j].has(k)) return { q, j, i: M[j].get(k) }; } return { q, j: 3, i: -1 }; }), answer = S.map((s) => (s.i < 0 ? "" : D[s.i])), sm = D.length <= 8 && Q.length <= 14 && [...D, ...Q].every((w) => w.length <= 8), qt = (w) => (w ? w : "\"\""), nh = answer.filter((w) => w).length;
    push(0, ["Sửa lỗi hoa thường và nguyên âm", "Fix capitals and vowels"], ["Ưu tiên: <b>giống hệt</b>; rồi giống khi <b>bỏ qua hoa thường</b>; rồi giống khi <b>coi mọi nguyên âm như nhau</b>. Nhiều từ cùng khớp thì lấy từ đứng trước.", "In order: <b>exactly equal</b>; equal <b>ignoring capitals</b>; equal when <b>all vowels count as the same</b>. If several fit, take the earliest word."], {});
    push(0, sm && answer.length <= 6 ? [answer.map(qt).join(", "), answer.map(qt).join(", ")] : [`Sửa được ${num(nh)} trong ${num(Q.length)} từ`, `${numE(nh)} of ${numE(Q.length)} can be fixed`], ["Mỗi truy vấn một kết quả, chuỗi rỗng nghĩa là không sửa được.", "One result per query; an empty string means it cannot be fixed."], { al: 1 });
    push(1, ["Mỗi truy vấn dò cả danh sách?", "Scan the list for every query?"], [`${num(Q.length)} × ${num(D.length)} từ, mỗi từ thử tới ba luật. Với 5.000 mỗi bên là <b>75 triệu</b> lần so chuỗi.`, `${numE(Q.length)} × ${numE(D.length)} words, up to three rules each. With 5,000 on both sides, <b>75 million</b> comparisons.`], {});
    push(2, ["Mỗi luật là một cách viết lại", "Each rule is a way to rewrite"], ["Viết lại cả hai từ rồi <b>so bằng nhau</b>. Vậy chỉ cần viết sẵn mỗi từ ở ba dạng. Ô mờ: dạng đó đã có từ đứng trước.", "Rewrite both words, then <b>test for equality</b>. So write every word in three forms once. Faint boxes: an earlier word has that form already."], { tb: 1, lines: [0, 1, 2] });
    if (sm) S.forEach((s, k) => push(2, [`${s.q} → ${s.i < 0 ? "\"\"" : D[s.i]}`, `${s.q} → ${s.i < 0 ? "\"\"" : D[s.i]}`], [["Có y hệt trong danh sách.", `Không có y hệt. Chữ thường <b>${lo(s.q)}</b> thì có.`, `Hai dạng đầu đều trượt. Che nguyên âm: <b>${mk(s.q)}</b> thì có.`, "Trượt cả ba bảng: trả về chuỗi rỗng."][s.j], ["The very same word is there.", `Not there as it is. In small letters, <b>${lo(s.q)}</b> is.`, `The first two forms miss. With vowels blanked, <b>${mk(s.q)}</b> is there.`, "All three miss: return the empty string."][s.j]], { tb: 1, f: F.map((f) => f(s.q)), j: s.j, i: s.i, u: k, lines: s.j > 2 ? [4, 5] : [4] })); else push(2, ["Tra tối đa ba lần mỗi truy vấn", "At most three lookups per query"], [`${num(Q.length)} truy vấn.`, `${numE(Q.length)} quer${Q.length === 1 ? "y" : "ies"}.`], { tb: 1, lines: [3, 4, 5] });
    end([sm && answer.length <= 10 ? `<b>${answer.map(qt).join(", ")}</b>` : `Sửa được <b>${num(nh)}</b> từ.`, sm && answer.length <= 10 ? `<b>${answer.map(qt).join(", ")}</b>` : `<b>${numE(nh)}</b> fixed.`], ["Chỉ đọc mỗi từ vài lần: <b>O(tổng số chữ)</b>.", "Each word is read a few times: <b>O(total letters)</b>."], ["\"Coi như giống nhau\" = <b>viết về cùng một dạng chuẩn</b>, rồi tra bảng băm.", "\"Counts as the same\" = <b>bring both to one standard form</b>, then use a hash table."], { tb: 1, al: 1 });
    return { answer, steps, D: sm ? D : [], Q: sm ? Q : [], R: sm ? R : [], S: sm ? S : [], sm, nh: num(nh), nhE: numE(nh), nq: num(Q.length), nqE: numE(Q.length), answer };
  },

  draw(st, g, { D, Q, R, S, sm, nh, nhE, nq, nqE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const cw = Math.min(100, (W - 20) / 3), X = (j) => W / 2 + (j - 1) * cw, sz = (t) => Math.max(11, Math.min(14.5, ((cw - 14) / t.length) * 1.7)); [["nguyên dạng", "as it is"], ["chữ thường", "small letters"], ["che nguyên âm", "vowels blanked"]].forEach((t, j) => g.text("h" + j, X(j), y + 9, t, { size: 12, c: st.f && j === st.j ? "g2" : "soft", bold: !!st.f && j === st.j })); y += 34; if (st.f) { st.f.forEach((t, j) => { if (j <= st.j) g.box("q" + j, X(j), y, cw - 8, 27, { t, size: sz(t), bold: true, r: 6, c: j === st.j ? "g2" : "red", fill: "tint", on: j === st.j }); }); } else g.text("qq", W / 2, y, ["(truy vấn đặt ở đây)", "(the query goes here)"], { size: 12, c: "line" }); y += 22; g.line("ln", X(0) - cw / 2, y, X(2) + cw / 2, y, { c: "line", w: 1.5 }); y += 19; R.forEach((w, i) => { w.forEach(([t, nw], j) => { if (j && !st.tb) return; const hit = st.i === i && st.j === j, src = st.i === i && j === 0; g.box("w" + i + "_" + j, X(j), y, cw - 8, 25, { t, size: sz(t), bold: nw, r: 6, c: hit ? "g2" : src ? "g2" : nw ? "g0" : "line", ink: nw || src ? undefined : "soft", fill: nw || hit || src ? "tint" : "pane", on: hit }); }); y += 29; }); y -= 8; chips("s", Q.map((q, i) => (st.al || i <= (st.u ?? -1) ? q + " → " + (S[i].i < 0 ? "\"\"" : D[S[i].i]) : q)), (v, i) => (i === st.u ? (S[i].i < 0 ? "red!" : "g2!") : st.al || i < (st.u ?? -1) ? (S[i].i < 0 ? "red" : "g2") : ""), { size: 12.5, h: 25 }); }
    if (st.done) ans([`sửa được ${nh} trong ${nq} từ`, `${nhE} of ${nqE} fixed`]);
    g.text("floor", 0, y, "");
  },
};
