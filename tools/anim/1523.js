const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1523, Count Odd Numbers in an Interval Range. Count the odd numbers from 0 up to each end, then subtract. From 0 to x there are exactly (x + 1) / 2 of them, rounded down. Viewers play, pause, step or scrub, switch language, change speed and try random ranges inside 0 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [8, 10] },
    ex1: { name: ["Đoạn rất dài", "A huge range"], input: [0, 1000000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(0, 10); return [a, r(a, 12)];
  },
  code: [
    "right = (high + 1) // 2    # odd numbers in 0..high",
    "left = low // 2            # odd numbers in 0..low - 1",
    "return right - left",
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = Math.floor((b + 1) / 2), L = Math.floor(a / 2), answer = R - L, toy = b <= 14, q = Math.floor((b - a) / 2), bad = q !== answer, len = b - a + 1;
    { const v = Math.floor(len / 2) + (a % 2 && b % 2 ? 1 : 0); if (v !== answer) throw new Error("differs from the half-length rule"); if (len < 5000) { let c = 0; for (let i = a; i <= b; i++) c += i % 2; if (c !== answer) throw new Error("differs from counting"); } }
    push(0, [`Có mấy số lẻ từ ${num(a)} tới ${num(b)}?`, `How many odd numbers from ${numE(a)} to ${numE(b)}?`], ["Tính cả hai đầu.", "Both ends are included."], { show: true });
    push(0, [`Có ${num(answer)} số lẻ`, `${numE(answer)} odd number${es(answer)}`], toy ? ["Các ô xanh ngọc là số lẻ trong đoạn.", "The teal cells are the odd ones in the range."] : ["Đếm từng số thì phải xem hơn một tỷ số.", "Counting one by one would visit over a billion numbers."], { show: true, odd: true });
    push(1, ["Lấy độ dài chia đôi?", "Just halve the length?"], bad ? [`(${num(b)} − ${num(a)}) / 2 = <b>${num(q)}</b>, thiếu mất một: kết quả còn tùy hai đầu là <b>chẵn hay lẻ</b>. Còn đếm từng số thì có thể tới 1 tỷ bước.`, `(${numE(b)} − ${numE(a)}) / 2 = <b>${numE(q)}</b>, one short: it depends on whether the ends are <b>odd or even</b>. Counting one by one can take a billion steps.`] : [`Ở đây ra đúng ${num(q)}, nhưng từ 3 tới 7 thì được 2 thay vì <b>3</b>. Còn tùy hai đầu chẵn hay lẻ.`, `Here it gives ${numE(q)}, which is right, but from 3 to 7 it gives 2, not <b>3</b>. It depends on whether the ends are odd.`], { show: true });
    push(1, ["Đếm từ 0 thì không phải chia trường hợp", "Counting from 0 needs no cases"], ["Từ 0 tới x, cứ một chẵn thì một lẻ: có đúng <b>(x + 1) / 2</b> số lẻ, làm tròn xuống. Đoạn cần tìm là <b>hiệu</b> của hai lần đếm.", "From 0 to x every even is followed by an odd: exactly <b>(x + 1) / 2</b> odd numbers, rounded down. The range is the <b>difference</b> of two such counts."], { show: true });
    push(2, [`Từ 0 tới ${num(b)}: ${num(R)} số lẻ`, `From 0 to ${numE(b)}: ${numE(R)} odd`], [`(${num(b)} + 1) / 2, làm tròn xuống là <b>${num(R)}</b>.`, `(${numE(b)} + 1) / 2, rounded down, is <b>${numE(R)}</b>.`], { A: [0, b], R, lines: [0] });
    push(2, a ? [`Từ 0 tới ${num(a - 1)}: ${num(L)} số lẻ`, `From 0 to ${numE(a - 1)}: ${numE(L)} odd`] : ["Trước 0 không có số nào", "Nothing lies before 0"], a ? [`${num(a)} / 2, làm tròn xuống là <b>${num(L)}</b>. Đây là phần thừa ở bên trái.`, `${numE(a)} / 2, rounded down, is <b>${numE(L)}</b>. That is the extra part on the left.`] : ["Phần thừa bên trái là 0.", "The extra part on the left is 0."], { cut: true, R, L, lines: [1] });
    push(2, [`${num(R)} − ${num(L)} = ${num(answer)}`, `${numE(R)} − ${numE(L)} = ${numE(answer)}`], [`Còn lại đúng các số lẻ từ ${num(a)} tới ${num(b)}.`, `What remains is exactly the odd numbers from ${numE(a)} to ${numE(b)}.`], { show: true, odd: true, R, L, D: answer, lines: [2] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Hai phép chia: <b>O(1)</b>, đoạn dài cỡ nào cũng vậy.", "Two divisions: <b>O(1)</b>, however long the range is."], ["Đếm trên đoạn = <b>đếm tới đầu phải − đếm tới trước đầu trái</b>. Mảng tổng tiền tố ở bài 303 cũng là ý này.", "Count in a range = <b>count to the right end − count before the left end</b>. The prefix sums of problem 303 use the same idea."], { show: true, odd: true, R, L, D: answer });
    return { answer, steps, a, b, toy, span: [`${num(a)} … ${num(b)}`, `${numE(a)} … ${numE(b)}`], big: [num(answer), numE(answer)] };
  },

  draw(st, g, { a, b, toy, span, big }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (toy) {
      const m = Math.max(b + 1, 7), c = Math.min(44, (W - 10) / (b + 1)); y += 6;
      for (let i = 0; i <= b; i++) { const inn = i >= a, o = i % 2; g.box("n" + i, W / 2 + (i - b / 2) * c, y + 19, c - 4, 38, { t: i, size: Math.min(18, c * .5), bold: true, r: 6, ...look(st.A ? (o ? "g1#" : "g0") : st.cut ? (i < a ? (o ? "g3#" : "g3") : "line") : inn ? (st.odd && o ? "g2#" : "g0") : "line") }); }
      y += 52; note("k", st.A ? [`cam: số lẻ từ 0 tới ${b}`, `orange: odd from 0 to ${b}`] : st.cut && a ? [`tím: phần đứng trước ${a}`, `purple: before ${a}`] : [" ", " "], { size: 13 });
    } else { note("b", span, { size: 17, bold: true }); y += 6; }
    if (st.R !== undefined) { const w = toy ? 62 : Math.min(112, W / 3 - 8), P = [[st.R, "g1"], [st.L, "g3"], [st.D, "g2"]], gap = toy ? 100 : w + 6; P.forEach(([v, k], i) => { if (v === undefined) return; const x = W / 2 + (i - 1) * gap; g.box("p" + i, x, y + 20, w, 36, { t: String(v), size: toy ? 18 : 15, bold: true, r: 7, ...look(k + (i === 2 ? "#" : "")) }); }); if (toy) { if (st.L !== undefined) g.text("m", W / 2 - 50, y + 20, "−", { size: 18, bold: true }); if (st.D !== undefined) g.text("e", W / 2 + 50, y + 20, "=", { size: 18, bold: true }); } }
    y += 54;
    if (st.done) ans(big);
    g.text("floor", 0, y, "");
  },
};
