const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2452, Words Within Two Edits of Dictionary. All words have the same length and letters can only be replaced, so the number of edits is just the number of places that differ. Compare letter by letter and stop at the third difference. Viewers play, pause, step or scrub, switch language, change speed and try random short word lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["table", "sugar", "chair"], ["cable", "chess", "stair"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["word", "note", "ants", "wood"], ["wood", "joke", "moat"]] },
    ex1: { name: ["Không giữ được từ nào", "Nothing is kept"], input: [["yes"], ["not"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5), w = () => arr(n, () => "abcd"[r(0, 3)]).join(""); return [arr(r(1, 4), w), arr(r(1, 3), w)];
  },
  code: [
    ["với mỗi từ q trong danh sách hỏi:", "for each word q in the queries:"],
    ["    với mỗi từ w trong từ điển:", "    for each word w in the dictionary:"],
    ["        đếm số chỗ q và w khác chữ,   tới chỗ thứ 3 thì dừng", "        count the places where q and w differ,   stop at the 3rd"],
    ["        nhiều nhất 2 chỗ khác:   giữ q,   sang từ hỏi tiếp theo", "        at most 2 differ:   keep q,   go to the next query"],
    ["trả về các từ được giữ,   theo thứ tự cũ", "return the kept words,   in their order"],
  ],

  record([Q, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = Q[0].length, sm = L <= 9 && Q.length <= 6 && D.length <= 6, answer = [], T = []; Q.forEach((q, a) => { let ok = false; for (let b = 0; b < D.length && !ok; b++) { const df = []; for (let i = 0; i < L && df.length < 3; i++) if (q[i] !== D[b][i]) df.push(i); ok = df.length < 3; if (sm) T.push({ a, b, df, ok, end0: df.length === 3 ? df[2] : L - 1, last: b === D.length - 1 }); } if (ok) answer.push(q); if (sm) T[T.length - 1].K = [...answer]; }); let kp = []; T.forEach((t) => { if (t.K) { const now = t.K; t.K0 = now; kp = now; } else t.K0 = kp; });
    push(0, ["Sửa tối đa hai chữ", "Change at most two letters"], ["Mỗi lần sửa là <b>thay một chữ</b> bằng chữ khác. Giữ lại những từ có thể thành một từ trong từ điển.", "One edit <b>replaces one letter</b>. Keep the words that can become some dictionary word."], {});
    push(0, answer.length ? [`Giữ được ${num(answer.length)} từ`, `${numE(answer.length)} word${es(answer.length)} kept`] : ["Không giữ được từ nào", "No word is kept"], answer.length && answer.length <= 5 && L <= 9 ? [`<b>${answer.join(", ")}</b>.`, `<b>${answer.join(", ")}</b>.`] : [answer.length ? "Giữ nguyên thứ tự ban đầu." : "Từ nào cũng cần ít nhất 3 lần sửa.", answer.length ? "The original order stays." : "Every word needs at least 3 edits."], { res: answer });
    push(1, ["Dùng khoảng cách sửa đầy đủ?", "Use the full edit distance?"], ["Không cần. Ở đây <b>không có thêm hay bớt chữ</b>, nên chữ thứ i chỉ so với chữ thứ i.", "No need. There is <b>no inserting or deleting</b>, so letter i only meets letter i."], {});
    push(2, ["Chỉ cần đếm chỗ khác nhau", "Just count the differences"], ["Nhiều nhất 100 × 100 cặp từ, mỗi từ dài 100: <b>1 triệu</b> phép so. So thẳng là đủ nhanh.", "At most 100 × 100 pairs of length 100: <b>1 million</b> comparisons. Direct checking is fast enough."], {});
    if (sm) T.forEach((t) => push(2, t.ok ? [`${Q[t.a]} và ${D[t.b]}: khác ${t.df.length} chỗ`, `${Q[t.a]} and ${D[t.b]}: ${t.df.length} difference${es(t.df.length)}`] : [`${Q[t.a]} và ${D[t.b]}: đã khác 3 chỗ`, `${Q[t.a]} and ${D[t.b]}: already 3`], t.ok ? [`Được. <b>Giữ ${Q[t.a]}</b>, không cần so tiếp.`, `Fine. <b>Keep ${Q[t.a]}</b>, no more checks needed.`] : t.last ? [`Hết từ điển mà không khớp: <b>bỏ ${Q[t.a]}</b>.`, `The dictionary is exhausted: <b>drop ${Q[t.a]}</b>.`] : ["Dừng ngay, thử từ tiếp theo.", "Stop here and try the next word."], { a: t.a, b: t.b, df: t.df, e: t.end0, ok: t.ok, K: t.K0, lines: t.ok ? [1, 2, 3] : [1, 2] })); else push(2, ["So từng cặp từ", "Compare every pair"], ["Dừng ở chỗ khác thứ ba.", "Stop at the third difference."], { lines: [0, 1, 2, 3] });
    end([answer.length ? (answer.length <= 5 && L <= 9 ? `Giữ lại: <b>${answer.join(", ")}</b>.` : `Giữ lại ${num(answer.length)} từ.`) : "Không giữ từ nào.", answer.length ? (answer.length <= 5 && L <= 9 ? `Kept: <b>${answer.join(", ")}</b>.` : `${numE(answer.length)} words kept.`) : "Nothing is kept."], ["So mọi cặp từ: <b>O(q × d × n)</b>, nhiều nhất 1 triệu bước.", "All pairs: <b>O(q × d × n)</b>, at most a million steps."], ["Đọc kỹ giới hạn: đôi khi <b>cách đơn giản</b> đã đủ.", "Read the limits: sometimes the <b>simple way</b> is enough."], { res: answer, lines: [4] });
    return { answer, steps, Q: sm ? Q : [], D: sm ? D : [], L, sm, nA: answer.length, answer };
  },

  draw(st, g, { Q, D, L, sm, nA, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else if (st.a == null) { const cw = Math.min(26, (W / 2 - 14) / L), ro = (k, list, cx, f) => list.forEach((w, i) => [...w].forEach((c, j) => g.box(`${k}${i}_${j}`, cx + (j - (L - 1) / 2) * cw, y0 + i * 32, cw - 2, 25, { t: c, size: Math.min(15, cw * 0.62), bold: true, r: 4, ...look(f(w, i)) }))), y0 = y + 36; g.text("tq", W / 4, y0 - 24, ["cần xét", "queries"], { size: 12.5, c: "soft" }); g.text("td", (3 * W) / 4, y0 - 24, ["từ điển", "dictionary"], { size: 12.5, c: "soft" }); ro("q", Q, W / 4, (w) => (st.res ? (answer.includes(w) ? "g2" : "-") : "g0")); ro("d", D, (3 * W) / 4, () => "g3"); y = y0 + Math.max(Q.length, D.length) * 32 - 10; } else { const q = Q[st.a], w = D[st.b], cw = Math.min(42, (W - 20) / L); note("q", ["từ cần xét", "query"], { size: 12.5 }); const A = cells("x", [...q], (_, i) => (st.df.includes(i) ? "red" : i <= st.e ? "g2" : "-"), { max: cw, idx: false }); y += 18; const B = cells("w", [...w], (_, i) => (st.df.includes(i) ? "red" : i <= st.e ? "g2" : "-"), { max: cw, idx: false }); for (let i = 0; i <= st.e; i++) g.line("l" + i, A.X(i), A.y + A.h / 2 + 2, A.X(i), B.y - B.h / 2 - 2, { c: st.df.includes(i) ? "red" : "g2", w: 2.6, dash: st.df.includes(i) }); note("wn", [`từ điển, từ thứ ${st.b + 1} trong ${D.length}`, `dictionary word ${st.b + 1} of ${D.length}`], { size: 12.5 }); chips("k", [[`khác: ${st.df.length}`, `differ: ${st.df.length}`]], () => (st.ok ? "g2!" : "red!"), { size: 13 }); if (st.K.length) { note("kn", ["đã giữ", "kept so far"], { size: 12.5 }); chips("kp", st.K, () => "g2", { size: 13, h: 25 }); } }
    if (st.done) ans([`giữ ${nA} từ`, `${nA} kept`]);
    g.text("floor", 0, y, "");
  },
};
