const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1646, Get Maximum in Generated Array. Cell i only needs cells near i / 2, which are already filled. Fill from left to right and keep the largest value. Viewers play, pause, step or scrub, switch language, change speed and try random n from 2 to 14.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7] },
    ex1: { name: ["Chỉ có ô 0", "Only cell 0"], input: [0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 14)];
  },
  code: [
    "if n == 0: return 0",
    "nums = [0, 1] + [0] * (n - 1)",
    "for i in range(2, n + 1):",
    "    half = i // 2",
    "    nums[i] = nums[half]",
    "    if i % 2 == 1:",
    "        nums[i] += nums[half + 1]",
    "return max(nums)",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = [0, 1].slice(0, n + 1), S = []; let best = n ? 1 : 0; for (let i = 2; i <= n; i++) { const h = i >> 1, o = i % 2; V.push(V[h] + (o ? V[h + 1] : 0)); const up = V[i] > best; if (up) best = V[i]; S.push({ i, h, o, v: V[i], up, best }); } const answer = best, toy = n <= 15; { const f = (i) => (i < 2 ? i : i % 2 ? f(i >> 1) + f((i >> 1) + 1) : f(i >> 1)); if (Math.max(...V.map((_, i) => f(i))) !== answer) throw new Error("differs from plain recursion"); }
    const last = V[n], bad = last !== answer, at = V.indexOf(answer);
    push(0, ["Số lớn nhất trong mảng tự sinh", "The largest value in a generated array"], ["Ô 0 là 0, ô 1 là 1. Ô <b>chẵn</b> 2i chép ô i. Ô <b>lẻ</b> 2i + 1 bằng ô i <b>cộng</b> ô i + 1.", "Cell 0 is 0, cell 1 is 1. An <b>even</b> cell 2i copies cell i. An <b>odd</b> cell 2i + 1 is cell i <b>plus</b> cell i + 1."], { k: Math.min(2, n + 1) });
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Ở ô ${num(at)}, trong các ô từ 0 tới ${num(n)}.`, `At cell ${numE(at)}, among cells 0 to ${numE(n)}.`], { k: n + 1, top: at });
    push(1, ["Lấy luôn ô cuối cùng?", "Just take the last cell?"], bad ? [`Ô ${num(n)} chỉ là <b>${num(last)}</b>. Dãy này <b>lên xuống</b>, số lớn nhất nằm trước đó.`, `Cell ${numE(n)} is only <b>${numE(last)}</b>. The values go <b>up and down</b>, so the largest sits earlier.`] : [n < 2 ? "Ở đây không sao, nhưng <b>n = 0 không có ô 1</b>: gán nums[1] = 1 sẽ lỗi." : "Ở đây tình cờ đúng, nhưng dãy này <b>lên xuống</b>, ô cuối thường không lớn nhất.", n < 2 ? "It does no harm here, but <b>n = 0 has no cell 1</b>: setting nums[1] = 1 would fail." : "It happens to work here, but the values go <b>up and down</b>, so the last is rarely the largest."], bad ? { k: n + 1, red: n } : { k: n + 1 });
    push(1, ["Mỗi ô chỉ cần ô ở khoảng giữa", "Each cell needs only cells near half way"], ["Ô i dựa vào ô <b>i ÷ 2</b>, luôn ở <b>bên trái</b>. Điền từ trái sang phải là lúc nào cũng có sẵn.", "Cell i depends on cell <b>i ÷ 2</b>, always to its <b>left</b>. Filling left to right means it is always ready."], { k: Math.min(2, n + 1) });
    if (toy) { push(2, n ? ["Hai ô đầu có sẵn", "The first two cells are given"] : ["n = 0: trả về 0 ngay", "n = 0: return 0 at once"], n ? ["Lớn nhất tới giờ: <b>1</b>.", "The largest so far: <b>1</b>."] : ["Mảng chỉ có ô 0.", "The array has only cell 0."], { k: Math.min(2, n + 1), best: n ? 1 : 0, lines: n ? [0, 1] : [0] });
      S.forEach((e) => push(2, e.o ? [`Ô ${num(e.i)} (lẻ): ${num(V[e.h])} + ${num(V[e.h + 1])} = ${num(e.v)}`, `Cell ${numE(e.i)} (odd): ${numE(V[e.h])} + ${numE(V[e.h + 1])} = ${numE(e.v)}`] : [`Ô ${num(e.i)} (chẵn): chép ô ${num(e.h)}, được ${num(e.v)}`, `Cell ${numE(e.i)} (even): copy cell ${numE(e.h)}, giving ${numE(e.v)}`], e.up ? [`Lớn nhất mới: <b>${num(e.best)}</b>.`, `A new largest: <b>${numE(e.best)}</b>.`] : [`Lớn nhất vẫn là ${num(e.best)}.`, `The largest is still ${numE(e.best)}.`], { k: e.i + 1, i: e.i, from: e.o ? [e.h, e.h + 1] : [e.h], best: e.best, lines: e.o ? [2, 3, 4, 5, 6] : [2, 3, 4] })); }
    else push(2, ["Điền từ trái sang phải", "Fill from left to right"], [`${num(n + 1)} ô.`, `${numE(n + 1)} cells.`], { lines: [2, 3, 4, 5, 6] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi ô một phép tính: <b>O(n)</b> thời gian và bộ nhớ.", "One calculation per cell: <b>O(n)</b> time and memory."], ["Ô sau dựa vào ô trước? <b>Điền theo thứ tự phụ thuộc</b>, khỏi đệ quy. Bài 338 cũng dựa vào i ÷ 2.", "Later cells depend on earlier ones? <b>Fill in dependency order</b>, no recursion needed. Problem 338 also uses i ÷ 2."], { k: n + 1, top: at });
    return { answer, steps, V, n, toy };
  },

  draw(st, g, { V, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const N = n + 1, c = Math.min(46, (W - 8) / N), X = (i) => W / 2 + (i - n / 2) * c, m = Math.max(1, answer), u = Math.min(26, 84 / m), base = y + 100, Y = base + 20;
      g.line("ax", X(0) - c / 2, base, X(n) + c / 2, base, { c: "soft", w: 1.6 });
      V.forEach((v, i) => { const on = i < st.k, L = i === st.red ? "red#" : i === st.top ? "g2#" : i === st.i ? "g1#" : st.from && st.from.includes(i) ? "g3#" : "g0"; if (on && v) g.box("b" + i, X(i), base - v * u / 2, c * .5, v * u, { r: 3, ...look(L) }); g.box("c" + i, X(i), Y, c - 4, 32, { t: on ? v : "", size: Math.min(17, c * .55), bold: true, r: 5, ...look(on ? L : "line~") }); g.text("i" + i, X(i), Y + 26, i, { size: Math.min(13, c * .55) }); });
      if (st.from) st.from.forEach((f, k) => g.line("e" + k, X(f), Y + 38, X(st.i), Y + 38, { c: "g3", w: 2.2, bend: -(10 + 2 * (st.i - f)), arrow: true }));
      y = Y + 78; if (st.best !== undefined) note("t", [`lớn nhất tới giờ: ${st.best}`, `largest so far: ${st.best}`], { size: 15, bold: true, c: "g2" }); else if (!st.done) y += 25;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
