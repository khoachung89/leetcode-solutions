const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2739, Total Distance Traveled. Burn 5 litres at a time from the main tank and move one litre over from the spare tank after each block, until fewer than 5 litres are left. Viewers play, pause, step or scrub, switch language, change speed and try random tank sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 10] },
    ex1: { name: ["Không đủ 5 lít", "Fewer than 5 litres"], input: [4, 3] },
    ex2: { name: ["Bình phụ cạn sớm", "The spare runs dry"], input: [14, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(3, 18), r(1, 5)];
  },
  code: [
    "distance = 0",
    "while mainTank >= 5:",
    "    mainTank -= 5;  distance += 50",
    "    if additionalTank > 0:",
    "        additionalTank -= 1",
    "        mainTank += 1",
    "return distance + mainTank * 10",
  ],

  record([M, X]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let a = M, b = X, used = 0; while (a) { a--; used++; if (used % 5 === 0 && b) { b--; a++; } }
    const answer = used * 10, once = Math.min(X, Math.floor(M / 5)), naive = (M + once) * 10;
    push(0, ["Xe đi được bao xa?", "How far can the truck go?"], [`Bình chính ${M} lít, bình phụ ${X} lít, mỗi lít đi 10 km. Cứ dùng hết <b>5 lít</b> của bình chính thì <b>1 lít</b> được chuyển từ bình phụ sang.`, `The main tank holds ${M} litre${es(M)}, the spare ${X}, and a litre lasts 10 km. After every <b>5 litres</b> used, <b>1 litre</b> moves over from the spare.`]);
    push(0, [`Đi được ${num(answer)} km`, `It goes ${numE(answer)} km`], [`Đốt được tất cả ${num(used)} lít.`, `It burns ${numE(used)} litre${es(used)} in all.`], { tot: 1 });
    push(1, ["Chia 5 một lần là xong?", "Just divide by 5 once?"], naive !== answer ? [`${M} chia 5 được ${Math.floor(M / 5)}, vậy thêm ${once} lít, đi ${num(naive)} km? <b>Thiếu</b>: lít vừa chuyển sang cũng được đốt, và góp vào khối 5 lít tiếp theo.`, `${M} divided by 5 is ${Math.floor(M / 5)}, so ${once} extra, ${numE(naive)} km? <b>Too short</b>: the litre that moved over is burned too, and counts towards the next 5.`] : ["Lần này vẫn ra đúng. Nhưng với 9 và 2 thì thiếu: lít vừa chuyển sang cũng góp vào <b>khối 5 lít tiếp theo</b>.", "It works out here. But for 9 and 2 it falls short: the litre that moved over counts towards <b>the next 5</b>."], {});
    push(1, ["Đi theo từng khối 5 lít", "Go in blocks of 5 litres"], ["Giữa hai lần chuyển không có gì đặc biệt. Vậy mỗi vòng: <b>đốt 5, nhận 1</b>. Dưới 5 lít thì không còn lần chuyển nào.", "Nothing special happens between two transfers. So each round is <b>burn 5, get 1</b>. Below 5 litres there are no more transfers."], {});
    let m = Array.from({ length: M }, (_, i) => i), x = Array.from({ length: X }, (_, i) => M + i), d = 0, rounds = 0;
    const snap = (o) => ({ m: [...m], x: [...x], d, ...o });
    if (m.length < 5) push(2, [`Chỉ có ${M} lít, chưa đủ 5`, `Only ${M} litre${es(M)}, not 5`], ["Không có lần chuyển nào, bình phụ không dùng tới.", "No transfer ever happens; the spare is never used."], snap({ lines: [0, 1] }));
    while (m.length >= 5) { rounds++; const out = m.slice(0, 5); push(2, [`Còn ${m.length} lít: đốt 5`, `${m.length} litres left: burn 5`], [`Đi thêm 50 km, thành <b>${num(d + 50)}</b> km.`, `Another 50 km, now <b>${numE(d + 50)}</b> km.`], { ...snap({ out }), d: d + 50, lines: rounds === 1 ? [0, 1, 2] : [1, 2] }); m = m.slice(5); d += 50; if (x.length) { const u = x.shift(); m.push(u); push(2, ["Chuyển 1 lít sang bình chính", "Move 1 litre to the main tank"], [`Bình chính còn <b>${m.length}</b>, bình phụ còn ${x.length}.`, `The main tank has <b>${m.length}</b>, the spare ${x.length}.`], snap({ mv: u, lines: [3, 4, 5] })); } else push(2, ["Bình phụ đã cạn", "The spare tank is empty"], [`Không nhận thêm gì. Bình chính còn ${m.length} lít.`, `Nothing to add. The main tank has ${m.length} litre${es(m.length)}.`], snap({ lines: [3] })); }
    const rest = m.length; d += rest * 10;
    push(2, rest ? [`Đốt nốt ${rest} lít: ${rest * 10} km`, `Burn the last ${rest} litre${es(rest)}: ${rest * 10} km`] : ["Bình chính hết sạch", "The main tank is dry"], [`Tổng cộng <b>${num(d)}</b> km.` + (x.length ? ` Bình phụ còn ${x.length} lít nhưng không lấy được nữa.` : ""), `<b>${numE(d)}</b> km in all.` + (x.length ? ` The spare still holds ${x.length} litre${es(x.length)}, but ${x.length === 1 ? "it stays" : "they stay"} there.` : "")], snap({ out: [...m], lines: [6] }));
    if (d !== answer) throw new Error("blocks differ from burning litre by litre");
    m = []; end([`Quãng đường: <b>${num(answer)}</b> km.`, `The distance: <b>${numE(answer)}</b> km.`], ["Mỗi vòng bình chính vơi ít nhất 4 lít: <b>O(mainTank)</b>.", "Each round drains at least 4 litres net: <b>O(mainTank)</b>."], ["Mô phỏng theo <b>sự kiện</b>, đừng theo từng đơn vị nhỏ. Và nhớ rằng thứ vừa nhận lại <b>có thể sinh ra lần nhận tiếp</b>.", "Simulate from <b>event to event</b>, not unit by unit. And remember that what you gain <b>can earn you more</b>."], { ...snap(), lines: [6] });
    return { answer, steps, M, X, num, sm: M <= 20 && X <= 10 };
  },

  draw(st, g, { M, X, num, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bình quá lớn để vẽ)", "(tanks too large to draw)"]); else {
    const m = st.m || Array.from({ length: M }, (_, i) => i), x = st.x || Array.from({ length: X }, (_, i) => M + i), p = Math.min(34, (W - 24) / 10), rows = Math.ceil(Math.max(M, 1) / 10);
    const tank = (k, L, rowsN, name, c) => { g.text(k + "n", 12, y + 13, name + ": " + L.length, { size: 14.5, bold: true, a: "start", c }); const top = y + 27; g.box(k + "f", 12 + p * 5, top + rowsN * p / 2, p * 10 + 8, rowsN * p + 6, { t: "", c: "line", fill: "none", r: 7, layer: 0 }); L.forEach((u, i) => { const out = st.out && st.out.includes(u); g.box("u" + u, 12 + p * (i % 10 + .5), top + p * (Math.floor(i / 10) + .5), p - 6, p - 6, { t: "", r: 6, c: out ? "red" : u >= M ? "g1" : "g0", fill: out ? "tint" : "solid", dash: out, on: u === st.mv }); }); y = top + rowsN * p + 12; };
    tank("m", m, rows, g.t(["bình chính", "main tank"]), "g0");
    tank("x", x, 1, g.t(["bình phụ", "spare tank"]), "g1");
    if (st.d !== undefined && !st.done) note("d", [`đã đi ${num(st.d)} km` + (st.out && st.out.length ? `  (vừa đốt ${st.out.length} lít màu đỏ)` : ""), `${num(st.d).replace(/\./g, ",")} km so far` + (st.out && st.out.length ? `  (red: ${st.out.length} just burned)` : "")], { size: 15, bold: true, c: "g2" }); else if (!st.done) note("d", st.tot ? [`${num(answer / 10)} lít × 10 = ${num(answer)} km`, `${num(answer / 10).replace(/\./g, ",")} × 10 = ${num(answer).replace(/\./g, ",")} km`] : [" ", " "], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([num(answer) + " km", num(answer).replace(/\./g, ",") + " km"]);
    g.text("floor", 0, y, "");
  },
};
