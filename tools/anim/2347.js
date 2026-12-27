const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2347, Best Poker Hand. Check the hands from best to worst. A flush only looks at suits, and the other three only depend on how many cards share the most common rank. Viewers play, pause, step or scrub, switch language, change speed and try random hands of five cards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 4, 2, 4, 4], ["d", "a", "a", "b", "c"]] },
    ex1: { name: ["Cùng chất", "All one suit"], input: [[13, 2, 3, 1, 9], ["a", "a", "a", "a", "a"]] },
    ex2: { name: ["Hai đôi", "Two pairs"], input: [[2, 2, 3, 3, 9], ["a", "b", "c", "d", "a"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const flush = r(0, 4) === 0, top = r(0, 1) ? 5 : 13, S = "abcd"[r(0, 3)], used = new Set(), R = [], U = []; while (R.length < 5) { const a = r(1, flush ? 13 : top), b = flush ? S : "abcd"[r(0, 3)]; if (!used.has(a + b)) { used.add(a + b); R.push(a); U.push(b); } } return [R, U];
  },
  code: [
    "if len(set(suits)) == 1:",
    "    return \"Flush\"",
    "count = {}",
    "for r in ranks:",
    "    count[r] = count.get(r, 0) + 1",
    "most = max(count.values())",
    "if most >= 3: return \"Three of a Kind\"",
    "if most == 2: return \"Pair\"",
    "return \"High Card\"",
  ],

  record([R, S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = ["Flush", "Three of a Kind", "Pair", "High Card"], flush = S.every((c) => c === S[0]); let same = 0; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (R[i] === R[j]) same++;
    const triple = R.some((a, i) => R.some((b, j) => j > i && R.some((c, k) => k > j && a === b && b === c))), plain = flush ? T[0] : triple ? T[1] : same ? T[2] : T[3], cnt = (v) => R.filter((x) => x === v).length, mx = Math.max(...R.map(cnt)), strict = flush ? T[0] : mx === 3 ? T[1] : mx === 2 ? T[2] : T[3], top = R.find((v) => cnt(v) === mx);
    const why = flush ? [`Cả năm lá đều chất <b>${S[0]}</b>.`, `All five cards have suit <b>${S[0]}</b>.`] : mx > 1 ? [`Có <b>${mx}</b> lá cùng hạng ${top}.`, `<b>${mx}</b> cards share rank ${top}.`] : ["Không có hai lá nào cùng hạng, cũng không cùng chất cả năm lá.", "No two cards share a rank, and the five suits are not all the same."];
    push(0, ["Tay bài này tốt nhất là loại gì?", "What is the best hand here?"], ["Mỗi lá có hạng (số lớn) và chất (chữ nhỏ). Bốn loại dưới đây xếp từ <b>tốt nhất</b> đến kém nhất.", "Each card has a rank (large number) and a suit (small letter). The four hands below go from <b>best</b> to worst."], {});
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], why, { hand: T.indexOf(plain), hit: true });
    push(1, ["Three of a Kind là đúng 3 lá?", "Three of a Kind means exactly 3?"], strict !== plain ? [`Ở đây có <b>${mx}</b> lá hạng ${top}. Viết <b>== 3</b> thì trượt, trượt luôn cả đôi, rồi trả về ${strict}: sai.`, `Here <b>${mx}</b> cards have rank ${top}. With <b>== 3</b> this test fails, the pair test fails too, and we return ${strict}: wrong.`] : ["Ở ví dụ này không lộ ra, nhưng nếu có <b>4 lá</b> cùng hạng mà viết == 3 thì trượt hết và trả về High Card: sai.", "It does not show here, but with <b>4 cards</b> of one rank, writing == 3 fails every test and returns High Card: wrong."], { rk: strict !== plain ? top : 0, bad: strict !== plain ? T.indexOf(strict) : -1 });
    push(1, ["Hỏi từ loại tốt nhất trở xuống", "Ask from the best hand down"], ["Gặp loại nào thỏa thì <b>trả về ngay</b>. Flush chỉ xem chất. Ba loại sau chỉ cần biết <b>nhiều nhất mấy lá cùng hạng</b>.", "<b>Return at once</b> when a test passes. Flush looks at suits only. The other three only need <b>the largest number of cards with one rank</b>."], {});
    let answer; const no = []; push(2, flush ? ["Cả năm lá cùng chất: Flush", "All five suits are equal: Flush"] : ["Không cùng chất: bỏ Flush", "Suits differ: not a Flush"], flush ? [`Tất cả là chất ${S[0]}. Đây là loại tốt nhất nên không cần xem hạng.`, `All of them are ${S[0]}. This is the best hand, so there is no need to look at the ranks.`] : [`Có ${new Set(S).size} chất khác nhau.`, `There are ${new Set(S).size} different suits.`], { suit: true, hand: 0, hit: flush, no: [], lines: flush ? [0, 1] : [0] });
    if (flush) answer = T[0]; else { no.push(0); const m = new Map(); R.forEach((v, i) => { m.set(v, (m.get(v) || 0) + 1); push(2, [`Lá hạng ${v}: đếm được ${m.get(v)}`, `Rank ${v}: count ${m.get(v)}`], m.get(v) > 1 ? ["Hạng này đã có, tăng thêm 1.", "This rank was seen before, add 1."] : ["Hạng này gặp lần đầu.", "This rank is new."], { i, m: [...m].map((e) => [...e]), rk: v, no: [...no], lines: [3, 4] }); });
      const M = [...m].map((e) => [...e]), most = Math.max(...m.values()); push(2, [`Nhiều nhất: ${most} lá cùng hạng`, `The largest count: ${most}`], [most > 1 ? `Đó là hạng ${top}.` : "Mỗi hạng chỉ có một lá.", most > 1 ? `It belongs to rank ${top}.` : "Every rank has a single card."], { m: M, most, rk: most > 1 ? top : 0, no: [...no], lines: [5] });
      const a = most >= 3; push(2, [`${most} ≥ 3? ${a ? "Đúng" : "Không"}`, `${most} ≥ 3? ${a ? "Yes" : "No"}`], a ? [most > 3 ? `${most} lá thì chắc chắn có 3 lá. Trả về Three of a Kind.` : "Trả về Three of a Kind.", most > 3 ? `${most} cards certainly include 3. Return Three of a Kind.` : "Return Three of a Kind."] : ["Bỏ Three of a Kind.", "Not a Three of a Kind."], { m: M, most, rk: a ? top : 0, hand: 1, hit: a, no: [...no], lines: [6] });
      if (a) answer = T[1]; else { no.push(1); const b = most === 2; push(2, [`${most} == 2? ${b ? "Đúng" : "Không"}`, `${most} == 2? ${b ? "Yes" : "No"}`], b ? [same > 1 ? "Có hai đôi vẫn chỉ gọi là Pair. Trả về Pair." : "Trả về Pair.", same > 1 ? "Two pairs still count as just a Pair. Return Pair." : "Return Pair."] : ["Bỏ Pair.", "Not a Pair."], { m: M, most, rk: b ? top : 0, hand: 2, hit: b, no: [...no], lines: [7] }); if (b) answer = T[2]; else { no.push(2); answer = T[3]; push(2, ["Còn lại: High Card", "What is left: High Card"], ["Mọi loại tốt hơn đều đã trượt.", "Every better hand has failed."], { m: M, most, hand: 3, hit: true, no: [...no], lines: [8] }); } } }
    if (answer !== plain) throw new Error("recorded run differs from comparing the cards with each other");
    end([`Tay bài tốt nhất: <b>${answer}</b>.`, `The best hand: <b>${answer}</b>.`], ["Luôn chỉ có 5 lá: <b>O(1)</b> thời gian và bộ nhớ.", "There are always 5 cards: <b>O(1)</b> time and memory."], ["Phân loại theo thứ tự ưu tiên: xét <b>loại tốt nhất trước</b>. Điều kiện “có 3 lá” phải là <b>≥ 3</b>, không phải == 3.", "Classify by priority: test <b>the best class first</b>. “Has 3 cards” must be <b>≥ 3</b>, not == 3."], { hand: T.indexOf(answer), hit: true, no, rk: !flush && mx > 1 ? top : 0, suit: flush, m: flush ? undefined : [...new Set(R)].map((v) => [v, cnt(v)]) });
    return { answer, steps, R, S, T };
  },

  draw(st, g, { R, S, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(62, (W - 12) / 5), h = 74, yc = y + h / 2 + 4; R.forEach((v, i) => { const x = W / 2 + (i - 2) * p, on = i === st.i, eq = st.rk === v && (st.i === undefined || i <= st.i), all = st.suit && st.hit, c = all || (eq && st.hit) ? "g2" : on ? "g1" : eq ? "g1" : "g0"; g.box("c" + i, x, yc, p - 8, h, { t: "", r: 9, c, fill: "tint", on: on || all || (eq && st.i === undefined) }); g.text("r" + i, x, yc - 10, String(v), { size: 24, bold: true, c: "ink", layer: 2 }); g.text("s" + i, x, yc + 22, S[i], { size: 17, bold: true, c: st.suit ? (st.hit ? "g2" : "g1") : "soft", layer: 2 }); });
    y += h + 16; if (st.part === 2 && !st.suit || st.m) { const M = st.m || []; table("m", [M.map((e) => String(e[0])), M.map((e) => String(e[1]))], (v, i, j) => (M[j][0] === st.rk ? (i ? (st.hit ? "g2#" : "g1#") : st.hit ? "g2" : "g1") : i ? "line" : "g0"), { side: [["hạng", "rank"], ["số lá", "count"]].map((q) => g.t(q)), sw: 50, max: 50, h: 32 }); y += 6; }
    note("hl", ["từ tốt nhất đến kém nhất", "from best to worst"], { size: 13.5 });
    T.forEach((t, i) => { const out = (st.no || []).includes(i), at = st.hand === i, c = at ? (st.hit ? "g2" : "red") : i === st.bad ? "red" : "g0"; g.box("h" + i, W / 2, y + 15, Math.min(230, W - 40), 28, { t, size: 15, bold: true, r: 7, c: out && !at ? "line" : c, fill: at ? "solid" : out ? "pane" : "tint", ink: at ? undefined : "ink", dim: out && !at }); y += 33; });
    y += 4; if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
