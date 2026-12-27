const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2085, Count Common Words With One Occurrence. The condition is only about how often a word occurs, so count each list on its own and keep the words whose two counts are both exactly one. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of lists of 3 to 5 words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["sun", "sea", "sky", "sea", "red"], ["sea", "sun", "red", "red", "sky"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["leetcode", "is", "amazing", "as", "is"], ["amazing", "leetcode", "is"]] },
    ex1: { name: ["Không từ nào chung", "No common word"], input: [["b", "bb", "bbb"], ["a", "aa", "aaa"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["sun", "sea", "sky", "red", "oak"]; return [arr(r(3, 5), () => w[r(0, 4)]), arr(r(3, 5), () => w[r(0, 4)])];
  },
  code: [
    "c1 = Counter(words1)",
    "c2 = Counter(words2)",
    "total = 0",
    "for w in c1:",
    "    if c1[w] == 1 and c2[w] == 1:",
    "        total += 1",
    "return total",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cnt = (l) => { const m = new Map(); for (const w of l) m.set(w, (m.get(w) || 0) + 1); return m; }, c1 = cnt(A), c2 = cnt(B), K = [...c1.keys()], S = []; let total = 0;
    K.forEach((w, i) => { const a = c1.get(w), b = c2.get(w) || 0, ok = a === 1 && b === 1; if (ok) total++; S.push({ i, w, a, b, ok, total }); });
    const answer = total, once = (l, w) => l.indexOf(w) >= 0 && l.indexOf(w) === l.lastIndexOf(w);
    if (answer !== A.filter((w) => once(A, w) && once(B, w)).length) throw new Error("recorded run differs from first/last index");
    const inter = K.filter((w) => c2.has(w)), good = S.filter((q) => q.ok).map((q) => q.w), bad = inter.filter((w) => !good.includes(w)), some = (l) => l.slice(0, 6).join(", ") + (l.length > 6 ? ", …" : "");
    push(0, ["Từ nào có đúng một lần ở cả hai bên?", "Which words occur exactly once on both sides?"], ["Đếm các từ xuất hiện <b>đúng một lần</b> trong danh sách 1 và cũng <b>đúng một lần</b> trong danh sách 2.", "Count the words that occur <b>exactly once</b> in list 1 and also <b>exactly once</b> in list 2."], {});
    push(0, answer ? [`Có ${answer} từ`, `There ${answer === 1 ? "is" : "are"} ${answer}`] : ["Không có từ nào: 0", "There is none: 0"], answer ? [`<b>${some(good)}</b>.`, `<b>${some(good)}</b>.`] : ["Từ nào cũng vắng một bên hoặc bị lặp.", "Every word is missing on one side or repeated."], { good });
    push(1, bad.length ? ["Lấy các từ chung của hai bên?", "Take the words the two lists share?"] : ["Với mỗi từ, đếm lại cả hai danh sách?", "Recount both lists for every word?"], bad.length ? [`Có ${inter.length} từ chung, nhưng <b>${some(bad)}</b> bị lặp ở một bên. Tập hợp chỉ biết có hay không, <b>quên mất số lần</b>.`, `They share ${inter.length} word${es(inter.length)}, but <b>${some(bad)}</b> ${bad.length === 1 ? "is" : "are"} repeated on one side. A set knows only yes or no and <b>forgets the count</b>.`] : [`Mỗi từ lại đọc hết ${A.length} + ${B.length} từ: <b>O(n · (n + m))</b> phép so chuỗi.`, `Each word reads all ${A.length} + ${B.length} words again: <b>O(n · (n + m))</b> string comparisons.`], { bad, good: bad.length ? good : [] });
    push(1, ["Điều kiện chỉ nói về số lần", "The condition is only about counts"], ["Vậy lập <b>bảng đếm</b> cho từng danh sách, rồi tìm từ có hai số đếm đều bằng <b>1</b>.", "So build a <b>table of counts</b> for each list, then find the words whose two counts are both <b>1</b>."], {});
    push(2, ["Đếm danh sách 1", "Count list 1"], [`${A.length} từ, trong đó ${K.length} từ khác nhau.`, `${A.length} word${es(A.length)}, ${K.length} of them different.`], { t: 1, on: 1, lines: [0] });
    push(2, ["Đếm danh sách 2", "Count list 2"], ["Từ không có mặt thì số đếm là <b>0</b>. Từ chỉ có ở danh sách 2 không cần ghi vào bảng.", "A word that is absent has count <b>0</b>. Words found only in list 2 need no row."], { t: 2, on: 2, lines: [1, 2] });
    S.forEach((q) => push(2, [`${q.w}: ${q.a} và ${q.b}${q.ok ? ", tính" : ", không tính"}`, `${q.w}: ${q.a} and ${q.b}, ${q.ok ? "it counts" : "no"}`], q.ok ? [`Đúng một lần ở mỗi bên. Tổng thành <b>${q.total}</b>.`, `Exactly once on each side. The total is now <b>${q.total}</b>.`] : q.b === 0 ? ["Danh sách 2 không có từ này.", "List 2 does not have this word."] : [`Bị lặp ở ${q.a > 1 && q.b > 1 ? "cả hai danh sách" : q.a > 1 ? "danh sách 1" : "danh sách 2"}.`, `It is repeated in ${q.a > 1 && q.b > 1 ? "both lists" : q.a > 1 ? "list 1" : "list 2"}.`], { t: 2, i: q.i, w: q.w, total: q.total, lines: q.ok ? [3, 4, 5] : [3, 4] }));
    end(answer ? [`Có <b>${answer}</b> từ: ${some(good)}.`, `<b>${answer}</b> word${es(answer)}: ${some(good)}.`] : ["Không từ nào đạt: <b>0</b>.", "No word qualifies: <b>0</b>."], ["Đọc mỗi danh sách một lần: <b>O(n + m)</b>. Hai bảng đếm tốn thêm bộ nhớ O(n + m).", "Each list is read once: <b>O(n + m)</b>. The two tables take O(n + m) memory."], ["Đề nói “đúng một lần” thì cần <b>bảng đếm</b>, tập hợp là không đủ.", "When a problem says “exactly once”, use a <b>table of counts</b>; a set is not enough."], { t: 2, i: K.length, good, lines: [6] });
    return { answer, steps, A, B, K, V: S.map((q) => [q.w, q.a, q.b]), ok: S.map((q) => q.ok) };
  },

  draw(st, g, { A, B, V, ok, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const tone = (side) => (w) => (st.good && st.good.includes(w) ? "g2#" : st.bad && st.bad.includes(w) ? "red" : st.w ? (w === st.w ? "g1#" : "line") : st.on === side ? "g1" : st.done ? "line" : "g0");
    note("l1", ["danh sách 1", "list 1"], { size: 13 });
    chips("a", A, tone(1), { size: 14.5, min: 44, h: 28 });
    note("l2", ["danh sách 2", "list 2"], { size: 13 });
    chips("b", B, tone(2), { size: 14.5, min: 44, h: 28 });
    if (st.t) {
      y += 6;
      table("t", V.map((v) => (st.t === 1 ? [v[0], v[1], ""] : v)), (v, i, j) => (i === st.i ? (ok[i] ? "g2#" : "red") : i < st.i ? (ok[i] ? "g2" : "line") : j === 0 ? "line" : st.on === j ? "g1" : "g0"), { top: [["từ", "word"], ["số lần 1", "count 1"], ["số lần 2", "count 2"]], max: 92, h: 32, size: 15 });
    }
    if (st.total !== undefined) note("tt", [`tổng: ${st.total}`, `total: ${st.total}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
