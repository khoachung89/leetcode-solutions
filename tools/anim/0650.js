const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 650, 2 Keys Keyboard. One copy followed by k − 1 pastes costs k steps and multiplies the text by k. So write n as a product with the smallest sum, and that is the product of its primes. Viewers play, pause, step or scrub, switch language, change speed and try random any n up to 60.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [18] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Số nguyên tố", "A prime number"], input: [7] },
    ex2: { name: ["Nhân đôi liên tục", "Doubling all the way"], input: [16] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 9) ? r(1, 60) : r(61, 1000)];
  },
  code: [
    ["bước = 0,     d = 2", "steps = 0,     d = 2"],
    ["khi n > 1:", "while n > 1:"],
    ["    khi n chia hết cho d:", "    while d divides n:"],
    ["        bước += d (1 lần sao chép và d − 1 lần dán),     n = n / d", "        steps += d (1 copy and d − 1 pastes),     n = n / d"],
    ["    d += 1", "    d += 1"],
    ["trả về bước", "return steps"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = []; { let m = n, d = 2; while (m > 1) { while (m % d === 0) { F.push(d); m /= d; } d++; } } const answer = F.reduce((a, b) => a + b, 0), sm = n <= 64, O = []; let c = 1, cp = 0; F.forEach((f, b) => { cp = c; O.push({ t: "c", c, cp, b, f }); for (let i = 1; i < f; i++) { c += cp; O.push({ t: "p", c, cp, b, f, i }); } }); const one = O.length <= 10, fv = F.map((f) => num(f)).join(" · ") || "1", fe = F.map((f) => numE(f)).join(" · ") || "1", sv = F.map((f) => num(f)).join(" + ") || "0", se = F.map((f) => numE(f)).join(" + ") || "0";
    push(0, [`Từ một chữ A thành ${num(n)} chữ`, `From one letter A to ${numE(n)}`], ["Chỉ có hai thao tác: <b>sao chép tất cả</b> những gì đang có, và <b>dán</b> bản sao gần nhất. Ít nhất mấy thao tác?", "There are two moves: <b>copy everything</b> on the screen, and <b>paste</b> the latest copy. What is the fewest moves?"], { c: 1, k: -1 });
    push(0, [`Ít nhất ${num(answer)} thao tác`, `${numE(answer)} move${es(answer)} at least`], n === 1 ? ["Đã có sẵn một chữ, không cần làm gì.", "One letter is there already, nothing to do."] : [`Được đúng ${num(n)} chữ, không thừa.`, `Exactly ${numE(n)} letters, not one more.`], { c: n, k: O.length - 1, fi: 1 });
    push(1, ["Sao chép một lần rồi dán mãi?", "Copy once, then paste and paste?"], n === 1 ? ["Ở đây không cần thao tác nào.", "Nothing is needed here."] : F.length > 1 ? [`Mất <b>${num(n)}</b> thao tác thay vì ${num(answer)}. Nên sao chép lại khi đã có nhiều chữ hơn, nhưng <b>lúc nào</b>? Cứ nhân đôi thì có khi vượt quá.`, `That takes <b>${numE(n)}</b> moves instead of ${numE(answer)}. Copying again later helps, but <b>when</b>? Always doubling may overshoot.`] : [`Lần này đúng: ${num(n)} là số nguyên tố, sao chép lại lúc nào khác cũng <b>không ra đúng</b> ${num(n)}.`, `Right this time: ${numE(n)} is a prime, and copying again at any later point <b>never gives exactly</b> ${numE(n)}.`], { c: 1, k: -1 });
    push(2, ["Gom thành từng khối", "Group the moves into blocks"], ["Một khối là <b>một lần sao chép và k − 1 lần dán</b>: tốn <b>k</b> thao tác và nhân số chữ lên <b>k lần</b>. Vậy cần viết n thành một tích có <b>tổng nhỏ nhất</b>.", "A block is <b>one copy and k − 1 pastes</b>: it costs <b>k</b> moves and multiplies the letters <b>by k</b>. So write n as a product with the <b>smallest sum</b>."], { c: 1, k: -1, lines: [0] });
    push(2, ["Tách được thì cứ tách", "Split whenever possible"], ["Khối 6 tốn 6, tách thành 2 rồi 3 chỉ tốn 5. Vì <b>a + b ≤ a · b</b> khi cả hai từ 2 trở lên, nên tách tới <b>số nguyên tố</b> là tốt nhất.", "A block of 6 costs 6, but 2 and then 3 cost just 5. Since <b>a + b ≤ a · b</b> for numbers from 2 up, splitting down to <b>primes</b> is best."], { c: 1, k: -1, fc: 1, lines: [2, 3] });
    if (sm && O.length) { if (one) O.forEach((o, k) => push(2, o.t === "c" ? [`Sao chép cả ${o.c} chữ`, `Copy all ${o.c} letter${es(o.c)}`] : [`Dán thêm ${o.cp}: được ${o.c}`, `Paste ${o.cp} more: now ${o.c}`], o.t === "c" ? [`Mở khối nhân ${o.f}.`, `This starts a block of ×${o.f}.`] : [`Đã dùng ${k + 1} thao tác.`, `${k + 1} moves so far.`], { c: o.c, k, fc: 1, lines: [3] })); else F.forEach((f, b) => { const k = O.findLastIndex((o) => o.b === b); push(2, [`Khối nhân ${f}: được ${O[k].c}`, `A block of ×${f}: now ${O[k].c}`], [`1 lần sao chép, ${f - 1} lần dán ${O[k].cp} chữ. Tổng ${k + 1} thao tác.`, `1 copy and ${f - 1} paste${es(f - 1)} of ${O[k].cp} letter${es(O[k].cp)}. ${k + 1} moves in all.`], { c: O[k].c, k, bl: 1, fc: 1, lines: [2, 3] }); }); } else if (O.length) push(2, ["Làm từng khối", "Block by block"], [`${num(n)} = ${fv}.`, `${numE(n)} = ${fe}.`], { c: 1, k: -1, fc: 1, lines: [1, 2, 3, 4] });
    end([`${sv} = <b>${num(answer)}</b> thao tác.`.replace("0 = ", ""), `${se} = <b>${numE(answer)}</b> move${es(answer)}.`.replace("0 = ", "")], ["Thử chia từ 2 trở lên: nhiều nhất <b>O(n)</b> bước.", "Trial division from 2 up: at most <b>O(n)</b> steps."], ["Thao tác nào <b>nhân số lượng lên</b> thì nghĩ tới <b>phân tích thừa số</b>.", "When moves <b>multiply</b> an amount, think of <b>factoring</b>."], { c: n, k: O.length - 1, fc: 1, fi: 1 });
    return { answer, steps, n, O: sm ? O.map((o) => [o.t, o.b, o.cp, o.c]) : [], F: F.map((f) => num(f)), sm, as: num(answer), answer };
  },

  draw(st, g, { n, O, F, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("nn", st.fc && F.length ? [`${n.toLocaleString("en").replace(/,/g, ".")} = ${F.join(" · ")}`, `${n.toLocaleString("en")} = ${F.map((f) => f.replace(/\./g, ",")).join(" · ")}`] : [" ", " "], { size: 15, bold: true, c: "g3" });
    if (!sm) note("bb", ["(quá nhiều chữ để vẽ)", "(too many letters to draw)"]); else { const per = n <= 10 ? n : n <= 24 ? Math.ceil(n / 2) <= 9 ? Math.ceil(n / 2) : 8 : 12, rows = Math.ceil(n / per), u = Math.min(32, (W - 16) / per, 190 / rows), o = O[st.k], cur = o && !st.fi && !st.bl; const px = (W - per * u) / 2; for (let i = 0; i < n; i++) { const on = i < st.c, nw = cur && o[0] === "p" && i >= st.c - o[2] && i < st.c, cp = cur && o[0] === "c", bo = st.bl && i >= o[2]; g.box("a" + i, px + (i % per + 0.5) * u, y + (Math.floor(i / per) + 0.5) * u, u - 3, u - 3, { t: on ? "A" : "", size: Math.max(11, u * 0.5), bold: true, r: 4, c: !on ? "line" : nw || (st.bl && bo) ? "g1" : cp ? "g3" : "g0", fill: on ? "tint" : "none", dash: !on, on: on && (nw || cp) }); } y += rows * u + 10; const wd = Math.min(28, (W - 10) / Math.max(1, O.length)); if (O.length <= 26) { const G = ["g2", "g1", "g3", "g4", "g0", "red"], qx = (W - O.length * wd) / 2; O.forEach(([t, b], i) => { const on = i <= st.k; g.box("o" + i, qx + (i + 0.5) * wd, y + 16, wd - 3, 26, { t: on ? [t === "c" ? "C" : "D", t === "c" ? "C" : "P"] : "", size: wd < 16 ? 11 : 14, bold: true, r: 5, c: on ? G[b % 6] : "line", fill: on ? (t === "c" ? "solid" : "tint") : "pane", on: i === st.k && !st.fi }); }); y += 38; } if (O.length) note("lg", ["C: sao chép, D: dán, cùng màu: một khối", "C: copy, P: paste, one colour: one block"], { size: 12, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
