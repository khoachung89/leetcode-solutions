const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1404, Number of Steps to Reduce a Number in Binary Representation to One. Halving drops the last bit; adding one turns it into 0 and sends a carry to the left. So eat the bits from right to left, remembering only the carry. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1011010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1101"] },
    ex1: { name: ["Toàn bit 1", "All ones"], input: ["11111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return ["1" + arr(r(0, 8), () => r(0, 1)).join("")];
  },
  code: [
    ["bước = 0,     nhớ = 0", "steps = 0,     carry = 0"],
    ["đi từ bit cuối tới sát bit đầu:     x = bit + nhớ", "from the last bit up to just after the first:     x = bit + carry"],
    ["    x = 1  (số lẻ):     cộng 1 rồi chia đôi:     bước + 2,     nhớ = 1", "    x = 1  (odd):     add 1, then halve:     steps + 2,     carry = 1"],
    ["    x = 0 hoặc 2  (số chẵn):     chia đôi:     bước + 1,     nhớ giữ nguyên", "    x = 0 or 2  (even):     halve:     steps + 1,     carry unchanged"],
    ["trả về bước + nhớ          (còn nhớ thì bit đầu thành 10, chia thêm một lần)", "return steps + carry          (with a carry the first bit becomes 10: one more halving)"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 11, T = []; let c = 0, k = 0; for (let i = n - 1; i > 0; i--) { const b = +s[i], x = b + c, c0 = c; if (x === 1) { k += 2; c = 1; } else k++; T.push({ i, b, c0, x, c, k, d: x === 1 ? 2 : 1 }); } const answer = k + c, v = sm ? parseInt(s, 2) : 0, seq = []; if (sm) { let q = v; seq.push(q); while (q > 1 && seq.length < 60) { q = q % 2 ? q + 1 : q / 2; seq.push(q); } if (seq.length - 1 !== answer) throw new Error("steps"); } const way = (a) => (a.length <= 16 ? a.join(" → ") : a.slice(0, 15).join(" → ") + " → …");
    push(0, ["Đưa số nhị phân về 1", "Bring a binary number down to 1"], [`${sm ? `<b>${s}</b> là số ${num(v)}. ` : ""}Số chẵn thì <b>chia đôi</b>, số lẻ thì <b>cộng 1</b>, lặp tới khi còn 1. Mất bao nhiêu bước?`, `${sm ? `<b>${s}</b> is ${numE(v)}. ` : ""}If even, <b>halve</b> it; if odd, <b>add 1</b>. Repeat until it is 1. How many steps?`], { k: 0 });
    push(0, [`${num(answer)} bước`, `${numE(answer)} step${es(answer)}`], sm ? [way(seq), way(seq)] : ["Số quá dài để viết ra.", "The number is too long to write out."], { k: 0 });
    push(1, ["Đổi ra số rồi làm từng bước?", "Convert it and simulate?"], ["Chuỗi có thể dài <b>500 bit</b>, không vừa kiểu số thường. Dùng số lớn thì mỗi bước lại phải sửa cả con số.", "The string may have <b>500 bits</b>, far beyond a normal integer. With big numbers every step touches the whole value."], { k: 0 });
    push(2, ["Nhìn hai phép đó trên các bit", "See both moves on the bits"], ["Chia đôi là <b>bỏ bit cuối</b>. Cộng 1 vào số lẻ thì bit cuối thành 0 và <b>nhớ 1</b> sang trái. Vậy cứ ăn dần từ phải sang trái.", "Halving <b>drops the last bit</b>. Adding 1 to an odd number turns that bit into 0 and <b>carries 1</b> to the left. So eat the bits from right to left."], { k: 0, lines: [0, 1] });
    if (sm) T.forEach((t, z) => push(2, [`${t.b} + nhớ ${t.c0} = ${t.x}: thêm ${t.d} bước`, `${t.b} + carry ${t.c0} = ${t.x}: ${t.d} more step${es(t.d)}`], t.x === 1 ? ["Số đang lẻ: cộng 1, rồi bỏ bit cuối. Có nhớ sang trái.", "The number is odd: add 1, then drop the last bit. A carry moves left."] : t.x === 2 ? ["1 + 1 = 10: bit cuối là 0, số chẵn, bỏ nó. <b>Vẫn còn nhớ</b>.", "1 + 1 = 10: the last bit is 0, the number is even, drop it. <b>The carry stays</b>."] : ["Số đang chẵn: bỏ bit cuối.", "The number is even: drop the last bit."], { k: z + 1, now: t.i, c0: t.c0, c: t.c, lines: t.x === 1 ? [1, 2] : [1, 3] })); else push(2, ["Mỗi bit một lần", "Each bit once"], ["Chỉ cần mang theo số nhớ.", "Only the carry has to be remembered."], { k: 0, lines: [1, 2, 3] });
    if (sm) push(2, c ? ["Bit đầu: 1 + nhớ 1 = 10", "First bit: 1 + carry 1 = 10"] : ["Còn đúng bit đầu là 1", "Only the leading 1 is left"], c ? ["Thêm một lần chia đôi nữa là còn 1.", "One more halving leaves 1."] : ["Không còn nhớ, xong.", "No carry, so we are done."], { k: T.length, c0: c, c, now: 0, fin: 1, lines: [4] });
    end([`<b>${num(answer)}</b> bước.`, `<b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi bit xét một lần, chỉ nhớ một chữ số: <b>O(n)</b>.", "Each bit once, remembering a single digit: <b>O(n)</b>."], ["Số quá lớn? Xem phép tính <b>làm gì với từng bit</b> thay vì đổi ra số.", "Number too big? See what the operation <b>does to each bit</b> instead of converting."], { k: T.length, fin: 1, lines: [4] });
    return { answer, steps, s: sm ? s : "", D: sm ? T.map((t) => t.d) : [], K: sm ? T.map((t) => t.k) : [], cr: c, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, D, K, cr, n, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 62, u = Math.min(46, (W - sw - 10) / n), x0 = Math.max(sw, W / 2 - (n * u) / 2 + 22), X = (i) => x0 + (i + 0.5) * u, yc = y + 16, yb = yc + 42, yd = yb + 44; [["nhớ", "carry"], ["bit", "bit"], ["bước", "steps"]].forEach((nm, r) => g.text("l" + r, x0 - 8, [yc, yb, yd][r], nm, { size: 13.5, c: "soft", a: "end" })); const lo = n - st.k; for (let i = 0; i < n; i++) { const dn = i >= lo, cur = st.now === i; g.box("s" + i, X(i), yb, u - 6, 38, { t: s[i], size: 18, bold: true, r: 7, c: cur ? "g1" : dn ? "line" : s[i] === "1" ? "g0" : "soft", fill: dn && !cur ? "pane" : "tint", on: cur }); if (dn) g.text("d" + i, X(i), yd, "+" + D[n - 1 - i], { size: 15, bold: true, c: D[n - 1 - i] === 2 ? "g1" : "g2" }); } if (st.fin && cr) g.text("d0", X(0), yd, "+1", { size: 15, bold: true, c: "g2" }); if (st.now != null) g.box("cr", X(st.now), yc, 26, 26, { t: String(st.c0), size: 15, bold: true, r: 13, c: st.c0 ? "g3" : "soft", fill: "tint" }); y = yd + 18; const tot = st.fin ? answer : st.k ? K[st.k - 1] : 0; chips("t", [g.t(["đã: ", "so far: "]) + tot + g.t([" bước", tot === 1 ? " step" : " steps"])], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([`${out} bước`, `${outE} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
