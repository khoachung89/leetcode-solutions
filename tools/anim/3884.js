const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3884, First Matching Character From Both Ends. Position i and its mirror n − 1 − i form one pair, so walking inwards over the first half, middle included, finds the smallest matching index. Viewers play, pause, step or scrub, switch language, change speed and try random words of 5 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["planets"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcacbd"] },
    ex1: { name: ["Không cặp nào khớp", "No pair matches"], input: ["abcdab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), a = arr(n, () => "abcdefgh"[r(0, 7)]); for (let i = 0; i < n >> 1; i++) if (Math.random() < .75 && a[i] === a[n - 1 - i]) a[i] = a[i] === "k" ? "m" : "k"; return [a.join("")];
  },
  code: [
    "n = len(s)",
    "for i in range((n + 1) // 2):",
    "    if s[i] == s[n - 1 - i]:",
    "        return i",
    "return -1",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...s], n = A.length, right = A.findIndex((c, i) => c === A[n - 1 - i]), half = (n + 1) >> 1, midOnly = n % 2 && right === n >> 1 && n > 1;
    let answer = -1;
    push(0, ["Chữ nào giống chữ đối xứng với nó?", "Which letter equals its mirror?"], [`Vị trí <b>i</b> ghép với vị trí <b>${n - 1} − i</b>. Tìm i nhỏ nhất mà hai chữ giống nhau, không có thì trả về −1.`, `Position <b>i</b> is paired with position <b>${n - 1} − i</b>. Find the smallest i whose two letters are equal, or return −1.`], { i: -1 });
    push(0, right < 0 ? ["Đáp án: −1", "The answer: −1"] : [`Đáp án: ${right}`, `The answer: ${right}`], right < 0 ? ["Mọi cặp đều khác nhau.", "Every pair is different."] : 2 * right === n - 1 ? [`Chữ <b>${A[right]}</b> đứng chính giữa, tức là ghép với chính nó.`, `The letter <b>${A[right]}</b> sits in the middle, so it is paired with itself.`] : [`Vị trí ${right} và ${n - 1 - right} đều là chữ <b>${A[right]}</b>.`, `Positions ${right} and ${n - 1 - right} both hold <b>${A[right]}</b>.`], { i: right, hit: right >= 0 });
    if (midOnly) push(1, ["Dừng khi hai đầu sắp gặp nhau?", "Stop just before the two ends meet?"], [`Nếu chỉ xét các cặp ở <b>hai vị trí khác nhau</b> thì ${n >> 1} cặp đều lệch và ta trả về <b>−1</b>. Sai: còn sót ô giữa.`, `Checking only pairs at <b>two different places</b>, ${n >> 1 === 1 ? "the 1 pair differs" : `all ${n >> 1} pairs differ`} and we return <b>−1</b>. Wrong: the middle cell was missed.`], { i: -1, trap: 1 });
    else push(1, ["So cả chuỗi từ đầu tới cuối?", "Compare along the whole string?"], [`Có ${n} vị trí nhưng chỉ có <b>${half} cặp</b>. Qua nửa sau là so <b>lại đúng các cặp cũ</b>.`, `There are ${n} positions but only <b>${half} pair${es(half)}</b>. The second half compares <b>the same pairs again</b>.`], { i: -1, trap: 2 });
    push(1, ["Nửa đầu là đủ, kể cả ô giữa", "The first half is enough, middle included"], n % 2 ? ["Đi từ hai đầu vào. Độ dài lẻ thì ô giữa <b>luôn khớp với chính nó</b>, nên đáp án không bao giờ là −1.", "Walk in from both ends. With an odd length the middle cell <b>always matches itself</b>, so the answer is never −1."] : ["Đi từ hai đầu vào giữa. Độ dài chẵn thì không có ô giữa, nên có thể không cặp nào khớp.", "Walk in from both ends. With an even length there is no middle cell, so it may be that no pair matches."], { i: -1, half });
    push(2, ["Đặt hai đầu vào chỗ", "Set up the two ends"], [`Xét i từ 0 tới ${half - 1}.`, `Let i run from 0 to ${half - 1}.`], { i: -1, half, lines: [0, 1] });
    for (let i = 0; i < half; i++) { const j = n - 1 - i, ok = A[i] === A[j]; push(2, i === j ? [`Ô giữa: ${A[i]} ghép với chính nó`, `The middle: ${A[i]} meets itself`] : ok ? [`${A[i]} = ${A[j]}: khớp`, `${A[i]} = ${A[j]}: a match`] : [`${A[i]} ≠ ${A[j]}: đi tiếp vào trong`, `${A[i]} ≠ ${A[j]}: move inwards`], ok ? [`Đi từ ngoài vào nên đây là vị trí nhỏ nhất: trả về <b>${i}</b>.`, `We came from the outside, so this is the smallest one: return <b>${i}</b>.`] : [`Vị trí ${i} và ${j} không khớp.`, `Positions ${i} and ${j} do not match.`], { i, hit: ok, from: i, lines: ok ? [2, 3] : [1, 2] }); if (ok) { answer = i; break; } }
    if (answer < 0) push(2, ["Hết nửa đầu, không cặp nào khớp", "First half done, no match"], ["Nửa sau chỉ là các cặp đó đọc ngược lại. Trả về <b>−1</b>.", "The second half is those pairs read backwards. Return <b>−1</b>."], { i: -1, from: half, lines: [4] });
    if (answer !== right) throw new Error("recorded run differs from the full scan");
    end(answer < 0 ? ["Không cặp nào khớp: <b>−1</b>.", "No pair matches: <b>−1</b>."] : [`Vị trí nhỏ nhất: <b>${answer}</b>.`, `The smallest index: <b>${answer}</b>.`], [`Nhiều nhất ${half} lần so: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.`, `At most ${half} comparison${es(half)}: <b>O(n)</b> time, <b>O(1)</b> memory.`], ["So hai đầu đối xứng thì dùng <b>hai con trỏ đi vào giữa</b>, và luôn tự hỏi: ô chính giữa có được tính không?", "Comparing mirrored ends calls for <b>two pointers walking inwards</b>. Always ask: does the middle cell count?"], { i: answer, hit: answer >= 0, from: answer < 0 ? half : answer });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 40;
    const j = n - 1 - st.i, mid = (n - 1) / 2, R = cells("a", A, (v, i) => { const d = Math.min(i, n - 1 - i); return st.i >= 0 && (i === st.i || i === j) ? (st.hit ? "g2#" : "g1!") : st.trap === 1 ? (i === mid ? "red!" : "soft") : st.trap === 2 ? (i > mid ? "red" : "g0") : st.half ? (i < st.half ? "g0" : "line") : d < st.from ? "soft-" : "g0"; }, { max: 48 }), top = R.y - R.h / 2 - 3;
    const arc = (k, a, b, c) => g.line(k, R.X(a), top, R.X(b), top, { bend: 10 + (b - a) * 3, c, w: 2.4 });
    if (st.i >= 0 && st.i < j) arc("c", st.i, j, st.hit ? "g2" : "g1");
    else if (st.i >= 0) g.text("me", R.X(st.i), top - 14, ["chính nó", "itself"], { size: 13.5, bold: true, c: "g2" });
    if (st.trap === 1) g.text("me", R.X(mid), top - 14, ["bị sót", "missed"], { size: 13.5, bold: true, c: "red" });
    if (st.trap === 2) g.text("me", R.X((n - 1 + Math.ceil((n + 1) / 2)) / 2), top - 14, ["so lại", "again"], { size: 13.5, bold: true, c: "red" });
    if (st.half) g.text("me", R.X((st.half - 1) / 2), top - 14, ["cần xét", "to check"], { size: 13.5, bold: true, c: "g0" });
    y += 4;
    if (st.i >= 0) note("q", `s[${st.i}] = ${A[st.i]}     ${st.hit ? "=" : "≠"}     s[${j}] = ${A[j]}`, { size: 15.5, bold: true, c: st.hit ? "g2" : "g1" }); else note("q", " ", { size: 15.5 });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
