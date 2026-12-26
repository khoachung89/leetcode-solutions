const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3438, Find Valid Pair of Adjacent Digits in String. Whether a digit appears as many times as its value depends on the whole string, so count once and then look for the first good pair from the left. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 9 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2523533"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["221"] },
    ex1: { name: ["Không cặp nào hợp lệ", "No valid pair"], input: ["33244"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), m = r(2, 4); return [arr(n, () => r(1, m)).join("")];
  },
  code: [
    "cnt = Counter(s)",
    "for a, b in zip(s, s[1:]):",
    "    if a != b and cnt[a] == int(a) and cnt[b] == int(b):",
    "        return a + b",
    "return \"\"",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, cnt = Array(10).fill(0); for (const c of s) cnt[+c]++; const ok = (d) => cnt[d] === d, S = []; let at = -1; for (let i = 0; i + 1 < n; i++) { const a = +s[i], b = +s[i + 1], why = a === b ? "same" : !ok(a) ? "a" : !ok(b) ? "b" : "ok"; S.push({ i, a, b, why }); if (why === "ok") { at = i; break; } } const answer = at < 0 ? "" : s.slice(at, at + 2);
    let plain = ""; for (let i = 0; i + 1 < n && !plain; i++) if (s[i] !== s[i + 1] && [s[i], s[i + 1]].every((c) => s.split(c).length - 1 === +c)) plain = s[i] + s[i + 1]; if (plain !== answer) throw new Error("recorded run differs from recounting each pair");
    const run = Array(10).fill(0); let early = -1; for (let i = 0; i < n; i++) { run[+s[i]]++; if (i && early < 0 && s[i] !== s[i - 1] && run[+s[i]] === +s[i] && run[+s[i - 1]] === +s[i - 1]) early = i - 1; } const ew = early < 0 ? "" : s.slice(early, early + 2), pre = at < 0 ? null : cnt.map((_, d) => [...s.slice(0, at + 2)].filter((c) => +c === d).length), miss = at >= 0 && (early < 0 || early > at), short = miss ? [+s[at], +s[at + 1]].find((d) => pre[d] !== d) : undefined, goods = [...new Set(s)].map(Number).filter(ok).sort(), z = { i: -1 }, fin = { i: at, hit: at >= 0, cnt };
    push(0, ["Cặp chữ số liền kề hợp lệ đầu tiên", "The first valid pair of neighbours"], ["Hai chữ số phải <b>khác nhau</b>, và mỗi chữ số xuất hiện trong <b>cả chuỗi</b> đúng bằng giá trị của nó: chữ số 2 phải có đúng hai lần.", "The two digits must <b>differ</b>, and each must appear in the <b>whole string</b> as many times as its value: the digit 2 exactly twice."], z);
    push(0, at < 0 ? ["Không có cặp nào: trả về chuỗi rỗng", "No pair: return an empty string"] : [`Đáp án: “${answer}”`, `The answer: “${answer}”`], at < 0 ? ["Cặp nào cũng vướng ít nhất một điều kiện.", "Every pair breaks at least one condition."] : [`Chữ số ${s[at]} có đúng ${s[at]} lần, chữ số ${s[at + 1]} có đúng ${s[at + 1]} lần, và chúng đứng cạnh nhau.`, `The digit ${s[at]} appears exactly ${s[at]} time${es(+s[at])}, the digit ${s[at + 1]} exactly ${s[at + 1]} time${es(+s[at + 1])}, and they are neighbours.`], fin);
    push(1, ew !== answer ? ["Vừa đi vừa đếm?", "Count while walking?"] : ["Mỗi cặp đếm lại một lần?", "Recount for every pair?"], ew !== answer ? (short !== undefined ? [`Tới cặp “${answer}” ở ô ${at}, mới thấy chữ số ${short} có <b>${pre[short]}</b> lần, tưởng là không đạt và bỏ lỡ. Các chữ số phía sau <b>chưa được đếm</b>.`, `At the pair “${answer}” in cell ${at}, the digit ${short} has been seen only <b>${pre[short]}</b> time${es(pre[short])}, so we would reject it and miss it. The digits further right are <b>not counted yet</b>.`] : [`Mới đi nửa chừng đã tưởng “${ew}” đạt, nhưng phía sau còn chữ số chưa đếm nên số lần <b>chưa đúng</b>.`, `Halfway through, “${ew}” seems valid, but digits further right are not counted yet, so the counts are <b>still wrong</b>.`]) : ["Quét cả chuỗi cho từng cặp thì mất O(n²), mà lần nào cũng đếm ra <b>những con số y hệt</b>.", "Scanning the whole string for every pair costs O(n²), and every scan finds <b>the very same counts</b>."], ew !== answer && short !== undefined ? { i: at, bad: 1, cnt: pre, upto: at + 1 } : ew !== answer ? { i: early, bad: 1, cnt: cnt.map((_, d) => [...s.slice(0, early + 2)].filter((c) => +c === d).length), upto: early + 1 } : z);
    push(1, ["Đếm hết trước, rồi mới xét cặp", "Count everything first, then check pairs"], ["Số lần xuất hiện chỉ phụ thuộc <b>cả chuỗi</b>, không phụ thuộc vị trí của cặp. Đếm một lần, dùng cho mọi cặp.", "The counts depend on the <b>whole string</b>, not on where the pair stands. Count once and use it for every pair."], z);
    push(2, ["Đếm cả chuỗi một lần", "Count the whole string once"], goods.length ? [`Chữ số có số lần đúng bằng giá trị: <b>${goods.join(", ")}</b>.`, `Digits whose count equals their value: <b>${goods.join(", ")}</b>.`] : ["Không chữ số nào có số lần bằng giá trị của nó.", "No digit has a count equal to its value."], { i: -1, cnt, lines: [0] });
    S.forEach((q) => push(2, q.why === "ok" ? [`Cặp ${q.a}, ${q.b}: hợp lệ`, `Pair ${q.a}, ${q.b}: valid`] : [`Cặp ${q.a}, ${q.b}: loại`, `Pair ${q.a}, ${q.b}: rejected`], q.why === "ok" ? ["Khác nhau, và cả hai đều đủ số lần. Đây là cặp đầu tiên nên <b>dừng ngay</b>.", "They differ and both counts match. It is the first such pair, so <b>stop here</b>."] : q.why === "same" ? ["Hai chữ số giống nhau.", "The two digits are the same."] : ((d) => [`Chữ số ${d} có ${cnt[d]} lần, không phải ${d}.`, `The digit ${d} appears ${cnt[d]} time${es(cnt[d])}, not ${d}.`])(q.why === "a" ? q.a : q.b), { i: q.i, cnt, hit: q.why === "ok", no: q.why !== "ok", lines: q.why === "ok" ? [1, 2, 3] : [1, 2] }));
    if (at < 0) push(2, ["Hết cặp mà không thấy", "No pairs left"], ["Trả về chuỗi rỗng.", "Return an empty string."], { i: -1, cnt, lines: [4] });
    end(at < 0 ? ["Không có cặp hợp lệ: trả về <b>chuỗi rỗng</b>.", "There is no valid pair: return an <b>empty string</b>."] : [`Cặp hợp lệ đầu tiên là <b>${answer}</b>.`, `The first valid pair is <b>${answer}</b>.`], ["Một lượt đếm, một lượt xét cặp: <b>O(n)</b>. Bảng đếm chỉ có 9 ô.", "One pass to count and one over the pairs: <b>O(n)</b>. The table has only 9 cells."], ["Điều kiện hỏi về <b>cả chuỗi</b>? Đếm xong hết đã, rồi mới duyệt lần thứ hai.", "Does the condition ask about the <b>whole string</b>? Finish counting first, then make a second pass."], fin);
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("a", [...s], (c, i) => (st.i >= 0 && (i === st.i || i === st.i + 1) ? (st.hit ? "g2#" : st.no ? "red" : "g1#") : st.upto !== undefined && i > st.upto ? "line~" : "g0"), { max: 50 });
    if (st.cnt) { y += 6; note("h", st.bad ? ["số lần, mới đếm tới cặp này", "counts, only up to this pair"] : ["số lần xuất hiện của mỗi chữ số", "how often each digit appears"], { size: 13.5, c: st.bad ? "red" : "soft" }); const L = [1, 2, 3, 4, 5, 6, 7, 8, 9]; table("t", [L.map((d) => st.cnt[d])], (v, i, j) => { const d = j + 1, pair = st.i >= 0 && (+s[st.i] === d || +s[st.i + 1] === d); return !v ? "line-" : (st.bad ? (v === d ? "g0" : "red") : v === d ? "g2" : "soft") + (pair ? "!" : ""); }, { top: L, max: 44, side: [["có", "has"]], sw: 34 }); if (!st.bad) note("lg", ["xanh ngọc: số lần bằng đúng chữ số", "teal: the count equals the digit"], { size: 13.5, c: "g2" }); }
    if (st.done) ans(answer ? answer : ["chuỗi rỗng", "empty string"]);
    g.text("floor", 0, y, "");
  },
};
