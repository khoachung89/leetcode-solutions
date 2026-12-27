const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2506, Count Pairs Of Similar Strings. Two words are similar when they use the same set of letters. Turn each word into its letter set and count how many earlier words have the same one. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 6 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["abb", "ba", "cab", "bbca", "aab"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["aba", "aabb", "abcd", "bac", "aabc"]] },
    ex1: { name: ["Không cặp nào", "No pair at all"], input: [["nba", "cba", "dba"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => arr(r(1, 4), () => "abc"[r(0, 2)]).join(""))];
  },
  code: [
    "count, pairs = {}, 0",
    "for w in words:",
    "    mask = 0",
    "    for ch in w:",
    "        mask |= 1 << (ord(ch) - 97)",
    "    pairs += count.get(mask, 0)",
    "    count[mask] = count.get(mask, 0) + 1",
    "return pairs",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, key = A.map((w) => [...new Set(w)].sort().join("")), sorted = A.map((w) => [...w].sort().join("")); let plain = 0, ana = 0, first = null;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if ([...A[i]].every((c) => A[j].includes(c)) && [...A[j]].every((c) => A[i].includes(c))) { plain++; if (!first) first = [i, j]; } if (sorted[i] === sorted[j]) ana++; }
    const cnt = new Map(), S = []; let answer = 0;
    A.forEach((w, i) => { const k = key[i], c = cnt.get(k) || 0; answer += c; cnt.set(k, c + 1); S.push({ i, k, c, tot: answer, map: [...cnt], pre: key.map((x, j) => j).filter((j) => j < i && key[j] === k) }); });
    if (answer !== plain) throw new Error("recorded run differs from comparing every pair");
    const all = { k: n, map: [...cnt] }, set = (k) => k.split("").join(", "), P = n * (n - 1) / 2;
    push(0, ["Giống nhau là dùng cùng tập chữ cái", "Similar means the same set of letters"], ["Không quan tâm mỗi chữ xuất hiện <b>mấy lần</b>, cũng không quan tâm thứ tự. Đếm số cặp từ giống nhau.", "<b>How many times</b> a letter appears does not matter, nor does the order. Count the pairs of similar words."], { k: 0 });
    push(0, [`Có ${answer} cặp`, `There ${answer === 1 ? "is" : "are"} ${answer} pair${es(answer)}`], first ? [`Ví dụ "${A[first[0]]}" và "${A[first[1]]}" đều chỉ dùng: ${set(key[first[0]])}.`, `For example, "${A[first[0]]}" and "${A[first[1]]}" both use only: ${set(key[first[0]])}.`] : ["Mỗi từ có một tập chữ cái riêng.", "Every word has its own set of letters."], { k: n, pair: first });
    push(1, ana === answer ? ["Sắp xếp chữ cái của từng từ?", "Sort the letters of each word?"] : [`Sắp xếp chữ cái rồi so: ra ${ana}, sai`, `Sort the letters and compare: ${ana}, wrong`], ana === answer ? ["Cách đó giữ lại số lần xuất hiện, nên <b>\"ab\" và \"aab\"</b> bị coi là khác nhau. Ở ví dụ này thì không lộ ra.", "That keeps the repeats, so <b>\"ab\" and \"aab\"</b> would count as different. It does not show in this example."] : [`Chữ lặp lại vẫn còn, nên ${first ? `"${A[first[0]]}" và "${A[first[1]]}" có thể bị coi là khác nhau` : "đếm thiếu"}. Phải <b>bỏ chữ lặp</b>.`, `Repeated letters stay in, so similar words can look different. The <b>repeats must go</b>.`], { k: 0, srt: true });
    push(1, ["Đổi mỗi từ thành một dấu vân tay", "Turn each word into a fingerprint"], [`So cả ${P} cặp thì mỗi cặp lại phải dựng tập chữ cái. Tính <b>một lần cho mỗi từ</b>, rồi đếm các dấu giống nhau.`, `Comparing all ${P} pair${es(P)} rebuilds letter sets again and again. Build it <b>once per word</b>, then count equal fingerprints.`], { k: n });
    push(2, ["Bảng đếm bắt đầu trống", "The count table starts empty"], ["Trong code, tập chữ cái là một số 26 bit: có chữ c thì bật bit của c.", "In the code, the letter set is a 26-bit number: a letter switches its own bit on."], { k: 0, map: [], tot: 0, lines: [0] });
    for (const q of S) push(2, q.c ? [`"${A[q.i]}" ghép được với ${q.c} từ trước`, `"${A[q.i]}" pairs with ${q.c} earlier word${es(q.c)}`] : [`"${A[q.i]}": tập này chưa từng gặp`, `"${A[q.i]}": a set not seen before`], q.c ? [`Tập ${set(q.k)} đã gặp ${q.c} lần, nên thêm <b>${q.c}</b> cặp.`, `The set ${set(q.k)} was seen ${q.c} time${es(q.c)}, so add <b>${q.c}</b> pair${es(q.c)}.`] : [`Ghi tập ${set(q.k)} vào bảng, chưa có cặp mới.`, `Write the set ${set(q.k)} in the table. No new pair yet.`], { k: q.i + 1, now: q.i, pre: q.pre, map: q.map, nk: q.k, tot: q.tot, lines: [1, 2, 3, 4, 5, 6] });
    end([`Có <b>${answer}</b> cặp từ giống nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> similar pair${es(answer)}.`], ["Mỗi chữ cái đọc một lần: <b>O(tổng độ dài)</b> thời gian, O(n) bộ nhớ.", "Each letter is read once: <b>O(total length)</b> time, O(n) memory."], ["Đếm cặp \"giống nhau\"? Đổi mỗi phần tử thành <b>một khóa</b> rồi đếm khóa. Bài họ hàng: 49, 1512.", "Counting \"alike\" pairs? Turn each item into <b>a key</b> and count keys. Related: 49, 1512."], { ...all, lines: [7] });
    return { answer, steps, A, key, sorted };
  },

  draw(st, g, { A, key, sorted, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lk = (j) => (j === st.now ? "g1#" : (st.pre || []).includes(j) || (st.pair || []).includes(j) ? "g2#" : null);
    table("t", [A, st.srt ? sorted : key.map((k, i) => (i < st.k ? k : ""))], (v, i, j) => lk(j) || (i === 0 ? "g0" : st.srt ? "red" : j < st.k ? "g3" : "line-"), { side: [g.t(["từ", "word"]), st.srt ? g.t(["sắp xếp", "sorted"]) : g.t(["tập chữ", "letters"])], sw: 58, max: 72, h: 40 });
    if (st.map) { y += 4; note("ml", ["mỗi tập đã gặp mấy lần", "times each set was seen"], { size: 13 }); if (st.map.length) chips("m", st.map.map(([k, c]) => `${k}: ${c}`), (_, i) => (st.map[i][0] === st.nk ? "g1" : "g3"), { min: 54 }); else note("em", ["(trống)", "(empty)"], { size: 14 }); }
    if (st.tot !== undefined) note("tt", [`số cặp: ${st.tot}`, `pairs: ${st.tot}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
