const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4000, Largest Integer With Given Digit Sum. Use all n digits and fill them from the left with the largest digit the remaining sum allows. If the sum is above 9 times n, no number works. Viewers play, pause, step or scrub, switch language, change speed and try random values of n and s.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 10] },
    ex1: { name: ["Tổng quá lớn", "The sum is too large"], input: [2, 19] },
    ex2: { name: ["Tổng bằng 0", "A sum of zero"], input: [5, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 5); return [n, r(1, 9 * n + 1)];
  },
  code: [
    "if s > 9 * n:",
    "    return -1",
    "result = 0",
    "for _ in range(n):",
    "    digit = min(9, s)",
    "    result = result * 10 + digit",
    "    s -= digit",
    "return result",
  ],

  record([n, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ds = [], left = [s]; let rem = s; for (let i = 0; i < n; i++) { const d = Math.min(9, rem); ds.push(d); rem -= d; left.push(rem); }
    const bad = s > 9 * n, answer = bad ? -1 : Number(ds.join("")); let plain = -1; for (let v = 10 ** n - 1; v >= 0 && plain < 0; v--) { let t = 0; for (let q = v; q; q = Math.floor(q / 10)) t += q % 10; if (t === s) plain = v; } if (plain !== answer) throw new Error("recorded run differs from trying every number");
    const used = left.indexOf(0), short = !bad && s > 0 && used < n ? Number(ds.slice(0, used).join("")) : null;
    push(0, [`Nhiều nhất ${n} chữ số, tổng bằng ${s}`, `At most ${n} digits, adding up to ${s}`], ["Tìm số <b>lớn nhất</b> như vậy. Không có số nào thì trả về −1.", "Find the <b>largest</b> such number. If there is none, return −1."], { k: 0, plain: 1 });
    push(0, bad ? ["Ví dụ này không có đáp án: −1", "This example has no answer: −1"] : [`Đáp án của ví dụ này: ${num(answer)}`, `This example's answer: ${numE(answer)}`], bad ? [`${n} chữ số 9 cũng chỉ được <b>${9 * n}</b>, chưa tới ${s}.`, `Even ${n} nines make only <b>${9 * n}</b>, short of ${s}.`] : [`${ds.join(" + ")} = <b>${s}</b>.`, `${ds.join(" + ")} = <b>${s}</b>.`], { k: n, over: bad });
    push(1, bad ? ["Thử hết mọi số rồi mới biết là không có?", "Try every number, only to find none?"] : short === null ? ["Thử mọi số từ lớn xuống?", "Try every number, largest first?"] : [`Hết tổng thì dừng ở ${num(short)}?`, `Stop at ${numE(short)} once the sum is used up?`], bad ? [`Phải cộng chữ số của cả <b>${num(10 ** n)}</b> số mới dám trả về −1. Phí công, vì chỉ cần xem tổng lớn nhất có thể là bao nhiêu.`, `You would add digits for all <b>${numE(10 ** n)}</b> numbers before daring to return −1. A waste, as the largest possible sum settles it.`] : short === null ? [`Có <b>${num(10 ** n)}</b> số phải thử, mỗi số lại cộng các chữ số. Phí công, vì số lớn nhất có hình dạng rất rõ.`, `That is <b>${numE(10 ** n)}</b> numbers, adding digits for each. A waste, as the largest one has a very clear shape.`] : [`Tổng đã đủ ${s}, nhưng còn trống chỗ. Thêm số 0 vào cuối <b>không đổi tổng</b> mà ra ${num(answer)}, lớn hơn nhiều.`, `The sum is ${s} already, but there is room left. Zeros at the end <b>do not change the sum</b>, and give ${numE(answer)}, far larger.`], short === null ? { k: 0, plain: 1 } : { k: used, trap: 1 });
    push(1, ["Dùng đủ chỗ, chữ số lớn đứng trước", "Fill every place, large digits first"], ["Nhiều chữ số hơn thì lớn hơn. Cùng độ dài thì <b>chữ số bên trái</b> quyết định, nên cho nó nhiều nhất có thể, tối đa 9.", "More digits means larger. At equal length the <b>leftmost digit</b> decides, so give it as much as possible, up to 9."], { k: 0, plain: 1 });
    push(2, bad ? [`${s} > 9 × ${n} = ${9 * n}: trả về −1`, `${s} > 9 × ${n} = ${9 * n}: return −1`] : [`${s} ≤ 9 × ${n} = ${9 * n}: làm được`, `${s} ≤ 9 × ${n} = ${9 * n}: it can be done`], bad ? [`Đổ đầy mọi chỗ vẫn thừa ra <b>${s - 9 * n}</b>.`, `With every place full, <b>${s - 9 * n}</b> is still left over.`] : ["Mỗi chỗ chứa được tối đa 9, nên cả số chứa đủ tổng này.", "Each place holds at most 9, so there is room for the whole sum."], bad ? { k: n, over: 1, lines: [0, 1] } : { k: 0, lines: [0, 2] });
    if (!bad) ds.forEach((d, i) => push(2, [`Chỗ ${i + 1}: đặt ${d}`, `Place ${i + 1}: put ${d}`], [`min(9, ${left[i]}) = ${d}. Còn lại ${left[i]} − ${d} = <b>${left[i + 1]}</b>.`, `min(9, ${left[i]}) = ${d}. That leaves ${left[i]} − ${d} = <b>${left[i + 1]}</b>.`], { k: i + 1, now: 1, lines: [3, 4, 5, 6] }));
    end(bad ? ["Không có số nào: <b>−1</b>.", "No number works: <b>−1</b>."] : [`Số lớn nhất: <b>${num(answer)}</b>.`, `The largest number: <b>${numE(answer)}</b>.`], ["Mỗi chữ số quyết định một lần: <b>O(n)</b>, không phải 10ⁿ lần thử.", "One decision per digit: <b>O(n)</b>, not 10ⁿ tries."], ["Muốn số lớn nhất thì <b>tham lam từ trái sang</b>: chữ số đầu nặng hơn mọi chữ số sau. Nhớ xét trường hợp không thể trước.", "For the largest number, be <b>greedy from the left</b>: one early digit outweighs all later ones. Check the impossible case first."], { k: n, over: bad, lines: [bad ? 1 : 7] });
    return { answer, steps, n, s, ds, left, bad, as: num(answer) };
  },

  draw(st, g, { n, s, ds, left, bad, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(60, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, uh = 14;
    const rem = bad && st.over ? s - 9 * n : left[st.k];
    note("rem", st.over ? [`còn thừa: ${rem}`, `left over: ${rem}`] : [`tổng còn phải chia: ${rem}`, `sum still to place: ${rem}`], { size: 16, bold: true, c: st.over ? "red" : "g1" });
    y += 4;
    const top = y;
    for (let i = 0; i < n; i++) {
      const d = i < st.k ? ds[i] : 0, now = st.now && i === st.k - 1, col = now ? "g1" : st.done && !bad ? "g2" : st.over ? "red" : "g0", empty = i >= st.k;
      for (let u = 0; u < 9; u++) g.box(`u${i}_${u}`, X(i), top + (8.5 - u) * uh, c - 16, uh - 3, { r: 3, c: u < d ? col : "line", fill: u < d ? "tint" : "pane" });
      const hole = st.trap && empty;
      g.box("d" + i, X(i), top + 9 * uh + 28, c - 8, 42, { t: empty ? (hole ? "?" : "") : ds[i], size: 24, bold: true, r: 8, c: empty ? (hole ? "red" : "line") : col, fill: empty ? "pane" : "solid", ink: hole ? "red" : undefined, dash: empty });
    }
    y = top + 9 * uh + 56;
    if (st.plain) note("cap", ["mỗi chỗ chứa được tối đa 9", "each place holds at most 9"], { size: 14 });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
