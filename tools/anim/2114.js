const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2114, Maximum Number of Words Found in Sentences. Words are separated by exactly one space, so a sentence has one more word than it has spaces; count the spaces of each sentence and keep the largest. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 or 4 short sentences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["wonderful celebration", "we did it at last", "no one is here"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["alice and bob love leetcode", "i think so too", "this is great thanks very much"]] },
    ex1: { name: ["Mỗi câu một từ", "One word each"], input: [["hello", "a"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 4), () => arr(r(1, 5), () => arr(r(1, 5), () => "abcdeghiklnoprstu"[r(0, 16)]).join("")).join(" "))];
  },
  code: [
    "best = 0",
    "for s in sentences:",
    "    words = s.count(\" \") + 1",
    "    best = max(best, words)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = A.map((s) => s.split(" ").length), S = []; let best = 0;
    A.forEach((s, i) => { let k = 0; for (const ch of s) if (ch === " ") k++; const old = best; best = Math.max(best, k + 1); S.push({ i, k, w: k + 1, old, best }); });
    const answer = best;
    if (answer !== Math.max(...C)) throw new Error("recorded run differs from splitting");
    const lens = A.map((s) => s.length), L = lens.indexOf(Math.max(...lens)), B = C.indexOf(answer), fooled = C[L] !== answer;
    push(0, ["Câu nào có nhiều từ nhất?", "Which sentence has the most words?"], ["Các từ cách nhau đúng <b>một dấu cách</b>, hai đầu câu không có dấu cách thừa.", "Words are separated by exactly <b>one space</b>, with no extra spaces at the ends."], { i: -1, k: 0 });
    push(0, [`Nhiều nhất: ${answer} từ`, `The most: ${answer} word${es(answer)}`], [`Câu “${A[B]}”.`, `The sentence “${A[B]}”.`], { i: -1, k: 0, win: true });
    push(1, fooled ? ["Câu dài nhất chưa chắc nhiều từ nhất", "The longest is not the one with most words"] : ["Tách từng câu ra rồi đếm?", "Split each sentence, then count?"], fooled ? [`Câu dài nhất có <b>${lens[L]} ký tự</b> nhưng chỉ có ${C[L]} từ. Còn tách câu thành từng từ thì tạo ra nhiều chuỗi mới chỉ để đếm.`, `The longest has <b>${lens[L]} characters</b> but only ${C[L]} word${es(C[L])}. And splitting makes many new strings just to count them.`] : ["Đúng, nhưng phải tạo thêm nhiều <b>chuỗi mới</b> chỉ để đếm rồi bỏ.", "That works, but it makes many <b>new strings</b> only to count them and throw them away."], { i: -1, k: 0, len: true, L: fooled ? L : -1 });
    push(1, ["Số từ = số dấu cách + 1", "Words = spaces + 1"], ["Giữa hai từ liền nhau có đúng một dấu cách, giống hàng rào: số <b>cọc</b> luôn hơn số <b>khoảng trống</b> một đơn vị.", "Two neighbouring words have exactly one space between them. Like a fence: there is always one more <b>post</b> than <b>gaps</b>."], { i: -1, k: 0, gaps: true });
    push(2, ["Bắt đầu: nhiều nhất = 0", "Start: best = 0"], ["Đi qua từng câu, chỉ đếm dấu cách.", "Go through the sentences, counting only spaces."], { i: -1, k: 0, best: 0, lines: [0] });
    S.forEach((q) => {
      push(2, [`Câu ${q.i + 1}: ${q.k} dấu cách, ${q.w} từ`, `Sentence ${q.i + 1}: ${q.k} space${es(q.k)}, ${q.w} word${es(q.w)}`], [`${q.k} + 1 = <b>${q.w}</b>.`, `${q.k} + 1 = <b>${q.w}</b>.`], { i: q.i, k: q.i + 1, best: q.old, lines: [1, 2] });
      push(2, q.w > q.old ? [`${q.w} > ${q.old}: nhiều nhất là ${q.w}`, `${q.w} > ${q.old}: the best is now ${q.w}`] : [`${q.w} ≤ ${q.old}: giữ nguyên ${q.old}`, `${q.w} ≤ ${q.old}: keep ${q.old}`], q.w > q.old ? ["Câu này dẫn đầu.", "This sentence takes the lead."] : ["Câu này không hơn được.", "This sentence does not beat it."], { i: q.i, k: q.i + 1, best: q.best, lines: [3] });
    });
    end([`Câu nhiều từ nhất có <b>${answer} từ</b>.`, `The fullest sentence has <b>${answer} word${es(answer)}</b>.`], ["Đọc mỗi ký tự một lần: <b>O(tổng độ dài)</b>, bộ nhớ O(1).", "Each character is read once: <b>O(total length)</b>, with O(1) memory."], ["Lời hứa về <b>định dạng</b> cho phép công thức ngắn. Nếu có nhiều dấu cách liền nhau thì phải đếm chỗ <b>bắt đầu từ</b>, như bài 434.", "A promise about the <b>format</b> allows the short formula. With several spaces in a row, count where <b>words start</b> instead, as in problem 434."], { i: -1, k: n, win: true, lines: [4] });
    return { answer, steps, A, C, B, lens };
  },

  draw(st, g, { A, C, B, lens, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const len = (s, k) => s.length + .9 * (k - 1) + .6, most = Math.max(...A.map((s, i) => len(s, C[i]))), u = Math.min(11, (W - 10) / most), x0 = (W - most * u) / 2;
    A.forEach((s, i) => {
      const on = st.i === i, lead = st.win && i === B, look = lead ? "g2" : st.L === i ? "red" : on ? "g0" : st.k > i ? "line" : "g0", hot = on || st.gaps;
      let x = x0;
      s.split(" ").forEach((w, j) => {
        const ww = w.length * u + .6 * u;
        if (j) { g.box("d" + i + "_" + j, x + .65 * u, y + 16, Math.min(10, u), Math.min(10, u), { t: "", r: 5, c: hot ? "g1" : "line", fill: "solid" }); x += 1.3 * u; }
        g.box("w" + i + "_" + j, x + ww / 2, y + 16, ww, 28, { t: w, size: Math.min(16, u * 1.5), bold: true, r: 6, c: look, fill: look === "line" ? "pane" : "tint", ink: "ink" });
        x += ww;
      });
      y += 32;
      const k = C[i] - 1, e = (v) => (v === 1 ? "" : "s");
      if (st.len) g.text("n" + i, x0 + 2, y + 9, [`${lens[i]} ký tự, ${C[i]} từ`, `${lens[i]} character${e(lens[i])}, ${C[i]} word${e(C[i])}`], { size: 13.5, a: "start", bold: true, c: st.L === i ? "red" : "ink" });
      else if (st.k > i) g.text("n" + i, x0 + 2, y + 9, [`${k} dấu cách + 1 = ${C[i]} từ`, `${k} space${e(k)} + 1 = ${C[i]} word${e(C[i])}`], { size: 13.5, a: "start", bold: true, c: lead ? "g2" : on ? "g1" : "ink" });
      y += 26;
    });
    if (st.best !== undefined) note("b", [`nhiều nhất tới giờ: ${st.best}`, `best so far: ${st.best}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
