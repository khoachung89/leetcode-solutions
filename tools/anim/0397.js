const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 397, Integer Replacement. Look at the last two binary digits of an odd number. Go to the neighbour that divides by four, because it can be halved twice in a row; only the number 3 is an exception. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 2 to 250.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [23] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7] },
    ex1: { name: ["Nhiều bit 1", "Many one bits"], input: [59] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 250)];
  },
  code: [
    ["khi n khác 1:", "while n is not 1:"],
    ["    n chẵn:     n = n / 2", "    n is even:     n = n / 2"],
    ["    n bằng 3, hoặc đuôi nhị phân là 01:     n = n − 1", "    n is 3, or ends in 01 in binary:     n = n − 1"],
    ["    đuôi nhị phân là 11:     n = n + 1", "    ends in 11 in binary:     n = n + 1"],
    ["    bước += 1", "    steps += 1"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = []; let v = N; while (v !== 1) { const o = v % 2 === 0 ? 0 : v === 3 || v % 4 === 1 ? -1 : 1, w = o ? v + o : v / 2; S.push({ v, o, w }); v = w; } const answer = S.length, V = [N, ...S.map((t) => t.w)], B = Math.max(...V.map((x) => x.toString(2).length)), sm = V.length <= 11 && B <= 9, mi = []; { let x = N; mi.push(x); while (x !== 1) { x = x % 2 ? x - 1 : x / 2; mi.push(x); } } const mc = mi.length - 1, ch = (a, f) => (a.length > 14 ? [...a.slice(0, 11).map(f), "…"] : a.map(f)).join(" → ");
    push(0, [`Đưa ${num(N)} về 1 trong ít bước nhất`, `Bring ${numE(N)} to 1 in the fewest steps`], ["Số chẵn thì <b>chia đôi</b>. Số lẻ thì được chọn <b>cộng 1 hoặc trừ 1</b>.", "An even number is <b>halved</b>. An odd one may <b>go up or down by 1</b>, as you choose."], { k: 0 });
    push(0, [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`], [ch(V, num) + ".", ch(V, numE) + "."], { k: V.length - 1, all: 1 });
    push(1, ["Số lẻ thì cứ trừ 1 cho nhỏ đi?", "Always subtract 1 to get smaller?"], mc > answer ? [`${ch(mi, num)}: mất <b>${num(mc)}</b> bước, nhiều hơn ${num(answer)}. Còn thử cả hai ngả ở mỗi số lẻ thì các ngả cứ nhân lên.`, `${ch(mi, numE)}: that takes <b>${numE(mc)}</b> steps, more than ${numE(answer)}. And trying both ways at every odd number keeps doubling the work.`] : ["Ở đây cũng không thua, nhưng với 15 thì trừ mất <b>6</b> bước, còn 15 → 16 → 8 → 4 → 2 → 1 chỉ <b>5</b>.", "It does no harm here, but from 15 it takes <b>6</b> steps while 15 → 16 → 8 → 4 → 2 → 1 takes <b>5</b>."], { k: 0 });
    push(2, ["Chọn bên chia được cho 4", "Choose the side that divides by 4"], ["Hai số cạnh số lẻ đều chẵn, nhưng chỉ một số <b>chia đôi được hai lần liền</b>. Đuôi <b>01</b> thì trừ, đuôi <b>11</b> thì cộng: cả hai cho đuôi 00.", "Both neighbours of an odd number are even, but only one can be <b>halved twice in a row</b>. Ending <b>01</b>: subtract. Ending <b>11</b>: add. Both give 00."], { k: 0, tl: 1, lines: [0, 2, 3] });
    if (sm) S.forEach((t, k) => push(2, t.o === 0 ? [`${num(t.v)} chẵn: chia đôi còn ${num(t.w)}`, `${numE(t.v)} is even: half is ${numE(t.w)}`] : t.o > 0 ? [`${num(t.v)} có đuôi 11: cộng thành ${num(t.w)}`, `${numE(t.v)} ends in 11: add to get ${numE(t.w)}`] : t.v === 3 ? ["Ngoại lệ: 3 thì trừ thành 2", "The exception: 3 goes down to 2"] : [`${num(t.v)} có đuôi 01: trừ còn ${num(t.w)}`, `${numE(t.v)} ends in 01: subtract to get ${numE(t.w)}`], t.o === 0 ? ["Bỏ chữ số 0 ở cuối.", "Drop the 0 at the end."] : t.o > 0 ? [`${num(t.v - 1)} chỉ chia đôi được một lần, còn ${num(t.w)} thì được ít nhất <b>hai lần</b>.`, `${numE(t.v - 1)} can be halved only once, ${numE(t.w)} at least <b>twice</b>.`] : t.v === 3 ? ["3 → 2 → 1 mất 2 bước, còn 3 → 4 → 2 → 1 mất <b>3</b>. Đích là 1 nên thêm số 0 không có lợi nữa.", "3 → 2 → 1 takes 2 steps, 3 → 4 → 2 → 1 takes <b>3</b>. The target is 1, so extra zeros no longer pay."] : [`${num(t.w)} chia đôi được ít nhất <b>hai lần</b>, còn ${num(t.v + 1)} chỉ một lần.`, `${numE(t.w)} can be halved at least <b>twice</b>, ${numE(t.v + 1)} only once.`], { k: k + 1, tl: 1, lines: [t.o === 0 ? 1 : t.o > 0 ? 3 : 2, 4] })); else push(2, ["Làm tới khi còn 1", "Continue down to 1"], [`${num(answer)} bước.`, `${numE(answer)} step${es(answer)}.`], { k: 0, lines: [0, 1, 2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi chữ số nhị phân tốn nhiều nhất hai bước: <b>O(log n)</b>.", "Each binary digit costs at most two steps: <b>O(log n)</b>."], ["Thấy chia đôi và ±1: <b>nhìn số ở dạng nhị phân</b>, nhất là vài chữ số cuối.", "Halving and ±1: <b>look at the number in binary</b>, above all at its last digits."], { k: V.length - 1, all: 1 });
    return { answer, steps, V: sm ? V : [], O: S.map((t) => t.o), B, sm, as: num(answer), answer };
  },

  draw(st, g, { V, O, B, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều bước để vẽ)", "(too many steps to draw)"]); else { const cw = Math.min(32, (W - 124) / B), rh = V.length > 9 ? 28 : 31, x0 = (W - B * cw) / 2 - 4, X = (j) => x0 + (j + 0.5) * cw; V.forEach((v, i) => { const yy = y + 18 + i * rh, on = i <= st.k, cur = i === st.k && !st.all, s = v.toString(2), L = s.length; if (!on) return; g.text("n" + i, x0 - 12, yy, String(v), { size: 15.5, bold: true, a: "end", c: cur ? "g1" : v === 1 && st.all ? "g2" : "ink" }); [...s].forEach((d, j) => { const p = B - L + j, tl = st.tl && cur && v > 1 && v % 2 && j >= L - 2 && L > 1, ze = st.tl && cur && v % 2 === 0 && j === L - 1; g.box("b" + i + "_" + p, X(p), yy, cw - 4, rh - 6, { t: d, size: 14, bold: true, r: 4, c: tl || ze ? "g1" : d === "1" ? "g0" : "soft", fill: tl || ze ? "solid" : d === "1" ? "tint" : "pane" }); }); if (i < st.k) g.text("o" + i, x0 + B * cw + 14, yy + rh / 2, O[i] === 0 ? ": 2" : O[i] > 0 ? "+ 1" : "− 1", { size: 14, bold: true, a: "start", c: O[i] === 0 ? "soft" : O[i] > 0 ? "g2" : "red" }); }); y += 18 + V.length * rh; }
    if (st.done) ans([as, as]);
    g.text("floor", 0, y, "");
  },
};
