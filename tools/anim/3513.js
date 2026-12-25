const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3513, Number of Unique XOR Triplets I. The array holds exactly 1 to n, so the order does not matter and a formula exists. Three of those numbers can build every value that has no more bits than n, and nothing beyond. Viewers play, pause, step or scrub, switch language, change speed and try random permutations.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 5, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2]] },
    ex1: { name: ["Chỉ hai số", "Only two numbers"], input: [[1, 2]] },
    ex2: { name: ["Tám số", "Eight numbers"], input: [[1, 2, 3, 4, 5, 6, 7, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9), a = arr(n, () => 0).map((_, i) => i + 1); for (let i = n - 1; i; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    ["n = độ dài mảng", "n = length of the array"],
    ["nếu n ≤ 2:   trả về n", "if n ≤ 2:   return n"],
    ["b = số bit của n", "b = number of bits of n"],
    ["trả về 2^b", "return 2^b"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, b = n.toString(2).length, z = 2 ** b, answer = n <= 2 ? n : z, tp = z / 2, sm = n <= 9, X = []; if (n > 2 && sm) { X.push([1, 2, 3, 0]); for (let v = n + 1; v < z; v++) { const w = v ^ tp; X.push(w === 1 ? [tp, 2, 3, v] : w === 2 ? [tp, 1, 3, v] : [tp, 1, w ^ 1, v]); } } const base = Array.from({ length: n }, (_, i) => i + 1);
    push(0, [`Mảng chứa đúng các số từ 1 tới ${num(n)}`, `The array holds exactly 1 to ${numE(n)}`], ["Lấy ba số, <b>được lấy trùng</b>, rồi xor. Có bao nhiêu kết quả khác nhau?", "Take three, <b>repeats allowed</b>, and XOR. How many different results?"], {});
    push(0, [`Có ${num(answer)} kết quả`, `${numE(answer)} result${es(answer)}`], ["Thứ tự trong mảng <b>không ảnh hưởng</b>.", "The order in the array <b>does not matter</b>."], { on: sm ? [...base, ...X.map((x) => x[3])] : [] });
    push(1, ["Thử mọi bộ ba, hay mọi cặp?", "Try every triple, or every pair?"], ["Với n = 100.000, riêng số cặp đã là <b>5 tỉ</b>. Phải có công thức.", "For n = 100,000 the pairs alone are <b>5 billion</b>. There must be a formula."], {});
    push(1, ["Kết quả có vượt được số bit của n?", "Can a result have more bits than n?"], [`Không. ${num(n)} có ${b} bit nên mọi kết quả <b>nhỏ hơn ${num(z)}</b>.`, `No. ${numE(n)} has ${b} bit${es(b)}, so every result is <b>below ${numE(z)}</b>.`], {});
    push(2, [n === 1 ? "Số 1 đạt được ngay" : `Các số 1 tới ${num(n)} đạt được ngay`, n === 1 ? "The number 1 is reached at once" : `1 to ${numE(n)} are reached at once`], ["Vì a xor a = 0 nên <b>a xor a xor v = v</b>.", "Since a xor a = 0, <b>a xor a xor v = v</b>."], { on: sm ? base : [], nw: sm ? base : [], lines: [0] });
    if (n <= 2) push(2, ["Không tạo thêm được gì", "Nothing more can be made"], ["Với n ≤ 2, ba số luôn <b>có hai số trùng nhau</b> và chúng triệt tiêu.", "With n ≤ 2, two of the three <b>are always equal</b> and cancel out."], { on: base, lines: [1] });
    X.slice(0, 5).forEach((x, i) => push(2, [`${num(x[3])} = ${x[0]} xor ${x[1]} xor ${x[2]}`, `${numE(x[3])} = ${x[0]} xor ${x[1]} xor ${x[2]}`], i ? [`Dùng ${tp} để bật bit cao nhất, hai số còn lại <b>ghép phần thấp</b>.`, `${tp} switches on the top bit; the other two <b>build the lower part</b>.`] : ["Từ n = 3 trở đi mới tạo được số 0.", "Zero becomes possible from n = 3 on."], { on: [...base, ...X.slice(0, i + 1).map((q) => q[3])], nw: [x[3]], x, lines: [2] }));
    if (X.length > 5) push(2, ["Các số còn lại làm y như vậy", "The rest work the same way"], [`Luôn dùng ${tp} cho bit cao nhất, nên <b>đủ mọi số dưới ${num(z)}</b>.`, `Always ${tp} for the top bit, so <b>every number below ${numE(z)}</b> appears.`], { on: [...base, ...X.map((q) => q[3])], nw: X.slice(5).map((q) => q[3]), lines: [2, 3] });
    if (n > 2 && X.length <= 5) push(2, [`Đủ mọi số dưới ${num(z)}`, `Every number below ${numE(z)}`], [`Có <b>2^${b} = ${num(z)}</b> giá trị.`, `That is <b>2^${b} = ${numE(z)}</b> values.`], { on: sm ? [...base, ...X.map((q) => q[3])] : [], lines: [3] });
    end([`Đáp án: <b>${num(answer)}</b>.`, `Answer: <b>${numE(answer)}</b>.`], ["Chỉ đếm số bit của n: <b>O(log n)</b>.", "Just count the bits of n: <b>O(log n)</b>."], ["Đầu vào là <b>hoán vị của 1 … n</b>? Đáp án có thể chỉ phụ thuộc n.", "The input is a <b>permutation of 1 … n</b>? The answer may depend on n only."], { on: sm ? [...base, ...X.map((q) => q[3])] : [], lines: [n <= 2 ? 1 : 3] });
    return { answer, steps, A, n, b, z, sm };
  },

  draw(st, g, { A, n, b, z, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const x = st.x, on = new Set(st.on || []), nw = new Set(st.nw || []), use = x ? x.slice(0, 3) : []; cells("a", A, (v) => (use.includes(v) ? "g1!" : "g3"), { idx: false, max: 42, h: 34 }); y += 4; note("h", [`các giá trị dưới ${z}:`, `values below ${z}:`], { size: 13 }); const k = Math.min(8, z); for (let q = 0; q < z; q += k) cells("s" + q, Array.from({ length: k }, (_, i) => q + i), (v) => (on.has(v) ? "g2" + (nw.has(v) ? "!" : "") : "-"), { idx: false, max: 38, h: 32, size: 16 });
    if (n > 2) { y += 6; const rows = x ? x.map((v) => [...v.toString(2).padStart(b, "0")]) : Array.from({ length: 4 }, () => Array(b).fill("")); table("t", rows, (v, i) => (!x ? "" : v === "1" ? (i === 3 ? "g2!" : "g1") : i === 3 ? "g2" : "-"), { side: x ? x.map((v, i) => (i === 3 ? "= " + v : String(v))) : ["", "", "", ""], sw: 60, max: 40, h: 26, size: 15 }); note("n", ["viết theo bit: hàng cuối là kết quả xor", "in bits: the last row is the XOR"], { size: 13 }); } }
    if (st.done) ans([`${answer} giá trị`, `${answer} value${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
