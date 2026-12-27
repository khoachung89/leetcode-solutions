const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2485, Find the Pivot Integer. The left sum and the right sum both contain x, so together they are the full sum plus x. If they are equal, x times x equals the full sum, so just test whether 1 + 2 + … + n is a perfect square. Viewers play, pause, step or scrub, switch language, change speed and try random values of n from 1 to 14.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8] },
    ex1: { name: ["Không có điểm xoay", "No pivot"], input: [4] },
    ex2: { name: ["Chỉ có số 1", "Only the number 1"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 3) ? r(2, 14) : [1, 8][r(0, 1)]];
  },
  code: [
    "total = n * (n + 1) // 2",
    "x = isqrt(total)",
    "return x if x * x == total else -1",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sum = (a, b) => (a + b) * (b - a + 1) / 2, S = sum(1, n), q = Math.floor(Math.sqrt(S)), answer = q * q === S ? q : -1; let plain = -1; for (let x = 1; x <= n; x++) if (sum(1, x) === sum(x, n)) plain = x;
    if (answer !== plain) throw new Error("recorded run differs from trying every x");
    const mid = Math.max(1, Math.floor(n / 2)), L = sum(1, mid), R = sum(mid, n), ok = answer > 0, seq = (a, b) => (b - a > 3 ? `${a} + ${a + 1} + … + ${b}` : Array.from({ length: b - a + 1 }, (_, i) => a + i).join(" + ")), show = { x: q };
    push(0, ["Tìm x để hai bên bằng nhau", "Find x that balances both sides"], [`Tổng từ 1 tới x phải bằng tổng từ x tới ${n}. Số x được tính ở <b>cả hai bên</b>. Không có thì trả về −1.`, `The sum from 1 to x must equal the sum from x to ${n}. The number x counts on <b>both sides</b>. If there is none, return −1.`], {});
    push(0, ok ? [`Đáp án: x = ${q}`, `The answer: x = ${q}`] : ["Không có x nào: −1", "There is no such x: −1"], ok ? [`Bên trái ${num(sum(1, q))}, bên phải ${num(sum(q, n))}.`, `Left ${numE(sum(1, q))}, right ${numE(sum(q, n))}.`] : ["Với mọi x, hai bên luôn lệch nhau.", "For every x, the two sides differ."], ok ? show : {});
    push(1, L === R ? [`Thử x = ${mid}`, `Try x = ${mid}`] : [`Chọn số ở giữa, x = ${mid}: lệch`, `Take the middle, x = ${mid}: not balanced`], L === R ? ["Ở đây hai bên bằng nhau ngay, nhưng n lớn thì không đoán được như vậy.", "Here both sides match at once, but for a large n guessing does not work."] : [`Bên trái chỉ có <b>${num(L)}</b>, bên phải tới <b>${num(R)}</b>. Các số bên phải lớn hơn nhiều.`.replace("chỉ có", L < R ? "chỉ có" : "có").replace("tới", L < R ? "tới" : "chỉ").replace("Các số bên phải lớn hơn nhiều.", L < R ? "Các số bên phải lớn hơn." : ""), `Left is ${L < R ? "only " : ""}<b>${numE(L)}</b>, right is <b>${numE(R)}</b>.` + (L < R ? " The numbers on the right are larger." : "")], { x: mid });
    push(1, ["Thử mọi x thì được, nhưng thừa", "Trying every x works, but is too much"], ["Mỗi x lại cộng hai tổng từ đầu: <b>O(n²)</b>. Hãy viết điều kiện thành <b>phương trình</b> và giải nó.", "Adding both sums afresh for each x is <b>O(n²)</b>. Write the condition as an <b>equation</b> and solve it instead."], {});
    push(2, [`Tổng tất cả: S = ${num(S)}`, `The full sum: S = ${numE(S)}`], [`${n} · ${n + 1} : 2 = <b>${num(S)}</b>, không cần cộng từng số.`, `${n} · ${n + 1} ÷ 2 = <b>${numE(S)}</b>, with no adding one by one.`], { S: 1, lines: [0] });
    push(2, ["Hai bên cộng lại là S + x", "Both sides together make S + x"], ["Vì x bị tính <b>hai lần</b>. Hai bên bằng nhau thì hai lần bên trái cũng là S + x.", "Because x is counted <b>twice</b>. If the sides are equal, twice the left side is S + x too."], { S: 1, x: q, eq: 1 });
    push(2, ["Rút gọn: x · x = S", "Simplify: x · x = S"], ["Bên trái là x · (x + 1) : 2, gấp đôi lên là x · x + x. Bớt x ở hai vế, còn <b>x · x = S</b>.", "The left side is x · (x + 1) ÷ 2, and twice that is x · x + x. Take x from both sides: <b>x · x = S</b>."], { S: 1, eq: 2 });
    push(2, [`Căn bậc hai của ${num(S)}, làm tròn xuống: ${q}`, `The square root of ${numE(S)}, rounded down: ${q}`], [`Chỉ còn đúng một ứng viên: x = ${q}.`, `Only one candidate is left: x = ${q}.`], { S: 1, eq: 2, x: q, plain: 1, lines: [1] });
    push(2, ok ? [`${q} · ${q} = ${num(S)}: đúng`, `${q} · ${q} = ${numE(S)}: it fits`] : [`${q} · ${q} = ${num(q * q)}, không phải ${num(S)}`, `${q} · ${q} = ${numE(q * q)}, not ${numE(S)}`], n === 1 ? ["Hai bên đều chỉ có số 1.", "Both sides hold just the 1."] : ok ? [`Kiểm lại: ${seq(1, q)} = ${num(sum(1, q))}, và ${seq(q, n)} = ${num(sum(q, n))}.`, `Check: ${seq(1, q)} = ${numE(sum(1, q))}, and ${seq(q, n)} = ${numE(sum(q, n))}.`] : [`Số tiếp theo ${q + 1} · ${q + 1} = ${num((q + 1) ** 2)} đã vượt quá. S không là <b>số chính phương</b>.`, `The next one, ${q + 1} · ${q + 1} = ${numE((q + 1) ** 2)}, is already too large. S is not a <b>perfect square</b>.`], { S: 1, eq: 2, x: q, lines: [2] });
    end(ok ? [`Điểm xoay là <b>x = ${q}</b>.`, `The pivot is <b>x = ${q}</b>.`] : [`${num(S)} không là số chính phương: <b>−1</b>.`, `${numE(S)} is not a perfect square: <b>−1</b>.`], ["Vài phép tính: <b>O(1)</b> thời gian và bộ nhớ.", "A few operations: <b>O(1)</b> time and memory."], ["Điều kiện là <b>hai tổng bằng nhau</b>? Thử viết thành phương trình trước khi lặp. Bài họ hàng: 724, 1991.", "Is the condition <b>two equal sums</b>? Try an equation before a loop. Related: 724, 1991."], ok ? show : {});
    return { answer, steps, n, S };
  },

  draw(st, g, { n, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const x = st.x, A = Array.from({ length: n }, (_, i) => i + 1), sum = (a, b) => (a + b) * (b - a + 1) / 2;
    y += 4; bars("b", A, 92, (v) => (!x ? "g4" : v === x ? "g1#" : v < x ? "g0#" : "g3#"), { max: 40 });
    if (x) { const Lf = sum(1, x), Rt = sum(x, n), wd = W - 24, mx = Math.max(Lf, Rt), same = Lf === Rt && !st.plain; y += 2; [["l", ["từ 1 tới x", "from 1 to x"], Lf, "g0"], ["r", ["từ x tới n", "from x to n"], Rt, "g3"]].forEach(([k, nm, v, c]) => { g.text("n" + k, 12, y + 8, g.t(nm) + ": " + v, { size: 14, a: "start", bold: true, c: same ? "g2" : c }); const w = Math.max(4, v / mx * wd); g.box("h" + k, 12 + w / 2, y + 26, w, 14, { t: "", r: 3, c: same ? "g2" : c, fill: "solid" }); y += 42; }); note("lg", [`cam: x = ${x}, có mặt ở cả hai bên`, `orange: x = ${x}, on both sides`], { size: 13 }); }
    if (st.S) note("ss", `S = ${S}`, { size: 17, bold: true, c: "ink" });
    if (st.eq === 1) note("eq", ["trái + phải = S + x", "left + right = S + x"], { size: 16, bold: true, c: "g1" });
    if (st.eq === 2) note("eq", "x · x = S", { size: 17, bold: true, c: "g1" });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
