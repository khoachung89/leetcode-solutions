const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 738, Monotone Increasing Digits. Find where the digits go down. Lower the digit before the drop by one and everything behind may become 9. Lowering can cause a new drop to the left, so scan from right to left. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 0 to a million, many with repeated digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [24432] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [332] },
    ex1: { name: ["Đã tăng dần sẵn", "Already in order"], input: [1234] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    if (r(0, 1)) return [r(0, 1000000)]; const k = r(2, 7); return [+arr(k, (() => { let p = 1; return () => (p = Math.max(1, Math.min(9, p + r(0, 2) - (r(0, 3) ? 0 : 2)))); })()).join("")];
  },
  code: [
    ["d = các chữ số của n,     mốc = hết số", "d = digits of n,     mark = past the end"],
    ["đi từ phải sang trái:", "go from right to left:"],
    ["    d[i−1] > d[i]:     d[i−1] giảm 1,     mốc = i", "    d[i−1] > d[i]:     lower d[i−1] by 1,     mark = i"],
    ["mọi chữ số từ mốc trở đi thành 9", "every digit from mark on becomes 9"],
    ["trả về số đó", "return that number"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const o = [...String(n)].map(Number), k = o.length, d = [...o], S = []; let mk = k; for (let i = k - 1; i > 0; i--) { const a = d[i - 1], b = d[i], dr = a > b; if (dr) { d[i - 1]--; mk = i; } S.push({ i, a, b, dr, d: [...d], mk }); } const e = d.map((v, i) => (i >= mk ? 9 : v)), answer = +e.join(""), fd = o.findIndex((v, i) => i && o[i - 1] > v), nv = fd > 0 ? o.map((v, i) => (i < fd - 1 ? v : i === fd - 1 ? v - 1 : 9)) : null, nb = nv ? nv.findIndex((v, i) => i && nv[i - 1] > v) : -1, gp = n - answer, D = e[0] === 0 && k > 1 ? e : e;
    push(0, ["Chữ số không được đi xuống", "Digits must never go down"], [`Tìm số <b>lớn nhất không quá ${num(n)}</b> mà đọc từ trái sang phải, chữ số chỉ <b>bằng hoặc tăng</b>.`, `Find the <b>largest number up to ${numE(n)}</b> whose digits, read from the left, only <b>stay or rise</b>.`], { d: o });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [gp ? `Thấp hơn ${num(n)} một khoảng ${num(gp)}.` : "Số đã cho dùng được luôn.", gp ? `${numE(gp)} below ${numE(n)}.` : "The given number already works."], { d: e, ok: 1 });
    push(1, ["Lùi từng số một cho tới khi được?", "Count down until it works?"], [`Ở đây phải lùi ${num(gp)} lần, còn với 989.999.999 là <b>90 triệu</b> lần.${nb > 0 ? ` Sửa mỗi chỗ tụt đầu tiên thì ra ${num(+nv.join(""))}, <b>vẫn còn tụt</b>.` : ""}`, `Here that is ${numE(gp)} step${es(gp)}, but for 989,999,999 it is <b>90 million</b>.${nb > 0 ? ` Mending only the first drop gives ${numE(+nv.join(""))}, which <b>still drops</b>.` : ""}`], { d: nb > 0 ? nv : o, bad: nb > 0 ? nb : null });
    push(2, ["Có chỗ tụt thì giảm chữ số trước nó", "At a drop, lower the digit before it"], ["Giảm chữ số trước chỗ tụt đi 1 là số đã <b>chắc chắn nhỏ hơn</b>, nên mọi chữ số phía sau được tự do: cho thành <b>9</b>. Việc giảm có thể tạo chỗ tụt mới bên trái, nên đi <b>từ phải sang trái</b>.", "Lowering the digit before the drop makes the number <b>surely smaller</b>, so all digits behind are free: make them <b>9</b>. Lowering may cause a new drop to the left, so go <b>from right to left</b>."], { d: o, lines: [0] });
    S.forEach((t) => push(2, t.dr ? [`${t.a} rồi ${t.b}: tụt, giảm ${t.a} thành ${t.a - 1}`, `${t.a} then ${t.b}: a drop, ${t.a} becomes ${t.a - 1}`] : [`${t.a} rồi ${t.b}: ổn`, `${t.a} then ${t.b}: fine`], t.dr ? [`Từ vị trí ${t.i} trở đi sẽ thành 9.`, `From index ${t.i} on all will become 9.`] : ["Không đi xuống.", "It does not go down."], { d: t.d, i: t.i, dr: t.dr, mk: t.mk, lines: t.dr ? [1, 2] : [1] }));
    if (mk < k) push(2, ["Thay phần sau bằng số 9", "Fill the rest with 9s"], [`Từ vị trí ${mk} tới cuối.`, `From index ${mk} to the end.`], { d: e, mk, nn: 1, lines: [3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi chữ số xem một hai lần: <b>O(số chữ số)</b>.", "Each digit is looked at once or twice: <b>O(number of digits)</b>."], ["Muốn số lớn nhất dưới một giới hạn: <b>giữ phần đầu dài nhất có thể</b>, giảm một chữ số, phần sau toàn 9.", "For the largest number under a limit: <b>keep the longest beginning</b>, lower one digit, then all 9s."], { d: e, mk, ok: 1 });
    return { answer, steps, o, k, as: num(answer), answer };
  },

  draw(st, g, { o, k, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = Math.min(46, (W - 70) / k), x0 = (W - 54 - k * u) / 2 + 54, X = (i) => x0 + (i + 0.5) * u, H = 118, h = (v) => 5 + (v / 9) * (H - 5), yo = y + 18, yb = yo + 34 + H, d = st.d; g.text("lo", x0 - 6, yo, g.t(["số n", "n"]), { size: 12.5, c: "soft", a: "end" }); o.forEach((v, i) => g.box("o" + i, X(i), yo, u - 6, 26, { t: String(v), size: 15, r: 5, c: "line", fill: "pane" })); d.forEach((v, i) => { const pr = st.i != null && !st.done && (i === st.i || i === st.i - 1), nine = (st.mk != null && i >= st.mk) && (st.nn || st.ok), bd = st.bad != null && (i === st.bad || i === st.bad - 1), c = bd ? "red" : pr ? (st.dr ? (i === st.i - 1 ? "g1" : "red") : "g1") : st.ok || nine ? "g2" : st.mk != null && i >= st.mk ? "g3" : "g0", bh = h(v); g.box("b" + i, X(i), yb - bh / 2, u * 0.72, bh, { r: 4, c, fill: pr || bd ? "solid" : "tint" }); g.text("t" + i, X(i), yb - bh - 11, String(v), { size: 15, bold: true, c }); g.text("i" + i, X(i), yb + 13, String(i), { size: 12, c: "soft" }); }); g.text("li", x0 - 6, yb + 13, g.t(["vị trí", "index"]), { size: 12, c: "soft", a: "end" }); if (st.mk != null && st.mk < k && !st.done) g.line("mk", x0 + st.mk * u, yb + 22, x0 + st.mk * u, yb - H - 4, { c: "g3", w: 2.4, dash: true, layer: 0 }); y = yb + 26; note("mm", st.mk != null && st.mk < k && !st.done ? [`từ ${st.mk} trở đi: thành 9`, `from ${st.mk} on: turn into 9`] : [" ", " "], { size: 13, bold: true, c: "g3" });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
