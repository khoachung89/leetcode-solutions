const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1502, Can Make Arithmetic Progression From Sequence. A list with one fixed step always rises, falls or stays level. So the only order worth testing is the sorted one. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 6 numbers, about half of them regular.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, -2, 4, 22, 16]] },
    ex1: { name: ["Không được", "Not possible"], input: [[1, 2, 4]] },
    ex2: { name: ["Mọi số bằng nhau", "All equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), d = r(1, 5), s = r(-6, 6), A = arr(n, (i) => s + i * d); if (r(0, 1)) A[r(0, n - 1)] += r(1, 2); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A];
  },
  code: [
    "a = sorted(arr)",
    "step = a[1] - a[0]",
    "for i in range(2, len(a)):",
    "    if a[i] - a[i - 1] != step:",
    "        return False",
    "return True",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, O = A.map((v, i) => i).sort((a, b) => A[a] - A[b] || a - b), B = O.map((i) => A[i]), d = B[1] - B[0], bad = B.findIndex((v, i) => i > 1 && v - B[i - 1] !== d), answer = bad < 0, toy = n <= 8 && Math.max(...A.map(Math.abs)) < 1000;
    { const lo = Math.min(...A), hi = Math.max(...A), S = new Set(A), e = (hi - lo) / (n - 1); const ok = lo === hi || (S.size === n && Number.isInteger(e) && A.every((v) => (v - lo) % e === 0)); if (ok !== answer) throw new Error("differs from the slot test"); }
    const N = (v) => num(v).replace("-", "−"), E = (v) => numE(v).replace("-", "−"), raw = A.slice(1).map((v, i) => v - A[i]), odd = raw.findIndex((v) => v !== raw[0]), F = [1, 1, 2, 6, 24, 120, 720, 5040, 40320][n];
    push(0, ["Xếp lại để các khoảng cách bằng nhau?", "Can it be reordered with equal gaps?"], ["Được đổi thứ tự tùy ý. Hai số kề nhau phải luôn cách nhau <b>cùng một khoảng</b>.", "Any order is allowed. Neighbours must always differ by <b>the same step</b>."]);
    push(0, answer ? [`Được, cách đều ${N(d)}`, `Yes, with a step of ${E(d)}`] : ["Không được", "No"], answer ? ["Đây là thứ tự làm được điều đó.", "This is an order that works."] : ["Không thứ tự nào làm được.", "No order works."], { sorted: true, gaps: n - 1 });
    push(1, ["Xét luôn thứ tự đã cho?", "Test the order as given?"], odd > 0 ? [`Khoảng cách đầu là ${N(raw[0])}, sau đó là ${N(raw[odd])}: khác nhau. ${answer ? "Kết luận “không được” là <b>sai</b>." : "Nhưng thế chưa đủ để kết luận."} Còn thử mọi thứ tự thì có tới ${F ? num(F) : "n!"} cách.`, `The first gap is ${E(raw[0])}, a later one is ${E(raw[odd])}: not equal. ${answer ? "Answering “no” would be <b>wrong</b>." : "But that alone proves nothing."} Trying every order means ${F ? numE(F) : "n!"} of them.`] : ["Ở đây thứ tự đã cho tình cờ đều sẵn. Thường thì không, mà thử mọi thứ tự là <b>n!</b> cách.", "Here the given order happens to be regular. Usually it is not, and there are <b>n!</b> orders to try."], odd > 0 ? { gaps: n - 1, ref: raw[0] } : {});
    push(1, ["Cách đều thì phải tăng đều hoặc giảm đều", "An equal step only rises or only falls"], ["Vậy chỉ có <b>một thứ tự</b> đáng xét: thứ tự đã sắp xếp. Đảo ngược nó cũng cho cùng khoảng cách.", "So only <b>one order</b> is worth testing: the sorted one. Reversing it gives the same gaps."]);
    if (toy) { push(2, ["Sắp xếp tăng dần", "Sort in rising order"], ["Các số trượt về đúng chỗ.", "The numbers slide into place."], { sorted: true, lines: [0] }); push(2, [`Khoảng cách mẫu: ${N(d)}`, `The step to match: ${E(d)}`], ["Lấy từ hai số đầu tiên.", "Taken from the first two numbers."], { sorted: true, gaps: 1, now: 1, lines: [1] });
      for (let i = 2; i < (answer ? n : bad + 1); i++) { const v = B[i] - B[i - 1], ok = v === d; push(2, ok ? [`Khoảng cách ${N(v)}: đúng`, `Gap ${E(v)}: it matches`] : [`Khoảng cách ${N(v)}: khác ${N(d)}`, `Gap ${E(v)}: not ${E(d)}`], ok ? [i === n - 1 ? "Đã xét hết các cặp kề nhau." : "Xét cặp kế tiếp.", i === n - 1 ? "All neighbours are checked." : "On to the next pair."] : ["Dừng ngay, trả về sai.", "Stop and return false."], { sorted: true, gaps: i, now: i, lines: ok ? [2, 3] : [2, 3, 4] }); }
      if (answer) push(2, ["Mọi khoảng cách bằng nhau", "All gaps are equal"], ["Trả về đúng.", "Return true."], { sorted: true, gaps: n - 1, lines: [5] }); }
    else push(2, ["Sắp xếp rồi so từng khoảng cách", "Sort, then compare the gaps"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [0, 1, 2, 3] });
    end(answer ? ["<b>Đúng</b>.", "<b>True</b>."] : ["<b>Sai</b>.", "<b>False</b>."], ["Sắp xếp <b>O(n log n)</b>, rồi một lượt so.", "Sorting takes <b>O(n log n)</b>, then one pass."], ["“Có thứ tự nào…?” Hỏi xem thứ tự ấy <b>buộc phải trông thế nào</b>. Thường câu trả lời là: đã sắp xếp.", "“Is there an order that…?” Ask what it <b>must look like</b>. Often the answer is: sorted."], { sorted: true, gaps: answer ? n - 1 : bad });
    return { answer, steps, A, O, B, n, d, toy };
  },

  draw(st, g, { A, O, B, n, d, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(không tiện vẽ)", "(not practical to draw)"]); else {
      const c = Math.min(62, (W - 14) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * c, L = st.sorted ? B : A, m = (v) => String(v).replace("-", "−"), ref = st.ref === undefined ? d : st.ref; y += 6;
      A.forEach((v, i) => { const k = st.sorted ? O.indexOf(i) : i; g.box("v" + i, X(k), y + 20, c - 10, 40, { t: m(v), size: Math.min(19, c * .38), bold: true, r: 7, ...look(st.now !== undefined && (k === st.now || k === st.now - 1) ? "g1#" : "g0") }); });
      y += 46;
      for (let k = 1; k <= (st.gaps || 0); k++) { const v = L[k] - L[k - 1], ok = v === ref, col = ok ? "g2" : "red"; g.line("l" + k, X(k - 1) + 5, y, X(k) - 5, y, { c: col, w: 2.2, bend: -10 }); g.text("t" + k, (X(k - 1) + X(k)) / 2, y + 24, m(v), { size: 15, bold: true, c: col }); }
      y += 38;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
