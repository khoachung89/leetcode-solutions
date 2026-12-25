const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 509, Fibonacci Number. The recursion tree repeats the same work, while two sliding variables need only n steps. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    ten: { name: ["F(10)", "F(10)"], input: [10] },
    zero: { name: ["F(0)", "F(0)"], input: [0] },
  },
  random() { return [Math.floor(Math.random() * 16)]; },
  code: [
    "a, b = 0, 1",
    "for _ in range(n):",
    "    a, b = b, a + b",
    "return a",
  ],

  record([n]) {
    // Reference answer: Binet's formula, exact for the small n of this problem.
    const s5 = Math.sqrt(5), plain = Math.round(((1 + s5) / 2) ** n / s5), F = [0, 1], steps = [], calls = [1, 1];
    for (let k = 2; k <= n + 1; k++) { F.push(F[k - 1] + F[k - 2]); calls.push(calls[k - 1] + calls[k - 2] + 1); }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`Số Fibonacci thứ ${n}`, `Fibonacci number ${n}`], ["F(0) = 0, F(1) = 1. Từ đó, mỗi số <b>bằng tổng hai số trước nó</b>.", "F(0) = 0, F(1) = 1. After that, each number is <b>the sum of the two before it</b>."], { known: 1 });
    push(0, [`Ở đây F(${n}) = ${plain}`, `Here F(${n}) = ${plain}`], n > 1 ? [`F(${n - 1}) + F(${n - 2}) = ${F[n - 1]} + ${F[n - 2]} = <b>${plain}</b>.`, `F(${n - 1}) + F(${n - 2}) = ${F[n - 1]} + ${F[n - 2]} = <b>${plain}</b>.`] : ["Đây là giá trị cho sẵn.", "This value is given."], { known: n, goal: true });
    push(1, ["Gọi đệ quy theo đúng công thức?", "Recurse straight from the formula?"], [`Cây gọi hàm <b>tính đi tính lại</b> cùng một số. F(${n}) cần ${calls[n]} lần gọi, F(30) cần hơn 2,6 triệu lần.`, `The call tree <b>computes the same numbers again and again</b>. F(${n}) takes ${calls[n]} call${calls[n] === 1 ? "" : "s"}, F(30) over 2.6 million.`], { tree: true });
    push(1, ["Chỉ cần nhớ hai số cuối", "Only the last two numbers matter"], ["Để tính số kế tiếp, mọi số cũ hơn <b>đều vô dụng</b>. Giữ hai biến a, b và trượt chúng về phía trước.", "To get the next number, anything older is <b>useless</b>. Keep two variables a, b and slide them forward."], { known: 1 });

    push(2, ["a = F(0), b = F(1)", "a = F(0), b = F(1)"], [n ? `Trượt <b>${n}</b> lần để a tới F(${n}).` : "n = 0, nên không trượt lần nào.", n ? `Slide <b>${n}</b> time${n === 1 ? "" : "s"} so that a reaches F(${n}).` : "n = 0, so there is no slide at all."], { known: 1, at: 0, lines: [0] });
    const jump = n > 16;
    for (let k = 1; k <= n; k++) {
      if (jump && k > 6 && k < n - 4) { if (k === n - 5) push(2, ["Cứ thế trượt tiếp", "Keep sliding"], [`Tới a = F(${k}) = <b>${F[k]}</b>.`, `Up to a = F(${k}) = <b>${F[k]}</b>.`], { known: k + 1, at: k, lines: [1, 2] }); continue; }
      push(2, [`${F[k - 1]} + ${F[k]} = ${F[k + 1]}`, `${F[k - 1]} + ${F[k]} = ${F[k + 1]}`], [`a thành <b>${F[k]}</b>, b thành <b>${F[k + 1]}</b>.${k === n ? ` a đã là F(${n}).` : ""}`, `a becomes <b>${F[k]}</b>, b becomes <b>${F[k + 1]}</b>.${k === n ? ` a is now F(${n}).` : ""}`], { known: k + 1, at: k, add: true, lines: [1, 2] });
    }
    const answer = F[n];
    if (answer !== plain) throw new Error("recorded run differs from Binet's formula");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { known: n, goal: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["n lần cộng: thời gian <b>O(n)</b>. Hai biến: bộ nhớ <b>O(1)</b>.", "n additions: <b>O(n)</b> time. Two variables: <b>O(1)</b> memory."], { known: n, goal: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Công thức chỉ nhìn lại <b>k bước</b>? Giữ <b>k biến</b> thay cho cả mảng. Bài 70 và 198 cũng vậy.", "A formula that looks back only <b>k steps</b> needs <b>k variables</b>, not a whole array. So do 70 and 198."], { known: n, goal: true });
    return { n, F, answer, steps };
  },

  draw(st, g, { n, F }) {
    const { W } = g, low = 250;
    if (st.tree) {
      // The call tree of a small case: equal calls share a colour.
      const top = Math.min(5, Math.max(n, 1)), tones = ["soft", "soft", "red", "g1", "g0", "g3"], pos = [];
      let col = 0;
      const build = (k, d, p) => { const me = { k, d, p }; pos.push(me); if (k < 2) { me.x = col++; return me; } const l = build(k - 1, d + 1, me), r = build(k - 2, d + 1, me); me.x = (l.x + r.x) / 2; return me; };
      build(top, 0, null);
      const q = Math.min(76, (W - 10) / Math.max(col, 2)), X = (o) => W / 2 + (o.x - (col - 1) / 2) * q, Y = (o) => 24 + o.d * 50, d = Math.min(42, q - 2);
      pos.forEach((o, i) => { if (o.p) g.line("e" + i, X(o.p), Y(o.p), X(o), Y(o), { layer: 1, c: "line", w: 2 }); g.box("t" + i, X(o), Y(o), d, Math.min(34, d), { t: `F${o.k}`, size: Math.min(17, d * .48), c: tones[o.k], fill: o.k > 1 ? "tint" : "pane", layer: 2, r: 8 }); });
      if (n > 5) g.text("cap", W / 2, low + 6, ["(vẽ cho F(5), cùng màu là tính lặp)", "(drawn for F(5); same colour = same work)"], { size: 14, c: "soft" });
      g.text("floor", 0, low + 18, "");
      return;
    }
    const cols = W < 500 ? 5 : 9, p = Math.min(110, (W - 8) / cols), c = p - 8, total = n + 2, start = total > 2 * cols ? Math.max(0, Math.min((st.at ?? n) - cols, total - 2 * cols)) : 0, shown = Math.min(total, 2 * cols), X = (k) => W / 2 + ((k - start) % cols - (Math.min(cols, total) - 1) / 2) * p, Y = (k) => 62 + Math.floor((k - start) / cols) * 116;
    for (let k = start; k < start + shown; k++) {
      const known = k <= st.known || k < 2, isA = st.at === k, isB = st.at !== undefined && st.at + 1 === k, goal = st.goal && k === n, t = known ? String(F[k]) : "?";
      if (k > n && st.at === undefined) continue;
      g.box("f" + k, X(k), Y(k), c, 46, { t, size: Math.min(22, (c - 8) / t.length * 1.7), c: goal ? "g2" : isA ? "g0" : isB ? "g1" : "line", fill: goal || isA || isB ? "tint" : known ? "pane" : "none", dash: !known, on: goal || isB && st.add, dim: st.at > k && .4 });
      g.text("n" + k, X(k), Y(k) + 36, `F(${k})`, { size: 14, c: goal || isA || isB ? "ink" : "soft" });
      if (isA || isB) g.text(isA ? "la" : "lb", X(k), Y(k) - 37, isA ? "a" : "b", { size: 19, bold: true, c: isA ? "g0" : "g1" });
    }
    g.text("floor", 0, low + 18, "");
  },
};
