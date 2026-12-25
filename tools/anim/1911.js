const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1911, Maximum Alternating Subsequence Sum. All that matters about the past is the best score and the sign of the next pick, so two numbers are enough. On the picture they add the peaks and subtract the valleys. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 2, 5, 6, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 5, 3]] },
    ex1: { name: ["Giảm dần", "Always falling"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12))];
  },
  code: [
    ["cộng = 0          (điểm tốt nhất khi số vừa chọn mang dấu +)", "plus = 0          (best score when the last pick was added)"],
    ["trừ = 0          (điểm tốt nhất khi vừa trừ, hoặc chưa chọn gì)", "minus = 0          (best score after a subtraction, or with no pick)"],
    ["với mỗi số x,     tính cả hai từ giá trị cũ:", "for each number x,     both from the old values:"],
    ["    cộng = lớn hơn giữa cộng và trừ + x", "    plus = max(plus, minus + x)"],
    ["    trừ = lớn hơn giữa trừ và cộng − x", "    minus = max(minus, plus − x)"],
    ["trả về cộng", "return plus"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let p = 0, q = 0; const T = [], s = (v) => String(v).replace("-", "−"); A.forEach((x, i) => { const a = Math.max(p, q + x), b = Math.max(q, p - x); if (n <= 10) T.push({ i, x, p, q, a, b, u: a > p, w: b > q }); p = a; q = b; }); const answer = p, sm = n <= 10 && Math.max(...A) <= 999, K = []; if (sm) { let i = 0; while (i < n) { while (i + 1 < n && A[i + 1] >= A[i]) i++; K.push(i); let j = i; while (j + 1 < n && A[j + 1] <= A[j]) j++; if (j + 1 >= n) break; K.push(j); i = j; } } const all = A.reduce((t, x, i) => t + (i % 2 ? -x : x), 0), sg = (P) => P.map((i, k) => (k ? (k % 2 ? " − " : " + ") : "") + A[i]).join("");
    push(0, ["Cộng, trừ, cộng, trừ, …", "Plus, minus, plus, minus, …"], ["Chọn vài số, giữ nguyên thứ tự. Số đầu được cộng, số thứ hai bị trừ, số thứ ba được cộng… Điểm lớn nhất là bao nhiêu?", "Pick some numbers in order. The first is added, the second subtracted, the third added… What is the best score?"], {});
    push(0, [`Điểm lớn nhất: ${num(answer)}`, `Best score: ${numE(answer)}`], sm ? [`${sg(K)}${K.length > 1 ? ` = ${answer}` : ""}.`, `${sg(K)}${K.length > 1 ? ` = ${answer}` : ""}.`] : ["Bỏ qua bao nhiêu số cũng được.", "Any number may be skipped."], { K: sm ? K : [] });
    push(1, ["Lấy hết mọi số?", "Take every number?"], all < answer ? [`Đan dấu cả mảng chỉ được <b>${s(num(all))}</b>. Còn thử mọi cách chọn thì có <b>2ⁿ</b> cách.`, `Alternating over everything gives only <b>${s(numE(all))}</b>. Trying every choice means <b>2ⁿ</b> of them.`] : ["Ở đây thì được, nhưng thường phải bỏ bớt. Thử mọi cách chọn thì có <b>2ⁿ</b> cách.", "Fine here, but usually some must be skipped, and there are <b>2ⁿ</b> choices to try."], { K: sm ? A.map((_, i) => i) : [], bad: all < answer });
    push(2, ["Chỉ cần nhớ hai con số", "Two numbers are enough"], ["Quá khứ chỉ ảnh hưởng qua <b>điểm hiện tại</b> và <b>dấu của số kế tiếp</b>. Nên giữ điểm tốt nhất cho mỗi dấu.", "The past matters only through <b>the score</b> and <b>the next sign</b>. So keep the best score for each sign."], { v: [0, 0], lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Số ${t.x}`, `Number ${t.x}`], [`Cộng: ${t.u ? `<b>${t.q} + ${t.x} = ${t.a}</b>` : `giữ ${t.a}`}. Trừ: ${t.w ? `<b>${t.p} − ${t.x} = ${t.b}</b>` : `giữ ${t.b}`}.`, `Plus: ${t.u ? `<b>${t.q} + ${t.x} = ${t.a}</b>` : `keep ${t.a}`}. Minus: ${t.w ? `<b>${t.p} − ${t.x} = ${t.b}</b>` : `keep ${t.b}`}.`], { i: t.i, v: [t.a, t.b], ch: [t.u, t.w], lines: [2, 3, 4] })); else push(2, ["Lần lượt từng số", "Number by number"], ["Mỗi số cập nhật hai giá trị.", "Each number updates both values."], { lines: [2, 3, 4] });
    push(2, ["Nhìn trên hình: đỉnh và đáy", "On the picture: peaks and valleys"], ["Cộng ở <b>đỉnh</b>, trừ ở <b>đáy</b>. Kết thúc bằng phép trừ thì không bao giờ lợi, nên đáp án là “cộng”.", "Add at <b>peaks</b>, subtract at <b>valleys</b>. Ending on a subtraction never helps, so the answer is “plus”."], { K: sm ? K : [], v: [p, q], lines: [5] });
    end([`Điểm lớn nhất là <b>${num(answer)}</b>.`, `The best score is <b>${numE(answer)}</b>.`], ["Một lượt, hai biến: <b>O(n)</b>, thêm <b>O(1)</b> bộ nhớ.", "One pass, two variables: <b>O(n)</b>, with <b>O(1)</b> extra memory."], ["Chọn hay bỏ từng phần tử? Hỏi: <b>cần nhớ gì về quá khứ?</b> Mỗi khả năng là một trạng thái.", "Take or skip each item? Ask <b>what must be remembered</b>; each possibility is a state."], { K: sm ? K : [], lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const H = 104, mx = Math.max(...A), u = Math.min(42, (W - 16) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 34 + H, Y = (v) => yb - 8 - (v / mx) * (H - 8), K = st.K || [], sg = {}; K.forEach((i, k) => { sg[i] = k % 2 ? -1 : 1; }); for (let i = 1; i < n; i++) g.line("z" + i, X(i - 1), Y(A[i - 1]), X(i), Y(A[i]), { c: "soft", w: 1.8, layer: 1 }); A.forEach((v, i) => { const now = st.i === i, k = sg[i], c = k === 1 ? (st.bad ? "g1" : "g2") : k === -1 ? "red" : now ? "g1" : "g0"; g.box("b" + i, X(i), (yb + Y(v)) / 2, u - 16, yb - Y(v), { t: "", r: 3, c: k ? c : now ? "g1" : "line", fill: "tint", layer: 0 }); g.box("d" + i, X(i), Y(v), 11, 11, { t: "", r: 5.5, c, fill: "solid", layer: 2 }); if (k) g.text("s" + i, X(i), Y(v) - 17, k === 1 ? "+" : "−", { size: 20, bold: true, c }); g.text("t" + i, X(i), yb + 14, String(v), { size: 16, bold: true, c: k || now ? c : "ink" }); }); g.line("ax", X(0) - u / 2, yb, X(n - 1) + u / 2, yb, { c: "soft", w: 1.6 }); y = yb + 32; if (st.bad) { const t = A.reduce((a, x, i) => a + (i % 2 ? -x : x), 0); chips("all", [String(t).replace("-", "−")], () => "red!", { size: 15, h: 29 }); } if (st.v) chips("v", [[`cộng: ${st.v[0]}`, `plus: ${st.v[0]}`], [`trừ: ${st.v[1]}`, `minus: ${st.v[1]}`]], (v, i) => (i ? "red" : "g2") + (st.ch && st.ch[i] ? "!" : ""), { size: 15, h: 30 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
