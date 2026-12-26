const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 151, Reverse Words in a String. Read the string from right to left and the words come out in exactly the wanted order. Two pointers mark the ends of each word, and extra spaces are simply skipped. Viewers play, pause, step or scrub, switch language, change speed and try random short sentences with extra spaces.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["  sky is   blue "] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["the sky is blue"] },
    ex1: { name: ["Một từ giữa nhiều dấu cách", "One word among spaces"], input: ["   single   "] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = arr(r(2, 4), () => arr(r(1, 3), () => "abcdeghiklmnorstuy"[r(0, 17)]).join("")); let s = " ".repeat(r(0, 1)); w.forEach((v, i) => (s += v + (i < w.length - 1 ? " ".repeat(r(1, 2)) : ""))); return [s + " ".repeat(r(0, 1))];
  },
  code: [
    "i = len(s) - 1",
    "while i >= 0:",
    "    while i >= 0 and s[i] == \" \": i -= 1",
    "    if i < 0: break",
    "    j = i",
    "    while i >= 0 and s[i] != \" \": i -= 1",
    "    words.append(s[i + 1 : j + 1])",
    "return \" \".join(words)",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, words = [], S = [], toy = n <= 20;
    let i = n - 1;
    while (i >= 0) {
      const from = i; while (i >= 0 && s[i] === " ") i--;
      if (from !== i && toy) S.push({ skip: from - i, i, a: i + 1, b: from, words: [...words] });
      if (i < 0) break;
      const j = i; while (i >= 0 && s[i] !== " ") i--;
      words.push(s.slice(i + 1, j + 1)); if (toy) S.push({ i, j, w: words.at(-1), words: [...words] });
    }
    const answer = words.join(" "), split = s.split(" ").reverse().join(" "), dots = (x) => x.replace(/ /g, "·"), k = words.length, extra = split.length - answer.length;
    if (answer !== (s.match(/\S+/g) || []).reverse().join(" ")) throw new Error("differs from splitting with a pattern");
    const cutText = (x) => (x.length > 40 ? x.slice(0, 40) + "…" : x);
    push(0, ["Đảo thứ tự các từ", "Reverse the order of the words"], ["Từ giữ nguyên chữ, chỉ đổi thứ tự. Kết quả có <b>đúng một</b> dấu cách giữa hai từ và không thừa ở hai đầu.", "The words keep their letters, only the order changes. The result has <b>exactly one</b> space between words and none at the ends."], { words: [] });
    push(0, [`Đáp án: “${cutText(answer)}”`, `Answer: “${cutText(answer)}”`], [k === 1 ? "Chỉ có một từ, chỉ cần bỏ dấu cách thừa." : `${num(k)} từ, từ cuối lên đầu.`, k === 1 ? "There is one word, so only the extra spaces go." : `${numE(k)} words, the last one comes first.`], { words: [...words], show: true });
    push(1, ["Tách ở mỗi dấu cách rồi đảo?", "Split at every space, then reverse?"], extra ? [`Hai dấu cách liền nhau tạo ra một <b>từ rỗng</b>. Kết quả thừa ${num(extra)} dấu cách (vẽ bằng dấu chấm).`, `Two spaces in a row make an <b>empty word</b>. The result has ${numE(extra)} extra space${es(extra)} (drawn as dots).`] : ["Ở đây tình cờ đúng. Nhưng chỉ cần <b>hai dấu cách liền nhau</b> là sinh ra một từ rỗng.", "It happens to work here. But <b>two spaces in a row</b> would make an empty word."], { words: [], naive: true });
    push(1, ["Đọc từ phải sang trái", "Read from right to left"], ["Từ gặp trước chính là từ <b>đứng trước</b> trong đáp án. Không cần đảo gì cả, chỉ nhặt từng từ.", "The word met first is the one that <b>comes first</b> in the answer. Nothing to reverse, just pick up the words."], { words: [], dir: true });
    if (toy) { push(2, ["i đứng ở ký tự cuối", "i starts at the last character"], ["i sẽ lùi dần về đầu chuỗi.", "i will move back to the start of the string."], { words: [], i: n - 1, lines: [0] });
    S.forEach((q) => push(2, q.w ? [`Nhặt từ “${q.w}”`, `Pick up “${q.w}”`] : [`Bỏ qua ${num(q.skip)} dấu cách`, `Skip ${numE(q.skip)} space${es(q.skip)}`], q.w ? [q.i < 0 ? "i ra khỏi đầu chuỗi, từ này bắt đầu từ ô 0." : `i dừng ở dấu cách. Từ nằm từ ô ${num(q.i + 1)} tới ô ${num(q.j)}.`, q.i < 0 ? "i runs off the start, so the word begins at cell 0." : `i stops at a space. The word runs from cell ${numE(q.i + 1)} to cell ${numE(q.j)}.`] : [q.i < 0 ? "Hết chuỗi, dừng lại." : "Bao nhiêu dấu cách cũng nuốt hết trong một vòng lặp.", q.i < 0 ? "The string is over, stop." : "However many there are, one loop swallows them all."], { ...q, lines: q.w ? [4, 5, 6] : q.i < 0 ? [2, 3] : [2] })); }
    else push(2, ["Quét ngược cả chuỗi", "Scan the string backward"], [`${num(n)} ký tự.`, `${numE(n)} characters.`], { words: [], lines: [1, 2, 3, 4, 5, 6] });
    end([`<b>“${cutText(answer)}”</b>.`, `<b>“${cutText(answer)}”</b>.`], ["i chỉ lùi, mỗi ký tự xem một lần: <b>O(n)</b>.", "i only moves back, each character is read once: <b>O(n)</b>."], ["Cần thứ tự ngược? Thử <b>duyệt ngược</b> trước khi nghĩ tới việc đảo. Bài 58 cũng tìm từ cuối bằng cách này.", "Need the reverse order? Try <b>walking backward</b> before reversing anything. Problem 58 finds the last word this way."], { words: [...words], show: true });
    return { answer, steps, s, n, toy, naive: dots(split), extra };
  },

  draw(st, g, { s, n, toy, naive, extra, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi không tiện vẽ)", "(string not practical to draw)"]); else {
      y += 6;
      const R = cells("c", [...s].map((v) => (v === " " ? "" : v)), (v, q) => (st.w && q > st.i && q <= st.j ? "g1#" : st.skip && q >= st.a && q <= st.b ? "red" : v === "" ? "line~" : st.show ? "g2" : st.i !== undefined && q > st.i ? "g2" : "g0"), { max: 40, h: 36, size: Math.min(19, (W - 14) / n * .7) });
      const px = (q) => Math.max(8, R.X(0) + q * R.c), top = R.y + 38;
      if (st.i !== undefined) g.tag("i", px(st.i), top, top + 16, "i", "g1");
      if (st.j !== undefined) g.tag("j", px(st.j), top, top + (st.j - st.i < 2 ? 36 : 16), "j", "g3");
      if (st.dir) g.line("dir", R.X(n - 1), top + 10, R.X(0), top + 10, { arrow: true, c: "g1", w: 3 });
      y = top + 48;
      if (st.naive) { note("nl", ["tách ở mỗi dấu cách rồi đảo", "split at every space, then reverse"], { size: 13.5 }); const z = naive.length * 9.2 + 26; g.box("nv", W / 2, y + 18, Math.min(W - 8, z), 32, { t: naive, size: Math.min(16, (W - 20) / naive.length * 1.75), bold: true, r: 8, c: extra ? "red" : "g2", ink: "ink", fill: "tint" }); y += 42; }
      else { note("wl", st.done ? ["nối bằng một dấu cách", "joined with one space"] : ["các từ đã nhặt", "words picked up"], { size: 13.5 }); if (st.words.length && !st.done) chips("w", st.words, (v, q) => (st.w && q === st.words.length - 1 ? "g1#" : "g2")); }
    }
    if (st.done) ans(answer.length > 40 ? answer.slice(0, 40) + "…" : answer);
    g.text("floor", 0, y, "");
  },
};
