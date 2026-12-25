const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2396, Strictly Palindromic Number. Write the number in every base and look for one that is not a palindrome. The very last base always fails: in base n − 2 the number is 1 and then 2, so the answer never depends on n. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 4 to 60.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9] },
    ex1: { name: ["Số nhỏ nhất được hỏi", "The smallest case"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(4, 60)];
  },
  code: [
    ["ở cơ số n − 2:   n = 1 × (n − 2) + 2,   viết là \"12\"", "in base n − 2:   n = 1 × (n − 2) + 2,   written \"12\""],
    ["\"12\" đọc ngược là \"21\"          (n = 4: cơ số 2 cho \"100\")", "\"12\" backwards is \"21\"          (n = 4: base 2 gives \"100\")"],
    ["trả về sai,   với mọi n", "return false,   for every n"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const wr = (v, b) => { const q = []; while (v) { q.unshift(v % b); v = Math.floor(v / b); } return q; }, pal = (q) => q.every((v, i) => v === q[q.length - 1 - i]), answer = false, L = n - 2, bs = []; if (L <= 9) for (let b = 2; b <= L; b++) bs.push(b); else bs.push(2, 3, 4, 5, L - 1, L); const R = bs.map((b) => ({ b, d: wr(n, b), ok: pal(wr(n, b)) })), gap = L > 9 ? 4 : -1, wd = Math.max(...R.map((q) => q.d.length)), sm = wd <= 9;
    push(0, [`Viết ${num(n)} ở mọi cơ số`, `Write ${numE(n)} in every base`], [`Từ cơ số 2 tới ${num(L)}. Số này có <b>đối xứng ở tất cả</b> các cơ số đó không?`, `From base 2 to ${numE(L)}. Is it a <b>palindrome in all</b> of them?`], { u: 0 });
    push(0, ["Không", "No"], ["Chỉ cần <b>một cơ số</b> không đối xứng là đủ để trả lời sai.", "<b>One base</b> that is not a palindrome is enough to say false."], { u: 0 });
    push(1, ["Thử từng cơ số?", "Try each base?"], ["Chạy được, nhưng hãy thử vài số nhỏ xem có <b>quy luật</b> gì không.", "It works, but try some small numbers first and look for a <b>pattern</b>."], { u: 0 });
    if (sm) R.forEach((q, i) => push(2, [`Cơ số ${num(q.b)}: ${q.ok ? "đối xứng" : "không đối xứng"}`, `Base ${numE(q.b)}: ${q.ok ? "a palindrome" : "not a palindrome"}`], q.b === L ? (n === 4 ? ["4 viết ở cơ số 2 là 100, đọc ngược là 001.", "4 in base 2 is 100; backwards it is 001."] : [`${num(n)} = 1 × ${num(L)} + 2, nên <b>luôn là 1 rồi 2</b>.`, `${numE(n)} = 1 × ${numE(L)} + 2, so it is <b>always 1, then 2</b>.`]) : q.ok ? ["Đọc xuôi hay ngược đều như nhau.", "It reads the same both ways."] : ["Đọc ngược thì khác.", "Backwards it differs."], { u: i + 1, lines: q.b === L ? [0, 1] : [] }));
    push(2, ["Cơ số cuối luôn làm hỏng", "The last base always breaks it"], n === 4 ? ["Từ n = 5 trở lên, cơ số n − 2 luôn cho <b>12</b>. Còn n = 4 thì vừa thử xong.", "From n = 5 on, base n − 2 always gives <b>12</b>. And n = 4 we have just checked."] : ["Với mọi n ≥ 5 thì n ở cơ số n − 2 là <b>12</b>. Riêng n = 4 cho 100, cũng không đối xứng.", "For every n ≥ 5, n in base n − 2 is <b>12</b>. And n = 4 gives 100, no palindrome either."], { u: R.length, last: true, lines: [0, 1, 2] });
    end(["Đáp án luôn là <b>sai</b>.", "The answer is always <b>false</b>."], ["Không cần tính gì: <b>O(1)</b>.", "Nothing to compute: <b>O(1)</b>."], ["Thử vài trường hợp nhỏ trước: có khi <b>câu trả lời không đổi</b>.", "Try small cases first: sometimes <b>the answer never changes</b>."], { u: R.length, last: true, lines: [2] });
    return { answer, steps, R, gap, wd, sm, n };
  },

  draw(st, g, { R, gap, wd, sm, n }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều chữ số để vẽ)", "(too many digits to draw)"]); else { const h = 29, cw = Math.min(34, (W - 116) / wd), tw = 74 + cw * wd + 36, x0 = Math.max(6, W / 2 - tw / 2), y0 = y + 16; R.forEach((q, i) => { const cy = y0 + (i + (gap >= 0 && i >= gap ? 0.55 : 0)) * h, on = i < st.u, cur = i === st.u - 1 && !st.last, lst = st.last && i === R.length - 1; g.text("b" + i, x0 + 32, cy, ["cơ số " + q.b, "base " + q.b], { size: 13, bold: cur || lst, c: cur || lst ? "ink" : "soft" }); if (!on) { g.text("w" + i, x0 + 84, cy, "?", { size: 14, c: "soft" }); return; } q.d.forEach((v, j) => g.box(`d${i}_${j}`, x0 + 74 + (j + 0.5) * cw, cy, cw - 3, h - 5, { t: String(v), size: 14, bold: true, r: 5, c: q.ok ? "g2" : v === q.d[q.d.length - 1 - j] ? "g0" : "red", fill: "tint", on: cur || lst, dim: st.last && !lst })); g.text("k" + i, x0 + 74 + wd * cw + 18, cy, q.ok ? "✓" : "✗", { size: 16, bold: true, c: q.ok ? "g2" : "red" }); }); if (gap >= 0) g.text("gp", x0 + 32, y0 + (gap - 0.2) * h, "…", { size: 14, c: "soft" }); y = y0 + (R.length + (gap >= 0 ? 0.55 : 0)) * h - 6; }
    if (st.done) ans(["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
