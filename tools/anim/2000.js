const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2000, Reverse Prefix of Word. Find the first occurrence of the letter, then reverse everything up to it with two pointers that swap and move toward the middle. The rest of the word stays put. Viewers play, pause, step or scrub, switch language, change speed and try random words of 5 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["umbrella", "l"] },
    ex1: { name: ["Không có chữ cần tìm", "The letter is missing"], input: ["abcd", "z"] },
    ex2: { name: ["Ở ngay đầu từ", "Right at the start"], input: ["abca", "a"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), w = arr(n, () => "abcdenort"[r(0, 8)]).join(""); return [w, r(0, 5) ? w[r(1, n - 1)] : "z"];
  },
  code: [
    ["k = vị trí đầu tiên của ch trong word", "k = first position of ch in word"],
    ["nếu không có: trả về word", "if there is none: return word"],
    ["trái = 0,     phải = k", "left = 0,     right = k"],
    ["khi trái < phải:", "while left < right:"],
    ["    đổi chỗ word[trái], word[phải]", "    swap word[left], word[right]"],
    ["    trái += 1,     phải −= 1", "    left += 1,     right −= 1"],
    ["trả về word", "return word"],
  ],

  record([word, ch]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = word.length, k = word.indexOf(ch), O = [...word].map((_, i) => i), id = [...O], S = []; for (let l = 0, r = k; l < r; l++, r--) { [O[l], O[r]] = [O[r], O[l]]; S.push({ l, r, O: [...O] }); } const answer = O.map((i) => word[i]).join("");
    let plain = "", hit = false; for (const c of word) { plain = hit ? plain + c : c + plain; if (c === ch) hit = true; } if ((k < 0 ? word : plain) !== answer) throw new Error("recorded run differs from building by prepending");
    const last = word.lastIndexOf(ch), far = k < 0 ? "" : [...word.slice(0, last + 1)].reverse().join("") + word.slice(last + 1), none = { O: id, l: -1, r: -1, k: -1 };
    push(0, [`Đảo phần đầu, tới chữ "${ch}" đầu tiên`, `Reverse the front, up to the first "${ch}"`], [`Đảo ngược đoạn từ đầu tới <b>lần đầu</b> gặp "${ch}", kể cả chữ đó. Không có thì giữ nguyên từ.`, `Reverse the stretch from the start to the <b>first</b> "${ch}", including it. If there is none, keep the word as it is.`], none);
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], k < 0 ? [`Trong từ không có "${ch}", giữ nguyên.`, `There is no "${ch}" in the word, so it stays as it is.`] : [`Đoạn <b>${word.slice(0, k + 1)}</b> thành <b>${answer.slice(0, k + 1)}</b>${k + 1 < n ? `, phần <b>${word.slice(k + 1)}</b> giữ nguyên` : ""}.`, `The stretch <b>${word.slice(0, k + 1)}</b> becomes <b>${answer.slice(0, k + 1)}</b>${k + 1 < n ? `, and <b>${word.slice(k + 1)}</b> stays` : ""}.`], { ...none, O, k, show: 1 });
    push(1, ["Lấy nhầm lần xuất hiện cuối?", "What if the last occurrence is taken?"], last > k ? [`Chữ "${ch}" còn ở ô ${last}. Đảo tới đó thì ra <b>${far}</b>, ${far === answer ? "ở đây tình cờ vẫn trùng đáp án" : "sai"}.`, `There is another "${ch}" at index ${last}. Reversing up to it gives <b>${far}</b>, ${far === answer ? "which happens to match here" : "which is wrong"}.`] : ["Ở đây không nhầm được, nhưng khi chữ đó lặp lại thì chỉ <b>lần đầu tiên</b> mới tính.", "No mix-up is possible here, but when the letter repeats, only the <b>first</b> occurrence counts."], { ...none, far: last > k ? last : -1 });
    push(1, ["Tìm điểm cắt, rồi đổi chỗ từ hai đầu", "Find the cut, then swap from both ends"], ["Hai con trỏ đứng ở hai đầu đoạn, đổi chỗ hai chữ rồi <b>cùng tiến vào giữa</b>. Không cần từ phụ nào.", "Two pointers stand at the ends of the stretch, swap their letters and <b>move toward the middle</b>. No extra word is needed."], none);
    if (k !== 0) push(2, k < 0 ? [`Tìm hết từ: không có "${ch}"`, `Search the whole word: no "${ch}"`] : [k === 1 ? "Ô 0 chưa phải" : `Ô 0 đến ${k - 1}: chưa gặp "${ch}"`, k === 1 ? "Index 0 is not it" : `Indices 0 to ${k - 1}: no "${ch}" yet`], k < 0 ? ["Không có điểm cắt, trả về nguyên từ.", "There is no cut, so return the word unchanged."] : ["Tìm từ trái sang để chắc chắn gặp lần đầu tiên.", "Search from the left to be sure of meeting the first one."], { ...none, scan: k < 0 ? n : k, lines: k < 0 ? [0, 1] : [0] });
    if (k >= 0) push(2, [`Gặp "${ch}" ở ô ${k}`, `"${ch}" found at index ${k}`], k ? [`Cần đảo đoạn từ ô 0 đến ô ${k}. Phần sau không đụng tới.`, `The stretch from index 0 to ${k} must be reversed. The rest is left alone.`] : ["Đoạn cần đảo chỉ có <b>một chữ</b>: không phải đổi gì.", "The stretch is only <b>one letter</b> long: nothing to swap."], { ...none, k, found: 1, lines: [0, 2] });
    S.forEach((q, i) => push(2, [`Đổi chỗ "${word[q.O[q.r]]}" và "${word[q.O[q.l]]}"`, `Swap "${word[q.O[q.r]]}" and "${word[q.O[q.l]]}"`], [`Ô ${q.l} và ô ${q.r}. ${i < S.length - 1 ? "Hai con trỏ tiến vào trong." : q.r - q.l === 2 ? "Chữ ở giữa đứng yên, đảo xong." : "Hai con trỏ gặp nhau, đảo xong."}`, `Indices ${q.l} and ${q.r}. ${i < S.length - 1 ? "Both pointers move inward." : q.r - q.l === 2 ? "The middle letter stays, and the reversal is done." : "The pointers meet, and the reversal is done."}`], { O: q.O, l: q.l, r: q.r, k, fix: q.l, lines: [3, 4, 5] }));
    end([`Kết quả: <b>${answer}</b>.`, `The result: <b>${answer}</b>.`], ["Tìm một lượt, đảo nửa lượt: <b>O(n)</b> thời gian.", "One pass to search, half a pass to reverse: <b>O(n)</b> time."], ["Đảo một đoạn tại chỗ: <b>hai con trỏ từ hai đầu</b>, đổi chỗ rồi tiến vào giữa. Họ hàng: 344, 541.", "To reverse a stretch in place: <b>two pointers from both ends</b>, swap and move inward. Relatives: 344, 541."], { O, l: -1, r: -1, k, show: 1, lines: [k < 0 ? 1 : 6] });
    return { answer, steps, word, n };
  },

  draw(st, g, { word, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, yy = y + 26, now = st.l >= 0;
    st.O.forEach((i, p) => { const inn = p <= st.k, done = st.show || (now && (p < st.l || p > st.r)) || false; g.box("c" + i, X(p), yy, c - 5, 38, { t: word[i], size: 19, bold: true, r: 7, ...look(p === st.l || p === st.r ? "g1#" : st.far >= 0 && p === st.far ? "red#" : st.scan ? (p < st.scan ? "soft" : "g0") : st.found && p === st.k ? "g2#" : st.k < 0 ? "g0" : !inn ? "soft" : done ? "g2" : "g0") }); });
    for (let p = 0; p < n; p++) g.text("i" + p, X(p), yy + 31, String(p), { size: 12.5 }); y = yy + 46;
    if (st.k >= 0) { const a = X(0) - c / 2 + 3, b = X(st.k) + c / 2 - 3; g.line("br", a, y + 2, b, y + 2, { c: "g2", w: 3 }); g.text("bt", Math.max(44, (a + b) / 2), y + 16, st.show ? ["đoạn đã đảo", "reversed"] : ["đoạn cần đảo", "to reverse"], { size: 13.5, bold: true, c: "g2" }); if (st.k < n - 1 && (n - 1 - st.k) * c > 70) g.text("bs", (X(st.k + 1) + X(n - 1)) / 2, y + 16, ["giữ nguyên", "stays"], { size: 13.5 }); y += 30; }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
