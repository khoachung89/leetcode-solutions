const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3701, Compute Alternating Sum. The sign of a number depends only on its index: add at even indices, subtract at odd ones. One pass with a running total is enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 2, 6, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 5, 7]] },
    ex1: { name: ["Chỉ có một số", "Only one number"], input: [[100]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 12))];
  },
  code: [
    "total = 0",
    "for i, x in enumerate(nums):",
    "    if i % 2 == 0:",
    "        total += x",
    "    else:",
    "        total -= x",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], m = (v) => num(v), sg = (i) => (i % 2 ? "−" : "+"); let t = 0; A.forEach((x, i) => { const b = t; t += i % 2 ? -x : x; S.push({ i, x, b, t }); });
    const answer = t, even = A.filter((_, i) => i % 2 === 0).reduce((a, v) => a + v, 0), odd = A.filter((_, i) => i % 2).reduce((a, v) => a + v, 0); if (answer !== even - odd) throw new Error("recorded run differs from even part minus odd part");
    const wrong = A.reduce((a, v) => a + (v % 2 ? -v : v), 0), expr = A.slice(0, 9).map((v, i) => (i ? ` ${sg(i)} ` : "") + v).join("") + (n > 9 ? " …" : ""), bad = A.slice(0, 9).map((v, i) => (v % 2 ? (i ? " − " : "−") : i ? " + " : "") + v).join("");
    push(0, ["Cộng, trừ, rồi lại cộng", "Add, subtract, then add again"], ["Số ở chỉ số <b>chẵn</b> (0, 2, 4, …) thì cộng, ở chỉ số <b>lẻ</b> (1, 3, 5, …) thì trừ. Tính tổng.", "Numbers at <b>even</b> indices (0, 2, 4, …) are added, those at <b>odd</b> ones (1, 3, 5, …) are subtracted. Find the total."]);
    push(0, [`Đáp án của ví dụ này là ${m(answer)}`, `The answer here is ${numE(answer)}`], [`${expr} = <b>${m(answer)}</b>.`, `${expr} = <b>${numE(answer)}</b>.`], { sign: n });
    push(1, wrong !== answer ? [`Nhìn số chẵn hay lẻ: ra ${m(wrong)}, sai`, `Going by even or odd values: ${numE(wrong)}, wrong`] : ["Dễ nhầm giữa số và chỉ số", "Value and index are easy to mix up"], wrong !== answer ? [`${bad} = ${m(wrong)}. Dấu phải theo <b>chỉ số</b>, không theo giá trị của số.`, `${bad} = ${numE(wrong)}. The sign follows <b>the index</b>, not the value.`] : ["Chẵn hay lẻ là nói về <b>chỉ số</b>, không phải giá trị. Ở ví dụ này nhầm vẫn ra đúng, nhưng chỉ là may.", "Even or odd is about <b>the index</b>, not the value. Here the mix-up happens to give the same total, by luck."], wrong !== answer ? { sign: n, val: 1 } : {});
    push(1, ["Chỉ số bắt đầu từ 0, nên dấu + đi trước", "Indices start at 0, so + comes first"], ["Dấu cứ <b>luân phiên</b>: +, −, +, −, … Không cần nhớ gì về các số trước, ngoài tổng.", "The signs just <b>alternate</b>: +, −, +, −, … Nothing about earlier numbers is needed except the total."], { sign: n });
    push(2, ["Tổng bắt đầu từ 0", "The total starts at 0"], ["Đi từ trái sang phải, mỗi số một lần.", "Go left to right, one number at a time."], { sign: 0, run: 0, lines: [0] });
    if (n <= 16) S.forEach((q) => push(2, [`Chỉ số ${q.i} ${q.i % 2 ? "lẻ: trừ" : "chẵn: cộng"} ${q.x}`, `Index ${q.i} is ${q.i % 2 ? "odd: subtract" : "even: add"} ${q.x}`], [`${m(q.b)} ${sg(q.i)} ${q.x} = <b>${m(q.t)}</b>.`, `${numE(q.b)} ${sg(q.i)} ${q.x} = <b>${numE(q.t)}</b>.`], { sign: q.i + 1, run: q.i + 1, i: q.i, lines: q.i % 2 ? [1, 4, 5] : [1, 2, 3] })); else push(2, ["Đi hết mảng", "Go through the array"], [`${n} số, tổng <b>${m(answer)}</b>.`, `${n} numbers, total <b>${numE(answer)}</b>.`], { sign: n, run: n, lines: [1, 2, 3, 4, 5] });
    end([`Tổng xen kẽ: <b>${m(answer)}</b>.`, `The alternating sum: <b>${numE(answer)}</b>.`], [`Mỗi số đọc một lần: <b>O(n)</b> thời gian, O(1) bộ nhớ.`, "Each number is read once: <b>O(n)</b> time, O(1) memory."], ["Dấu theo vị trí? Xem <b>i % 2</b>, hoặc giữ một biến dấu rồi đổi sau mỗi số. Bài 1911 là bản khó hơn: được chọn dãy con.", "Signs by position? Check <b>i % 2</b>, or keep a sign and flip it after each number. Problem 1911 is the harder version, choosing a subsequence."], { sign: n, run: n, lines: [6] });
    return { answer, steps, A, n, S };
  },

  draw(st, g, { A, n, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(54, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, neg = (i) => (st.val ? A[i] % 2 : i % 2), mn = (v) => String(v).replace("-", "−");
    A.forEach((v, i) => { const on = i < (st.sign || 0); if (on) g.text("s" + i, X(i), 22, neg(i) ? "−" : "+", { size: 22, bold: true, c: st.val && neg(i) !== i % 2 ? "red" : neg(i) ? "g3" : "g0" }); }); y = 36;
    cells("a", A, (v, i) => { const on = i < (st.sign || 0), c2 = st.val && neg(i) !== i % 2 ? "red" : neg(i) ? "g3" : "g0"; return on ? c2 + (i === st.i ? "#" : "") : "line"; }, { max: 54 });
    if (st.run !== undefined) { y += 6; g.text("h", W / 2, y + 8, ["tổng sau mỗi số", "total after each number"], { size: 13.5, c: "soft" }); y += 20; cells("t", S.map((q, i) => (i < st.run ? mn(q.t) : "")), (v, i) => (i < st.run ? (i === st.run - 1 ? "g2#" : "line") : "line~"), { max: 54, idx: false }); }
    if (st.val) note("n", ["dấu đỏ: đặt sai", "red signs are wrong"], { size: 14, bold: true, c: "red" });
    if (st.done) ans(mn(answer));
    g.text("floor", 0, y, "");
  },
};
