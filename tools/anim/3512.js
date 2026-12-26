const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3512, Minimum Operations to Make Array Sum Divisible by K. Each operation lowers the total by exactly 1, whichever element is chosen. Lay the total out in rows of k, and the remainder in the last row is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 or 4 numbers and k from 3 to 7.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 4, 6], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 9, 7], 5] },
    ex1: { name: ["Đã chia hết", "Already divisible"], input: [[4, 1, 3], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 4), () => r(1, 8)), r(3, 7)];
  },
  code: [
    "total = sum(nums)",
    "return total % k",
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = A.reduce((a, b) => a + b, 0), R = T % K; let answer = 0; while ((T - answer) % K) answer++; if (R !== answer) throw new Error("remainder differs from counting down");
    const each = A.reduce((a, v) => a + v % K, 0), sm = A.length <= 8 && T <= 80, rows = Math.floor(T / K);
    push(0, [`Làm cho tổng chia hết cho ${K}`, `Make the sum divisible by ${K}`], ["Mỗi thao tác chọn một số bất kỳ và <b>giảm nó đi 1</b>. Cần ít nhất bao nhiêu thao tác?", "Each operation picks any number and <b>lowers it by 1</b>. What is the smallest number of operations?"], { B: A });
    push(0, [`Cần ${answer} thao tác`, `It takes ${answer} operation${es(answer)}`], [R ? `Tổng là ${num(T)}. Giảm ${R} thì còn ${num(T - R)}, chia hết cho ${K}.` : `Tổng là ${num(T)}, đã chia hết cho ${K}.`, R ? `The sum is ${numE(T)}. Lowering it by ${R} gives ${numE(T - R)}, which is divisible by ${K}.` : `The sum is ${numE(T)}, already divisible by ${K}.`], { B: A });
    push(1, [`Sửa từng số cho chia hết cho ${K}?`, `Fix every number to be divisible by ${K}?`], sm && each !== answer ? [`Phải giảm ${A.map((v) => v % K).join(" + ")} = <b>${each}</b> lần, nhiều hơn ${answer}. Đề chỉ cần <b>tổng</b> chia hết, không cần từng số.`, `That costs ${A.map((v) => v % K).join(" + ")} = <b>${each}</b>, more than ${answer}. Only the <b>sum</b> has to be divisible, not every number.`] : ["Thường thì tốn thừa. Đề chỉ cần <b>tổng</b> chia hết, không cần từng số.", "That usually costs more. Only the <b>sum</b> has to be divisible, not every number."], { B: A, rem: sm && each !== answer });
    push(1, ["Chọn số nào thì tổng cũng giảm 1", "Any choice lowers the sum by 1"], ["Vậy quên từng số đi, chỉ nhìn <b>tổng</b>: đếm lùi từng 1 tới khi gặp một bội của k.", "So forget the single numbers and look at the <b>sum</b>: count down by 1 until it is a multiple of k."], { B: A });
    push(2, [`Tổng là ${num(T)}`, `The sum is ${numE(T)}`], [`Mỗi ô vuông là 1 đơn vị, xếp mỗi hàng <b>${K} ô</b>.`, `Each square is 1 unit, laid out in rows of <b>${K}</b>.`], { B: A, m: 1, lines: [0] });
    push(2, R ? [`${num(rows)} hàng đầy, dư ${R}`, `${numE(rows)} full row${es(rows)}, ${R} left over`] : [`${num(rows)} hàng đầy, không dư`, `${numE(rows)} full row${es(rows)}, nothing left over`], [`${num(T)} % ${K} = <b>${R}</b>. ${R ? "Chỉ cần bỏ hàng cuối chưa đầy." : "Không phải làm gì."}`, `${numE(T)} % ${K} = <b>${R}</b>. ${R ? "Only the last, unfinished row has to go." : "There is nothing to do."}`], { B: A, m: 1, mark: 1, lines: [1] });
    const B = [...A]; if (sm) for (let i = 1; i <= R; i++) { let j = B.length - 1; while (!B[j]) j--; B[j]--; push(2, [`Giảm ${B[j] + 1} còn ${B[j]}: tổng ${T - i}`, `Lower ${B[j] + 1} to ${B[j]}: sum ${T - i}`], i < R ? [`Còn dư <b>${R - i}</b>.`, `<b>${R - i}</b> still left over.`] : [`${T - i} = ${rows} × ${K}. <b>Chia hết</b>.`, `${T - i} = ${rows} × ${K}. <b>Divisible</b>.`], { B: [...B], m: 1, mark: 1, cut: i, j, lines: [1] }); }
    end([`Cần ít nhất <b>${answer}</b> thao tác.`, `At least <b>${answer}</b> operation${es(answer)}.`], ["Một lượt cộng: <b>O(n)</b>.", "One pass to add everything up: <b>O(n)</b>."], ["Hãy nhìn vào <b>đại lượng đề hỏi</b> (tổng), đừng nhìn từng phần tử. “Bớt cho chia hết” chính là <b>phần dư</b>.", "Look at the <b>quantity the problem asks about</b> (the sum), not at single elements. “Lower until divisible” is just the <b>remainder</b>."], { B: sm ? [...B] : A, m: 1, mark: 1, cut: R });
    return { answer, steps, A, K, T, R, sm };
  },

  draw(st, g, { A, K, T, R, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else {
    cells("a", st.B, (v, i) => (i === st.j ? "g1!" : st.B[i] < A[i] ? "g1" : "g0"), { max: 54, h: 40, size: 20, idx: false });
    if (st.rem) { const n = A.length, c = Math.min(54, (W - 14) / n); y += 4; A.forEach((v, i) => g.text("r" + i, W / 2 + (i - (n - 1) / 2) * c, y + 6, "−" + v % K, { size: 15, bold: true, c: "red" })); y += 20; }
    y += 8;
    if (st.m) { const cut = st.cut || 0; note("s", cut ? [`tổng ${T} − ${cut} = ${T - cut}`, `sum ${T} − ${cut} = ${T - cut}`] : [`tổng ${T}`, `sum ${T}`], { size: 15, bold: true, c: "ink" }); y += 4; const rw = Math.ceil(T / K), h = Math.min(22, 230 / rw), w = 26; for (let i = 0; i < T; i++) { const q = Math.floor(i / K), left = i >= T - R, off = i >= T - cut; g.box("u" + i, W / 2 + (i % K - (K - 1) / 2) * w, y + (q + .5) * h, w - 3, h - 3, { t: "", r: 3, c: off ? "red" : st.mark ? (left ? "g1" : "g2") : "g0", fill: off ? "none" : "solid", dash: off }); } y += rw * h + 8; }
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
