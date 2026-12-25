const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4126, Count Valid K-Distance Strings. Fill a string from the left, where each letter must differ from the one k places back: the first k letters have 26 choices, every later one always has exactly 25. Viewers play, pause, step or scrub, switch language, change speed and try random lengths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 1] },
    ex1: { name: ["Chỉ một luật", "Just one rule"], input: [6, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 9); return [n, r(1, n - 1)];
  },
  code: [
    ["k chữ đầu: mỗi chữ 26 cách", "first k letters: 26 ways each"],
    ["n − k chữ sau: mỗi chữ 25 cách", "other n − k letters: 25 ways each"],
    ["return 26^k × 25^(n−k) % (10⁹ + 7)", "return 26^k × 25^(n−k) % (10⁹ + 7)"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007n, pw = (b, e) => { let x = 1n; b = BigInt(b); for (; e; e >>= 1, b = b * b % M) if (e & 1) x = x * b % M; return x; }, answer = Number(pw(26, k) * pw(25, n - k) % M);
    const abc = "anhemtoiyeu", ex = []; for (let i = 0; i < Math.min(n, 12); i++) ex.push(i < k ? abc[i % 11] : "bcdghkl"[(i * 3) % 7] === ex[i - k] ? "x" : "bcdghkl"[(i * 3) % 7]);
    const S = Math.min(n, 12), ch = (i) => (i < k ? 26 : 25), all = String(26n ** BigInt(Math.min(n, 60))).length;
    push(0, [`Khác chữ đứng trước ${k} chỗ`, `Differ from the letter ${k} place${es(k)} back`], [`Viết chuỗi ${num(n)} chữ cái thường, sao cho mỗi chữ <b>khác chữ cách nó ${k} chỗ</b> về phía trước.`, `Write a string of ${numE(n)} lowercase letters where each letter <b>differs from the one ${k} place${es(k)} before it</b>.`], { ex, links: true });
    push(0, ["Có bao nhiêu chuỗi?", "How many strings?"], [`<b>${num(answer)}</b> chuỗi (lấy dư cho 10⁹ + 7).`, `<b>${numE(answer)}</b> strings (modulo 10⁹ + 7).`], { ex, links: true });
    push(1, ["Viết ra hết rồi kiểm tra?", "Write them all and check?"], [`Riêng ${Math.min(n, 60)} chữ đã có 26^${Math.min(n, 60)} chuỗi, một số dài ${all} chữ số.`, `${Math.min(n, 60)} letters alone give 26^${Math.min(n, 60)} strings, a number with ${all} digits.`], { links: true });
    push(1, ["Nhớ k chữ gần nhất?", "Remember the last k letters?"], ["Có <b>26^k</b> trạng thái, vẫn quá nhiều. Nhưng thật ra không cần nhớ chữ nào cả.", "That makes <b>26^k</b> states, still too many. In fact no letter needs remembering."], { links: true });
    push(2, ["Hỏi từng ô: có mấy lựa chọn?", "Ask each cell: how many choices?"], ["Điền từ trái sang phải. Nếu số lựa chọn của mỗi ô <b>luôn như nhau</b> dù trước đó điền gì, thì chỉ việc nhân lại.", "Fill from the left. If a cell's number of choices is <b>always the same</b> whatever came before, we can simply multiply."], { links: true, i: -1 });
    let p = 1n; for (let i = 0; i < S; i++) { p = p * BigInt(ch(i)) % M; push(2, [`Ô ${i}: ${ch(i)} cách`, `Cell ${i}: ${ch(i)} ways`], i < k ? [`Phía trước ${k} chỗ chưa có chữ nào, nên chọn thoải mái <b>26</b> chữ. Tích: ${num(p)}.`, `Nothing stands ${k} place${es(k)} back, so all <b>26</b> letters are free. Product: ${numE(p)}.`] : [`Chỉ phải khác <b>đúng một chữ</b>, ở ô ${i - k}. Dù chữ đó là gì, vẫn còn <b>25</b>. Tích: ${num(p)}.`, `It must differ from <b>exactly one letter</b>, in cell ${i - k}. Whatever that is, <b>25</b> remain. Product: ${numE(p)}.`], { i, p: Number(p), lines: [i < k ? 0 : 1] }); }
    end([`26^${num(k)} × 25^${num(n - k)} = <b>${num(answer)}</b>${n > 6 ? " (lấy dư)" : ""}.`, `26^${numE(k)} × 25^${numE(n - k)} = <b>${numE(answer)}</b>${n > 6 ? " (modulo)" : ""}.`], ["Tính lũy thừa bằng cách bình phương liên tiếp: khoảng <b>17 bước</b> cho n = 100.000.", "Repeated squaring computes the powers: about <b>17 steps</b> for n = 100,000."], ["Nếu số lựa chọn ở mỗi bước <b>không phụ thuộc</b> các bước trước, đáp án chỉ là một phép nhân.", "If the number of choices at each step <b>does not depend</b> on earlier steps, the answer is one multiplication."], { ex, i: S, links: true, lines: [2] });
    return { answer, steps, n, k, S };
  },

  draw(st, g, { k, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.i !== undefined, room = 58, vals = Array.from({ length: S }, (_, i) => (st.ex ? st.ex[i] : run && i <= st.i ? "?" : "")); y = room;
    const c = cells("a", vals, (v, i) => (run && i === st.i ? "g0!" : run && i === st.i - k ? "g1!" : i < k ? "g2" : st.ex ? "g0" : ""));
    for (let i = k; i < S; i++) if (st.links || i === st.i) g.line("l" + i, c.X(i - k), room, c.X(i), room, { bend: Math.min(44, 12 + k * 7), c: i === st.i ? "g1" : "line", w: i === st.i ? 3 : 2 });
    if (run) { note("cc", ["số cách điền của mỗi ô", "choices for each cell"]); cells("c", vals.map((_, i) => (i <= st.i ? (i < k ? 26 : 25) : "")), (v, i) => (v === "" ? "-" : (i < k ? "g2" : "g0") + (i === st.i ? "!" : "")), { idx: false, h: 32 }); }
    if (st.p !== undefined) chips("p", [[`tích tới giờ ${st.p}`, `product so far ${st.p}`]], () => "g2");
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
