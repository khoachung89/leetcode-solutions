const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 553, Optimal Division. Write the whole thing as one fraction. The first number is always on top and the second always below, whatever the brackets. All the others can be lifted to the top, and one single pair of brackets does it. Viewers play, pause, step or scrub, switch language, change speed and try random two to six numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[60, 6, 5, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1000, 100, 10, 2]] },
    ex1: { name: ["Chỉ có hai số", "Only two numbers"], input: [[6, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(2, 12))];
  },
  code: [
    ["một số:     trả về chính nó", "one number:     return it"],
    ["hai số:     trả về a/b", "two numbers:     return a/b"],
    ["còn lại:     trả về a/(b/c/d/…)", "otherwise:     return a/(b/c/d/…)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = n === 1 ? String(A[0]) : n === 2 ? A.join("/") : `${A[0]}/(${A.slice(1).join("/")})`, v0 = A.slice(1).reduce((a, b) => a / b, A[0]), rest = A.slice(2).reduce((a, b) => a * b, 1), v1 = n === 1 ? A[0] : (A[0] * rest) / A[1], F = (v) => (Number.isInteger(v) ? num(v) : num(+v.toPrecision(3)).replace(/^(\d+)\.(\d+)$/, (q, a, b) => (Number.isInteger(+v.toPrecision(3)) ? q : a + "," + b))), FE = (v) => (Number.isInteger(v) ? numE(v) : +v.toPrecision(3) % 1 ? String(+v.toPrecision(3)) : numE(+v.toPrecision(3))), cat = (k) => { let c = 1; for (let i = 0; i < k; i++) c = (c * 2 * (2 * i + 1)) / (i + 2); return Math.round(c); }, ways = cat(n - 1);
    push(0, ["Đặt ngoặc để kết quả lớn nhất", "Place brackets for the largest result"], [`<b>${A.join(" / ")}</b>${n > 1 ? " chia lần lượt từ trái sang" : ""}. Được thêm dấu ngoặc, <b>không đổi thứ tự</b> các số. Không để ngoặc thừa.`, `<b>${A.join(" / ")}</b>${n > 1 ? ", divided from left to right" : ""}. You may add brackets but <b>not change the order</b>. No needless brackets.`], { m: 0 });
    push(0, [answer, answer], [n > 2 ? `Bằng <b>${F(v1)}</b>. Không có ngoặc thì chỉ bằng ${F(v0)}.` : "Không cần dấu ngoặc nào.", n > 2 ? `It equals <b>${FE(v1)}</b>. Without brackets it is just ${FE(v0)}.` : "No brackets are needed."], { m: 2 });
    push(1, ["Thử mọi cách đặt ngoặc?", "Try every way to place brackets?"], [`${num(n)} số có <b>${num(ways)}</b> cách; 10 số là 4.862 cách. Được, nhưng có một nhận xét làm <b>biến mất</b> hết việc thử.`, `${numE(n)} number${es(n)} give${n === 1 ? "s" : ""} <b>${numE(ways)}</b> way${es(ways)}; 10 numbers give 4,862. Possible, but one remark makes all the trying <b>vanish</b>.`], { m: 0 });
    if (n > 1) { push(2, [`${A[0]} luôn ở trên, ${A[1]} luôn ở dưới`, `${A[0]} is always on top, ${A[1]} below`], [`Viết thành một phân số. Không gì đứng trước để chia ${A[0]}. Còn ${A[1]} đứng ngay sau dấu chia đầu tiên, nên ngoặc kiểu gì nó cũng <b>là số chia</b>.`, `Write it as one fraction. Nothing stands before ${A[0]} to divide it. And ${A[1]} comes right after the first division sign, so it is <b>a divisor</b> whatever the brackets.`], { m: 1, f: 1, lines: n === 2 ? [1] : [] }); if (n > 2) { push(2, ["Không ngoặc: mọi số sau nằm dưới", "No brackets: all the rest below"], [`Mỗi dấu chia đẩy thêm một số xuống mẫu. Được ${F(v0)}, <b>nhỏ nhất có thể</b>.`, `Every sign pushes one more number down. The value is ${FE(v0)}, <b>as small as it gets</b>.`], { m: 1 }); push(2, ["Chia cho một phép chia là nhân lên", "Dividing by a division multiplies"], [`${A[1]}/${A[2]}${n > 3 ? "/…" : ""} trong ngoặc <b>nhỏ đi</b>, nên cả biểu thức lớn lên. Mọi số từ ${A[2]} trở đi được <b>đưa lên trên</b>.`, `Inside the brackets ${A[1]}/${A[2]}${n > 3 ? "/…" : ""} <b>gets smaller</b>, so the whole grows. Every number from ${A[2]} on is <b>lifted to the top</b>.`], { m: 2, lines: [2] }); push(2, [`${A[0]}${A.slice(2).map((v) => " × " + v).join("")} : ${A[1]} = ${F(v1)}`, `${A[0]}${A.slice(2).map((v) => " × " + v).join("")} / ${A[1]} = ${FE(v1)}`], ["Trên đã có mọi số có thể lên, dưới chỉ còn số bắt buộc. <b>Không cách nào hơn được.</b>", "On top is all that can go there, below only what must. <b>Nothing can beat it.</b>"], { m: 2, f: 1, lines: [2] }); } else push(2, ["Chỉ có một cách", "There is only one way"], ["Hai số thì ngoặc không thay đổi gì.", "With two numbers brackets change nothing."], { m: 2, lines: [1] }); } else push(2, ["Chỉ có một số", "Just one number"], ["Không có gì để chia.", "Nothing to divide."], { m: 2, lines: [0] });
    end([`<b>${answer}</b>`, `<b>${answer}</b>`], ["Chỉ việc viết chuỗi ra: <b>O(n)</b>.", "Just write the string: <b>O(n)</b>."], ["Trước khi thử mọi cách, hỏi: <b>điều gì luôn đúng</b> dù chọn thế nào?", "Before trying everything ask: <b>what is always true</b>, whatever we choose?"], { m: 2 });
    return { answer, steps, A, n, v0: F(v0), v1: F(v1), answer };
  },

  draw(st, g, { A, n, v0, v1, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const br = st.m === 2 && n > 2, tk = []; A.forEach((v, i) => { if (i) tk.push(["/", "s" + i]); if (br && i === 1) tk.push(["(", "po"]); tk.push([String(v), "n" + i]); }); if (br) tk.push([")", "pc"]); const wd = tk.map(([t, k]) => (k[0] === "n" ? t.length * 10 + 14 : 13)), sum = wd.reduce((a, b) => a + b, 0), sc = Math.min(1, (W - 10) / sum), yy = y + 20; let x = (W - sum * sc) / 2; tk.forEach(([t, k], i) => { const cx = x + (wd[i] * sc) / 2; if (k[0] === "n") g.box("e" + k, cx, yy, wd[i] * sc - 2, 32, { t, size: Math.max(11, 17 * sc), bold: true, r: 6, c: k === "n0" ? "g2" : k === "n1" ? "g1" : "g0", fill: "tint" }); else g.text("e" + k, cx, yy, t, { size: t === "/" ? 18 : 24, bold: true, c: t === "/" ? "soft" : "red" }); x += wd[i] * sc; }); y = yb0(y); function yb0(v) { return v + 54; } if (n > 1) { const up = A.map((_, i) => i).filter((i) => i === 0 || (st.m === 2 && i > 1)), dn = A.map((_, i) => i).filter((i) => i === 1 || (st.m < 2 && i > 1)), show = st.m > 0, bw = 46, yl = y + 48; const row = (L, cy) => { const s = L.length * bw + (L.length - 1) * 14, q = Math.min(1, (W - 40) / s); L.forEach((i, j) => { const cx = W / 2 - (s * q) / 2 + (j * (bw + 14) + bw / 2) * q; g.box("f" + i, cx, cy, bw * q, 32, { t: String(A[i]), size: Math.max(11, Math.min(17, (bw * q - 4) / (String(A[i]).length * 0.58))), bold: true, r: 6, c: i === 0 ? "g2" : i === 1 ? "g1" : "g0", fill: st.f && i < 2 ? "solid" : "tint" }); if (j) g.text("m" + i, cx - ((bw + 14) / 2) * q, cy, "×", { size: 14, c: "soft" }); }); return s * q; }; if (show) { const a = row(up, yl - 26), b = row(dn, yl + 26), w2 = Math.max(a, b) / 2 + 12; g.line("fl", W / 2 - w2, yl, W / 2 + w2, yl, { c: "ink", w: 2.4 }); } y = yl + 54; const vl = st.m === 2 ? v1 : v0; note("vv", show ? [`= ${vl}`, `= ${vl.replace(/[.,]/g, (q) => (q === "." ? "," : "."))}`] : [" ", " "], { size: 16, bold: true, c: st.m === 2 ? "g2" : "red" }); }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
