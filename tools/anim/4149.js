const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4149, Sum of Subarray Extremum Ratios III. The minimum never exceeds the maximum, so the floor of min over max is 1 only when all numbers are equal, and the task becomes counting subarrays inside runs of equal values. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 5, 5, 5, 2, 7, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 5]] },
    ex1: { name: ["Bằng nhau hết", "All equal"], input: [[7, 7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = []; while (a.length < 8) { const v = r(1, 9); for (let k = r(1, 3); k--;) a.push(v); } return [a.slice(0, r(4, 9))];
  },
  code: [
    ["tổng = 0, dài = 0", "total = 0, run = 0"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    nếu nums[i] = nums[i−1]: dài += 1", "    if nums[i] = nums[i−1]: run += 1"],
    ["    ngược lại: dài = 1", "    otherwise: run = 1"],
    ["    tổng += dài", "    total += run"],
    ["return tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let run = 0, answer = 0; const log = A.map((v, i) => { run = i && A[i - 1] === v ? run + 1 : 1; answer += run; return { i, run, tot: answer }; });
    const d = A.findIndex((v, i) => i && v !== A[i - 1]), all = n * (n + 1) / 2;
    push(0, ["Min chia max của một đoạn", "Min over max of a subarray"], d > 0 ? [`Lấy đoạn [${A[d - 1]}, ${A[d]}]: ${Math.min(A[d], A[d - 1])} chia ${Math.max(A[d], A[d - 1])}, bỏ phần lẻ, được <b>0</b>.`, `Take the subarray [${A[d - 1]}, ${A[d]}]: ${Math.min(A[d], A[d - 1])} over ${Math.max(A[d], A[d - 1])}, fraction dropped, gives <b>0</b>.`] : [`Lấy cả dãy: ${A[0]} chia ${A[0]} được <b>1</b>.`, `Take the whole array: ${A[0]} over ${A[0]} gives <b>1</b>.`], { win: d > 0 ? [d - 1, d] : [0, n - 1], bad: d > 0 });
    push(0, ["Cộng mọi đoạn lại", "Add it up over all subarrays"], [`Tính vậy cho mọi đoạn liền nhau rồi cộng lại. Ở đây được <b>${num(answer)}</b>.`, `Do that for every subarray and add up. Here the sum is <b>${numE(answer)}</b>.`]);
    push(1, ["Tính từng đoạn một?", "Work out every subarray?"], [`Dãy này có ${num(all)} đoạn. Với 100.000 số thì có <b>5 tỉ</b> đoạn, quá chậm.`, `This array has ${numE(all)} subarray${es(all)}. With 100,000 numbers there are <b>5 billion</b>, far too slow.`]);
    push(2, ["Kết quả chỉ là 0 hoặc 1", "The result is only 0 or 1"], ["Min không bao giờ lớn hơn max, nên phép chia không vượt quá 1. Nó bằng <b>1 chỉ khi mọi số trong đoạn bằng nhau</b>, còn lại đều là 0.", "The min never exceeds the max, so the quotient is at most 1. It is <b>1 only when all numbers in the subarray are equal</b>, otherwise 0."], { runs: true });
    push(2, ["Vậy chỉ cần đếm", "So we only count"], ["Đếm các đoạn gồm <b>toàn số giống nhau</b>. Đi từ trái sang và nhớ <b>dải số giống nhau</b> đang dài bao nhiêu.", "Count the subarrays made of <b>one repeated number</b>. Sweep from the left and remember <b>how long the current run</b> of equal numbers is."], { runs: true, lines: [0] });
    log.forEach((l) => push(2, [`Vị trí ${l.i}: thêm ${l.run}`, `Position ${l.i}: add ${l.run}`], l.run > 1 ? [`${A[l.i]} giống số trước, dải dài thành ${l.run}. Có <b>${l.run}</b> đoạn toàn số ${A[l.i]} kết thúc ở đây. Tổng ${num(l.tot)}.`, `${A[l.i]} equals the one before, so the run grows to ${l.run}. <b>${l.run}</b> subarrays of ${A[l.i]}s end here. Total ${numE(l.tot)}.`] : [`${l.i ? `${A[l.i]} khác số trước, dải mới bắt đầu` : `Dải đầu tiên bắt đầu`}. Chỉ có đoạn một số kết thúc ở đây. Tổng ${num(l.tot)}.`, `${l.i ? `${A[l.i]} differs from the one before, a new run starts` : `The first run starts`}. Only the one-number subarray ends here. Total ${numE(l.tot)}.`], { ...l, lines: l.run > 1 ? [1, 2, 4] : [1, 3, 4] }));
    end([`Tổng là <b>${num(answer)}</b>.`, `The sum is <b>${numE(answer)}</b>.`], ["Một lượt đi qua: <b>100.000</b> bước, nhớ hai con số. Tổng có thể tới 5 tỉ nên cần số 64 bit.", "One pass: <b>100,000</b> steps, two numbers remembered. The sum can reach 5 billion, so use 64 bits."], ["Trước khi tính, hãy hỏi biểu thức <b>nhận được những giá trị nào</b>. Ở đây chỉ có 0 và 1, nên phép chia biến thành phép đếm.", "Before computing, ask <b>which values the expression can take</b>. Here only 0 and 1, so dividing turns into counting."], { runs: true, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.i !== undefined, rid = []; A.forEach((v, i) => { rid[i] = i && A[i - 1] === v ? rid[i - 1] : i ? rid[i - 1] + 1 : 0; });
    const c = cells("a", A, (v, i) => (run ? (i > st.i ? "-" : i > st.i - st.run ? "g2" + (i === st.i ? "!" : "") : "") : st.win && i >= st.win[0] && i <= st.win[1] ? (st.bad ? "red!" : "g2!") : st.runs ? "g" + rid[i] % 4 : ""));
    if (run) { for (let k = 0; k < st.run; k++) { const a = c.X(st.i - k), b = c.X(st.i); g.box("s" + k, (a + b) / 2, y + 8, b - a + c.c - 10, 9, { r: 4, c: "g2", fill: "solid" }); y += 14; } y += 6; note("sn", [`các đoạn toàn số ${A[st.i]} kết thúc ở đây`, `subarrays of ${A[st.i]}s ending here`]); chips("tt", [[`dải dài ${st.run}`, `run ${st.run}`], [`tổng ${st.tot}`, `total ${st.tot}`]], (v, i) => (i ? "g0" : "g2")); }
    else if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
