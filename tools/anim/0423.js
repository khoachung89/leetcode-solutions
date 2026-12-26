const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 423, Reconstruct Original Digits from English. Some letters occur in one digit word only, like z in zero or x in six. Count those words first and take their letters away, and then other letters become unique in their turn. Viewers play, pause, step or scrub, switch language, change speed and try random the letters of one to six shuffled digit words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ovruhinwotefifgtneie"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["owoztneoer"] },
    ex1: { name: ["Bảy bảy bảy", "Only sevens"], input: ["evsneesevnevsen"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const W = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"], q = arr(r(1, 6), () => W[r(0, 9)]).join("").split(""); for (let i = q.length - 1; i > 0; i--) { const j = r(0, i); [q[i], q[j]] = [q[j], q[i]]; } return [q.join("")];
  },
  code: [
    ["đếm từng chữ cái", "count each letter"],
    ["z → số 0,     w → số 2,     u → số 4,     x → số 6,     g → số 8", "z → digit 0,     w → digit 2,     u → digit 4,     x → digit 6,     g → digit 8"],
    ["gỡ hết các từ đó ra, rồi:", "take all those words away, then:"],
    ["h → số 3,     f → số 5,     s → số 7", "h → digit 3,     f → digit 5,     s → digit 7"],
    ["gỡ tiếp, rồi:     o → số 1,     i → số 9", "take those away too, then:     o → digit 1,     i → digit 9"],
    ["viết các chữ số tăng dần", "write the digits in ascending order"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const WD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"], LT = [..."efghinorstuvwxz"], WV = [[[0, "z"], [2, "w"], [4, "u"], [6, "x"], [8, "g"]], [[3, "h"], [5, "f"], [7, "s"]], [[1, "o"], [9, "i"]]], C = {}; LT.forEach((c) => { C[c] = 0; }); for (const c of s) C[c]++; const C0 = { ...C }, D = Array(10).fill(0), kn = Array(10).fill(false), S = [], cp = () => LT.map((c) => C[c]); WV.forEach((w, q) => { const zero = []; w.forEach(([d, ch]) => { const k = C[ch]; D[d] = k; if (k) { const bf = cp(); [...WD[d]].forEach((c) => { C[c] -= k; }); kn[d] = true; S.push({ q, d, ch, k, bf, af: cp(), D: [...D], kn: [...kn] }); } else zero.push([d, ch]); }); zero.forEach(([d]) => { kn[d] = true; }); if (zero.length) S.push({ q, z: zero, af: cp(), D: [...D], kn: [...kn] }); }); const answer = D.map((k, d) => String(d).repeat(k)).join(""), tot = answer.length, sh = answer.length <= 14 ? answer : answer.slice(0, 12) + "…", wl = D.flatMap((k, d) => Array(Math.min(k, 7)).fill(WD[d])); const bad = WD.findIndex((w, d) => !D[d] && LT.every((c) => [...w].filter((x) => x === c).length <= C0[c])), all0 = Array(10).fill(false), c0 = LT.map((c) => C0[c]);
    push(0, ["Chữ số viết bằng chữ, rồi xáo tung", "Digit words with their letters shuffled"], [`Vài chữ số được viết bằng tiếng Anh (zero, one, …, nine) rồi <b>trộn hết chữ cái</b>${s.length <= 30 ? `: “${s}”` : ""}. Đó là những số nào, theo thứ tự tăng dần?`, `Some digits were written in English (zero, one, …, nine) and <b>all letters shuffled</b>${s.length <= 30 ? `: “${s}”` : ""}. Which digits, in ascending order?`], { c: c0, D: Array(10).fill(0), kn: all0 });
    push(0, [`Các chữ số là ${sh}`, `The digits are ${sh}`], [wl.length <= 7 ? `${wl.join(" + ")}, vừa đủ ${num(s.length)} chữ cái.` : `${num(tot)} chữ số.`, wl.length <= 7 ? `${wl.join(" + ")}, exactly ${numE(s.length)} letters.` : `${numE(tot)} digits.`], { c: c0, D, kn: Array(10).fill(true) });
    push(1, ["Thấy đủ chữ cái của từ nào thì gỡ từ đó?", "Take out any word whose letters are there?"], bad >= 0 ? [`Ở đây có đủ chữ để ghép <b>${WD[bad]}</b>, nhưng đáp án <b>không có số ${bad}</b>: các chữ ấy thuộc về từ khác. Gỡ nhầm là phải quay lui thử lại.`, `Here the letters for <b>${WD[bad]}</b> are all present, yet there is <b>no ${bad}</b> in the answer: they belong to other words. A wrong pick means going back and trying again.`] : ["Các từ dùng chung chữ cái, như two và nine có đủ chữ cho one. Gỡ nhầm là phải quay lui thử lại.", "The words share letters: two and nine contain all of one. A wrong pick means going back and trying again."], { c: c0, D: Array(10).fill(0), kn: all0, w: bad });
    push(2, ["Tìm chữ cái chỉ có trong một từ", "Find letters found in one word only"], ["<b>z</b> chỉ có trong zero, <b>w</b> trong two, <b>u</b> trong four, <b>x</b> trong six, <b>g</b> trong eight. Đếm chúng là biết ngay.", "<b>z</b> is only in zero, <b>w</b> in two, <b>u</b> in four, <b>x</b> in six, <b>g</b> in eight. Counting them settles those at once."], { c: c0, D: Array(10).fill(0), kn: all0, hk: ["z", "w", "u", "x", "g"], lines: [0, 1] });
    S.forEach((t, i) => { if (i && t.q !== S[i - 1].q) { const ks = WV[t.q].map((x) => x[1]); push(2, [`Giờ ${ks.join(", ")} cũng thành chữ riêng`, `Now ${ks.join(", ")} are unique too`], t.q === 1 ? ["Đã gỡ eight, four, six, nên <b>h</b> chỉ còn ở three, <b>f</b> ở five, <b>s</b> ở seven.", "With eight, four and six gone, <b>h</b> is left only in three, <b>f</b> in five, <b>s</b> in seven."] : ["Đã gỡ các từ khác, nên <b>o</b> chỉ còn ở one, <b>i</b> chỉ còn ở nine.", "With the others gone, <b>o</b> is left only in one, <b>i</b> only in nine."], { c: S[i - 1].af, D: S[i - 1].D, kn: S[i - 1].kn, hk: ks, lines: [t.q + 2 - (t.q === 2 ? 0 : 0)] }); } if (t.z) push(2, [`Không có ${t.z.map((x) => x[1]).join(", ")}`, `No ${t.z.map((x) => x[1]).join(", ")}`], [`Vậy không có số ${t.z.map((x) => `<b>${x[0]}</b>`).join(", ")}.`, `So there is no ${t.z.map((x) => `<b>${x[0]}</b>`).join(", ")}.`], { c: t.af, D: t.D, kn: t.kn, hk: t.z.map((x) => x[1]), lines: [[1, 3, 4][t.q]] }); else push(2, [`Có ${num(t.k)} chữ ${t.ch}: ${num(t.k)} lần ${WD[t.d]}`, `${numE(t.k)} letter${es(t.k)} ${t.ch}: ${WD[t.d]}${t.k > 1 ? ` × ${numE(t.k)}` : ""}`], [`Gỡ ${t.k > 1 ? num(t.k) + " từ" : "từ"} ${WD[t.d]} khỏi bảng đếm.`, `Take ${WD[t.d]}${t.k > 1 ? `, ${numE(t.k)} times,` : ""} out of the counts.`], { c: t.af, D: t.D, kn: t.kn, w: t.d, ky: t.ch, dn: 1, lines: [[1, 3, 4][t.q], ...(t.q < 2 ? [2] : [])] }); });
    end([`<b>${sh}</b>`, `<b>${sh}</b>`], ["Chỉ đếm một lượt rồi làm vài phép trừ: <b>O(n)</b>.", "One pass of counting and a few subtractions: <b>O(n)</b>."], ["Tìm chỗ <b>chỉ có một cách hiểu</b>, giải nó trước. Phần còn lại tự lộ ra dần.", "Find the spot with <b>only one reading</b> and settle it first. The rest then opens up."], { c: S.at(-1).af, D, kn: Array(10).fill(true) });
    return { answer, steps, LT, WD, sh, answer };
  },

  draw(st, g, { LT, WD, sh }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cw = Math.min(40, (W - 6) / 8), bx = (i) => { const rw = i < 8 ? 0 : 1, m = rw ? 7 : 8, j = rw ? i - 8 : i; return [W / 2 + (j - (m - 1) / 2) * cw, y1 + 28 + rw * 60]; }, y1 = y + 4, wd = st.w != null && st.w >= 0 ? WD[st.w] : ""; LT.forEach((c, i) => { const [x, yy] = bx(i), v = st.c[i], hk = st.hk && st.hk.includes(c), key = st.ky === c, inw = wd.includes(c); g.text("l" + i, x, yy - 22, c, { size: 14.5, bold: true, c: hk || key ? "g1" : v ? "ink" : "soft" }); g.box("v" + i, x, yy + 1, cw - 5, 26, { t: v > 999 ? "…" : String(v), size: v > 99 ? 11.5 : 15, bold: true, r: 5, c: hk || key ? "g1" : inw ? "g3" : v ? "g0" : "line", fill: v || hk || key || inw ? "tint" : "none", on: !!(hk || key) }); }); y = y1 + 122; const wy = y + 12; if (wd) [...wd].forEach((c, i) => g.box("w" + i, W / 2 + (i - (wd.length - 1) / 2) * 32, wy, 28, 28, { t: c, size: 16, bold: true, r: 5, c: st.ky ? (c === st.ky ? "g1" : "g3") : "red", fill: c === st.ky ? "solid" : "tint" })); y = wy + 24; const dw = Math.min(34, (W - 6) / 10); for (let d = 0; d < 10; d++) { const x = W / 2 + (d - 4.5) * dw, k = st.D[d], ok = st.kn[d]; g.text("dh" + d, x, y + 8, String(d), { size: 14, bold: true, c: k && ok ? "g2" : "soft" }); g.box("dv" + d, x, y + 31, dw - 4, 26, { t: !ok ? "?" : k > 999 ? "…" : k ? "×" + k : "–", size: k > 9 ? 11 : 13.5, bold: true, r: 5, c: !ok ? "line" : k ? "g2" : "soft", fill: ok && k ? (st.dn && st.w === d ? "solid" : "tint") : "none" }); } y += 50;
    if (st.done) ans([sh, sh]);
    g.text("floor", 0, y, "");
  },
};
