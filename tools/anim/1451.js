const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1451, Rearrange Words in a Sentence. Lowercase everything, sort the words by length with a stable sort so that equal lengths keep their order, then capitalize the first letter of the result. Viewers play, pause, step or scrub, switch language, change speed and try random short sentences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["We all saw a red fox run"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["Leetcode is cool"] },
    ex1: { name: ["Đã đúng thứ tự", "Already in order"], input: ["Same size word"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = arr(r(1, 7), () => arr(r(1, 6), () => "abcdeinorst"[r(0, 10)]).join("")); w[0] = w[0][0].toUpperCase() + w[0].slice(1); return [w.join(" ")];
  },
  code: [
    ["đổi cả câu thành chữ thường", "turn the whole sentence into lowercase"],
    ["tách thành các từ", "split it into words"],
    ["sắp xếp theo độ dài,     từ dài bằng nhau giữ nguyên thứ tự     (sắp xếp ổn định)", "sort by length,     words of equal length keep their order     (a stable sort)"],
    ["ghép lại bằng dấu cách,     viết hoa chữ đầu tiên", "join with spaces,     capitalize the first letter"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const W0 = s.split(" "), w = s.toLowerCase().split(" "), n = w.length, o = w.map((_, i) => i).sort((a, b) => w[a].length - w[b].length || a - b), j = o.map((i) => w[i]).join(" "), answer = j[0].toUpperCase() + j.slice(1), sm = n <= 8 && w.every((x) => x.length <= 12), id = w.map((_, i) => i), Ls = [...new Set(w.map((x) => x.length))].sort((a, b) => a - b), T = []; if (sm) { let pl = []; Ls.forEach((L) => { const gp = id.filter((i) => w[i].length === L); pl = [...pl, ...gp]; T.push({ L, gp, o: [...pl, ...id.filter((i) => !pl.includes(i))], k: pl.length }); }); }
    const sel = [...id]; if (sm) for (let i = 0; i < n; i++) { let m = i; for (let q = i + 1; q < n; q++) if (w[sel[q]].length < w[sel[m]].length) m = q; [sel[i], sel[m]] = [sel[m], sel[i]]; } const un = sel.findIndex((v, i) => v !== o[i]), us = sel.map((i) => w[i]).join(" "), sh = answer.length <= 60;
    push(0, ["Xếp các từ từ ngắn tới dài", "Order the words from short to long"], ["Xếp lại các từ theo <b>độ dài tăng dần</b>. Hai từ dài bằng nhau thì <b>giữ thứ tự cũ</b>. Chỉ chữ cái đầu câu viết hoa.", "Reorder the words by <b>increasing length</b>. Words of equal length <b>keep their old order</b>. Only the first letter is a capital."], { o: id, raw: 1 });
    push(0, sh ? [answer, answer] : ["Câu mới", "The new sentence"], ["Đọc từ trên xuống.", "Read from top to bottom."], { o, cap: 1 });
    push(1, ["Sắp xếp kiểu nào cũng được?", "Will any sort do?"], sm && un >= 0 ? [`Cách cứ tìm từ ngắn nhất rồi <b>đổi chỗ</b> cho ra "${us}": thứ tự các từ dài bằng nhau <b>đã bị xáo</b>.`, `Finding the shortest and <b>swapping</b> it forward gives "${us}": words of equal length have <b>been shuffled</b>.`] : ["Không: có cách sắp xếp làm <b>xáo thứ tự</b> các từ dài bằng nhau.", "No: some sorts <b>shuffle</b> words of equal length."], sm && un >= 0 ? { o: sel, bad: 1 } : { o: id });
    push(2, ["Viết thường hết đã", "Lowercase first"], [w[0] !== W0[0] ? `"${W0[0].length > 14 ? W0[0][0] + "…" : W0[0]}" có thể không còn đứng đầu, nên bỏ chữ hoa ngay từ đầu.` : "Chữ hoa chỉ thêm lại ở bước cuối.", w[0] !== W0[0] ? `"${W0[0].length > 14 ? W0[0][0] + "…" : W0[0]}" may not stay in front, so drop its capital right away.` : "The capital comes back at the last step."], { o: id, k: 0, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Các từ dài ${t.L}`, `Words of length ${t.L}`], t.gp.length > 1 ? [`${t.gp.map((i) => `<b>${w[i]}</b>`).join(", ")}: lấy theo đúng thứ tự cũ trong câu.`, `${t.gp.map((i) => `<b>${w[i]}</b>`).join(", ")}: taken in their old order.`] : [`Chỉ có <b>${w[t.gp[0]]}</b>.`, `Only <b>${w[t.gp[0]]}</b>.`], { o: t.o, k: t.k, gp: t.gp, lines: [2] })); else push(2, ["Sắp xếp ổn định theo độ dài", "A stable sort by length"], ["Thư viện sắp xếp thường đã ổn định, hãy kiểm tra trước khi dùng.", "Library sorts are often stable; check before relying on it."], { o: id, lines: [2] });
    push(2, ["Viết hoa chữ đầu câu", "Capitalize the first letter"], [`Từ đứng đầu bây giờ là "${sm ? w[o[0]] : "…"}".`, `The first word is now "${sm ? w[o[0]] : "…"}".`], { o, k: n, cap: 1, hl: 1, lines: [3] });
    end([sh ? `<b>${answer}</b>` : `Xếp xong ${num(n)} từ.`, sh ? `<b>${answer}</b>` : `${numE(n)} words in order.`], ["m từ: <b>O(m log m)</b> cho việc sắp xếp.", "m words: <b>O(m log m)</b> for the sort."], ["Cần giữ thứ tự cũ khi bằng nhau? Dùng <b>sắp xếp ổn định</b>, hoặc thêm vị trí ban đầu vào khoá.", "Ties must keep their order? Use a <b>stable sort</b>, or add the original position to the key."], { o, k: n, cap: 1, lines: [3] });
    return { answer, steps, w: sm ? w : [], F0: W0[0], n, sm, txt: sh ? answer : "✓", answer };
  },

  draw(st, g, { w, F0, n, sm, txt }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(câu quá dài để vẽ)", "(sentence too long to draw)"]); else { const mx = Math.max(...w.map((x) => x.length)), c = Math.min(30, (W - 90) / mx), h = 33, x0 = W / 2 - (mx * c) / 2 - 6, y0 = y + 4; st.o.forEach((i, p) => { const yy = y0 + (p + 0.5) * h, cur = st.gp && st.gp.includes(i), dn = st.k != null && p < st.k, t = st.raw && i === 0 ? F0 : st.cap && p === 0 ? w[i][0].toUpperCase() + w[i].slice(1) : w[i], cl = st.bad ? "red" : cur ? "g1" : dn ? "g2" : "g0"; [...t].forEach((ch, q) => g.box("w" + i + "_" + q, x0 + (q + 0.5) * c, yy, c - 3, h - 6, { t: ch, size: Math.min(17, c * 0.72), bold: true, r: 5, c: cl, fill: "tint", on: st.hl && p === 0 && q === 0 })); g.text("n" + i, x0 + t.length * c + 14, yy, String(t.length), { size: 13.5, bold: cur, c: cur ? "g1" : "soft" }); }); y = y0 + n * h + 6; }
    if (st.done) ans(txt.length <= 34 ? txt : "✓");
    g.text("floor", 0, y, "");
  },
};
