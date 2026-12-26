const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3794, Reverse String Prefix. Put one pointer at the start and one at the last letter of the prefix, swap them and move both inward until they meet. The rest of the string never moves. Viewers play, pause, step or scrub, switch language, change speed and try random words of 4 to 9 letters and a prefix length k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["planet", 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcd", 2] },
    ex1: { name: ["Chỉ một chữ, không đổi gì", "One letter, nothing changes"], input: ["hey", 1] },
    ex2: { name: ["Đảo cả chuỗi, có chữ ở giữa", "The whole string, odd length"], input: ["xyz", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(4, 9), () => "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]).join(""); return [s, r(2, s.length)];
  },
  code: [
    "chars = list(s)",
    "i, j = 0, k - 1",
    "while i < j:",
    "    chars[i], chars[j] = chars[j], chars[i]",
    "    i += 1",
    "    j -= 1",
    "return \"\".join(chars)",
  ],

  record([s, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, answer = [...s.slice(0, k)].reverse().join("") + s.slice(k), id = [...s].map((_, i) => i), half = Math.floor(k / 2), full = id.map((i) => (i < k ? k - 1 - i : i));
    push(0, [`Đảo ngược ${k} chữ đầu`, `Reverse the first ${k === 1 ? "letter" : `${k} letters`}`], [`Đoạn đầu <b>${s.slice(0, k)}</b> viết ngược lại. ${k < n ? `Phần còn lại <b>${s.slice(k)}</b> đứng yên.` : "Ở đây đó là cả chuỗi."}`, `The prefix <b>${s.slice(0, k)}</b> is written backwards. ${k < n ? `The rest, <b>${s.slice(k)}</b>, stays put.` : "Here it is the whole string."}`], { P: id });
    push(0, [`Kết quả: ${answer}`, `The result: ${answer}`], [k > 1 ? "Chữ ở vị trí i sang vị trí k − 1 − i." : "Một chữ đảo ngược vẫn là chính nó.", k > 1 ? "The letter at position i goes to position k − 1 − i." : "One letter reversed is itself."], { P: full, fin: 1 });
    push(1, k > 1 ? ["Đổi chỗ ở mọi vị trí? Quay về chỗ cũ!", "Swap at every position? Back to the start!"] : ["Chỉ một chữ: không có gì để đổi", "One letter: nothing to swap"], k > 1 ? [`Cho i chạy đủ từ 0 tới ${k - 1}, đổi với k − 1 − i: mỗi cặp bị đổi <b>hai lần</b>, ra lại <b>${s}</b>.`, `Let i run all the way from 0 to ${k - 1}, swapping with k − 1 − i: each pair is swapped <b>twice</b>, giving <b>${s}</b> again.`] : ["Vòng lặp phải biết <b>không làm gì</b> trong trường hợp này.", "The loop has to know to <b>do nothing</b> here."], { P: id, bad: k > 1 });
    push(1, ["Hai đầu đi vào, gặp nhau thì dừng", "Walk in from both ends, stop when they meet"], [`Mỗi lần đổi đặt đúng chỗ <b>hai chữ</b>, nên chỉ cần <b>${half}</b> lần đổi.`, `Each swap puts <b>two letters</b> in their final place, so <b>${half}</b> swap${es(half)} ${half === 1 ? "is" : "are"} enough.`], { P: id });
    const P = [...id]; let i = 0, j = k - 1;
    push(2, [`i = 0, j = ${j}`, `i = 0, j = ${j}`], [`i ở chữ đầu, j ở chữ cuối của đoạn, tức vị trí <b>k − 1</b>.`, `i is on the first letter, j on the last letter of the prefix, position <b>k − 1</b>.`], { P: [...P], i, j, d: 0, lines: [0, 1] });
    while (i < j) { const a = s[P[i]], b = s[P[j]]; [P[i], P[j]] = [P[j], P[i]]; push(2, [`Đổi ${a} và ${b}`, `Swap ${a} and ${b}`], [`Vị trí ${i} và ${j} đã <b>xong hẳn</b>. Tiếp theo i = ${i + 1}, j = ${j - 1}.`, `Positions ${i} and ${j} are <b>done for good</b>. Next, i = ${i + 1} and j = ${j - 1}.`], { P: [...P], i, j, sw: 1, d: i, lines: [2, 3, 4, 5] }); i++; j--; }
    push(2, i === j ? [`i = j = ${i}: dừng`, `i = j = ${i}: stop`] : [`i = ${i} đã vượt j = ${j}: dừng`, `i = ${i} has passed j = ${j}: stop`], i === j ? [`Chữ <b>${s[P[i]]}</b> ở chính giữa, không cần đổi với ai.`, `<b>${s[P[i]]}</b> is right in the middle and needs no partner.`] : ["Mọi cặp đã đổi đúng một lần.", "Every pair was swapped exactly once."], { P: [...P], d: k, fin: 1, lines: [2, 6] });
    if (P.map((q) => s[q]).join("") !== answer) throw new Error("swaps differ from slicing");
    end([`<b>${answer}</b>`, `<b>${answer}</b>`], [`${half} lần đổi chỗ, tức k ÷ 2: <b>O(k)</b>. Chép chuỗi sang mảng tốn <b>O(n)</b>.`, `${half} swap${es(half)}, that is k ÷ 2: <b>O(k)</b>. Copying the string to an array takes <b>O(n)</b>.`], ["Đảo một đoạn: <b>hai con trỏ đi vào giữa</b>, dừng khi i ≥ j. Cùng kiểu với bài 344 và 541.", "To reverse a stretch, move <b>two pointers inward</b> and stop when i ≥ j. Same idea as problems 344 and 541."], { P: [...P], fin: 1 });
    return { answer, steps, s, k, n };
  },

  draw(st, g, { s, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(56, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * p, top = 50, a = X(0) - p / 2 + 2, b = X(k - 1) + p / 2 - 2;
    g.text("br", Math.max(70, Math.min(W - 70, (a + b) / 2)), 13, g.t([`${k} chữ đầu`, `first ${k}`]), { size: 14, bold: true, c: "g0" });
    g.line("bl", a, 25, b, 25, { c: "g0", w: 2.5 });
    st.P.forEach((q, i) => { const inn = i < k, act = i === st.i || i === st.j, c = !inn ? "line" : st.bad ? "red" : st.fin || (st.sw && act) || (st.d !== undefined && (i < st.d || i > k - 1 - st.d)) ? "g2" : act ? "g1" : "g0"; g.box("c" + q, X(i), top + 6, p - 5, 44, { t: s[q], size: Math.min(22, p * .5), bold: true, r: 7, c, ink: "ink", fill: c === "line" ? "pane" : "tint", on: act }); });
    for (let i = 0; i < n; i++) g.text("n" + i, X(i), top + 40, i, { size: 12.5 });
    y = top + 54;
    if (st.i !== undefined) { if (st.i === st.j) g.text("ij", X(st.i), y + 8, "i, j", { size: 15, bold: true, c: "g1" }); else { g.text("pi", X(st.i), y + 8, "i", { size: 15, bold: true, c: "g1" }); g.text("pj", X(st.j), y + 8, "j", { size: 15, bold: true, c: "g1" }); } }
    y += 24;
    if (st.bad || st.fin || st.sw) note("lg", st.bad ? ["đổi hai lần nên như chưa đổi", "swapped twice, so unchanged"] : ["xanh ngọc: đã đúng chỗ", "teal: in its final place"], { size: 13, c: st.bad ? "red" : undefined });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
