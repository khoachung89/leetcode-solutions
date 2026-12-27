const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2206, Divide Array Into Equal Pairs. Two different values can never share a pair, so the split works exactly when every value appears an even number of times. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 3, 2, 2, 2]] },
    ex1: { name: ["Số lượng chẵn mà vẫn hỏng", "Even length, still impossible"], input: [[1, 4, 1, 1, 4, 1, 1, 6]] },
    ex2: { name: ["Đúng một cặp", "A single pair"], input: [[7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), v = arr(4, () => r(1, 20)), A = []; for (let i = 0; i < m; i++) { const x = v[r(0, 3)]; A.push(x, r(0, 5) ? x : v[r(0, 3)]); } for (let i = A.length - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A];
  },
  code: [
    "counts = [0] * 501",
    "for x in nums:",
    "    counts[x] += 1",
    "return all(c % 2 == 0 for c in counts)",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = [...new Set(A)], cnt = new Map();
    for (const v of A) cnt.set(v, (cnt.get(v) || 0) + 1);
    const odd = D.filter((v) => cnt.get(v) % 2), answer = !odd.length;
    const S = [...A].sort((a, b) => a - b); let plain = true; for (let i = 0; i < n; i += 2) if (S[i] !== S[i + 1]) plain = false;
    if (answer !== plain) throw new Error("recorded run differs from sorting");
    let nb = -1; for (let i = 0; i < n && nb < 0; i += 2) if (A[i] !== A[i + 1]) nb = i;
    push(0, [`Chia ${n} số thành các cặp bằng nhau`, `Split ${n} numbers into equal pairs`], ["Mỗi số vào <b>đúng một cặp</b>, và hai số trong một cặp phải <b>bằng nhau</b>. Có chia được không?", "Each number goes into <b>exactly one pair</b>, and the two numbers of a pair must be <b>equal</b>. Can it be done?"], { m: 0 });
    push(0, answer ? ["Chia được: true", "It works: true"] : ["Không chia được: false", "Impossible: false"], answer ? ["Đây là một cách chia: không số nào bị lẻ ra.", "Here is one way to do it: no number is left over."] : [`Số <b>${odd[0]}</b> luôn còn lẻ một cái, dù ghép kiểu gì.`, `One <b>${odd[0]}</b> is always left over, however we pair them.`], { m: n, fin: true });
    push(1, ["Chỉ so hai số đứng cạnh nhau?", "Just compare neighbours?"], nb >= 0 ? [`Ghép theo thứ tự có sẵn thì gặp ngay <b>${A[nb]} và ${A[nb + 1]}</b>, khác nhau. ` + (answer ? "Nhưng kết luận “không được” là <b>sai</b>: bạn của chúng nằm ở chỗ khác." : "Chưa kết luận được gì: bạn của chúng có thể nằm ở chỗ khác."), `Pairing in the given order soon gives <b>${A[nb]} and ${A[nb + 1]}</b>, which differ. ` + (answer ? "But saying “impossible” is <b>wrong</b>: their partners sit elsewhere." : "That proves nothing: their partners may sit elsewhere.")] : ["Ở đây các số cạnh nhau tình cờ khớp sẵn. Đảo thứ tự đi là cách này hỏng.", "Here the neighbours happen to match. Shuffle the numbers and this check breaks."], { m: 0, nb });
    push(1, ["Mỗi giá trị chỉ ghép với chính nó", "A value only pairs with its own copies"], ["Vậy thứ tự không quan trọng. Chỉ cần mỗi giá trị xuất hiện <b>một số chẵn lần</b>. Chỉ phải <b>đếm</b>, khỏi sắp xếp.", "So the order does not matter. Each value just has to appear <b>an even number of times</b>. We only need to <b>count</b>, not sort."], { m: 0, key: true });
    push(2, ["Mỗi giá trị một ngăn trống", "One empty bin per value"], ["Đọc mảng từ trái sang phải, thả mỗi số vào ngăn của nó.", "Read the array from left to right and drop each number into its bin."], { m: 0, bins: true, lines: [0] });
    const run = new Map();
    A.forEach((v, i) => { const c = (run.get(v) || 0) + 1; run.set(v, c); push(2, c % 2 ? [`Số ${v}: còn lẻ, chờ bạn`, `${v}: on its own, waiting`] : [`Số ${v}: đủ thêm một cặp`, `${v}: completes a pair`], [`Ngăn ${v} giờ có <b>${c}</b> số, là số ${c % 2 ? "lẻ" : "chẵn"}.`, `Bin ${v} now holds <b>${c}</b> number${es(c)}, which is ${c % 2 ? "odd" : "even"}.`], { m: i + 1, bins: true, now: i, lines: [1, 2] }); });
    push(2, answer ? ["Mọi ngăn đều chẵn", "Every bin is even"] : ["Còn ngăn bị lẻ", "Some bin is odd"], answer ? ["Không còn số nào phải chờ, nên chia được.", "Nothing is still waiting, so the split works."] : [`Ngăn ${odd.join(", ")} có số lượng lẻ, nên không thể chia hết.`, `Bin${es(odd.length)} ${odd.join(", ")} hold${odd.length > 1 ? "" : "s"} an odd count, so the split fails.`], { m: n, fin: true, lines: [3] });
    end(answer ? ["Mọi giá trị xuất hiện chẵn lần: <b>true</b>.", "Every value appears an even number of times: <b>true</b>."] : [`Giá trị ${odd[0]} xuất hiện ${cnt.get(odd[0])} lần, là số lẻ: <b>false</b>.`, `The value ${odd[0]} appears ${cnt.get(odd[0])} time${es(cnt.get(odd[0]))}, an odd count: <b>false</b>.`], ["Đếm một lượt: <b>O(n)</b>. Mảng đếm cố định 501 ô, nên bộ nhớ là <b>O(1)</b>.", "One counting pass: <b>O(n)</b>. The count array always has 501 cells, so the memory is <b>O(1)</b>."], ["Hỏi có ghép được các thứ giống nhau không? Hãy xét số lần xuất hiện là <b>chẵn hay lẻ</b>. Bài 0136 cũng dựa vào chuyện này.", "Pairing up identical things? Look at whether each count is <b>even or odd</b>. Problem 0136 rests on the same fact."], { m: n, fin: true });
    return { answer, steps, A, D };
  },

  draw(st, g, { A, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, c = Math.min(48, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, ty = 24, fs = (s) => Math.min(18, s * .46);
    const cw = Math.min(100, (W - 8) / D.length), b = Math.min(34, (cw - 14) / 2), CX = (j) => W / 2 + (j - (D.length - 1) / 2) * cw, top = 84;
    const tot = D.map((v) => A.filter((x) => x === v).length), rows = Math.ceil(Math.max(...tot) / 2), hh = rows * (b + 7) + 7;
    const have = D.map((v) => A.slice(0, st.m).filter((x) => x === v).length), seen = D.map(() => 0);
    const show = st.bins || st.fin || st.done;
    if (show) D.forEach((v, j) => { g.text("h" + j, CX(j), top - 13, g.t(["số ", ""]) + v, { size: 14, bold: true, c: "ink" }); g.box("bin" + j, CX(j), top + hh / 2, cw - 6, hh, { t: "", c: "line", fill: "pane", r: 8, layer: 0 }); const odd = have[j] % 2; g.text("k" + j, CX(j), top + hh + 14, have[j] ? g.t(["đếm ", "count "]) + have[j] : " ", { size: Math.min(14, cw / 4.6), bold: true, c: odd ? (st.fin || st.done ? "red" : "g1") : "g2" }); });
    A.forEach((v, i) => { const j = D.indexOf(v), q = seen[j]++, down = i < st.m; if (show) g.box("s" + i, X(i), ty, c - 6, 34, { t: "", c: "line", fill: "none", dash: true, layer: 0, r: 6 }); const alone = q === have[j] - 1 && q % 2 === 0, bad = st.nb >= 0 && (i === st.nb || i === st.nb + 1), end = st.fin || st.done; g.box("e" + i, down ? CX(j) + (q % 2 ? .5 : -.5) * (b + 2) : X(i), down ? top + 7 + b / 2 + Math.floor(q / 2) * (b + 7) : ty, down ? b : c - 6, down ? b : 34, { t: v, size: fs(down ? b : c), bold: true, r: 6, ...look(down ? (alone ? (end ? "red#" : "g1#") : "g2#") : bad ? "red#" : st.key ? ["g0", "g1", "g3", "g4", "g2"][j % 5] : "g0") }); });
    if (st.nb >= 0) g.text("ne", Math.max(30, Math.min(W - 30, (X(st.nb) + X(st.nb + 1)) / 2)), ty + 34, A[st.nb] + " ≠ " + A[st.nb + 1], { size: 16, bold: true, c: "red" });
    y = show ? top + hh + 30 : 74;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
