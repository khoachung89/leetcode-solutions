const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3079, Find the Sum of Encrypted Integers. Encrypting a number repeats its largest digit, which is that digit times 11…1 with as many ones as the number has digits. Add these up. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 2 to 5 numbers up to 1000.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[523, 213, 40]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 21, 31]] },
    ex1: { name: ["Bốn chữ số", "Four digits"], input: [[1000, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => (r(0, 4) ? r(1, 999) : r(1, 1000)))];
  },
  code: [
    "total = 0",
    "for x in nums:",
    "    biggest = ones = 0",
    "    while x > 0:",
    "        biggest = max(biggest, x % 10)",
    "        ones = ones * 10 + 1",
    "        x //= 10",
    "    total += biggest * ones",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const enc = (x) => { let b = 0, o = 0; while (x > 0) { b = Math.max(b, x % 10); o = o * 10 + 1; x = Math.floor(x / 10); } return [b, o, b * o]; };
    const E = A.map(enc), answer = E.reduce((a, e) => a + e[2], 0), plain = A.reduce((a, x) => a + Number(String(x).replace(/\d/g, Math.max(...String(x)))), 0);
    if (plain !== answer) throw new Error("recorded run differs from replacing the digits as text");
    const n = A.length, sum = A.reduce((a, b) => a + b, 0), once = enc(sum)[2], short = (f) => (n > 6 ? E.slice(0, 6).map((e) => f(e[2])).join(" + ") + " + …" : E.map((e) => f(e[2])).join(" + "));
    push(0, ["Thay mọi chữ số bằng chữ số lớn nhất", "Turn every digit into the largest one"], [`Đó là “mã hóa” một số, ví dụ ${num(A[0])} thành <b>${num(E[0][2])}</b>. Hãy tính tổng các số sau khi mã hóa.`, `That is how a number is “encrypted”: ${numE(A[0])} becomes <b>${numE(E[0][2])}</b>. Add up the encrypted numbers.`], { k: 0, h: 0, show1: 1 });
    push(0, [`Đáp án của ví dụ này: ${num(answer)}`, `This example's answer: ${numE(answer)}`], [`${short(num)} = <b>${num(answer)}</b>.`, `${short(numE)} = <b>${numE(answer)}</b>.`], { k: n, h: 0, all: 1 });
    push(1, once !== answer ? ["Cộng trước rồi mã hóa một lần?", "Add first, then encrypt once?"] : ["Đổi qua lại giữa số và chữ?", "Go back and forth between numbers and text?"], once !== answer ? [`Tổng là ${num(sum)}, mã hóa thành <b>${num(once)}</b>. Sai: đáp án là <b>${num(answer)}</b>. Phải mã hóa <b>từng số</b>.`, `The sum is ${numE(sum)}, encrypted to <b>${numE(once)}</b>. Wrong: the answer is <b>${numE(answer)}</b>. Each number has to be encrypted <b>on its own</b>.`] : ["Đổi số thành chữ, tìm chữ số lớn nhất, viết lặp lại, rồi đổi về số. Đúng, nhưng vòng vèo.", "Turn it into text, find the largest digit, repeat it, turn it back into a number. Correct, but a detour."], { k: 0, h: 0, once: once !== answer });
    push(1, [`${num(E[0][2])} = ${E[0][0]} × ${num(E[0][1])}`, `${numE(E[0][2])} = ${E[0][0]} × ${numE(E[0][1])}`], ["Số gồm toàn chữ số giống nhau bằng chữ số đó nhân với <b>1, 11, 111…</b> Có bao nhiêu chữ số thì có bấy nhiêu số 1.", "A number made of one repeated digit is that digit times <b>1, 11, 111…</b> with one 1 per digit."], { k: 0, h: 0, show1: 1 });
    let tot = 0;
    push(2, ["Bắt đầu: tổng bằng 0", "Start: the total is 0"], ["Xử lý từng số, bóc chữ số từ phải sang trái.", "Handle the numbers one by one, peeling digits off from the right."], { k: 0, h: 0, tot, lines: [0] });
    E.forEach(([b, o, v], i) => {
      push(2, [`${num(A[i])}: chữ số lớn nhất là ${b}`, `${numE(A[i])}: the largest digit is ${b}`], [`Mỗi lần bóc một chữ số, ta thêm một số 1: được <b>${num(o)}</b>.`, `Each digit peeled off adds one more 1, giving <b>${numE(o)}</b>.`], { k: i, h: 1, tot, lines: [1, 2, 3, 4, 5, 6] });
      const old = tot; tot += v;
      push(2, [`${b} × ${num(o)} = ${num(v)}`, `${b} × ${numE(o)} = ${numE(v)}`], [`Cộng vào tổng: ${num(old)} + ${num(v)} = <b>${num(tot)}</b>.`, `Add it to the total: ${numE(old)} + ${numE(v)} = <b>${numE(tot)}</b>.`], { k: i + 1, h: 0, last: 1, tot, lines: [7] });
    });
    end([`Tổng sau khi mã hóa: <b>${num(answer)}</b>.`, `The sum after encrypting: <b>${numE(answer)}</b>.`], ["Mỗi chữ số xem một lần: <b>O(tổng số chữ số)</b>, không cần chuỗi.", "Each digit is read once: <b>O(total digits)</b>, with no text needed."], ["Bóc chữ số bằng <b>% 10</b> và <b>// 10</b>. Số toàn chữ số giống nhau là chữ số đó nhân với 1, 11, 111…", "Peel digits with <b>% 10</b> and <b>// 10</b>. A repeated digit is that digit times 1, 11, 111…"], { k: n, h: 0, all: 1, lines: [8] });
    return { answer, steps, A, E, n, sum, sumE: once, big: num(answer) };
  },

  draw(st, g, { A, E, n, sum, sumE, big }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const wide = Math.max(...A.map((x) => String(x).length), st.once ? String(sum).length : 0), c = Math.min(40, (W - 62) / 2 / wide), h = 38, xl = W / 2 - 24, xr = W / 2 + 24;
    g.text("hl", xl - wide * c / 2, y + 10, ["số", "number"], { size: 13.5 });
    g.text("hr", xr + wide * c / 2, y + 10, ["mã hóa", "encrypted"], { size: 13.5 });
    y += 24;
    const row = (key, x, e, o) => {
      const ds = [...String(x)], m = ds.length, yy = y + h / 2, b = Math.max(...ds);
      ds.forEach((d, j) => g.box(`${key}d${j}`, xl - (m - j - .5) * c, yy, c - 4, h - 6, { t: d, size: 19, bold: true, r: 6, c: o.hot && +d === b ? "g1" : o.c || "g0", fill: o.hot && +d === b ? "solid" : "tint", ink: o.hot && +d === b ? undefined : "ink", dim: o.dim }));
      g.line(key + "ar", xl + 8, yy, xr - 8, yy, { arrow: true, c: o.open ? (o.bad ? "red" : "g2") : "line" });
      for (let j = 0; j < m; j++) g.box(`${key}e${j}`, xr + (j + .5) * c, yy, c - 4, h - 6, { t: o.open ? String(e)[j] : o.hot ? "1" : "", size: 19, bold: true, r: 6, c: o.open ? (o.bad ? "red" : "g2") : o.hot ? "g1" : "line", fill: o.open && o.solid ? "solid" : o.open || o.hot ? "tint" : "pane", ink: o.open && o.solid ? undefined : "ink", dash: !o.open && !o.hot });
      y += h + 4;
    };
    if (st.once) {
      A.forEach((x, i) => row("r" + i, x, E[i][2], {}));
      y += 4; g.line("sm", xl - wide * c, y, xl, y, { c: "ink", w: 2 }); y += 6;
      row("sum", sum, sumE, { open: 1, bad: 1 });
    } else A.forEach((x, i) => row("r" + i, x, E[i][2], { hot: st.h && i === st.k, open: i < st.k || (st.show1 && i === 0), solid: st.all || (st.last && i === st.k - 1) }));
    y += 4;
    if (st.tot !== undefined) note("tot", [`tổng: ${String(st.tot).replace(/\B(?=(\d{3})+$)/g, ".")}`, `total: ${String(st.tot).replace(/\B(?=(\d{3})+$)/g, ",")}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans([big, big.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
