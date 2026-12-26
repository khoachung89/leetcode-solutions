const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3120, Count the Number of Special Characters I. Put every character into a set, then ask for each letter whether both its lowercase and its uppercase form are in it. Repeats do not matter. Viewers play, pause, step or scrub, switch language, change speed and try random words of 4 to 8 letters in mixed case.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aBabAcD"] },
    ex1: { name: ["Không chữ nào đủ hai dạng", "No letter in both forms"], input: ["abcD"] },
    ex2: { name: ["Cùng một chữ lặp lại", "The same letter again and again"], input: ["ZzZZ"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = "abcdehkmnt".slice(r(0, 5)).slice(0, r(2, 5)); return [arr(r(4, 8), () => { const c = L[r(0, L.length - 1)]; return r(0, 1) ? c : c.toUpperCase(); }).join("")];
  },
  code: [
    "def numberOfSpecialChars(self, word):",
    "    seen = set(word)",
    "    count = 0",
    "    for c in \"abcdefghijklmnopqrstuvwxyz\":",
    "        if c in seen and c.upper() in seen:",
    "            count += 1",
    "    return count",
  ],

  record([w]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...new Set(w.toLowerCase())].sort(), S = new Set(w), ok = L.filter((c) => S.has(c) && S.has(c.toUpperCase())), answer = ok.length;
    let plain = 0; for (let k = 97; k < 123; k++) { let a = 0, b = 0; for (let i = 0; i < w.length; i++) { if (w.charCodeAt(i) === k) a++; if (w.charCodeAt(i) === k - 32) b++; } if (a && b) plain++; }
    if (plain !== answer) throw new Error("recorded run differs from counting each letter");
    const naive = [...w].filter((c) => c === c.toLowerCase() && S.has(c.toUpperCase())).length;
    push(0, ["Chữ có cả dạng thường lẫn dạng hoa", "Letters in both lowercase and uppercase"], ["Một chữ cái là <b>đặc biệt</b> nếu từ này có cả dạng thường và dạng hoa của nó, ở chỗ nào cũng được. Có bao nhiêu chữ như vậy?", "A letter is <b>special</b> if the word has both its lowercase and its uppercase form, anywhere. How many are there?"], {});
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer ? [`Đủ hai dạng: ${ok.map((c) => `<b>${c}</b> và <b>${c.toUpperCase()}</b>`).join("; ")}.`, `Both forms present: ${ok.map((c) => `<b>${c}</b> and <b>${c.toUpperCase()}</b>`).join("; ")}.`] : ["Chữ nào cũng chỉ có <b>một</b> dạng.", "Every letter comes in only <b>one</b> form."], { mark: true });
    push(1, ["Đếm từng ký tự thì đếm lặp", "Counting characters counts repeats"], naive !== answer ? [`Cứ gặp chữ thường có bạn viết hoa là cộng 1 thì ra <b>${naive}</b>, không phải ${answer}: chữ lặp lại bị tính nhiều lần.`, `Adding 1 for each lowercase character with an uppercase partner gives <b>${naive}</b>, not ${answer}: repeated letters count more than once.`] : [`Cứ gặp chữ thường có bạn viết hoa là cộng 1: ở đây tình cờ ra đúng ${answer}. Với <b>aaA</b> sẽ ra 2, trong khi đáp án là 1.`, `Adding 1 for each lowercase character with an uppercase partner happens to give ${answer} here. For <b>aaA</b> it gives 2, but the answer is 1.`], { naive: true });
    push(1, ["Chỉ cần biết có hay không", "Only presence matters"], ["Số lần và vị trí không quan trọng: đó là việc của một <b>tập hợp</b>. Bỏ mọi ký tự vào tập, rồi hỏi <b>từng chữ cái</b> đúng một lần.", "How often and where do not matter: that calls for a <b>set</b>. Put every character in, then ask about <b>each letter</b> exactly once."], {});
    push(2, ["Tập hợp đang rỗng", "The set starts empty"], ["Mỗi cột là một chữ cái, hàng trên dạng thường, hàng dưới dạng hoa.", "One column per letter, lowercase on top, uppercase below."], { set: [], lines: [1] });
    const got = new Set();
    [...w].forEach((c, i) => { const old = got.has(c); got.add(c); push(2, old ? [`${c} đã có trong tập`, `${c} is already in the set`] : [`Bỏ ${c} vào tập`, `Put ${c} into the set`], old ? ["Thêm lần nữa <b>không đổi gì</b>.", "Adding it again <b>changes nothing</b>."] : [`Tập có ${got.size} ký tự.`, `The set holds ${got.size} character${es(got.size)}.`], { set: [...got], i, lines: [1] }); });
    let cnt = 0;
    L.forEach((c, j) => { const C = c.toUpperCase(), a = S.has(c), b = S.has(C), y2 = a && b; if (y2) cnt++; push(2, y2 ? [`${c} và ${C}: có cả hai`, `${c} and ${C}: both are there`] : [`${c} và ${C}: thiếu ${a ? C : c}`, `${c} and ${C}: ${a ? C : c} is missing`], y2 ? [`Thêm một chữ đặc biệt: <b>${cnt}</b>.`, `One more special letter: <b>${cnt}</b>.`] : [`Không tính. Vẫn là <b>${cnt}</b>.`, `It does not count. Still <b>${cnt}</b>.`], { set: [...got], j, cnt, lines: y2 ? [3, 4, 5] : [3, 4] }); });
    end([`Có <b>${answer}</b> chữ đặc biệt.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> special letter${es(answer)}.`], ["Một lượt qua từ, rồi 26 lần hỏi: <b>O(n)</b>. Tập có nhiều nhất 52 ký tự.", "One pass over the word, then 26 questions: <b>O(n)</b>. The set holds at most 52 characters."], ["Đề chỉ hỏi <b>có xuất hiện hay không</b>? Dùng tập hợp, rồi duyệt theo <b>thứ cần đếm</b>, đừng duyệt theo ký tự.", "Does the task only ask <b>whether something appears</b>? Use a set, then loop over <b>what you are counting</b>, not over the characters."], { set: [...got], j: L.length, cnt, lines: [6] });
    return { answer, steps, w, L, ok };
  },

  draw(st, g, { w, L, ok, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const up = (c) => c.toUpperCase(), isOk = (c) => ok.includes(c.toLowerCase());
    cells("w", [...w], (v, i) => (i === st.i ? "g1#" : st.mark && isOk(v) ? "g2#" : st.naive && v !== up(v) && isOk(v) ? "red" : st.i === undefined || i < st.i ? "g0" : "line"), { max: 50 });
    if (st.set) {
      y += 6;
      const n = L.length, c = Math.min(50, (W - 80) / n), x = W / 2 + 28, o = { max: 50, w: W - 80, x, idx: false }, edge = x - n * c / 2 - 8;
      const f = (v, j) => { const inn = st.set.includes(v), done = st.j !== undefined && j < st.j; return j === st.j ? (inn ? (isOk(v) ? "g2#" : "g1") : "red~") : done ? (isOk(v) ? "g2#" : inn ? "soft" : "line~") : inn ? "g3" : "line~"; };
      const t = (v) => (st.set.includes(v) ? v : "");
      const A = cells("lo", L.map(t), (v, j) => f(L[j], j), o), B = cells("up", L.map((c) => t(up(c))), (v, j) => f(up(L[j]), j), o);
      g.text("tl", edge, A.y, g.t(["thường", "lower"]), { size: 13, a: "end" });
      g.text("tu", edge, B.y, g.t(["hoa", "upper"]), { size: 13, a: "end" });
      y += 2;
      if (!st.done) note("cn", st.cnt === undefined ? " " : [`đặc biệt: ${st.cnt}`, `special: ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
