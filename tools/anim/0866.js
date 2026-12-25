const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 866, Prime Palindrome. Build palindromes by mirroring 1, 2, 3, … instead of hunting for them. Those with an even number of digits are all divisible by 11, so only odd lengths need a prime test. Viewers play, pause, step or scrub, switch language, change speed and try random a number up to twenty million.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1000] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6] },
    ex1: { name: ["Trường hợp riêng của 11", "The special case 11"], input: [8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 3) ? r(1, 1200) : r(1, 20000000)];
  },
  code: [
    ["nếu 8 ≤ n ≤ 11: trả về 11", "if 8 ≤ n ≤ 11: return 11"],
    ["với gốc = 1, 2, 3, …:", "for root = 1, 2, 3, …:"],
    ["    p = gốc + gốc viết ngược,     bỏ chữ số giữa bị lặp", "    p = root + root reversed,     without repeating the middle"],
    ["    nếu p ≥ n và p nguyên tố:     trả về p", "    if p ≥ n and p is prime:     return p"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const fc = (x) => { if (x < 2) return 1; for (let d = 2; d * d <= x; d++) if (x % d === 0) return d; return 0; }, mir = (q) => { const s = String(q); return +(s + [...s].reverse().slice(1).join("")); }, C = []; let answer = 0, lo = 1; if (n >= 8 && n <= 11) answer = 11; else { const len = String(n).length; if (len > 1) lo = 10 ** Math.floor(len / 2); if (len === 1) lo = 1; for (let q = lo; ; q++) { const p = mir(q); if (p < n) continue; const f = fc(p); C.push([q, p, f]); if (!f) { answer = p; break; } } } const cnt = answer - n + 1, why = (p, f) => (p === 1 ? ["1 không phải số nguyên tố", "1 is not a prime"] : [`${num(p)} = ${num(f)} × ${num(p / f)}`, `${numE(p)} = ${numE(f)} × ${numE(p / f)}`]), L = C.map(([q, p, f]) => [String(q), String(p), f ? why(p, f) : ["nguyên tố", "prime"]]);
    push(0, ["Số vừa nguyên tố vừa đối xứng", "Both prime and a palindrome"], [`Tìm số nhỏ nhất từ <b>${num(n)}</b> trở lên, vừa là <b>số nguyên tố</b>, vừa <b>đọc xuôi ngược như nhau</b>.`, `Find the smallest number from <b>${numE(n)}</b> up that is <b>prime</b> and <b>reads the same both ways</b>.`], { w: String(n), k: 0 });
    push(0, [`Đáp án là ${num(answer)}`, `The answer is ${numE(answer)}`], [`Mọi số từ ${num(n)} tới trước đó đều hỏng ít nhất một điều kiện.`.replace(/^.*$/, (m) => (answer === n ? "Chính n đã thỏa cả hai điều kiện." : m)), answer === n ? "n itself meets both conditions." : `Every number from ${numE(n)} up to there fails at least one condition.`], { w: String(answer), ok: 1, k: 0 });
    push(1, ["Đếm lên từng số một?", "Count up one by one?"], [`Ở đây phải xem <b>${num(cnt)}</b> số. Tệ hơn: <b>không có</b> số nào 8 chữ số thỏa, nên từ 10 triệu phải đếm qua hơn <b>90 triệu</b> số mới tới 100030001.`, `Here that means looking at <b>${numE(cnt)}</b> number${es(cnt)}. Worse: <b>none</b> with 8 digits works, so from 10 million you count through over <b>90 million</b> before 100030001.`], { w: String(n), k: 0 });
    push(2, ["Số chữ số chẵn thì chia hết cho 11", "An even length means divisible by 11"], ["Lấy 1221: cộng trừ xen kẽ 1 − 2 + 2 − 1 = <b>0</b>, đó là dấu hiệu chia hết cho 11. Số đối xứng độ dài chẵn nào cũng vậy, nên chỉ có <b>11</b> là nguyên tố.", "Take 1221: alternating 1 − 2 + 2 − 1 = <b>0</b>, the sign of a multiple of 11. Every palindrome of even length does this, so only <b>11</b> itself is prime."], { w: "1221", sg: 1, k: 0, lines: [0] });
    if (!C.length) push(2, ["n từ 8 tới 11: đáp án 11", "n from 8 to 11: the answer is 11"], ["8, 9 không nguyên tố, 10 không đối xứng, 11 thỏa cả hai.", "8 and 9 are not prime, 10 is no palindrome, 11 is both."], { w: "11", ok: 1, k: 0, lines: [0] }); else { push(2, ["Sinh ra số đối xứng, khỏi đi tìm", "Build palindromes, do not hunt"], [`Lấy một <b>gốc</b> rồi viết ngược nó ra sau, không lặp chữ số giữa: ${L[0][0]} → <b>${L[0][1]}</b>. Gốc tăng dần thì số cũng tăng dần.`, `Take a <b>root</b> and write it backwards after itself, not repeating the middle digit: ${L[0][0]} → <b>${L[0][1]}</b>. Growing roots give growing numbers.`], { w: L[0][1], mi: 1, k: 0, lines: [1, 2] }); const one = (i) => push(2, C[i][2] ? [`Gốc ${L[i][0]}: ${L[i][1]} hỏng`, `Root ${L[i][0]}: ${L[i][1]} fails`] : [`Gốc ${L[i][0]}: ${L[i][1]} nguyên tố`, `Root ${L[i][0]}: ${L[i][1]} is prime`], C[i][2] ? [`${L[i][2][0]}.`, `${L[i][2][1]}.`] : ["Đây là số đầu tiên thỏa cả hai điều kiện, dừng lại.", "The first to meet both conditions, stop."], { w: L[i][1], mi: 1, ok: C[i][2] ? 0 : 1, bad: C[i][2] ? 1 : 0, k: i + 1, lines: [1, 2, 3] }); if (C.length <= 9) C.forEach((_, i) => one(i)); else { [0, 1, 2, 3].forEach(one); push(2, [`Thêm ${num(C.length - 5)} gốc nữa`, `${numE(C.length - 5)} more roots`], ["Đều có ước số nên bị loại.", "All have a divisor and are dropped."], { w: L[C.length - 2][1], mi: 1, bad: 1, k: C.length - 1, lines: [1, 2, 3] }); one(C.length - 1); } }
    end([`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], [`Chỉ kiểm tra ${num(Math.max(1, C.length))} số thay vì ${num(cnt)}. Lớn nhất cũng chỉ khoảng <b>10.000 gốc</b>, mỗi số thử chia tới √p.`, `Only ${numE(Math.max(1, C.length))} tested instead of ${numE(cnt)}. At worst about <b>10,000 roots</b>, each tested by division up to √p.`], ["Điều kiện hiếm thì <b>sinh ra</b> những số thỏa nó, đừng duyệt hết rồi kiểm tra.", "For a rare property, <b>generate</b> the numbers that have it instead of testing them all."], { w: String(answer), ok: 1, k: C.length });
    return { answer, steps, L: C.length > 9 ? [...L.slice(0, 4), ["…", "…", ["", ""]], L[C.length - 1]] : L, tot: C.length, answer };
  },

  draw(st, g, { L, tot, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const d = st.w.length, u = Math.min(38, (W - 20) / d), x0 = W / 2 - (d * u) / 2, cy = y + 34, h2 = Math.ceil(d / 2); if (st.mi) { g.text("rt", x0 + (h2 * u) / 2, y + 6, ["gốc", "root"], { size: 12.5, c: "g1" }); if (d > 1) g.text("mr", x0 + h2 * u + ((d - h2) * u) / 2, y + 6, d > 4 ? ["viết ngược", "mirrored"] : ["ngược", "back"], { size: 12.5, c: "g0" }); } [...st.w].forEach((c, i) => { g.box("d" + i, x0 + (i + 0.5) * u, cy, u - 4, 36, { t: c, size: Math.min(19, u * 0.6), bold: true, r: 7, c: st.ok ? "g2" : st.bad ? "red" : st.mi ? (i < h2 ? "g1" : "g0") : st.sg ? "g3" : "soft", fill: "tint" }); if (st.sg) g.text("s" + i, x0 + (i + 0.5) * u, cy + 30, i % 2 ? "−" : "+", { size: 17, bold: true, c: i % 2 ? "red" : "g2" }); }); y = cy + 44; const lg = tot > 9; if (L.length) { const rows = L.map((r, i) => [r, i]), on = (i) => (lg ? (i < 4 ? st.k > i : i === 4 ? st.k >= tot - 1 : st.k >= tot) : st.k > i); note("hd", ["gốc → số đối xứng", "root → palindrome"], { size: 12.5, c: "soft" }); const y0 = y + 12; rows.forEach(([r, i]) => { const c = on(i), ls = i === L.length - 1, Yy = y0 + i * 25; g.box("rb" + i, W / 2, Yy, Math.min(W - 16, 330), 22, { r: 6, c: !c ? "line" : ls ? "g2" : "soft", fill: c && ls ? "tint" : "pane" }); if (c) { const a = W / 2 - Math.min(W - 16, 330) / 2 + 10, b = W / 2 + Math.min(W - 16, 330) / 2 - 10; g.text("ra" + i, a, Yy, r[0] === "…" ? "…" : `${r[0]} → ${r[1]}`, { size: 12.5, bold: true, a: "start" }); if (r[2][0]) g.text("rc" + i, b, Yy, r[2], { size: 12, c: ls ? "g2" : "red", a: "end" }); } }); y = y0 + (L.length - 1) * 25 + 18; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
