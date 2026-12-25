const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1573, Number of Ways to Split a String. Each part needs exactly a third of the ones. So the first cut can only sit between two certain ones, the second between two others, and the choices multiply. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["11001010011"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["10101"] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: ["0000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 11), p = r(0, 3); return [arr(n, () => (r(0, 3) < p ? "1" : "0")).join("")];
  },
  code: [
    ["các số 1 nằm ở đâu: vị trí[0], vị trí[1], …", "where the ones are: place[0], place[1], …"],
    ["không có số 1 nào → (n − 1)(n − 2) / 2", "no ones at all → (n − 1)(n − 2) / 2"],
    ["số lượng không chia hết cho 3 → 0,     ngược lại k = số lượng / 3", "count not divisible by 3 → 0,     otherwise k = count / 3"],
    ["cắt 1 có     vị trí[k] − vị trí[k − 1] chỗ", "cut 1 has     place[k] − place[k − 1] spots"],
    ["cắt 2 có     vị trí[2k] − vị trí[2k − 1] chỗ", "cut 2 has     place[2k] − place[2k − 1] spots"],
    ["trả về tích của hai số", "return the product"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, O = []; for (let i = 0; i < n; i++) if (s[i] === "1") O.push(i); const t = O.length, k = t / 3; let ty = t === 0 ? 0 : t % 3 ? 1 : 2, a = 0, b = 0, big = 0n; if (ty === 0) big = (BigInt(n - 1) * BigInt(n - 2)) / 2n; else if (ty === 2) { a = O[k] - O[k - 1]; b = O[2 * k] - O[2 * k - 1]; big = BigInt(a) * BigInt(b); } const answer = Number(big % 1000000007n), sm = n <= 12, G1 = ty === 2 ? [O[k - 1] + 1, O[k]] : null, G2 = ty === 2 ? [O[2 * k - 1] + 1, O[2 * k]] : null, sp = (c, d) => `${s.slice(0, c)} | ${s.slice(c, d)} | ${s.slice(d)}`, c0 = ty === 2 ? [G1[0], G2[0]] : ty === 0 ? [1, 2] : null;
    push(0, ["Cắt làm ba, số 1 chia đều", "Cut in three, with equal ones"], ["Cắt chuỗi thành <b>ba phần liền nhau, không rỗng</b>, có số chữ số 1 bằng nhau. Có mấy cách?", "Cut the string into <b>three non-empty consecutive parts</b> with the same number of ones. How many ways?"], {});
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], c0 && sm ? [`Ví dụ ${sp(...c0)}.`, `For example ${sp(...c0)}.`] : c0 ? ["Đã lấy dư nếu quá lớn.", "Reduced modulo if too large."] : [`Có ${num(t)} số 1, không chia ba được.`, `${numE(t)} one${es(t)} cannot be split in three.`], { cut: c0 });
    push(1, ["Thử mọi cặp chỗ cắt?", "Try every pair of cuts?"], [`Có ${num(((n - 1) * (n - 2)) / 2)} cặp. Chuỗi 100.000 chữ số là <b>5 tỉ</b> cặp.`, `There are ${numE(((n - 1) * (n - 2)) / 2)} pair${es(((n - 1) * (n - 2)) / 2)}. For 100,000 digits, <b>5 billion</b>.`], {});
    push(2, ty === 0 ? ["Không có số 1 nào", "No ones at all"] : [`Có ${num(t)} số 1`, `There ${t === 1 ? "is" : "are"} ${numE(t)} one${es(t)}`], ty === 0 ? [`Cắt đâu cũng được: chọn 2 trong ${num(n - 1)} khe.`, `Any cut works: choose 2 of the ${numE(n - 1)} gaps.`] : ty === 1 ? ["Không chia hết cho 3: <b>không có cách nào</b>.", "Not divisible by 3: <b>no way at all</b>."] : [`Mỗi phần phải có đúng <b>${num(k)}</b> số 1. Vậy mỗi vết cắt bị kẹp giữa hai số 1 đã biết.`, `Each part needs exactly <b>${numE(k)}</b>. So each cut is squeezed between two known ones.`], { grp: ty === 2, g1: ty === 0 ? [1, n - 1] : null, lines: ty === 0 ? [0, 1] : [0, 2] });
    if (ty === 2) { push(2, [`Vết cắt 1: ${num(a)} chỗ`, `Cut 1: ${numE(a)} spot${es(a)}`], [`Sau số 1 thứ ${num(k)}, và không quá số 1 thứ ${num(k + 1)}.`, `After one number ${numE(k)}, and no later than one number ${numE(k + 1)}.`], { grp: true, g1: G1, lines: [3] }); push(2, [`Vết cắt 2: ${num(b)} chỗ`, `Cut 2: ${numE(b)} spot${es(b)}`], [`Sau số 1 thứ ${num(2 * k)}, và không quá số 1 thứ ${num(2 * k + 1)}.`, `After one number ${numE(2 * k)}, and no later than one number ${numE(2 * k + 1)}.`], { grp: true, g1: G1, g2: G2, lines: [4] }); if (sm) [[G1[0], G2[0]], [G1[1], G2[0]], [G1[1], G2[1]]].filter((c, i, z) => z.findIndex((x) => x[0] === c[0] && x[1] === c[1]) === i).forEach((c) => push(2, ["Hai vết cắt không ảnh hưởng nhau", "The two cuts are independent"], [`${sp(...c)}: được.`, `${sp(...c)}: fine.`], { grp: true, g1: G1, g2: G2, cut: c, lines: [5] })); }
    end(ty === 2 ? [`${num(a)} × ${num(b)} = <b>${num(answer)}</b> cách.`, `${numE(a)} × ${numE(b)} = <b>${numE(answer)}</b> way${es(answer)}.`] : [`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Tìm vị trí các số 1 trong một lượt: <b>O(n)</b>.", "Find the ones in a single pass: <b>O(n)</b>."], ["Hai lựa chọn <b>không ảnh hưởng nhau</b>? Đếm riêng từng cái rồi nhân.", "Two <b>independent choices</b>? Count each on its own and multiply."], { grp: ty === 2, g1: ty === 0 ? [1, n - 1] : G1, g2: G2, lines: [ty === 0 ? 1 : ty === 1 ? 2 : 5] });
    return { answer, steps, s: sm ? s : "", O: sm ? O : [], k, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, O, k, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(40, (W - 14) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, P = (j) => x0 + j * u, y0 = y + 34, C = ["g0", "g1", "g3"]; [...s].forEach((c, i) => { const q = O.indexOf(i); g.box("c" + i, X(i), y0, u - 7, 38, { t: c, size: 18, bold: c === "1", r: 6, c: c === "1" ? (st.grp ? C[Math.min(2, Math.floor(q / k))] : "g0") : "line", fill: c === "1" ? "tint" : "pane" }); }); if (st.g1) for (let j = st.g1[0]; j <= st.g1[1]; j++) g.text("g" + j, P(j), y0 - 27, "▼", { size: 13, c: "g2" }); if (st.g2) for (let j = st.g2[0]; j <= st.g2[1]; j++) g.text("h" + j, P(j), y0 + 29, "▲", { size: 13, c: "red" }); if (st.cut) st.cut.forEach((j, q) => g.line("k" + q, P(j), y0 - 21, P(j), y0 + 21, { c: q ? "red" : "g2", w: 3.5, layer: 2 })); y = y0 + 40; }
    if (st.done) ans([`${out} cách`, `${outE} way` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
