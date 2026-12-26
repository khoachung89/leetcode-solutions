const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3726, Remove Zeros in Decimal Representation. Peel digits off from the right with n % 10. A digit that is not zero goes to the next free place of the result; a zero is dropped and the place stays where it is. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 3 to 7 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [705020] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1020030] },
    ex1: { name: ["Không có số 0 nào", "No zeros at all"], input: [4817] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [Number(arr(r(3, 7), (i) => (i && Math.random() < .5 ? 0 : r(1, 9))).join(""))];
  },
  code: [
    "result, place = 0, 1",
    "while n > 0:",
    "    d = n % 10",
    "    n //= 10",
    "    if d != 0:",
    "        result += d * place",
    "        place *= 10",
    "return result",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = String(N).split("").map(Number), L = D.length, S = []; let res = 0, place = 1, m = N, used = 0;
    while (m > 0) { const d = m % 10, i = L - 1 - S.length; m = Math.floor(m / 10); if (d) { res += d * place; place *= 10; used++; } S.push({ d, i, res, place, used, m }); }
    const answer = res, zeros = D.filter((d) => !d).length; if (answer !== Number(String(N).split("0").join(""))) throw new Error("recorded run differs from deleting the characters");
    const nz = D.map((d, i) => [d, i]).filter((q) => q[0]), hole = nz.length > 1 && zeros;
    push(0, ["Xóa mọi chữ số 0", "Delete every zero digit"], [`Bỏ hết số 0 trong ${num(N)}, các chữ số còn lại giữ nguyên thứ tự và <b>dồn sát nhau</b>.`, `Drop every 0 from ${numE(N)}. The other digits keep their order and <b>close up</b>.`]);
    push(0, [`Kết quả là ${num(answer)}`, `The result is ${numE(answer)}`], zeros ? [`Có ${zeros} số 0 bị xóa, còn ${L - zeros} chữ số.`, `${zeros} zero${es(zeros)} deleted, ${L - zeros} digit${es(L - zeros)} left.`] : ["Không có số 0 nào nên số giữ nguyên.", "There are no zeros, so nothing changes."], { r: L, k: L });
    push(1, zeros ? ["Chữ số nào ở yên hàng nấy?", "Leave each digit in its own place?"] : ["Đổi sang chuỗi?", "Turn it into text?"], zeros ? [hole ? `Cộng từng chữ số theo hàng cũ: ${nz.map(([d, i]) => num(d * 10 ** (L - 1 - i))).slice(0, 4).join(" + ")} lại ra <b>${num(N)}</b>. Chỗ trống vẫn còn nguyên.` : `Cộng theo hàng cũ lại ra đúng <b>${num(N)}</b>. Chỗ trống vẫn còn nguyên.`, hole ? `Adding digits at their old places, ${nz.map(([d, i]) => numE(d * 10 ** (L - 1 - i))).slice(0, 4).join(" + ")}, gives <b>${numE(N)}</b> again. The holes stay.` : `Adding at the old places gives <b>${numE(N)}</b> again. The holes stay.`] : ["Được, nhưng phải tạo thêm chuỗi. Làm bằng phép chia thì không cần.", "It works but builds extra text. Division needs none."], zeros ? { bad: true } : {});
    push(1, ["Giữ riêng một \"hàng kế tiếp\"", "Keep a separate \"next place\""], ["Lấy chữ số từ phải sang. Khác 0 thì đặt vào hàng kế tiếp rồi mới <b>sang hàng mới</b>. Là 0 thì bỏ, hàng kế tiếp <b>đứng yên</b>.", "Take digits from the right. If it is not 0, put it at the next place and <b>move on</b>. If it is 0, drop it and <b>stay</b>."]);
    push(2, ["Bắt đầu từ hàng đơn vị", "Start at the ones place"], ["Kết quả đang là 0, hàng kế tiếp là hàng <b>1</b>.", "The result is 0 and the next place is <b>1</b>."], { r: 0, k: 0, run: 1, res: 0, place: 1, lines: [0] });
    S.forEach((q, t) => push(2, q.d ? [`Chữ số ${q.d}: đặt vào hàng ${num(q.place / 10)}`, `Digit ${q.d}: put it at place ${numE(q.place / 10)}`] : ["Chữ số 0: bỏ qua", "Digit 0: drop it"], q.d ? [`${num(q.res - q.d * q.place / 10)} + ${q.d} × ${num(q.place / 10)} = <b>${num(q.res)}</b>. Hàng kế tiếp: ${num(q.place)}.`, `${numE(q.res - q.d * q.place / 10)} + ${q.d} × ${numE(q.place / 10)} = <b>${numE(q.res)}</b>. Next place: ${numE(q.place)}.`] : [`Hàng kế tiếp vẫn là <b>${num(q.place)}</b>, nên không để lại chỗ trống.`, `The next place stays <b>${numE(q.place)}</b>, so no hole is left.`], { r: t + 1, k: t + 1, i: q.i, run: 1, res: q.res, place: q.place, lines: q.d ? [2, 3, 4, 5, 6] : [2, 3, 4] }));
    end([`Kết quả: <b>${num(answer)}</b>.`, `The result: <b>${numE(answer)}</b>.`], [`Mỗi chữ số xử lý một lần: <b>O(số chữ số)</b>, ở đây là ${L}. Bộ nhớ O(1).`, `Each digit is handled once: <b>O(number of digits)</b>, ${L} here. O(1) memory.`], ["Lọc rồi dồn lại? Dùng <b>hai vị trí</b>: chỗ đọc luôn đi tới, chỗ ghi chỉ đi khi giữ lại. Bài 283 cũng vậy, trên mảng.", "Filter and close up? Use <b>two positions</b>: reading always moves, writing moves only when something is kept. Problem 283 does this on an array."], { r: L, k: L, lines: [7] });
    return { answer, steps, D, L, N };
  },

  draw(st, g, { D, L, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(48, (W - 14) / L), X = (i) => W / 2 + (i - (L - 1) / 2) * c, s = c - (c > 24 ? 5 : 3), f = Math.min(20, s * .6), nm = (v) => { const t = String(v); return [t.replace(/\B(?=(\d{3})+(?!\d))/g, "."), t.replace(/\B(?=(\d{3})+(?!\d))/g, ",")]; };
    note("h1", ["số ban đầu", "original number"], { size: 13.5, c: "soft" }); const y1 = y + s / 2 + 2, y2 = y1 + s + 62, seen = (i) => st.r !== undefined && i >= L - st.r;
    D.forEach((d, i) => g.box("d" + i, X(i), y1, s, s, { t: d, size: f, bold: true, r: 6, c: i === st.i ? "g1" : d ? "g0" : "line", fill: i === st.i ? "solid" : d ? "tint" : "pane", ink: i === st.i ? undefined : d ? "ink" : "soft", dim: seen(i) && i !== st.i, dash: seen(i) && !d }));
    if (st.r !== undefined || st.bad) { g.text("h2", W / 2, y2 - s / 2 - 16, st.bad ? ["đặt theo hàng cũ", "kept at the old places"] : ["kết quả", "result"], { size: 13.5, c: "soft" });
    let w = L - 1; for (let i = L - 1; i >= 0; i--) { g.box("s" + i, X(i), y2, s, s, { t: "", r: 6, c: st.bad && !D[i] ? "red" : "line", fill: "none", dash: true, layer: 0 }); }
    for (let i = L - 1; i >= 0; i--) if (D[i]) { const at = st.bad ? i : w--; if (st.bad || seen(i)) g.box("p" + i, X(at), y2, s, s, { t: D[i], size: f, bold: true, r: 6, c: st.bad ? "g0" : i === st.i ? "g1" : "g2", fill: i === st.i || !st.bad ? "solid" : "tint", ink: st.bad ? "ink" : undefined, from: [X(i), y1] }); }
    if (st.run) { const used = L - 1 - D.reduce((a, d, i) => a + (d && seen(i) ? 1 : 0), 0); if (used >= 0) g.tag("pl", X(used), y2 + s / 2 + 2, y2 + s / 2 + 22, ["ghi tiếp", "next"], "g3"); } }
    y = y2 + s / 2 + 40;
    if (st.run) note("m", [`kết quả ${nm(st.res)[0]}, hàng kế tiếp ${nm(st.place)[0]}`, `result ${nm(st.res)[1]}, next place ${nm(st.place)[1]}`], { size: 14, bold: true, c: "g2" });
    if (st.done) { y -= 24; ans(nm(answer)); }
    g.text("floor", 0, y, "");
  },
};
