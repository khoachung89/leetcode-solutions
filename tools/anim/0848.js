const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 848, Shifting Letters. Ask not which letters a shift moves, but how far each letter moves in all: letter i is hit by shifts i, i+1, … to the end. Going from right to left that is one running sum, kept modulo 26. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["hxvucc", [4, 9, 20, 3, 7, 30]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc", [3, 5, 9]] },
    ex1: { name: ["Vòng qua z về a", "Past z back to a"], input: ["xyz", [0, 0, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]).join(""), arr(n, () => r(0, 30))];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với i từ cuối về đầu:", "for i from last to first:"],
    ["    tổng = (tổng + dịch[i]) mod 26", "    total = (total + shifts[i]) mod 26"],
    ["    chữ i tiến lên tổng bước,     quá z thì về a", "    move letter i by total steps,     past z back to a"],
    ["trả về chuỗi mới", "return the new string"],
  ],

  record([s, H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, mv = (c, k) => String.fromCharCode(97 + ((c.charCodeAt(0) - 97 + k) % 26)), T = Array(n), o = [...s]; let t = 0; for (let i = n - 1; i >= 0; i--) { t = (t + H[i]) % 26; T[i] = t; o[i] = mv(s[i], t); } const answer = o.join(""), sm = n <= 9 && H.every((v) => v < 1000), big = Math.max(...H), sh = (w) => (w.length > 12 ? w.slice(0, 11) + "…" : w), wk = (n * (n + 1)) / 2;
    push(0, ["Dịch chữ theo từng đoạn đầu", "Shift ever longer beginnings"], [`Số thứ i đẩy <b>mọi chữ từ đầu tới vị trí i</b> tiến lên từng ấy bước trong bảng chữ cái, quá z thì quay về a. Sau tất cả các lần dịch, <b>${sh(s)}</b> thành gì?`, `Shift number i moves <b>every letter from the start up to position i</b> forward that many steps, past z back to a. What does <b>${sh(s)}</b> become after all of them?`], { k: n, q: 0 });
    push(0, [`Thành ${sh(answer)}`, `It becomes ${sh(answer)}`], ["Mỗi thanh ngang là một lần dịch, phủ các chữ mà nó đẩy.", "Each bar is one shift and covers the letters it moves."], { k: 0, q: 0 });
    push(1, ["Làm từng lần dịch một?", "Do the shifts one by one?"], [`Lần thứ i phải sửa i + 1 chữ. Ở đây là ${num(wk)} lần sửa, còn 100.000 chữ thì tới <b>5 tỉ</b> lần.`, `Shift i edits i + 1 letters. That is ${numE(wk)} edit${es(wk)} here, and <b>5 billion</b> for 100,000 letters.`], { k: n, q: 0 });
    push(2, ["Hỏi từ phía chữ cái", "Ask from the letter's side"], ["Chữ i nằm dưới những thanh nào? Đúng các lần dịch <b>i, i + 1, … tới cuối</b>. Tổng của chúng là một <b>tổng dồn từ phải sang</b>. Đi 26 bước là về chỗ cũ, nên chỉ cần số dư cho 26.", "Which bars lie over letter i? Exactly shifts <b>i, i + 1, … to the last</b>. Their sum is a <b>running sum from the right</b>. 26 steps lead back, so the remainder by 26 is enough."], { k: n, q: 0, lines: [0] });
    if (sm) for (let i = n - 1; i >= 0; i--) { const p = i < n - 1 ? T[i + 1] : 0, w = s.charCodeAt(i) - 97 + T[i] >= 26, r = p + H[i]; push(2, [`${s[i]} tiến ${T[i]} bước thành ${o[i]}`, `${s[i]} moves ${T[i]} to ${o[i]}`], [`${i < n - 1 ? `Tổng trước là ${p}, thêm ${H[i]} được ${r}` : `Lần dịch cuối: ${H[i]}`}${r >= 26 ? `, còn dư <b>${T[i]}</b>` : ""}.${w ? " Qua z thì vòng về a." : ""}`, `${i < n - 1 ? `The sum was ${p}, plus ${H[i]} is ${r}` : `The last shift: ${H[i]}`}${r >= 26 ? `, remainder <b>${T[i]}</b>` : ""}.${w ? " It goes past z, back to a." : ""}`], { k: i, cur: i, q: 1, lines: [1, 2, 3] }); } else push(2, ["Cộng dồn từ phải sang", "Add up from the right"], [`${num(n)} chữ, số dịch lớn nhất là ${num(big)}.`, `${numE(n)} letters, the largest shift is ${numE(big)}.`], { k: n, q: 0, lines: [1, 2, 3] });
    end([`Kết quả: <b>${sh(answer)}</b>.`, `The result: <b>${sh(answer)}</b>.`], ["Mỗi chữ sửa đúng một lần: <b>O(n)</b>.", "Each letter is changed once: <b>O(n)</b>."], ["Nhiều thao tác lên từng đoạn: hỏi <b>mỗi phần tử chịu tổng cộng bao nhiêu</b>, rồi dùng tổng dồn.", "Many operations on ranges: ask <b>how much each item receives in total</b>, then use a running sum."], { k: 0, q: 0 });
    return { answer, steps, s: sm ? s : "", H: sm ? H : [], T, n, sm, sh: sh(answer), answer };
  },

  draw(st, g, { s, H, T, n, sm, sh, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 72, u = Math.min(38, (W - sw - 36) / n), x0 = sw + (W - sw - 36 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y1 = y + 18, b0 = y1 + 34, bh = 21; const lab = (k, cy, t) => g.text(k, x0 - 8, cy, t, { size: 13, c: "soft", a: "end" }); lab("l1", y1, ["chữ", "letters"]); [...s].forEach((c, i) => g.box("s" + i, X(i), y1, u - 4, 31, { t: c, size: 17, bold: true, r: 6, c: st.cur === i ? "g1" : "soft", fill: "tint", on: st.cur === i })); H.forEach((h, j) => { const cy = b0 + j * bh, hot = st.cur != null && j >= st.cur, x1 = X(0) - u / 2 + 3, x2 = X(j) + u / 2 - 3; g.box("b" + j, (x1 + x2) / 2, cy, x2 - x1, bh - 5, { r: 4, c: hot ? "g0" : "soft", fill: hot ? "tint" : "pane", dim: st.cur != null && !hot }); g.text("h" + j, x2 + 6, cy, "+" + h, { size: 12.5, bold: hot, a: j === n - 1 && u < 30 ? "start" : "start", c: hot ? "g0" : "soft" }); }); lab("l2", b0 + ((n - 1) * bh) / 2, ["lần dịch", "shifts"]); const y2 = b0 + n * bh + 12, y3 = y2 + 36; lab("l3", y2, ["tổng (26)", "sum (26)"]); lab("l4", y3, ["chữ mới", "new"]); for (let i = 0; i < n; i++) { const on = i >= st.k, c = st.cur === i; g.box("t" + i, X(i), y2, u - 4, 28, { t: on ? String(T[i]) : "", size: 14, bold: true, r: 6, c: c ? "g1" : on ? "g0" : "line", fill: on ? "tint" : "pane", on: c }); g.box("o" + i, X(i), y3, u - 4, 31, { t: on ? answer[i] : "", size: 17, bold: true, r: 6, c: c ? "g1" : on ? "g2" : "line", fill: on ? "tint" : "pane", on: c }); } y = y3 + 22; }
    if (st.done) ans(sh);
    g.text("floor", 0, y, "");
  },
};
