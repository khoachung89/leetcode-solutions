const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3024, Type of Triangle. Sort the three sides. They form a triangle only if the two short ones together are longer than the longest, and equal neighbours then tell the type. Viewers play, pause, step or scrub, switch language, change speed and try random three sides from 1 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 4]] },
    ex1: { name: ["Tam giác thường", "All sides different"], input: [[4, 3, 5]] },
    ex2: { name: ["Tam giác cân", "Two equal sides"], input: [[5, 3, 5]] },
    ex3: { name: ["Tam giác đều", "All sides equal"], input: [[6, 6, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(2, 12), k = r(0, 9), b = k < 2 ? a : r(1, 12), c = k < 5 ? a : r(1, 12); return [r(0, 1) ? [a, b, c] : [c, a, b]];
  },
  code: [
    "a, b, c = sorted(nums)",
    "if a + b <= c:",
    "    return \"none\"",
    "if a == c:",
    "    return \"equilateral\"",
    "if a == b or b == c:",
    "    return \"isosceles\"",
    "return \"scalene\"",
  ],

  record([N]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const o = [0, 1, 2].sort((i, j) => N[i] - N[j] || i - j), [a, b, c] = o.map((i) => N[i]), none = a + b <= c, answer = none ? "none" : a === c ? "equilateral" : a === b || b === c ? "isosceles" : "scalene";
    const [p, q, s] = N, ok = p + q > s && p + s > q && q + s > p, plain = !ok ? "none" : ["", "equilateral", "isosceles", "scalene"][new Set(N).size];
    if (plain !== answer) throw new Error("recorded run differs from checking all three inequalities");
    const NAME = { none: ["không phải tam giác", "not a triangle"], equilateral: ["tam giác đều", "equilateral"], isosceles: ["tam giác cân", "isosceles"], scalene: ["tam giác thường", "scalene"] }[answer], eq = new Set(N).size, look3 = ["", ["tam giác đều", "equilateral"], ["tam giác cân", "isosceles"], ["tam giác thường", "scalene"]][eq];
    push(0, ["Ba cạnh này tạo thành tam giác gì?", "What triangle do these three sides make?"], ["<b>Đều</b>: ba cạnh bằng nhau. <b>Cân</b>: đúng hai cạnh bằng nhau. <b>Thường</b>: khác nhau hết. Cũng có thể <b>không ghép được</b>.", "<b>Equilateral</b>: all equal. <b>Isosceles</b>: exactly two equal. <b>Scalene</b>: all different. Or they may <b>not close up</b> at all."], { ord: [0, 1, 2] });
    push(0, [`Đáp án của ví dụ này: ${NAME[0]}`, `This example's answer: ${NAME[1]}`], none ? [`Hai cạnh ${a} và ${b} không đủ dài để khép lại trên cạnh ${c}. Trả về “none”.`, `Sides ${a} and ${b} are too short to meet above side ${c}. Return “none”.`] : [`Ghép được, và trả về “${answer}”.`, `They close up, and the result is “${answer}”.`], { ord: [0, 1, 2], shape: 1 });
    push(1, none ? ["Chỉ cần xem cạnh nào bằng nhau?", "Just see which sides are equal?"] : ["Kiểm tra cả ba tổng?", "Check all three sums?"], none ? [`${eq === 3 ? "Ba cạnh khác nhau" : eq === 2 ? "Có hai cạnh bằng nhau" : "Ba cạnh bằng nhau"} nên dễ trả lời “${look3[0]}”. <b>Sai</b>: ${a} + ${b} = ${a + b}, không vượt quá ${c}, nên chẳng có tam giác nào.`, `${eq === 3 ? "All sides differ" : eq === 2 ? "Two sides are equal" : "All sides are equal"}, so “${look3[1]}” is tempting. <b>Wrong</b>: ${a} + ${b} = ${a + b} is not more than ${c}, so there is no triangle.`] : [`Tổng hai cạnh bất kỳ phải lớn hơn cạnh còn lại, tức là <b>ba</b> phép so. Viết đủ cả ba thì đúng, nhưng dài và dễ sót.`, `Any two sides together must be longer than the third, which is <b>three</b> checks. Writing them all is correct, but long and easy to get wrong.`], { ord: [0, 1, 2], shape: none ? 1 : 0 });
    push(1, ["Sắp xếp thì chỉ còn một phép so", "After sorting, one check is enough"], ["Cạnh dài nhất là cạnh khó khép nhất. Nếu <b>hai cạnh ngắn cộng lại dài hơn nó</b> thì hai điều kiện kia tự đúng.", "The longest side is the hardest to close. If the <b>two short sides together are longer</b>, the other two conditions hold by themselves."], { ord: [0, 1, 2] });
    push(2, [`Sắp xếp: ${a} ≤ ${b} ≤ ${c}`, `Sort: ${a} ≤ ${b} ≤ ${c}`], ["Hai cạnh bằng nhau, nếu có, giờ nằm sát nhau.", "Equal sides, if any, are now next to each other."], { ord: o, abc: 1, lines: [0] });
    push(2, [`${a} + ${b} = ${a + b} ${none ? "≤" : ">"} ${c}: ${none ? "không khép được" : "khép được"}`, `${a} + ${b} = ${a + b} ${none ? "≤" : ">"} ${c}: ${none ? "it does not close" : "it closes"}`], none ? [a + b === c ? "Vừa khít thì ba cạnh nằm bẹp trên một đường thẳng. Trả về “none”." : `Còn hở <b>${c - a - b}</b>. Trả về “none”, không cần xem cạnh nào bằng nhau.`, a + b === c ? "An exact fit leaves all three flat on one line. Return “none”." : `A gap of <b>${c - a - b}</b> remains. Return “none”, whichever sides are equal.`] : ["Đây là tam giác thật. Giờ mới xem đến các cạnh bằng nhau.", "It is a real triangle. Only now look at which sides are equal."], { ord: o, abc: 1, join: 1, shape: 1, lines: none ? [1, 2] : [1] });
    if (!none) {
      push(2, a === c ? [`Ngắn nhất = dài nhất = ${a}: đều`, `Shortest = longest = ${a}: equilateral`] : [`${a} khác ${c}: không đều`, `${a} is not ${c}: not equilateral`], a === c ? ["Cạnh ở giữa bị kẹp giữa hai số bằng nhau nên cũng bằng.", "The middle side is squeezed between two equal ones, so it is equal too."] : ["Ngắn nhất và dài nhất đã khác nhau thì không thể bằng nhau cả ba.", "If the shortest and the longest differ, all three cannot be equal."], { ord: o, abc: 1, join: 1, shape: 1, cmp: [0, 2], lines: a === c ? [3, 4] : [3] });
      if (a !== c) push(2, answer === "isosceles" ? [`Hai cạnh kề nhau cùng bằng ${b}: cân`, `Two neighbours are both ${b}: isosceles`] : [`${a}, ${b}, ${c} khác nhau hết: thường`, `${a}, ${b}, ${c} all differ: scalene`], answer === "isosceles" ? ["Đã sắp xếp nên chỉ cần so các cạnh đứng cạnh nhau.", "After sorting, comparing neighbours is enough."] : ["Không cặp kề nhau nào bằng nhau.", "No two neighbours are equal."], { ord: o, abc: 1, join: 1, shape: 1, cmp: answer === "isosceles" ? (a === b ? [0, 1] : [1, 2]) : [0, 1, 2], lines: answer === "isosceles" ? [5, 6] : [5, 7] });
    }
    end([`<b>${NAME[0][0].toUpperCase() + NAME[0].slice(1)}</b>: trả về “${answer}”.`, `<b>${NAME[1][0].toUpperCase() + NAME[1].slice(1)}</b>: return “${answer}”.`], ["Chỉ có ba số: <b>O(1)</b>.", "Only three numbers: <b>O(1)</b>."], ["<b>Sắp xếp</b> biến ba điều kiện thành một. Và kiểm tra <b>có phải tam giác không</b> trước khi phân loại.", "<b>Sorting</b> turns three conditions into one. And check <b>whether it is a triangle</b> before naming its type."], { ord: o, abc: 1, join: 1, shape: 1, lines: [{ none: 2, equilateral: 4, isosceles: 6, scalene: 7 }[answer]] });
    return { answer, steps, N, o, a, b, c, none };
  },

  draw(st, g, { N, o, a, b, c, none, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = (W - 70) / Math.max(c, a + b, 1), rowY = {}, x0 = 40;
    y += 4;
    st.ord.forEach((i, k) => {
      const v = N[i], hot = st.cmp && st.cmp.includes(k), yy = y + 15; rowY[k] = yy;
      g.box("s" + i, x0 + v * u / 2, yy, v * u, 24, { t: v, size: 16, bold: true, r: 5, c: hot ? "g1" : ["g0", "g3", "g4"][o.indexOf(i)], fill: hot ? "solid" : "tint", ink: hot ? undefined : "ink" });
      if (st.abc) g.text("n" + k, x0 - 14, yy, "abc"[k], { size: 16, bold: true, c: "ink" });
      y += 31;
    });
    if (st.join) {
      y += 6; const yy = y + 15;
      g.text("jl", x0 - 5, yy, "a + b", { size: 13.5, a: "end" });
      g.box("ja", x0 + a * u / 2, yy, a * u, 24, { t: a, size: 16, bold: true, r: 5, c: "g0", fill: "tint", ink: "ink" });
      g.box("jb", x0 + a * u + b * u / 2, yy, b * u, 24, { t: b, size: 16, bold: true, r: 5, c: "g3", fill: "tint", ink: "ink" });
      const xc = x0 + c * u; const lc = { c: none ? "red" : "g2", w: 3 }; g.line("jc", xc, rowY[2] + 13, xc, yy - 13, lc); g.line("jd", xc, yy + 13, xc, yy + 21, lc);
      y += 38;
    }
    if (st.shape) {
      const w = Math.min(W - 60, 240), k = w / Math.max(c, 1), xl = W / 2 - w / 2, xr = W / 2 + w / 2, px = none ? 0 : (a * a - b * b + c * c) / (2 * c), H = none ? 34 : Math.max(0, Math.sqrt(Math.max(0, a * a - px * px))) * k, base = y + 16 + H, col = none ? "red" : "g2";
      g.line("tc", xl, base, xr, base, { c: "g4", w: 5 });
      if (none) { const t = a + b === c ? 0 : .32, L = (len) => [Math.cos(t) * len * k, Math.sin(t) * len * k], [ax, ay] = L(a), [bx, by] = L(b), up = t ? 0 : 9; g.line("ta", xl, base - up, xl + ax, base - ay - up, { c: "g0", w: 5 }); g.line("tb", xr, base - up, xr - bx, base - by - up, { c: "g3", w: 5 }); }
      else { const X = xl + px * k, Y = base - H; g.line("ta", xl, base, X, Y, { c: "g0", w: 5 }); g.line("tb", xr, base, X, Y, { c: "g3", w: 5 }); }
      y = base + 12;
      note("sh", none ? (a + b === c ? ["nằm bẹp, không có tam giác", "flat, no triangle"] : ["hai đầu không chạm nhau", "the two ends do not meet"]) : ["ba cạnh khép kín", "the three sides close up"], { size: 14, c: col, bold: true });
    }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
