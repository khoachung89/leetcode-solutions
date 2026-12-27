const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2287, Rearrange Characters to Make Target String. Each letter c is enough for have[c] // need[c] copies of the target. The scarcest letter decides, so take the smallest. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and words of 2 to 4 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ballonlbabal", "ball"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcba", "abc"] },
    ex1: { name: ["Thiếu hẳn một chữ", "A letter is missing"], input: ["abab", "abc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const t = arr(r(2, 4), () => "abcd"[r(0, 3)]).join(""); return [arr(r(6, 12), () => (t + "abcde")[r(0, t.length + 4)]).join(""), t];
  },
  code: [
    "have = Counter(s)",
    "need = Counter(target)",
    "return min(have[c] // k for c, k in need.items())",
  ],

  record([s, t]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, need = {}, have = {}; [...t].forEach((c) => { need[c] = (need[c] || 0) + 1; }); [...s].forEach((c) => { have[c] = (have[c] || 0) + 1; });
    let slow = 0; { const L = [...s]; for (;;) { let ok = true; for (const c of t) { const i = L.indexOf(c); if (i < 0) { ok = false; break; } L.splice(i, 1); } if (!ok) break; slow++; } }
    const K = Object.keys(need), H = (c) => have[c] || 0, Q = K.map((c) => Math.floor(H(c) / need[c])), answer = Math.min(...Q), worst = K[Q.indexOf(answer)], div = Math.floor(n / t.length), noK = Math.min(...K.map(H)), twice = K.find((c) => need[c] > 1);
    if (answer !== slow) throw new Error("recorded run differs from cutting letters out");
    push(0, [`Ghép được mấy từ “${t}”?`, `How many copies of “${t}”?`], ["Lấy chữ từ kho bên dưới, mỗi chữ dùng <b>một lần</b>. Từ phải đầy đủ, thứ tự lấy thế nào cũng được.", "Take letters from the store below, each used <b>once</b>. A copy must be complete, and letters may be taken in any order."], { k: 0 });
    push(0, [`Nhiều nhất ${answer} từ`, `At most ${answer} ${answer === 1 ? "copy" : "copies"}`], answer ? [`Các ô xanh ngọc là chữ dùng cho ${answer} từ đó.`, `The teal boxes are the letters used for ${answer === 1 ? "that copy" : `those ${answer} copies`}.`] : [`Không đủ chữ “${worst}” cho một từ nào.`, `There ${need[worst] === 1 ? "is no" : "are not enough"} “${worst}” for even one copy.`], { k: 0, show: true });
    push(1, ["Lấy độ dài chia nhau?", "Divide one length by the other?"], div !== answer ? [`${n} // ${t.length} = <b>${div}</b>, sai.` + (twice && noK !== answer ? ` Đếm mỗi chữ có mấy cũng chưa đủ: từ này cần <b>${need[twice]}</b> chữ “${twice}”.` : " Có chữ thừa, có chữ lại thiếu."), `${n} // ${t.length} = <b>${div}</b>, wrong.` + (twice && noK !== answer ? ` Counting each letter is not enough either: one copy needs <b>${need[twice]}</b> of “${twice}”.` : " Some letters are spare while others run short.")] : [`${n} // ${t.length} = ${div}, lần này trùng đáp án. Nhưng có chữ thừa, chữ thiếu thì cách này hỏng.`, `${n} // ${t.length} = ${div} happens to match. But it breaks when some letters are spare and others run short.`], { k: 0 });
    push(1, ["Chữ khan hiếm nhất quyết định", "The scarcest letter decides"], ["Hỏi riêng <b>từng chữ</b>: nó đủ cho mấy từ? Một từ cần <b>mọi</b> chữ, nên lấy số nhỏ nhất.", "Ask about <b>each letter</b> alone: how many copies can it supply? A copy needs <b>all</b> of them, so take the smallest number."], { k: 0 });
    push(2, ["Gom chữ giống nhau lại", "Gather equal letters"], [`Kho có ${n} chữ. Chữ không có trong “${t}” thì để lại.`, `The store has ${n} letters. Letters not in “${t}” stay behind.`], { k: 0, row: true, lines: [0] });
    push(2, [`Một từ “${t}” cần gì?`, `What does one “${t}” need?`], [K.map((c) => `<b>${need[c]}</b> chữ ${c}`).join(", ") + ".", K.map((c) => `<b>${need[c]}</b> of ${c}`).join(", ") + "."], { k: 0, row: true, need: true, lines: [1] });
    K.forEach((c, i) => push(2, [`Chữ ${c}: ${H(c)} // ${need[c]} = ${Q[i]}`, `Letter ${c}: ${H(c)} // ${need[c]} = ${Q[i]}`], [`Có ${H(c)}, mỗi từ cần ${need[c]}: đủ cho <b>${Q[i]}</b> từ.` + (H(c) % need[c] ? ` Thừa ${H(c) % need[c]}.` : ""), `There ${H(c) === 1 ? "is" : "are"} ${H(c)}, and each copy needs ${need[c]}: enough for <b>${Q[i]}</b> ${Q[i] === 1 ? "copy" : "copies"}.` + (H(c) % need[c] ? ` ${H(c) % need[c]} left over.` : "")], { k: i + 1, now: i, row: true, need: true, lines: [2] }));
    push(2, K.length > 1 ? [`Nhỏ nhất: ${answer}`, `The smallest: ${answer}`] : [`Chỉ có một loại chữ: ${answer}`, `Only one kind of letter: ${answer}`], [`Chữ <b>${worst}</b> hết trước, nên không thể có từ thứ ${answer + 1}.`, `Letter <b>${worst}</b> runs out first, so copy number ${answer + 1} is impossible.`], { k: K.length, row: true, need: true, min: true, lines: [2] });
    end([`Ghép được nhiều nhất <b>${answer}</b> từ.`, `At most <b>${answer}</b> ${answer === 1 ? "copy" : "copies"} can be made.`], ["Đếm hai chuỗi một lượt: <b>O(n + m)</b>. Bộ nhớ nhiều nhất 26 số đếm cho mỗi chuỗi.", "Count both strings once: <b>O(n + m)</b>. Memory is at most 26 counters for each string."], ["Mỗi sản phẩm tốn nhiều loại nguyên liệu? Đáp án là <b>min</b> của (có / cần), như bài 1189.", "Does each product use several ingredients? The answer is the <b>min</b> of (have / need), as in problem 1189."], { k: K.length, row: true, need: true, min: true });
    return { answer, steps, s, K, need, Q, H: K.map(H) };
  },

  draw(st, g, { s, K, need, Q, H, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = s.length, per = Math.min(n, Math.max(6, Math.floor((W - 8) / 26))), p = Math.min(38, (W - 8) / per), seen = {}, rowY = (i) => 66 + i * 44, u = Math.min(28, (W - 150) / Math.max(4, ...K.map((c, i) => H[i] + H[i] / need[c] * .3)));
    [...s].forEach((c, i) => { const j = seen[c] = (seen[c] ?? -1) + 1, r = K.indexOf(c), k = need[c], put = st.row && r >= 0, used = r >= 0 && j < answer * k, bun = st.k > r && r >= 0 && j < Q[r] * k; const col = st.show ? (used ? "g2" : "line") : !st.row ? "g0" : r < 0 ? "soft" : st.min ? (used ? "g2" : "soft") : bun ? (st.now === r ? "g1" : "g0") : st.k > r ? "soft" : "g0", solid = (st.show || st.min) && used; g.box("s" + i, put ? 66 + (j + .5) * u + (st.need ? Math.floor(j / k) * 7 : 0) : W / 2 + (i - (n - 1) / 2) * p, put ? rowY(r) : 22, put ? u - 3 : p - 4, put ? 28 : 34, { t: c, size: 17, bold: true, r: 5, c: col, fill: solid ? "solid" : "tint", ink: solid ? undefined : "ink", dim: st.row && r < 0 }); });
    y = 46;
    if (st.row) { K.forEach((c, i) => { g.text("l" + i, 6, rowY(i), st.need ? g.t([`${c} cần ${need[c]}`, `${c} × ${need[c]}`]) : c, { size: 15, bold: true, a: "start", c: "ink" }); if (st.k > i) g.text("q" + i, W - 6, rowY(i), g.t([`${Q[i]} từ`, `${Q[i]} ${Q[i] === 1 ? "copy" : "copies"}`]), { size: 15, bold: true, a: "end", c: st.min && Q[i] === answer ? "g2" : "ink" }); }); y = rowY(K.length - 1) + 26; }
    if (st.done) ans([`${answer} từ`, `${answer} ${answer === 1 ? "copy" : "copies"}`]);
    g.text("floor", 0, y, "");
  },
};
