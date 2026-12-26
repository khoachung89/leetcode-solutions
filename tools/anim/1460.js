const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1460, Make Two Arrays Equal by Reversing Subarrays. Reversing two neighbours swaps them, and swaps can reach any order. So the arrays only need the same values with the same counts. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 2], [3, 2, 2, 1]] },
    ex1: { name: ["Cùng giá trị, khác số lần", "Same values, other counts"], input: [[1, 1, 2, 3], [1, 2, 2, 3]] },
    ex2: { name: ["Khác giá trị", "A different value"], input: [[3, 7, 9], [3, 7, 11]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), T = arr(n, () => r(1, 4)), A = [...T]; for (let i = n - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } if (r(0, 1)) A[r(0, n - 1)] = r(1, 4); return [T, A];
  },
  code: [
    "count = Counter(target)      # +1 for each value",
    "for x in arr:",
    "    count[x] -= 1            # -1 for each value",
    "return all(c == 0 for c in count.values())",
  ],

  record([T, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, V = [...new Set([...T, ...A])].sort((a, b) => a - b), toy = n <= 8 && V.length <= 7, cnt = {}; for (const v of V) cnt[v] = 0;
    const base = V.map((v) => T.filter((x) => x === v).length), left = V.map((v, i) => base[i] - A.filter((x) => x === v).length), answer = left.every((c) => !c);
    { const f = (x) => [...x].sort((a, b) => a - b).join(); if ((f(T) === f(A)) !== answer) throw new Error("differs from sorting both"); }
    const sameSet = !answer && V.every((v) => T.includes(v) && A.includes(v)), w = left.findIndex((c) => c);
    push(0, ["Đảo đoạn để biến arr thành target?", "Can reversals turn arr into target?"], ["Mỗi lần được đảo ngược <b>một đoạn liền nhau</b> của arr, bao nhiêu lần cũng được.", "Each move reverses <b>one stretch</b> of arr, and any number of moves is allowed."]);
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? ["Hai mảng chứa <b>đúng những số như nhau</b>, chỉ khác thứ tự.", "Both arrays hold <b>exactly the same numbers</b> in another order."] : [`Số ${num(V[w])} xuất hiện ${num(base[w])} lần ở target, nhưng ${num(base[w] - left[w])} lần ở arr.`, `The number ${numE(V[w])} appears ${numE(base[w])} time${es(base[w])} in target but ${numE(base[w] - left[w])} in arr.`], answer ? {} : { val: V[w] });
    push(1, sameSet ? ["Chỉ xem có cùng các giá trị không?", "Just check they share the same values?"] : ["Thử từng cách đảo?", "Try the reversals one by one?"], sameSet ? [`Cả hai đều chỉ có ${V.map(num).join(", ")}, tưởng là được. Nhưng <b>số lần</b> khác nhau, nên sai.`, `Both use only ${V.map(numE).join(", ")}, which looks fine. But the <b>counts</b> differ, so that is wrong.`] : [`${num(n)} số có thể tới ${num([1, 1, 2, 6, 24, 120, 720][n] || 5040)} thứ tự. Với 1.000 số thì <b>không thử nổi</b>. Mà đề cũng không hỏi phải đảo thế nào.`, `${numE(n)} numbers have up to ${numE([1, 1, 2, 6, 24, 120, 720][n] || 5040)} orders. With 1,000 numbers it is <b>hopeless</b>. And nobody asks for the moves.`], {});
    push(1, ["Đảo đoạn dài 2 là đổi chỗ hai số kề nhau", "Reversing 2 numbers swaps neighbours"], ["Đổi chỗ kề nhau là sắp được <b>mọi thứ tự</b>. Đảo thì không thêm, không bớt số nào. Vậy chỉ cần so <b>số lần xuất hiện</b>.", "Swapping neighbours reaches <b>any order</b>, and a reversal never adds or drops a number. So compare only the <b>counts</b>."], { swap: true });
    if (toy) { const c = V.map(() => 0); push(2, ["Đếm target", "Count target"], ["Mỗi giá trị một ô đếm.", "One counter for each value."], { c: [...base], all: true, lines: [0] }); base.forEach((v, i) => (c[i] = v));
      A.forEach((x, i) => { const k = V.indexOf(x); c[k]--; push(2, [`arr có ${num(x)}: trừ 1, còn ${num(c[k])}`, `arr has ${numE(x)}: minus 1, leaves ${numE(c[k])}`], c[k] < 0 ? ["Âm: arr có <b>nhiều hơn</b> target.", "Negative: arr has <b>more</b> of it than target."] : c[k] === 0 ? ["Vừa đủ tới lúc này.", "Even so far."] : ["Còn phải gặp thêm.", "More must still come."], { c: [...c], i, lines: [1, 2] }); });
      push(2, answer ? ["Mọi ô đếm về 0", "Every counter is back to 0"] : ["Có ô đếm khác 0", "Some counter is not 0"], answer ? ["Hai mảng khớp nhau hoàn toàn.", "The arrays match completely."] : ["Phép đảo không sửa được chỗ này.", "No reversal can repair that."], { c: [...left], fin: true, lines: [3] }); }
    else push(2, ["Đếm hai mảng rồi so", "Count both arrays and compare"], [`${num(n)} số mỗi mảng.`, `${numE(n)} number${es(n)} each.`], { lines: [0, 1, 2, 3] });
    end(answer ? ["<b>Đúng</b>.", "<b>True</b>."] : ["<b>Sai</b>.", "<b>False</b>."], ["Đếm một lượt mỗi mảng: <b>O(n)</b>.", "One counting pass per array: <b>O(n)</b>."], ["Đề cho một phép biến đổi? Hỏi nó <b>giữ nguyên cái gì</b> và <b>tới được những đâu</b>, trước khi mô phỏng. Bài 242 cũng so số lần xuất hiện.", "Given a move? Ask <b>what it never changes</b> and <b>what it can reach</b> before simulating. Problem 242 compares counts too."], { c: [...left], fin: true });
    return { answer, steps, T, A, V, toy };
  },

  draw(st, g, { T, A, V, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const L = (v) => (v === st.val ? "red#" : "");
      note("ht", ["target", "target"], { size: 13 }); cells("t", T, (v) => L(v) || (st.all ? "g1" : "g0"), { idx: false, h: 34, max: 44 });
      y += 4; note("ha", ["arr", "arr"], { size: 13 }); cells("a", A, (v, i) => L(v) || (i === st.i ? "g1#" : st.i !== undefined && i < st.i ? "line" : st.swap && i < 2 ? "g1" : "g4"), { idx: false, h: 34, max: 44 });
      y += 8;
      if (st.c) { note("hc", ["target trừ arr, theo từng giá trị", "target minus arr, for each value"], { size: 13 }); const k = V.length, c = Math.min(52, (W - 20) / k); V.forEach((v, i) => { const X = W / 2 + (i - (k - 1) / 2) * c; g.text("v" + i, X, y + 9, v, { size: 13.5 }); g.box("c" + i, X, y + 36, c - 7, 32, { t: String(st.c[i]).replace("-", "−"), size: 17, bold: true, r: 6, ...look(st.i !== undefined && V[i] === A[st.i] ? "g1#" : st.fin ? (st.c[i] ? "red#" : "g2") : "g0") }); }); y += 60; } else y += 85;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
