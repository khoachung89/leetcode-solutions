const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1957, Delete Characters to Make Fancy String. Build the result from left to right and skip a letter exactly when the last two letters already kept are the same as it. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 6 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaabaaaa"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leeetcode"] },
    ex1: { name: ["Không phải xóa gì", "Nothing to delete"], input: ["aab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = ""; const n = r(6, 9); while (s.length < n) s += "abc"[r(0, 2)].repeat(r(1, 4)); return [s.slice(0, n)];
  },
  code: [
    "out = []",
    "for ch in s:",
    "    if len(out) >= 2 and out[-1] == ch and out[-2] == ch:",
    "        continue",
    "    out.append(ch)",
    "return \"\".join(out)",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, out = [], S = []; for (let i = 0; i < n; i++) { const m = out.length, skip = m >= 2 && s[out[m - 1]] === s[i] && s[out[m - 2]] === s[i], before = n <= 40 ? [...out] : []; if (!skip) out.push(i); S.push({ i, skip, m, before, out: n <= 40 ? [...out] : [] }); }
    const answer = out.map((i) => s[i]).join(""); if (answer !== s.replace(/(.)\1{2,}/g, "$1$1")) throw new Error("recorded run differs from the regular expression");
    const cut = n - answer.length, one = s.replace(/(.)\1+/g, "$1"), sh = (x) => (x.length > 16 ? x.slice(0, 16) + "…" : x), over = answer.length - one.length, all = n <= 40 ? out : [];
    push(0, ["Không để ba chữ giống nhau liền nhau", "No three equal letters in a row"], ["Xóa <b>ít chữ nhất</b> có thể để không còn ba chữ giống nhau đứng cạnh nhau.", "Delete <b>as few letters as possible</b> so that no three equal letters stand side by side."], { o: [], i: -1, k: 0 });
    push(0, [`Đáp án: "${sh(answer)}"`, `The answer: "${sh(answer)}"`], cut ? [`Chỉ phải xóa ${num(cut)} chữ.`, `Only ${numE(cut)} letter${es(cut)} ${cut === 1 ? "has" : "have"} to go.`] : ["Chuỗi đã ổn sẵn, không xóa chữ nào.", "The string is already fine, so nothing is deleted."], { o: all, i: -1, k: 0, show: 1 });
    push(1, over ? [`Gộp mỗi khối còn một chữ: "${sh(one)}"`, `Shrink each block to one letter: "${sh(one)}"`] : ["Tìm bộ ba, xóa một chữ, rồi lặp lại?", "Find a triple, delete one, repeat?"], over ? [`Xóa thừa ${num(over)} chữ: <b>hai</b> chữ giống nhau vẫn được phép. Còn tìm bộ ba, xóa một chữ rồi tìm lại từ đầu thì tốn O(n²).`, `That deletes ${numE(over)} letter${es(over)} too many: <b>two</b> equal letters are allowed. And finding a triple, deleting one and starting over takes O(n²).`] : ["Mỗi lần xóa phải dồn cả chuỗi lại rồi tìm từ đầu: <b>O(n²)</b>.", "Each deletion shifts the string and restarts the search: <b>O(n²)</b>."], { o: [], i: -1, k: 0, one: over ? 1 : 0 });
    push(1, ["Chỉ cần nhìn hai chữ cuối đã giữ", "Just look at the last two kept letters"], ["Khối m chữ giống nhau thì giữ được nhiều nhất hai. Vậy bỏ một chữ <b>khi và chỉ khi</b> hai chữ cuối của kết quả đều giống nó.", "A block of m equal letters can keep at most two. So skip a letter <b>exactly when</b> the last two letters of the result both equal it."], { o: [], i: -1, k: 0 });
    S.forEach((q) => { const c = s[q.i]; push(2, q.skip ? [`Chữ ${c}: bỏ`, `Letter ${c}: skip`] : [`Chữ ${c}: giữ`, `Letter ${c}: keep`], q.skip ? [`Hai chữ cuối đã là <b>${c}${c}</b>. Thêm nữa là thành ba.`, `The last two are already <b>${c}${c}</b>. One more would make three.`] : q.m < 2 ? [q.m ? "Kết quả mới có 1 chữ, chưa thể thành ba." : "Kết quả đang trống.", q.m ? "The result has only 1 letter, so three is impossible." : "The result is still empty."] : [`Hai chữ cuối là <b>${s[q.before.at(-2)] ?? "?"}${s[q.before.at(-1)] ?? "?"}</b>, không phải ${c}${c}. Thêm vào.`, `The last two are <b>${s[q.before.at(-2)] ?? "?"}${s[q.before.at(-1)] ?? "?"}</b>, not ${c}${c}. Add it.`], { o: q.out, i: q.i, k: q.i + 1, skip: q.skip, m: q.m, lines: q.skip ? [1, 2, 3] : q.i ? [1, 2, 4] : [0, 1, 2, 4] }); });
    end([`<b>"${sh(answer)}"</b>, xóa ${num(cut)} chữ.`, `<b>"${sh(answer)}"</b>, with ${numE(cut)} letter${es(cut)} deleted.`], ["Mỗi chữ xét một lần: <b>O(n)</b> thời gian, O(n) cho kết quả.", "Each letter is checked once: <b>O(n)</b> time, O(n) for the result."], ["So với <b>đuôi của kết quả</b>, đừng so với chuỗi gốc: cách này vẫn đúng khi việc xóa làm các chữ ở xa thành cạnh nhau.", "Compare with the <b>tail of the result</b>, not the original: it stays correct even when deletions bring distant letters together."], { o: all, i: -1, k: n, lines: [5] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h", ["chuỗi đề cho", "the given string"], { size: 13.5 }); const inO = new Set(st.o), R = cells("s", [...s], (v, i) => (st.one ? (i && s[i - 1] === v ? "red" : "g2") : i === st.i ? (st.skip ? "red#" : "g1#") : (i < st.k || st.show) ? (inO.has(i) ? "g2" : "red~") : "g0"), { idx: false, max: 44 });
    y += 14; note("h2", ["kết quả", "the result"], { size: 13.5 }); const yy = y + 21, m = st.o.length;
    for (let p = 0; p < n; p++) if (p >= m && !st.done && !st.show) g.box("e" + p, R.X(p), yy, R.c - 5, 38, { t: "", r: 7, c: "line", fill: "none", dash: true, layer: 0 });
    const tail = st.i < 0 ? -1 : st.m; st.o.forEach((i, p) => { const isNew = i === st.i; g.box("o" + i, R.X(p), yy, R.c - 5, 38, { t: s[i], size: 18, bold: true, r: 7, from: [R.X(i), R.y], ...look(st.done || st.show ? "g2#" : isNew ? "g1#" : tail >= 2 && p < tail && p >= tail - 2 ? (st.skip ? "red!" : "g2!") : "g2") }); });
    y = yy + 28; note("lg", st.i >= 0 && st.m >= 2 ? ["viền dày: hai chữ cuối đem ra so", "thick border: the last two, being compared"] : [" ", " "], { size: 13.5 });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
