const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2062, Count Vowel Substrings of a String. Fix the last letter of the substring. The start must come after the latest consonant and no later than the oldest of the five latest vowel positions, so the number of good starts is one subtraction. Viewers play, pause, step or scrub, switch language, change speed and try random words of 6 to 11 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cuaieuouac"] },
    ex1: { name: ["Phụ âm chen giữa", "A consonant in between"], input: ["aeioxuaeio"] },
    ex2: { name: ["Vừa đủ năm nguyên âm", "Exactly the five vowels"], input: ["aeiou"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const w = "aeiou".split("").sort(() => Math.random() - .5), m = r(1, 5); for (let i = 0; i < m; i++) w.splice(r(0, w.length), 0, "aeiouaeiou"[r(0, 9)]); if (r(0, 2)) w.splice(r(0, w.length), 0, "bcdt"[r(0, 3)]); return [w.join("")];
  },
  code: [
    ["gần nhất[a, e, i, o, u] = −1,     phụ âm = −1,     tổng = 0", "latest[a, e, i, o, u] = −1,     consonant = −1,     total = 0"],
    ["với i, chữ trong word:", "for i, letter in word:"],
    ["    nếu chữ là nguyên âm:", "    if letter is a vowel:"],
    ["        gần nhất[chữ] = i", "        latest[letter] = i"],
    ["        tổng += max(0, min(gần nhất) − phụ âm)", "        total += max(0, min(latest) − consonant)"],
    ["    không thì phụ âm = i", "    else consonant = i"],
    ["trả về tổng", "return total"],
  ],

  record([word]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = word.length, V = "aeiou", last = [-1, -1, -1, -1, -1], S = []; let lc = -1, answer = 0, first = null;
    for (let i = 0; i < n; i++) { const v = V.indexOf(word[i]); let add = 0; if (v >= 0) { last[v] = i; add = Math.max(0, Math.min(...last) - lc); answer += add; if (add && !first) first = [Math.min(...last), i]; } else lc = i; S.push({ i, v, lc, last: [...last], add, total: answer, lo: Math.min(...last) }); }
    let plain = 0; for (let a = 0; a < n; a++) for (let b = a; b < n; b++) { const p = word.slice(a, b + 1); if (/^[aeiou]+$/.test(p) && new Set(p).size === 5) plain++; }
    if (plain !== answer) throw new Error("recorded run differs from brute force");
    const all = n * (n + 1) / 2, none = { i: -1, lc: -1, last: [-1, -1, -1, -1, -1], total: 0 };
    push(0, ["Chuỗi con toàn nguyên âm, đủ cả năm", "Substrings of vowels only, with all five"], ["Đếm các đoạn liền nhau chỉ gồm nguyên âm và có <b>đủ</b> a, e, i, o, u.", "Count the contiguous stretches made only of vowels that contain <b>all</b> of a, e, i, o, u."], none);
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], first ? [`Một đoạn như vậy: <b>${word.slice(first[0], first[1] + 1)}</b>, từ ô ${first[0]} đến ô ${first[1]}.`, `One of them: <b>${word.slice(first[0], first[1] + 1)}</b>, from index ${first[0]} to ${first[1]}.`] : ["Không đoạn nào có đủ cả năm mà không vướng phụ âm.", "No stretch has all five without running into a consonant."], { ...none, show: first });
    push(1, [`Thử hết ${all} chuỗi con?`, `Try all ${all} substrings?`], [`Từ ${n} chữ có <b>${all}</b> chuỗi con, chỉ ${answer} cái được tính. Từ dài gấp đôi thì phải thử gấp khoảng bốn.`, `${n} letters give <b>${all}</b> substrings, and only ${answer} of them count${answer === 1 ? "s" : ""}. Twice the letters, about four times the work.`], none);
    push(1, ["Cố định chỗ kết thúc, đếm chỗ bắt đầu", "Fix the end, count the starts"], ["Chỗ bắt đầu phải nằm <b>sau</b> phụ âm gần nhất, và <b>không vượt quá</b> vị trí gần nhất của bất kỳ nguyên âm nào.", "A start must lie <b>after</b> the latest consonant and <b>not beyond</b> the latest position of any vowel."], none);
    push(2, ["Chưa đọc chữ nào", "Nothing read yet"], ["Vị trí gần nhất của cả năm nguyên âm và của phụ âm đều là −1.", "The latest position of each vowel, and of a consonant, is −1."], { ...none, g: 1, lines: [0] });
    for (const q of S) { const c = word[q.i], miss = V.split("").filter((_, j) => q.last[j] < 0).join(", ");
    if (q.v < 0) push(2, [`"${c}" là phụ âm: chặn lại`, `"${c}" is a consonant: a wall`], [`Mọi đoạn về sau phải bắt đầu <b>sau ô ${q.i}</b>.`, `From now on every stretch must start <b>after index ${q.i}</b>.`], { ...q, g: 1, lines: [1, 5] });
    else push(2, q.add ? [`Kết thúc ở ô ${q.i}: thêm ${q.add}`, `End at index ${q.i}: add ${q.add}`] : [`Kết thúc ở ô ${q.i}: chưa có đoạn nào`, `End at index ${q.i}: nothing yet`], q.add ? [`Nhỏ nhất trong bảng là ${q.lo}, phụ âm ở ${q.lc < 0 ? "−1" : q.lc}: ${q.lo} − ${q.lc < 0 ? "(−1)" : q.lc} = <b>${q.add}</b> chỗ bắt đầu.`, `The smallest in the table is ${q.lo}, the consonant is at ${q.lc < 0 ? "−1" : q.lc}: ${q.lo} − ${q.lc < 0 ? "(−1)" : q.lc} = <b>${q.add}</b> start${es(q.add)}.`] : miss ? [`Ghi "${c}" ở ô ${q.i}. Còn chưa gặp: <b>${miss}</b>.`, `Note "${c}" at index ${q.i}. Not seen yet: <b>${miss}</b>.`] : [`"${V[q.last.indexOf(q.lo)]}" gần nhất ở ô ${q.lo}, nằm <b>trước</b> phụ âm ở ô ${q.lc}.`, `The latest "${V[q.last.indexOf(q.lo)]}" is at index ${q.lo}, <b>before</b> the consonant at ${q.lc}.`], { ...q, g: 1, lines: [1, 2, 3, 4] }); }
    const z = S.at(-1); end([`Có <b>${answer}</b> chuỗi con.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> substring${es(answer)}.`], ["Một lượt đọc, mỗi chữ nhìn năm vị trí: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One pass, five positions looked at per letter: <b>O(n)</b> time, O(1) memory."], ["Đếm chuỗi con: thử <b>cố định đầu phải</b> rồi đếm số đầu trái hợp lệ bằng các vị trí gần nhất.", "Counting substrings: try <b>fixing the right end</b> and counting the valid left ends from the latest positions."], { i: -1, lc: z.lc, last: z.last, total: answer, g: 1, lines: [6] });
    return { answer, steps, L: word.split("") };
  },

  draw(st, g, { L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const now = st.i >= 0, ok = (i) => now && st.add && i > st.lc && i <= st.lo, vw = (v) => "aeiou".includes(v);
    cells("a", L, (v, i) => (st.show ? (i >= st.show[0] && i <= st.show[1] ? "g2#" : "soft-") : i === st.i ? (vw(v) ? "g1#" : "red#") : ok(i) ? "g2#" : now && i <= st.lc ? (i === st.lc ? "red" : "soft-") : st.g && now && i > st.i ? "line" : vw(v) ? "g0" : "red"), { max: 46, h: 36 });
    if (st.g) { y += 4; note("h", ["vị trí gần nhất của từng nguyên âm", "latest position of each vowel"], { size: 13 }); table("t", [st.last.map((v) => (v < 0 ? "−1" : String(v)))], (v, i, j) => (now && st.add && st.last[j] === st.lo ? "g2!" : now && j === st.v ? "g1" : v === "−1" ? "soft" : "g0"), { top: ["a", "e", "i", "o", "u"], max: 48 });
    y += 4; note("c", [`phụ âm gần nhất: ${st.lc < 0 ? "−1" : st.lc}`, `latest consonant: ${st.lc < 0 ? "−1" : st.lc}`], { size: 14, bold: true, c: "red" }); if (!st.done) note("s", [`tổng: ${st.total}`, `total: ${st.total}`], { size: 16, bold: true, c: "g2" }); }
    if (now && st.add) note("k", ["ô xanh ngọc: chỗ bắt đầu hợp lệ", "teal cells: valid starts"], { size: 13 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
