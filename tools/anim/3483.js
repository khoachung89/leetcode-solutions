const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3483, Unique 3-Digit Even Numbers. There are only 450 even numbers from 100 to 998, so test each of them against a table of digit counts instead of arranging the digits and removing repeats. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Không có chữ số chẵn", "No even digit"], input: [[1, 3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 9); return [arr(r(3, 5), () => r(0, m))];
  },
  code: [
    "have = Counter(digits)",
    "count = 0",
    "for num in range(100, 1000, 2):",
    "    need = Counter((num // 100, num // 10 % 10, num % 10))",
    "    if all(have[d] >= c for d, c in need.items()):",
    "        count += 1",
    "return count",
  ],

  record([D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, have = Array(10).fill(0); D.forEach((d) => have[d]++); const seen = new Set(), ways = {}; let raw = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++) if (a !== b && b !== c && a !== c && D[a] && D[c] % 2 === 0) { const v = D[a] * 100 + D[b] * 10 + D[c]; raw++; seen.add(v); ways[v] = (ways[v] || 0) + 1; }
    const test = (v) => { const d = [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10], need = Array(10).fill(0); d.forEach((x) => need[x]++); const lack = need.findIndex((c, x) => c > have[x]); return { v, d, need, lack, ok: lack < 0 }; };
    const good = []; for (let v = 100; v < 1000; v += 2) if (test(v).ok) good.push(v); const answer = good.length; if (answer !== seen.size) throw new Error("recorded run differs from arranging the digits");
    const nl = (l) => l.slice(0, 8).join(", ") + (l.length > 8 ? ", …" : ""), dup = good.filter((v) => ways[v] > 1), none = [];
    push(0, ["Ghép được mấy số chẵn ba chữ số?", "How many even 3-digit numbers?"], ["Mỗi chữ số đã cho dùng <b>tối đa một lần</b>, số không bắt đầu bằng 0. Đếm các số <b>khác nhau</b>.", "Each given digit is used <b>at most once</b>, and a number may not start with 0. Count the <b>different</b> numbers."], { found: none });
    push(0, answer ? [`Có ${num(answer)} số`, `There ${answer === 1 ? "is 1" : "are " + numE(answer)}`] : ["Không có số nào: 0", "None at all: 0"], answer ? [`Đó là ${nl(good)}.`, `Namely ${nl(good)}.`] : [D.some((d) => d % 2 === 0) ? "Không cách ghép nào ra số chẵn ba chữ số." : "Không có chữ số chẵn để đặt ở hàng đơn vị.", D.some((d) => d % 2 === 0) ? "No arrangement makes an even 3-digit number." : "There is no even digit to put in the last place."], { found: good });
    push(1, ["Ghép mọi cách rồi đếm?", "Arrange the digits and count?"], [raw > answer ? `Có <b>${num(raw)}</b> cách ghép ra số chẵn, nhưng chỉ ${num(answer)} số khác nhau: ${dup[0]} được ghép tới ${ways[dup[0]]} cách, vì có chữ số lặp.` : "Khi chữ số bị lặp, cùng một số được ghép ra nhiều lần và bị đếm thừa. Phải lọc trùng thêm.", raw > answer ? `<b>${numE(raw)}</b> arrangement${es(raw)} give an even number, but only ${numE(answer)} ${answer === 1 ? "is" : "are"} different: ${dup[0]} is made in ${ways[dup[0]]} ways, because a digit repeats.` : "When a digit repeats, the same number is made several times and counted too often. Repeats must be filtered out."], { found: none, raw });
    push(1, ["Làm ngược lại: thử từng đáp án", "Turn it around: test each answer"], ["Chỉ có <b>450</b> số chẵn từ 100 đến 998. Với mỗi số, hỏi: chữ số đã cho <b>có đủ</b> để ghép không? Mỗi số chỉ xét một lần nên không bao giờ trùng.", "There are only <b>450</b> even numbers from 100 to 998. For each one ask: are there <b>enough digits</b> to build it? Each is tested once, so nothing repeats."], { found: none });
    push(2, ["Đếm chữ số đang có", "Count the digits we have"], ["Bảng này trả lời mọi câu hỏi “có đủ không?”.", "This table answers every “are there enough?” question."], { found: none, tab: 1, lines: [0, 1] });
    const say = (q, found) => { const x = q.lack; push(2, q.ok ? [`${q.v}: đủ chữ số, đếm`, `${q.v}: enough digits, count it`] : [`${q.v}: thiếu chữ số ${x}`, `${q.v}: not enough ${x}s`], q.ok ? [`Các chữ số ${q.d.join(", ")} đều có đủ.`, `The digits ${q.d.join(", ")} are all available.`] : [`Cần <b>${q.need[x]}</b> chữ số ${x}, mà ${have[x] ? "chỉ có " + have[x] : "không có"}.`, `It needs <b>${q.need[x]}</b> digit${es(q.need[x])} ${x}, but we have ${have[x] || "none"}.`], { found, tab: 1, need: q.need, d: q.d, ok: q.ok, lines: q.ok ? [2, 3, 4, 5] : [2, 3, 4] }); };
    say(test(100), good.filter((v) => v <= 100)); const f0 = good.find((v) => v > 100); if (f0) say(test(f0), good.filter((v) => v <= f0));
    const miss = []; for (let h = 1; h < 10; h++) { if (!have[h]) { miss.push(h); continue; } const l = good.filter((v) => Math.floor(v / 100) === h), up = good.filter((v) => v < (h + 1) * 100); push(2, [`Từ ${h}00 đến ${h}98: ${l.length} số`, `From ${h}00 to ${h}98: ${l.length} number${es(l.length)}`], l.length ? [`Đủ chữ số: ${nl(l)}.`, `Enough digits for ${nl(l)}.`] : ["Không số nào đủ chữ số.", "None has enough digits."], { found: up, tab: 1, h, lines: [2, 3, 4, 5] }); }
    if (miss.length) push(2, ["Các hàng trăm còn lại: không số nào", "The other hundreds: nothing"], [`Không có chữ số ${miss.join(", ")} để đứng đầu, nên những số ấy đều trượt.`, `There is no digit ${miss.join(", ")} to put in front, so those numbers all fail.`], { found: good, tab: 1, lines: [2, 3, 4] });
    end([`Ghép được <b>${num(answer)}</b> số chẵn khác nhau.`, `<b>${numE(answer)}</b> different even number${es(answer)} can be made.`], ["Luôn là 450 lần thử, mỗi lần vài phép so: <b>O(1)</b> sau khi đếm chữ số.", "Always 450 tests with a few comparisons each: <b>O(1)</b> once the digits are counted."], ["Tập đáp án <b>nhỏ và dễ liệt kê</b>? Hãy thử từng đáp án, thay vì sinh từ dữ liệu rồi lọc trùng.", "Is the set of answers <b>small and easy to list</b>? Test each answer instead of generating from the data and removing repeats."], { found: good, tab: 1 });
    return { answer, steps, D, have, as: num(answer) };
  },

  draw(st, g, { D, have, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; note("h", ["các chữ số đã cho", "the given digits"], { size: 13.5, c: "soft" }); cells("d", D, () => "g0", { max: 44, idx: false });
    if (st.raw) note("r", [`${st.raw} cách ghép ra số chẵn`, `${st.raw} arrangements give an even number`], { bold: true, c: "red" });
    if (st.tab) { const nd = st.need, bad = (j) => nd && nd[j] > have[j]; note("ht", ["chữ số nào có mấy cái", "how many of each digit"], { size: 13.5, c: "soft" }); table("t", nd ? [have, nd.map((v) => v || "")] : [have], (v, i, j) => (i ? (v ? (bad(j) ? "red" : "g1") : "line") : v ? "g0" : "line-"), { top: Array.from({ length: 10 }, (_, j) => j), side: [["có", "have"], ["cần", "need"]], sw: 40, h: 32 }); }
    if (st.d) { y += 2; cells("c", st.d, () => (st.ok ? "g2#" : "red"), { max: 44, idx: false }); }
    const F = st.found, cut = F.length > 24; y += 2; if (st.tab || F.length) { note("fn", [`tìm được: ${F.length}`, `found: ${F.length}`], { bold: true, c: "g2" }); if (F.length) chips("f", cut ? [...F.slice(0, 23), "…"] : F, (v) => (st.h && Math.floor(v / 100) === st.h ? "g2#" : "g2"), { h: 26, size: 14, min: 40 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
