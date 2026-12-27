const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2806, Account Balance After Rounded Purchase. Adding 5 and then dropping the last digit rounds to the nearest ten, with ties going up. Viewers play, pause, step or scrub, switch language, change speed and try random prices from 0 to 100.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [25] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9] },
    ex1: { name: ["Tròn chục sẵn", "Already a round ten"], input: [40] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 100)];
  },
  code: [
    "rounded = (purchaseAmount + 5) // 10 * 10",
    "return 100 - rounded",
  ],

  record([n]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lo = n - n % 10, d = n % 10, rd = Math.floor((n + 5) / 10) * 10, answer = 100 - rd;
    let near = lo; for (let t = 0; t <= 100; t += 10) if (Math.abs(t - n) <= Math.abs(near - n)) near = t;
    if (near !== rd) throw new Error("rounding differs from the nearest ten");
    push(0, [`Mua món đồ giá ${n} đô`, `Buying something for $${n}`], ["Tài khoản có 100 đô. Giá được <b>làm tròn tới chục gần nhất</b>, đuôi 5 thì tròn lên. Hỏi còn bao nhiêu?", "The account holds $100. The price is <b>rounded to the nearest ten</b>, and a final 5 goes up. How much is left?"]);
    push(0, [`Trả ${rd}, còn ${answer}`, `Pay ${rd}, keep ${answer}`], [d ? `${n} làm tròn thành ${rd}, và 100 − ${rd} = <b>${answer}</b>.` : `${n} đã tròn chục, và 100 − ${rd} = <b>${answer}</b>.`, d ? `${n} rounds to ${rd}, and 100 − ${rd} = <b>${answer}</b>.` : `${n} is already a round ten, and 100 − ${rd} = <b>${answer}</b>.`], { to: rd, pay: rd, k: 2 });
    push(1, ["Cứ bỏ chữ số cuối?", "Just drop the last digit?"], d >= 5 ? [`${n} thành ${lo}, còn ${100 - lo}: <b>sai</b>, vì đuôi ${d} phải tròn lên ${lo + 10}.`, `${n} becomes ${lo}, leaving ${100 - lo}: <b>wrong</b>, because a final ${d} must go up to ${lo + 10}.`] : [`${d ? `${n} thành ${lo}` : `Vẫn là ${lo}`}: lần này may mà đúng. Với 25 thì ra 20, trong khi phải là <b>30</b>.`, `${d ? `${n} becomes ${lo}` : `It stays ${lo}`}: lucky this time. For 25 it gives 20, but it should be <b>30</b>.`], { to: lo, pay: lo, bad: d >= 5 });
    push(1, ["Đuôi từ 5 trở lên thì sang chục sau", "A last digit of 5 or more goes up"], ["<b>Cộng thêm 5</b> trước đã: đúng những số có đuôi 5 tới 9 mới sang được chục kế tiếp. Không cần câu if nào.", "<b>Add 5</b> first: exactly the numbers ending in 5 to 9 cross into the next ten. No if is needed."], { zone: 1 });
    push(2, [`${n} nằm giữa ${lo} và ${lo + 10}`, `${n} lies between ${lo} and ${lo + 10}`].map((s, k) => (d ? s : [`${n} nằm đúng mốc ${lo}`, `${n} sits right on ${lo}`][k])), [`Chữ số cuối là <b>${d}</b>.`, `Its last digit is <b>${d}</b>.`], { zone: 1, lines: [0] });
    push(2, [`Cộng 5: ${n} + 5 = ${n + 5}`, `Add 5: ${n} + 5 = ${n + 5}`], d >= 5 ? [`Đã ${d === 5 ? "chạm" : "vượt"} mốc <b>${lo + 10}</b>.`, `It has ${d === 5 ? "reached" : "passed"} <b>${lo + 10}</b>.`] : [`Vẫn chưa tới mốc ${lo + 10}.`, `It is still short of ${lo + 10}.`], { zone: 1, plus: true, lines: [0] });
    push(2, n + 5 === rd ? [`Bỏ chữ số cuối: vẫn là ${rd}`, `Drop the last digit: still ${rd}`] : [`Bỏ chữ số cuối: ${n + 5} thành ${rd}`, `Drop the last digit: ${n + 5} becomes ${rd}`], [`Chia nguyên cho 10 được ${rd / 10}, nhân 10 được <b>${rd}</b>.`, `Whole division by 10 gives ${rd / 10}, times 10 is <b>${rd}</b>.`], { zone: 1, plus: true, to: rd, lines: [0] });
    push(2, [`Trừ tiền: 100 − ${rd} = ${answer}`, `Pay: 100 − ${rd} = ${answer}`], rd ? [`Mất ${rd / 10} tờ 10 đô.`, `That takes ${rd / 10} ten-dollar bill${es(rd / 10)}.`] : ["Giá tròn xuống 0 nên không mất đồng nào.", "The price rounds to 0, so nothing is paid."], { to: rd, pay: rd, lines: [1] });
    end([`Còn lại <b>${answer}</b> đô.`, `<b>$${answer}</b> is left.`], ["Vài phép tính, không vòng lặp: <b>O(1)</b>.", "A few operations, no loop: <b>O(1)</b>."], ["Làm tròn tới bội gần nhất của m: <b>(x + m/2) // m * m</b>, m chẵn. Coi chừng hàm round của Python: round(25, -1) cho 20.", "To round to the nearest multiple of an even m: <b>(x + m/2) // m * m</b>. Beware of Python's round: round(25, -1) gives 20."], { to: rd, pay: rd, lines: [1] });
    return { answer, steps, n, lo, rd };
  },

  draw(st, g, { n, lo, rd, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const x0 = 30, sc = (W - 60) / 20, X = (v) => x0 + (v - lo) * sc, ay = 74;
    g.line("ax", X(lo), ay, X(lo + 20), ay, { c: "line", w: 2 });
    for (let k = 0; k <= 20; k++) { const big = k % 10 === 0; g.line("t" + k, X(lo + k), ay - (big ? 8 : 4), X(lo + k), ay + (big ? 8 : 4), { c: big ? "ink" : "line", w: big ? 2.4 : 1.4 }); if (big) g.text("tl" + k, X(lo + k), ay + 21, lo + k, { size: 15, bold: true, c: st.to === lo + k ? (st.bad ? "red" : "g2") : "ink" }); }
    if (st.zone) { g.line("z0", X(lo), ay, X(lo + 4.6), ay, { c: "g0", w: 6 }); g.line("z1", X(lo + 5), ay, X(lo + 9.6), ay, { c: "g1", w: 6 }); g.text("zt0", X(lo + 2.3) + 6, ay + 38, g.t(["tròn xuống", "goes down"]), { size: 12.5, c: "g0", bold: true }); g.text("zt1", X(lo + 7.3) + 6, ay + 38, g.t(["tròn lên", "goes up"]), { size: 12.5, c: "g1", bold: true }); }
    const px = X(st.plus ? n + 5 : n);
    if (st.plus) g.text("old", X(n), 12, n, { size: 14, bold: true, c: "ink" });
    if (st.plus) g.line("pl", X(n) + 12, 12, px - 24, 24, { arrow: true, c: "g1", w: 2.4 });
    g.line("stem", px, 40, px, ay - 5, { c: "g1", w: 2 });
    g.box("x", px, 28, 38, 26, { t: st.plus ? n + 5 : n, c: "g1", fill: "solid", bold: true, size: 15, r: 6 });
    if (st.to !== undefined) g.box("to", X(st.to), ay, 14, 14, { t: "", r: 7, c: st.bad ? "red" : "g2", fill: "solid" });
    y = ay + 52;
    note("lb", st.pay === undefined ? ["Tài khoản: 100", "Account: 100"] : [`Tài khoản: 100 − ${st.pay} = ${100 - st.pay}`, `Account: 100 − ${st.pay} = ${100 - st.pay}`], { bold: true, c: "ink" });
    cells("m", Array(10).fill("10"), (v, i) => (st.pay !== undefined && i >= 10 - st.pay / 10 ? "red~-" : "g2"), { idx: false, h: 30, max: 44, size: 15 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
