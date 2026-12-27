const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2828, Check if a String Is an Acronym of Words. Two strings are equal only when their lengths match and every letter matches in place, so compare the lengths first, then each letter of s with the first letter of its word. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["red", "orange", "yellow", "green", "blue"], "roybg"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["alice", "bob", "charlie"], "abc"] },
    ex1: { name: ["Nhiều từ hơn chữ cái", "More words than letters"], input: [["an", "apple"], "a"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const V = ["cat", "dog", "apple", "bird", "tree", "moon", "ice", "sun", "rain", "egg", "boat"], w = arr(r(3, 5), () => V[r(0, V.length - 1)]), s = w.map((x) => x[0]), t = r(0, 3); if (t === 0) s.pop(); if (t === 1) s[r(0, s.length - 1)] = "abcst"[r(0, 4)]; return [w, s.join("")];
  },
  code: [
    "if len(words) != len(s):",
    "    return False",
    "for w, c in zip(words, s):",
    "    if w[0] != c:",
    "        return False",
    "return True",
  ],

  record([A, s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = s.length, brute = A.map((w) => w[0]).join(""), good = brute === s, srt = (t) => [...t].sort().join(""), bag = srt(brute) === srt(s), part = [...s].slice(0, n).every((c, i) => c === A[i][0]);
    push(0, ["Ghép các chữ đầu có ra chuỗi s không?", "Do the first letters spell s?"], [`Lấy chữ cái đầu của từng từ, <b>đúng thứ tự</b>, rồi so với <b>${s}</b>.`, `Take the first letter of each word, <b>in order</b>, and compare with <b>${s}</b>.`], { i: -1 });
    push(0, good ? ["Đáp án: có", "The answer: yes"] : ["Đáp án: không", "The answer: no"], good ? [`Các chữ đầu ghép lại đúng là <b>${brute}</b>.`, `The first letters spell exactly <b>${brute}</b>.`] : [`Các chữ đầu ghép lại là <b>${brute}</b>, khác ${s}.`, `The first letters spell <b>${brute}</b>, not ${s}.`], { i: -1, v: 1 });
    push(1, n !== m ? ["So từng chữ cho tới khi hết chuỗi ngắn?", "Compare until the shorter one runs out?"] : ["Có đủ các chữ cái là được?", "Is having the right letters enough?"], n !== m ? [part ? "Phần so được đều khớp, nên dễ tưởng là đúng. Nhưng còn <b>phần thừa chưa so</b>." : "Nếu phần so được đều khớp thì dễ tưởng là đúng, trong khi còn <b>phần thừa chưa so</b>.", part ? "Everything compared matches, so it looks right. But a <b>leftover was never compared</b>." : "If everything compared matched, it would look right, while a <b>leftover was never compared</b>."] : bag && !good ? [`${brute} và ${s} có đúng những chữ như nhau nhưng <b>khác thứ tự</b>, nên không phải.`, `${brute} and ${s} hold exactly the same letters but in a <b>different order</b>, so the answer is no.`] : ["Chưa đủ: abc và acb có cùng các chữ mà <b>khác thứ tự</b>. Phải so đúng từng chỗ.", "Not enough: abc and acb hold the same letters in a <b>different order</b>. Each place must match."], { i: -1 });
    push(1, ["So độ dài trước, rồi so từng chỗ", "Compare lengths first, then each place"], ["Từ thứ i chỉ đóng góp <b>một chữ</b> ở chỗ thứ i. Không cần ghép chuỗi mới, và gặp chỗ khác là dừng ngay.", "Word i gives just <b>one letter</b>, at place i. No new string is needed, and we stop at the first difference."], { i: -1 });
    let answer = true; if (n !== m) { answer = false; push(2, [`${n} từ nhưng ${m} chữ cái: khác nhau`, `${n} word${es(n)} but ${m} letter${es(m)}: not equal`], ["Độ dài khác nhau thì không thể bằng nhau. Trả về <b>False</b> ngay.", "Different lengths can never be equal. Return <b>False</b> right away."], { i: -1, len: 1, lines: [0, 1] }); } else { push(2, [`${n} từ và ${m} chữ cái: bằng nhau`, `${n} word${es(n)} and ${m} letter${es(m)}: equal`], ["Giờ so từng cặp.", "Now compare pair by pair."], { i: -1, len: 1, lines: [0] }); for (let i = 0; i < n; i++) { const ok = A[i][0] === s[i]; push(2, ok ? [`${A[i]} bắt đầu bằng ${s[i]}: khớp`, `${A[i]} starts with ${s[i]}: a match`] : [`${A[i]} bắt đầu bằng ${A[i][0]}, không phải ${s[i]}`, `${A[i]} starts with ${A[i][0]}, not ${s[i]}`], ok ? [i === n - 1 ? "Đã hết, mọi chỗ đều khớp." : "Xem từ tiếp theo.", i === n - 1 ? "That was the last one: every place matches." : "On to the next word."] : [i === n - 1 ? "Một chỗ khác là đủ. Trả về <b>False</b>." : "Một chỗ khác là đủ. Trả về <b>False</b>, khỏi xem tiếp.", i === n - 1 ? "One difference is enough. Return <b>False</b>." : "One difference is enough. Return <b>False</b> without looking further."], { i, k: ok, lines: ok ? [2, 3] : [2, 3, 4] }); if (!ok) { answer = false; break; } } }
    if (answer !== good) throw new Error("recorded run differs from joining the first letters");
    end(answer ? [`<b>True</b>: ${brute} = ${s}.`, `<b>True</b>: ${brute} = ${s}.`] : [`<b>False</b>: ${brute} ≠ ${s}.`, `<b>False</b>: ${brute} ≠ ${s}.`], ["Mỗi từ chỉ xem một chữ: <b>O(số từ)</b>, O(1) bộ nhớ.", "One letter per word: <b>O(number of words)</b> time, O(1) memory."], ["So hai dãy? <b>Kiểm tra độ dài trước</b>: vừa thoát sớm, vừa khỏi lỗi vượt quá chỉ số.", "Comparing two sequences? <b>Check the lengths first</b>: you leave early and never run past the end."], { i: -1, v: 1, lines: [answer ? 5 : n !== m ? 1 : 4] });
    return { answer, steps, A, s, n, m };
  },

  draw(st, g, { A, s, n, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const N = Math.max(n, m), h = 38, c = 25, long = Math.max(...A.map((w) => w.length)), tot = long * c + 90, x0 = Math.max(6, W / 2 - tot / 2), xs = Math.min(W - 24, x0 + long * c + 68);
    g.text("h1", x0, y + 12, st.len ? [`từ (${n})`, `words (${n})`] : ["các từ", "words"], { size: 14, bold: true, a: "start", c: st.len ? (n === m ? "g2" : "red") : "ink" }); g.text("h2", xs, y + 12, st.len ? `s (${m})` : "s", { size: 14, bold: true, c: st.len ? (n === m ? "g2" : "red") : "ink" }); y += 26;
    for (let i = 0; i < N; i++) { const yy = y + h / 2 + i * h, now = i === st.i, both = i < n && i < m, eq = both && A[i][0] === s[i], sh = st.v || i < st.i || now, col = sh ? (eq ? "g2" : "red") : "g0", ft = now || st.v ? "#" : "", dim = !st.v && st.i >= 0 && i > st.i;
    if (i < n) [...A[i]].forEach((d, j) => g.box("w" + i + "_" + j, x0 + c / 2 + j * c, yy, c - 2, 29, { t: d, size: 16, bold: true, r: 5, ...look(j ? "line" : col + ft), dim: j > 0 || dim, ink: j ? "ink" : look(col + ft).ink }));
    if (i < m) g.box("s" + i, xs, yy, 31, 31, { t: s[i], size: 17, bold: true, r: 7, ...look(col + ft), dim }); else g.box("s" + i, xs, yy, 31, 31, { t: "", r: 7, ...look(st.len || st.v ? "red~" : "line~") });
    if ((now || (st.v && both))) g.text("q" + i, xs - 32, yy, eq ? "=" : "≠", { size: 19, bold: true, c: eq ? "g2" : "red" }); }
    y += N * h + 8; if (st.done) ans(answer ? "True" : "False");
    g.text("floor", 0, y, "");
  },
};
