const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1961, Check If String Is a Prefix of Array. Keep a position in s; every next word must match exactly there, and the answer is true at the moment the position lands on the end of s. Viewers play, pause, step or scrub, switch language, change speed and try random strings built from 3 to 5 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["iloveleetcode", ["i", "love", "leetcode", "apples"]] },
    ex1: { name: ["Dừng giữa một từ", "Ends in the middle of a word"], input: ["abc", ["ab", "cd"]] },
    ex2: { name: ["Hết từ mà chưa hết chuỗi", "The words run out"], input: ["abcd", ["a", "b", "c"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = ["go", "sun", "a", "to", "code", "be", "cat", "on"], W0 = arr(r(3, 5), () => L[r(0, 7)]), k = r(1, W0.length), t = r(0, 4); let s = W0.slice(0, k).join(""); if (t === 0 && s.length > 1) s = s.slice(0, -1); if (t === 1) s = s + "x"; return [s, W0];
  },
  code: [
    "pos = 0",
    "for w in words:",
    "    if not s.startswith(w, pos):",
    "        return False",
    "    pos += len(w)",
    "    if pos == len(s):",
    "        return True",
    "return False",
  ],

  record([s, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let pos = 0, answer = false, done = false;
    for (const w of Q) { const ok = s.startsWith(w, pos); let k = 0; while (k < w.length && s[pos + k] === w[k]) k++; S.push({ w, at: pos, ok, k }); if (!ok) { done = true; break; } pos += w.length; if (pos === n) { answer = true; done = true; break; } }
    let plain = false, j = ""; for (const w of Q) { j += w; if (j === s) plain = true; } if (plain !== answer) throw new Error("recorded run differs from joining the words");
    const all = Q.join(""), used = S.length, sh = (x) => (x.length > 22 ? x.slice(0, 22) + "…" : x), cols = Math.max(n, ...S.map((q) => q.at + q.w.length)), join = [...Array(used)].map((_, i) => Q.slice(0, i + 1).join("").length).reduce((a, v) => a + v, 0), lastq = S[used - 1], fin = { k: used, i: -1, pos };
    const why = answer ? [`${num(used)} từ đầu ghép lại đúng bằng chuỗi.`, `The first ${used === 1 ? "word is" : numE(used) + " words joined are"} exactly the string.`] : !lastq.ok ? (pos + lastq.w.length > n && lastq.k === n - pos ? [`Chuỗi kết thúc <b>giữa từ</b> "${lastq.w}", mà từ phải dùng trọn.`, `The string ends <b>in the middle</b> of "${lastq.w}", but words must be used whole.`] : [`Từ "${lastq.w}" không khớp ở vị trí ${num(pos)}.`, `The word "${lastq.w}" does not match at position ${numE(pos)}.`]) : [`Dùng hết các từ mà chuỗi vẫn còn ${num(n - pos)} chữ.`, `All words are used and ${numE(n - pos)} letter${es(n - pos)} of the string ${n - pos === 1 ? "is" : "are"} left.`];
    push(0, ["Ghép vài từ đầu có ra chuỗi này không?", "Do the first few words make this string?"], ["Chỉ được lấy các từ <b>từ đầu danh sách</b>, đúng thứ tự, và mỗi từ phải dùng <b>trọn vẹn</b>.", "Words must be taken <b>from the start of the list</b>, in order, and each one used <b>whole</b>."], { k: 0, i: -1, pos: 0 });
    push(0, answer ? ["Đáp án: có", "The answer: yes"] : ["Đáp án: không", "The answer: no"], why, { k: 0, i: -1, pos: 0, show: answer ? used : 0 });
    push(1, answer && all !== s ? ["Ghép tất cả rồi so sánh: sai", "Join everything, then compare: wrong"] : ["Ghép lại từ đầu mỗi lần?", "Join again from the start each time?"], answer && all !== s ? [`"${sh(all)}" khác chuỗi đề cho, nhưng đáp án vẫn là <b>có</b>: không bắt buộc dùng hết. Còn ghép lại từ đầu cho mỗi số lượng từ thì chép đi chép lại.`, `"${sh(all)}" is not the string, yet the answer is <b>yes</b>: not every word has to be used. And joining afresh for each count copies the same letters again.`] : [`Với 1 từ, 2 từ, … đều ghép lại rồi so thì các chữ đầu bị chép đi chép lại: ở đây ${num(join)} chữ cho chuỗi dài ${num(n)}.`, `Joining 1 word, 2 words, … afresh copies the first letters again and again: here ${numE(join)} letters for a string of ${numE(n)}.`], { k: 0, i: -1, pos: 0, all: answer && all !== s ? 1 : 0 });
    push(1, ["Giữ một vị trí trên chuỗi", "Keep one position in the string"], ["Từ tiếp theo phải khớp <b>đúng tại vị trí đó</b>. Khớp thì nhảy qua cả từ. Không cần ghép gì.", "The next word must match <b>exactly there</b>. If it does, jump over the whole word. Nothing is ever joined."], { k: 0, i: -1, pos: 0, p: 1 });
    S.forEach((q, i) => { const np = q.at + q.w.length, over = np > n && q.k === n - q.at; push(2, q.ok ? [`"${q.w}" khớp ở vị trí ${num(q.at)}`, `"${q.w}" matches at position ${numE(q.at)}`] : over ? [`"${q.w}" dài quá phần còn lại`, `"${q.w}" is longer than what is left`] : [`"${q.w}" không khớp ở vị trí ${num(q.at)}`, `"${q.w}" does not match at position ${numE(q.at)}`], q.ok ? (np === n ? [`Vị trí thành <b>${num(np)}</b>, đúng cuối chuỗi: trả về <b>true</b>.`, `The position becomes <b>${numE(np)}</b>, the very end: return <b>true</b>.`] : [`Vị trí nhảy tới <b>${num(np)}</b>, chưa tới cuối. Xét từ sau.`, `The position jumps to <b>${numE(np)}</b>, not the end yet. Take the next word.`]) : over ? [`Chuỗi chỉ còn ${num(n - q.at)} chữ mà từ có ${num(q.w.length)}. Không được dùng nửa từ: <b>false</b>.`, `Only ${numE(n - q.at)} letter${es(n - q.at)} left but the word has ${numE(q.w.length)}. Half a word is not allowed: <b>false</b>.`] : [`Lệch ở chữ thứ ${num(q.k + 1)} của từ. Không được bỏ qua từ nào: <b>false</b>.`, `Letter ${numE(q.k + 1)} of the word differs. No word may be skipped: <b>false</b>.`], { k: i + 1, i, pos: q.ok ? np : q.at, p: 1, lines: !q.ok ? [1, 2, 3] : np === n ? [1, 2, 4, 5, 6] : i ? [1, 2, 4, 5] : [0, 1, 2, 4, 5] }); });
    if (!done) push(2, ["Hết từ", "No words left"], [`Vị trí mới tới ${num(pos)} trong ${num(n)}: <b>false</b>.`, `The position is only at ${numE(pos)} of ${numE(n)}: <b>false</b>.`], { ...fin, p: 1, lines: [7] });
    end([answer ? `<b>true</b>. ${why[0]}` : `<b>false</b>. ${why[0]}`, answer ? `<b>true</b>. ${why[1]}` : `<b>false</b>. ${why[1]}`], ["Mỗi chữ của chuỗi được so một lần: <b>O(độ dài chuỗi)</b>, bộ nhớ thêm O(1).", "Each letter of the string is compared once: <b>O(length of the string)</b>, with O(1) extra memory."], ["So một chuỗi với nhiều mảnh nối nhau? <b>Giữ một vị trí</b> rồi khớp từng mảnh tại chỗ, đừng ghép ra chuỗi mới.", "Comparing a string with pieces in a row? <b>Keep a position</b> and match each piece in place instead of building a new string."], { ...fin, p: 1 });
    return { answer, steps, s, Q, S, n, cols, answer };
  },

  draw(st, g, { s, Q, S, n, cols, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(40, (W - 12) / cols), x0 = W / 2 - cols * c / 2, X = (i) => x0 + (i + .5) * c, fs = Math.max(12, Math.min(18, c * .62)), top = y + 20, gap = c > 24 ? 4 : 2.5, low = top + 42, cov = (i) => S.findIndex((q, k) => k < Math.max(st.k, st.show || 0) && i >= q.at && i < q.at + q.w.length), tone = ["g0", "g3", "g4"];
    [...s].forEach((v, i) => { const k = cov(i), q = S[k]; g.box("s" + i, X(i), top, c - gap, 34, { t: v, size: fs, bold: true, r: 5, ...look(k < 0 ? "line" : st.done && answer ? "g2" : q.ok ? tone[k % 3] : i - q.at < q.k ? "g1" : i - q.at === q.k ? "red" : "line") }); });
    S.forEach((q, k) => { if (k < Math.max(st.k, st.show || 0)) [...q.w].forEach((v, j) => g.box("w" + k + "_" + j, X(q.at + j), low, c - gap, 30, { t: v, size: fs, bold: true, r: 5, ...look(q.ok ? (st.done && answer ? "g2#" : tone[k % 3] + "#") : j < q.k ? "g1#" : "red") })); });
    y = low + 20; if (st.p) { const px = x0 + st.pos * c; if (!st.k) y = top + 21; g.line("pp", px, y + 14, px, y - 1, { c: "g1", w: 3, arrow: true }); g.text("pt", Math.max(44, Math.min(W - 44, px)), y + 25, g.t(["vị trí ", "position "]) + st.pos, { size: 14, bold: true, c: "g1" }); } y = low + 58;
    note("l", ["danh sách từ", "list of words"], { size: 13.5 }); chips("q", Q, (v, i) => (st.all ? "red" : i < S.length && i < Math.max(st.k, st.show || 0) ? (S[i].ok ? (st.done && answer ? "g2" : tone[i % 3]) : "red") : "line") + (i === st.i ? "!" : ""), { min: 38, h: 32 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
