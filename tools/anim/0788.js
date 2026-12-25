const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 788, Rotated Digits. Every digit is one of three kinds: broken, unchanged or changed. A number is judged from its front part, already known, and its last digit. Broken wins, then changed. Viewers play, pause, step or scrub, switch language, change speed and try random limits from 1 to 600.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [36] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Mọi số tới 100", "All numbers up to 100"], input: [100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 600)];
  },
  code: [
    ["loại[0..9] = giữ nguyên (0 1 8), đổi khác (2 5 6 9), hỏng (3 4 7)", "kind[0..9] = same (0 1 8), changed (2 5 6 9), broken (3 4 7)"],
    ["với x từ 0 tới n:", "for x from 0 to n:"],
    ["    phần đầu = x / 10,     chữ cuối = x % 10", "    front = x / 10,     last = x % 10"],
    ["    một trong hai hỏng:     x hỏng", "    either is broken:     x is broken"],
    ["    không thì một trong hai đổi khác:     x đổi khác, đếm thêm 1", "    else either is changed:     x is changed, count it"],
    ["trả về số đếm", "return the count"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const dk = [1, 1, 2, 0, 0, 2, 2, 0, 1, 2], K = [], S = []; let answer = 0; for (let x = 0; x <= n; x++) { K[x] = x < 10 ? dk[x] : K[Math.floor(x / 10)] && dk[x % 10] ? Math.max(K[Math.floor(x / 10)], dk[x % 10]) : 0; if (K[x] === 2) answer++; if (x === n || x % 10 === 9) S.push({ q: Math.floor(x / 10), x, f: answer }); } const mr = Math.min(S.length, 6), nm = [["hỏng", "broken"], ["giữ nguyên", "unchanged"], ["đổi khác", "changed"]], c0 = K.filter((v, x) => [...String(x)].some((c) => "2569".includes(c))).length;
    push(0, ["Xoay từng chữ số nửa vòng", "Turn every digit upside down"], ["Xoay 180°: 0, 1, 8 giữ nguyên; 2 ↔ 5 và 6 ↔ 9; còn 3, 4, 7 thì hỏng. Số <b>tốt</b> là số xoay xong <b>vẫn đọc được và khác đi</b>.", "Turned by 180°, 0, 1, 8 stay; 2 ↔ 5 and 6 ↔ 9 swap; 3, 4, 7 break. A number is <b>good</b> if after turning it is <b>still readable and different</b>."], { q: -1 });
    push(0, [`Từ 1 tới ${num(n)} có ${num(answer)} số tốt`, `${numE(answer)} good number${es(answer)} from 1 to ${numE(n)}`], answer ? [`Số tốt đầu tiên là 2: xoay thành 5.${S.length > mr ? " Bảng chỉ vẽ phần đầu." : ""}`, `The first one is 2, which turns into 5.${S.length > mr ? " The table shows only the beginning." : ""}`] : ["Số 1 xoay xong vẫn là 1.", "1 turned is still 1."], { q: mr, f: null });
    push(1, ["Chỉ cần có chữ số đổi khác?", "Is one changed digit enough?"], c0 !== answer ? [`Đếm vậy ra <b>${num(c0)}</b>, dư ${num(c0 - answer)}: như số 23 có chữ 2, nhưng <b>chữ 3 làm hỏng cả số</b>.`, `That counts <b>${numE(c0)}</b>, ${numE(c0 - answer)} too many: 23 has a 2, but <b>the 3 breaks the whole number</b>.`] : ["Ở đây trùng nhau, nhưng số 23 chẳng hạn có chữ 2 mà <b>chữ 3 làm hỏng cả số</b>.", "It agrees here, but 23 for example has a 2 and <b>the 3 breaks the whole number</b>."], { q: c0 !== answer ? mr : -1, tr: 1 });
    push(2, ["Ghép từ phần đầu và chữ cuối", "Join the front part and the last digit"], ["Bỏ chữ cuối thì còn một số <b>nhỏ hơn, đã xét rồi</b>. Một trong hai phần hỏng: số hỏng. Không thì chỉ cần một phần đổi khác là số tốt.", "Drop the last digit and you get a <b>smaller number, already judged</b>. If either part is broken, so is the number. Otherwise one changed part makes it good."], { q: -1, lines: [0] });
    S.slice(0, mr).forEach((t) => push(2, t.q ? [`Các số ${t.q * 10} tới ${t.x}: phần đầu ${t.q} ${nm[K[t.q]][0]}`, `Numbers ${t.q * 10} to ${t.x}: front ${t.q} is ${nm[K[t.q]][1]}`] : [`Các số một chữ số`, `One-digit numbers`], t.q ? (K[t.q] === 0 ? [`Cả hàng hỏng theo. Vẫn có ${t.f} số tốt.`, `The whole row is broken. Still ${t.f} good.`] : K[t.q] === 2 ? [`Chữ cuối không hỏng là được. Tới đây có ${t.f} số tốt.`, `Any last digit that is not broken will do. ${t.f} good so far.`] : [`Loại của số giống hệt loại của chữ cuối. Tới đây có ${t.f} số tốt.`, `The number is of the same kind as its last digit. ${t.f} good so far.`]) : [`Tra thẳng từ hàng trên. Có ${t.f} số tốt.`, `Read off the top row. ${t.f} good.`], { q: t.q + 1, cur: t.q, f: t.f, lines: [1, 2, 3, 4] }));
    if (S.length > mr) push(2, [`Cứ thế tới ${num(n)}`, `Go on up to ${numE(n)}`], [`Tổng cộng <b>${num(answer)}</b> số tốt.`, `<b>${numE(answer)}</b> good numbers in all.`], { q: mr, f: answer, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> số tốt.`, `<b>${numE(answer)}</b> good number${es(answer)}.`], ["Mỗi số một phép tra: <b>O(n)</b>.", "One look-up per number: <b>O(n)</b>."], ["Tính chất của một số thường suy ra được từ <b>số bỏ chữ cuối</b> và <b>chữ cuối</b>.", "A property of a number often follows from <b>the number without its last digit</b> and <b>that digit</b>."], { q: mr, f: answer });
    return { answer, steps, n, dk, K: K.slice(0, mr * 10), mr, as: num(answer), answer };
  },

  draw(st, g, { n, dk, K, mr, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kc = ["red", "g0", "g2"], u = (W - 16) / 11, x0 = 8, X = (j) => x0 + (j + 1.5) * u, t0 = y + 14, tn = [0, 1, 5, "✗", "✗", 2, 9, "✗", 8, 6], tw = u - 3; g.text("h0", x0 + u * 0.5, t0, g.t(["số", "digit"]), { size: 11.5, c: "soft" }); g.text("h1", x0 + u * 0.5, t0 + 26, g.t(["xoay", "turn"]), { size: 11.5, c: "soft" }); for (let j = 0; j < 10; j++) { g.box("d" + j, X(j), t0, tw, 25, { t: String(j), size: 15, bold: true, r: 5, c: kc[dk[j]], fill: "tint" }); g.text("e" + j, X(j), t0 + 26, String(tn[j]), { size: 14, bold: true, c: kc[dk[j]] }); } const t1 = t0 + 62; for (let q = 0; q < mr; q++) { const cy = t1 + q * 29, on = q < st.q; if (q) g.box("r" + q, x0 + u * 0.5, cy, tw, 25, { t: String(q), size: 14, bold: true, r: 5, c: kc[K[q]], fill: "tint", on: st.cur === q, dim: !on }); for (let j = 0; j < 10 && q * 10 + j <= n; j++) { const x = q * 10 + j, k = K[x], bad = st.tr && k === 0 && /[2569]/.test(String(x)); g.box("n" + x, X(j), cy, tw, 25, { t: String(x), size: 12.5, bold: on && k === 2, r: 5, c: !on ? "line" : st.tr ? (bad ? "red" : k === 2 ? "g2" : "line") : k === 2 ? "g2" : k === 0 ? "red" : "line", fill: on && (k === 2 || bad) ? (st.tr ? "tint" : "solid") : on && k === 0 && !st.tr ? "tint" : "pane", on: bad, dim: on && k === 0 && !bad }); } } y = t1 + mr * 29 - 8; note("lg", st.tr ? ["đỏ: có chữ đổi khác nhưng vẫn hỏng", "red: has a changed digit, yet broken"] : ["xanh lá: đổi khác, xanh dương: giữ, đỏ: hỏng", "green: changed, blue: same, red: broken"], { size: 12.5, c: "soft" }); note("ct", st.f != null ? [`số tốt: ${st.f}`, `good: ${st.f}`] : [" ", " "], { size: 14, bold: true });
    if (st.done) ans([`${as} số tốt`, `${as.replace(/\./g, ",")} good`]);
    g.text("floor", 0, y, "");
  },
};
