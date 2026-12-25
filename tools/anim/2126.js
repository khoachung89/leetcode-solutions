const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2126, Destroying Asteroids. Beating an asteroid only makes the planet heavier, so there is never a reason to wait with an easy one. Take them from the smallest up, and if the smallest left is too heavy, all others are too. Viewers play, pause, step or scrub, switch language, change speed and try random small planets and asteroids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [9, 3, 20, 8, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, [3, 9, 19, 5, 21]] },
    ex1: { name: ["Kẹt giữa chừng", "Stuck halfway"], input: [5, [4, 9, 23, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [r(1, 9), arr(r(1, 7), () => r(1, 20))];
  },
  code: [
    ["sắp xếp các tiểu hành tinh tăng dần", "sort the asteroids ascending"],
    ["với mỗi tiểu hành tinh a:", "for each asteroid a:"],
    ["    khối lượng < a:   trả về false          (các cái sau còn nặng hơn)", "    mass < a:   return false          (the later ones are heavier still)"],
    ["    khối lượng += a", "    mass += a"],
    ["trả về true", "return true"],
  ],

  record([M0, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, a = [...A].sort((x, y) => x - y), sm = n <= 9 && Math.max(...a) <= 999, T = []; let m = M0, answer = true, st0 = null; for (let i = 0; i < n; i++) { if (m < a[i]) { answer = false; st0 = i; if (sm) T.push({ i, v: a[i], m, no: true }); break; } m += a[i]; if (sm) T.push({ i, v: a[i], m, b: m - a[i] }); } let g = M0, gi = -1; for (let i = 0; i < n; i++) { if (g < A[i]) { gi = i; break; } g += A[i]; } const mF = m, kF = st0 === null ? n : st0;
    push(0, ["Hành tinh nuốt được hết không?", "Can the planet absorb them all?"], [`Khối lượng ban đầu <b>${num(M0)}</b>. Gặp cái <b>không nặng hơn</b> mình thì nuốt và nặng thêm, gặp cái nặng hơn thì vỡ. Thứ tự do ta chọn.`, `Its mass starts at <b>${numE(M0)}</b>. It absorbs anything <b>not heavier</b> than itself and grows, otherwise it breaks. We choose the order.`], { o: true, m: M0, k: 0 });
    push(0, answer ? ["Được", "Yes"] : ["Không", "No"], answer ? [`Khối lượng cuối cùng là ${num(mF)}.`, `The final mass is ${numE(mF)}.`] : [`Kẹt ở khối lượng ${num(mF)}, cái nhẹ nhất còn lại nặng ${num(a[st0])}.`, `Stuck at mass ${numE(mF)}, the lightest one left weighs ${numE(a[st0])}.`], { m: mF, k: kF, x: st0 });
    push(1, ["Va chạm theo thứ tự đã cho?", "Collide in the given order?"], gi >= 0 ? [`Tới cái nặng ${num(A[gi])} thì hành tinh mới có ${num(g)}: <b>vỡ</b>.${answer ? " Đổi thứ tự thì lại được." : ""}`, `At the one weighing ${numE(A[gi])} the planet has only ${numE(g)}: <b>it breaks</b>.${answer ? " Another order works." : ""}`] : ["Lần này được, nhưng thứ tự khác có thể <b>vỡ</b>. Cần một thứ tự chắc chắn.", "It works here, but other orders may <b>break</b> it. We need a sure order."], { o: true, m: g, k: gi >= 0 ? gi : n, x: gi >= 0 ? gi : null });
    push(2, ["Nhẹ nhất trước", "Lightest first"], ["Nuốt xong chỉ <b>nặng thêm</b>, nên không có lý do gì để dành cái dễ. Sắp xếp tăng dần.", "Absorbing only <b>adds mass</b>, so never save an easy one for later. Sort ascending."], { m: M0, k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.no ? [`${t.v} nặng hơn ${t.m}: thua`, `${t.v} is more than ${t.m}: lost`] : [`Nuốt ${t.v}: ${t.b} + ${t.v} = ${t.m}`, `Absorb ${t.v}: ${t.b} + ${t.v} = ${t.m}`], t.no ? ["Đây là cái nhẹ nhất còn lại, nên <b>không thứ tự nào</b> cứu được.", "This is the lightest one left, so <b>no order</b> can help."] : [`${t.b} không nhỏ hơn ${t.v}.`, `${t.b} is not less than ${t.v}.`], { m: t.m, k: t.no ? t.i : t.i + 1, i: t.i, x: t.no ? t.i : null, lines: t.no ? [1, 2] : [1, 3] })); else push(2, ["Nuốt lần lượt", "Absorb one after another"], ["Khối lượng tăng rất nhanh.", "The mass grows very fast."], { m: mF, k: kF, lines: [1, 2, 3] });
    end(answer ? ["Nuốt được <b>tất cả</b>.", "<b>All</b> are absorbed."] : ["<b>Không thể</b> nuốt hết.", "They <b>cannot</b> all be absorbed."], ["Sắp xếp là chính: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Mỗi bước chỉ làm ta mạnh thêm? <b>Dễ trước, khó sau</b>.", "Each step only makes us stronger? <b>Easy first, hard later</b>."], { m: mF, k: kF, x: st0, lines: [answer ? 4 : 2] });
    return { answer, steps, A: sm ? A : [], a: sm ? a : [], M0, mF, sm, answer };
  },

  draw(st, g, { A, a, M0, mF, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều tiểu hành tinh để vẽ)", "(too many asteroids to draw)"]); else { const L = st.o ? A : a, n = L.length, tt = M0 + a.reduce((x, z) => x + z, 0), R = (v) => 13 + 42 * Math.sqrt(v / tt), cy = y + 60, rp = Math.max(17, R(st.m)), br = st.x != null; g.box("pl", W / 2, cy, rp * 2, rp * 2, { t: String(st.m), size: 18, bold: true, r: rp, c: br ? "red" : "g0", fill: br ? "tint" : "solid", on: br }); const s = Math.min(48, (W - 10) / n), ya = cy + 96; L.forEach((v, i) => { const X = W / 2 + (i - (n - 1) / 2) * s, e = i < st.k, cur = st.i === i || st.x === i, r0 = Math.min(s / 2 - 2, Math.max(12, R(v) * 0.8)); g.box("a" + i, X, ya, r0 * 2, r0 * 2, { t: String(v), size: v > 99 ? 11 : r0 > 14 ? 15 : 13, bold: true, r: r0, c: st.x === i ? "red" : e ? "soft" : "g1", ink: e ? "soft" : undefined, fill: st.x === i ? "solid" : e ? "none" : "tint", dash: e, on: cur }); if (cur) g.line("ar", X, ya - r0 - 3, W / 2 + (X - W / 2) * 0.35, cy + rp * 0.75 + 12, { c: st.x === i ? "red" : "g2", w: 2.4, arrow: true }); }); y = ya + 32; note("lg", ["viền đứt: đã nuốt", "dashed: absorbed"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer ? ["true: được", "true"] : ["false: không", "false"]);
    g.text("floor", 0, y, "");
  },
};
