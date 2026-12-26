const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3936, Minimum Swaps to Move Zeros to End. The final layout is fixed, so count the zeros standing in the part that must hold non-zeros. Each needs one swap, and one swap is enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 4, 0, 3, 0, 7, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 0, 3, 12]] },
    ex1: { name: ["Đã đúng chỗ", "Already in place"], input: [[1, 2, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => (r(0, 1) ? 0 : r(1, 20)))];
  },
  code: [
    "zeros = nums.count(0)",
    "keep = len(nums) - zeros",
    "swaps = 0",
    "for i in range(keep):",
    "    if nums[i] == 0: swaps += 1",
    "return swaps",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, z = A.filter((v) => !v).length, keep = n - z, bad = [], out = [];
    A.forEach((v, i) => { if (i < keep && !v) bad.push(i); if (i >= keep && v) out.push(i); });
    const answer = bad.length; let naive = 0, w = 0; { const C = [...A]; for (let i = 0; i < n; i++) if (C[i]) { if (i !== w) { [C[i], C[w]] = [C[w], C[i]]; naive++; } w++; } }
    if (bad.length !== out.length) throw new Error("misplaced zeros and non-zeros must match");
    const id = A.map((_, i) => i), P = [...id];
    push(0, ["Đưa mọi số 0 về cuối, ít lần đổi nhất", "Move all zeros to the end in the fewest swaps"], ["Mỗi lần được đổi chỗ <b>hai số bất kỳ</b>. Thứ tự các số khác 0 không quan trọng.", "One swap exchanges <b>any two</b> numbers. The order of the non-zeros does not matter."], { P: id });
    push(0, [`Ít nhất ${answer} lần đổi`, `At least ${answer} swap${es(answer)}`], [answer ? "Các số tô đỏ đang đứng sai phần." : "Mọi số đã đứng đúng phần.", answer ? "The red numbers stand in the wrong part." : "Every number is already in the right part."], { P: id, cut: 1, mark: 2 });
    push(1, ["Dồn dần bằng hai con trỏ?", "Shift them along with two pointers?"], [`Cách quen thuộc giữ nguyên thứ tự các số khác 0. Ở đây nó đổi <b>${naive} lần</b>, trong khi chỉ cần ${answer}.`, `The familiar way keeps the order of the non-zeros. Here it makes <b>${naive} swap${es(naive)}</b>, while ${answer} ${answer === 1 ? "is" : "are"} enough.`], { P: id });
    push(1, ["Ý chính: nhìn trạng thái cuối", "Key idea: look at the final layout"], [`Cuối cùng ${keep} ô đầu là số khác 0, ${z} ô sau là số 0. Chỉ cần đếm số 0 <b>đứng nhầm</b> ở phần đầu.`, `In the end the first ${keep} slot${es(keep)} hold non-zeros and the last ${z} hold zeros. Just count the zeros <b>misplaced</b> in the first part.`], { P: id, cut: 1 });
    push(2, [`Đếm số 0: có ${z}`, `Count the zeros: ${z}`], [`Vậy có ${n} − ${z} = <b>${keep}</b> số khác 0.`, `So there ${keep === 1 ? "is" : "are"} ${n} − ${z} = <b>${keep}</b> non-zero${es(keep)}.`], { P: id, zz: 1, lines: [0, 1] });
    if (n <= 12) for (let i = 0; i < keep; i++) { const c = bad.filter((b) => b <= i).length; push(2, A[i] ? [`Ô ${i} là ${A[i]}: đúng chỗ`, `Slot ${i} holds ${A[i]}: fine`] : [`Ô ${i} là 0: sai chỗ`, `Slot ${i} holds 0: misplaced`], A[i] ? ["Số khác 0 nằm ở phần đầu, không cần đổi.", "A non-zero in the first part needs no swap."] : [`Cần một lần đổi. Đếm được <b>${c}</b>.`, `It needs one swap. The count is <b>${c}</b>.`], { P: id, cut: 1, mark: 1, upto: i, c, lines: [3, 4] }); }
    else push(2, ["Quét phần đầu", "Scan the first part"], [`Có ${answer} số 0.`, `It holds ${answer} zeros.`], { P: id, cut: 1, mark: 1, upto: n, c: answer, lines: [3, 4] });
    if (answer) push(2, [`Phần sau cũng có đúng ${answer} số lạc chỗ`, `The last part has exactly ${answer} misplaced too`], ["Phần đầu thiếu bao nhiêu số khác 0 thì phần sau thừa bấy nhiêu, nên <b>ghép được từng cặp</b>.", "However many non-zeros the first part lacks, the last part has extra, so they <b>pair up</b>."], { P: id, cut: 1, mark: 2, c: answer, lines: [5] });
    if (n <= 12) bad.forEach((a, q) => { const b = out[q]; [P[a], P[b]] = [P[b], P[a]]; push(2, [`Thử đổi: 0 ↔ ${A[b]}`, `Check by swapping: 0 ↔ ${A[b]}`], [`Một lần đổi sửa được cả hai số. Đã đổi ${q + 1} trên ${answer}.`, `One swap fixes both numbers. Swap ${q + 1} of ${answer}.`], { P: [...P], cut: 1, mark: 2, now: [a, b], c: answer, lines: [5] }); });
    end([`Cần <b>${answer}</b> lần đổi.`, `<b>${answer}</b> swap${es(answer)}.`], ["Đếm số 0 rồi quét phần đầu: <b>O(n)</b>, bộ nhớ <b>O(1)</b>. Không phải đổi chỗ thật.", "Count the zeros, then scan the first part: <b>O(n)</b> time, <b>O(1)</b> memory. No real swapping."], ["Hỏi số thao tác ít nhất? Nhìn <b>trạng thái cuối</b>, chỉ ra <b>cận dưới</b>, rồi chỉ ra cách đạt được nó.", "Asked for the fewest moves? Look at the <b>final state</b>, find a <b>lower bound</b>, then show how to reach it."], { P: [...P], cut: 1, mark: 2, c: answer, lines: [5] });
    return { answer, steps, A, n, keep, z };
  },

  draw(st, g, { A, n, keep, z, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 26;
    const p = Math.min(54, (W - 14) / Math.max(n, 5)), X = (i) => W / 2 + (i - (n - 1) / 2) * p, h = 40, cy = y + h / 2;
    if (st.cut) { const mid = (a, b) => (X(a) + X(b)) / 2; if (keep && z) g.line("cut", X(keep) - p / 2, y - 22, X(keep) - p / 2, y + h + 10, { c: "g1", w: 2.5, dash: true, layer: 0 }); if (keep) g.text("tk", Math.max(keep === 1 ? 26 : 30, mid(0, keep - 1)), y - 12, ["khác 0", "non-zero"], { size: 13, c: "g0", bold: true }); if (z) g.text("tz", Math.min(W - 22, mid(keep, n - 1)), y - 12, ["số 0", "zeros"], { size: 13, c: "g3", bold: true }); }
    st.P.forEach((e, i) => { const v = A[e], wrong = i < keep ? !v : !!v, red = st.mark && wrong && (st.mark === 2 || i <= st.upto), hot = (st.now && st.now.includes(i)) || (st.mark === 1 && i === st.upto); g.box("e" + e, X(i), cy, p - 5, h, { t: v, size: 18, bold: true, c: st.done ? "g2" : red ? "red" : st.now && hot ? "g2" : v ? "g0" : "g3", fill: st.done || red || (st.now && hot) || (st.zz && !v) ? "solid" : "tint", on: hot }); });
    for (let i = 0; i < n; i++) g.text("i" + i, X(i), y + h + 11, i, { size: 12.5 });
    y += h + 28;
    if (st.c !== undefined) note("c", st.done || st.now ? [`số lần đổi cần thiết: ${st.c}`, `swaps needed: ${st.c}`] : [`số 0 đứng sai chỗ: ${st.c}`, `misplaced zeros: ${st.c}`], { size: 15, bold: true, c: st.done || st.now ? "g2" : "red" });
    else note("c", ["xanh dương: khác 0; tím: số 0", "blue: non-zero; purple: zero"], { size: 13 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
