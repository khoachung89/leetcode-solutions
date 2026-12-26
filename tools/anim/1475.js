const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1475, Final Prices With a Special Discount in a Shop. Items without a discount wait on a stack. A new price settles every waiting price that is not below it, and only the top must be compared. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 7 prices from 1 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 4, 6, 2, 3]] },
    ex1: { name: ["Bằng nhau cũng giảm", "Equal prices count"], input: [[5, 5, 5]] },
    ex2: { name: ["Tăng dần, không ai được giảm", "Rising: no discount"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 9))];
  },
  code: [
    "ans, stack = prices[:], []    # stack: waiting items",
    "for j, p in enumerate(prices):",
    "    while stack and prices[stack[-1]] >= p:",
    "        ans[stack.pop()] -= p",
    "    stack.append(j)",
    "return ans",
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, toy = n <= 8 && Math.max(...P) <= 30, answer = [...P], st0 = [], S = [];
    P.forEach((p, j) => { S.push({ t: "see", j, stack: [...st0], out: [...answer] }); while (st0.length && P[st0[st0.length - 1]] >= p) { const i = st0.pop(); answer[i] -= p; S.push({ t: "pop", j, i, stack: [...st0], out: [...answer] }); } st0.push(j); S.push({ t: "add", j, stack: [...st0], out: [...answer] }); });
    P.forEach((p, i) => { const k = P.slice(i + 1).find((q) => q <= p); if (p - (k || 0) !== answer[i]) throw new Error("differs from scanning to the right"); });
    const b = P.findIndex((p, i) => { const R = P.slice(i + 1), k = R.find((q) => q <= p); return k !== undefined && Math.min(...R) !== k; }), bm = b >= 0 ? Math.min(...P.slice(b + 1)) : 0, bj = b >= 0 ? P.findIndex((q, j) => j > b && q <= P[b]) : -1, cut = P.map((p, i) => p - answer[i]).filter(Boolean).length;
    push(0, ["Mỗi món được giảm bao nhiêu?", "What does each item cost?"], ["Món nào cũng được giảm đúng bằng giá của món <b>gần nhất bên phải</b> mà <b>không đắt hơn</b> nó. Không có thì giữ giá.", "Each item is reduced by the price of the <b>nearest item to its right</b> that is <b>not dearer</b>. If none exists, the price stays."]);
    push(0, [`${num(cut)} món được giảm`, `${numE(cut)} item${es(cut)} get${cut === 1 ? "s" : ""} a discount`], ["Hàng dưới là giá phải trả.", "The lower row shows the final prices."], { out: answer });
    push(1, ["Trừ món rẻ nhất bên phải?", "Subtract the cheapest one to the right?"], b >= 0 ? [`Món giá ${num(P[b])} sẽ bị trừ ${num(bm)}, còn ${num(P[b] - bm)}. Sai: món <b>gần nhất</b> đủ rẻ là ${num(P[bj])}, phải còn <b>${num(answer[b])}</b>.`, `The item at ${numE(P[b])} would lose ${numE(bm)} and cost ${numE(P[b] - bm)}. Wrong: the <b>nearest</b> cheap enough one is ${numE(P[bj])}, so it costs <b>${numE(answer[b])}</b>.`] : ["Ở đây không sao. Với 8, 4, 2 thì hỏng: món 8 phải trừ 4 (gần nhất), không phải 2.", "It does no harm here. With 8, 4, 2 it fails: 8 must lose 4 (the nearest), not 2."], b >= 0 ? { j: P.indexOf(bm, b + 1), i: b, bad: true } : {});
    push(1, ["Để các món đứng chờ người giảm giá", "Let items wait for their discount"], ["Món mới tới sẽ trả lời cho các món đang chờ có giá <b>không thấp hơn nó</b>. Giá chờ luôn <b>tăng dần</b>, nên chỉ cần nhìn đỉnh ngăn xếp.", "A new item settles every waiting price that is <b>not below it</b>. Waiting prices always <b>rise</b>, so only the top needs a look."], { stack: [] });
    if (toy) { S.forEach((e, q) => { if (e.t === "see") return; const p = P[e.j]; if (e.t === "pop") push(2, [`${num(P[e.i])} ≥ ${num(p)}: giảm ${num(p)}`, `${numE(P[e.i])} ≥ ${numE(p)}: take off ${numE(p)}`], [`${num(P[e.i])} − ${num(p)} = <b>${num(e.out[e.i])}</b>. Món này hết chờ.`, `${numE(P[e.i])} − ${numE(p)} = <b>${numE(e.out[e.i])}</b>. It stops waiting.`], { ...e, lines: [1, 2, 3] }); else { const top = e.stack[e.stack.length - 2]; push(2, [`${num(p)} vào chờ`, `${numE(p)} starts waiting`], top === undefined ? ["Không còn ai chờ trước nó.", "Nobody is waiting before it."] : [`Đỉnh là ${num(P[top])}, <b>rẻ hơn</b> ${num(p)}, nên chưa được giảm.`, `The top is ${numE(P[top])}, <b>below</b> ${numE(p)}, so it gets nothing yet.`], { ...e, lines: [1, 4] }); } }); }
    else push(2, ["Đi qua từng món", "Go through the items"], [`${num(n)} món.`, `${numE(n)} items.`], { lines: [1, 2, 3, 4] });
    end([`${num(cut)} món được giảm giá.`, `${numE(cut)} item${es(cut)} got a discount.`], ["Mỗi món vào và ra ngăn xếp một lần: <b>O(n)</b>. Quét sang phải từng món thì O(n²).", "Each item enters and leaves the stack once: <b>O(n)</b>. Scanning right for each is O(n²)."], ["Thấy “<b>gần nhất</b> về một phía mà nhỏ hơn hoặc lớn hơn”? Dùng ngăn xếp đơn điệu. Bài 739 và 496 cùng dạng.", "See “the <b>nearest</b> smaller or larger one on a side”? Use a monotonic stack. Problems 739 and 496 are the same kind."], { out: answer, stack: st0 });
    return { answer, steps, P, n, toy };
  },

  draw(st, g, { P, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(không tiện vẽ)", "(not practical to draw)"]); else {
      const c = Math.min(54, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, H = 96, u = H / Math.max(...P), base = y + H + 26, wait = (i) => st.stack && st.stack.includes(i), done = (i) => st.out && st.out[i] !== P[i];
      P.forEach((v, i) => { g.box("b" + i, X(i), base - v * u / 2, c - 12, v * u, { r: 4, ...look(i === st.i ? (st.bad ? "red#" : "g2#") : i === st.j ? "g1#" : wait(i) ? "g3" : done(i) ? "g2" : st.j !== undefined && !st.bad && i > st.j ? "line" : "g0") }); g.text("p" + i, X(i), base - v * u - 10, v, { size: 15, bold: true, c: "ink" }); });
      g.line("ax", X(0) - c / 2, base + 1, X(n - 1) + c / 2, base + 1, { c: "soft", w: 2 });
      y = base + 8; if (st.out) { note("ho", ["giá phải trả", "final price"], { size: 13 }); cells("o", st.out.map((v, i) => (st.done || !st.stack || done(i) || i <= st.j ? v : "")), (v, i) => (i === st.i ? "g2#" : done(i) ? "g2" : "line"), { idx: false, h: 30, max: 54 }); } else y += 52;
      y += 4;
      if (st.stack && !st.done) { g.text("hs", 56, y + 18, ["đang chờ", "waiting"], { size: 13.5 }); st.stack.forEach((i, k) => g.box("s" + i, 118 + k * 38, y + 18, 32, 30, { t: P[i], size: 16, bold: true, r: 6, ...look(i === st.j ? "g1#" : "g3") })); g.line("sl", 97, y + 38, 97 + 38 * Math.min(5, n) + 4, y + 38, { c: "soft", w: 2 }); g.line("sv", 97, y + 2, 97, y + 38, { c: "soft", w: 2 }); y += 42; }
    }
    if (st.done) ans(answer.length <= 8 ? "[" + answer.join(", ") + "]" : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
