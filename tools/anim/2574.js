const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2574, Left and Right Sum Differences. Keep two running sums. Take the current number off the right sum, record the difference, then add the number to the left sum. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 4, 8, 3]] },
    ex1: { name: ["Có chỗ hai bên bằng nhau", "A spot where both sides match"], input: [[2, 3, 9, 1, 4]] },
    ex2: { name: ["Một số", "One number"], input: [[7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 12))];
  },
  code: [
    "right = sum(nums)",
    "left = 0",
    "answer = []",
    "for x in nums:",
    "    right -= x",
    "    answer.append(abs(left - right))",
    "    left += x",
    "return answer",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, all = A.reduce((s, v) => s + v, 0), S = [], answer = []; let L = 0, R = all; A.forEach((x, i) => { R -= x; answer.push(Math.abs(L - R)); S.push({ i, x, L, R, v: Math.abs(L - R), a: [...answer] }); L += x; });
    const sum = (B) => B.reduce((s, v) => s + v, 0); if (n < 80 && A.some((_, i) => Math.abs(sum(A.slice(0, i)) - sum(A.slice(i + 1))) !== answer[i])) throw new Error("recorded run differs from adding both sides again");
    push(0, ["Hai bên lệch nhau bao nhiêu?", "How far apart are the two sides?"], ["Ở mỗi vị trí: cộng các số <b>bên trái</b>, cộng các số <b>bên phải</b>, rồi ghi khoảng cách giữa hai tổng. Số đang đứng không thuộc bên nào.", "At each position, add the numbers on the <b>left</b>, add those on the <b>right</b>, and write how far apart the sums are. The number itself is on neither side."], { i: -1, a: [] });
    push(0, ["Đáp án có một số cho mỗi vị trí", "The answer has one number per position"], [n > 1 ? `Ở vị trí 0: bên trái 0, bên phải ${num(all - A[0])}, ghi <b>${num(answer[0])}</b>.` : "Hai bên đều trống, nên ghi <b>0</b>.", n > 1 ? `At position 0: left 0, right ${numE(all - A[0])}, so write <b>${numE(answer[0])}</b>.` : "Both sides are empty, so write <b>0</b>."], { i: -1, a: answer, fin: 1 });
    push(1, ["Ở mỗi chỗ cộng lại từ đầu?", "Add both sides again everywhere?"], ["Với 1.000 số là 1.000 × 999, gần <b>một triệu</b> lần cộng. Mà hai vị trí cạnh nhau có hai bên gần như y hệt.", "For 1,000 numbers that is 1,000 × 999, almost <b>a million</b> additions. Yet neighbouring positions have nearly the same two sides."], { i: -1, a: [] });
    push(1, ["Bước một ô, chỉ một số đổi bên", "One step moves one number across"], [`Giữ hai tổng <b>trái</b> và <b>phải</b>. Thứ tự: bớt khỏi phải, ghi, rồi mới cộng vào trái. Quên bớt trước thì chỗ đầu ra ${num(all)}, không phải ${num(answer[0])}.`, `Keep two sums, <b>left</b> and <b>right</b>. The order: take off the right, record, then add to the left. Forget the first part and position 0 gives ${numE(all)}, not ${numE(answer[0])}.`], { i: -1, a: [] });
    push(2, ["Lúc đầu mọi số ở bên phải", "At first everything is on the right"], [`Trái là 0, phải là ${num(all)}.`, `Left is 0, right is ${numE(all)}.`], { i: -1, L: 0, R: all, a: [], run: 1, lines: [0, 1, 2] });
    S.slice(0, 30).forEach((q) => {
      push(2, [`Bớt ${num(q.x)} khỏi bên phải, ghi ${num(q.v)}`, `Take ${numE(q.x)} off the right, write ${numE(q.v)}`], [`Trái ${num(q.L)}, phải ${num(q.R)}: ${q.v ? `lệch nhau <b>${num(q.v)}</b>` : "bằng nhau, ghi <b>0</b>"}.`, `Left ${numE(q.L)}, right ${numE(q.R)}: ${q.v ? `<b>${numE(q.v)}</b> apart` : "equal, so write <b>0</b>"}.`], { i: q.i, L: q.L, R: q.R, a: q.a, run: 1, lines: [3, 4, 5] });
      push(2, [`Cộng ${num(q.x)} vào bên trái`, `Add ${numE(q.x)} to the left`], [q.i < n - 1 ? `Trái thành ${num(q.L + q.x)}. Sang vị trí ${q.i + 1}.` : `Trái thành ${num(q.L + q.x)}, tức là cả mảng. Xong.`, q.i < n - 1 ? `Left becomes ${numE(q.L + q.x)}. On to position ${q.i + 1}.` : `Left becomes ${numE(q.L + q.x)}, the whole array. Done.`], { i: q.i, mv: 1, L: q.L + q.x, R: q.R, a: q.a, run: 1, lines: [6] });
    });
    const sh = (f) => answer.slice(0, 10).map(f).join(", ") + (n > 10 ? ", …" : "");
    end([`Đáp án: <b>[${sh(num)}]</b>.`, `The answer: <b>[${sh(numE)}]</b>.`], ["Cộng cả mảng một lần, rồi đi một lần: <b>O(n)</b>.", "One pass to add everything, one pass to answer: <b>O(n)</b>."], ["Cần tổng hai bên ở mọi vị trí? Giữ <b>tổng chạy</b> thay vì cộng lại. Bài 0724 và 1991 cùng ý này.", "Need both side sums at every position? Keep <b>running sums</b> instead of adding again. Problems 0724 and 1991 use the same idea."], { i: -1, a: answer, fin: 1, lines: [7] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("big", ["(mảng dài quá, không vẽ)", "(the array is too long to draw)"]); else {
    note("h1", ["mảng", "the array"], { size: 13 });
    cells("a", A.map(String), (v, i) => (!st.run ? "g1" : i < st.i || (st.mv && i === st.i) ? "g0" : i === st.i ? "g1#" : "g3"), { max: 54, h: 42, idx: false, size: 20 });
    if (st.run) { const w = Math.min(140, W / 2 - 8); g.box("L", W / 2 - w / 2 - 4, y + 20, w, 36, { t: [`trái: ${st.L}`, `left: ${st.L}`], size: 17, bold: true, c: "g0", ink: "ink", fill: "tint", r: 8, on: !!st.mv }); g.box("R", W / 2 + w / 2 + 4, y + 20, w, 36, { t: [`phải: ${st.R}`, `right: ${st.R}`], size: 17, bold: true, c: "g3", ink: "ink", fill: "tint", r: 8, on: st.i >= 0 && !st.mv }); }
    y += 48;
    note("h2", ["khoảng cách giữa hai tổng", "how far apart the sums are"], { size: 13 });
    cells("r", A.map((_, i) => (i < st.a.length ? String(answer[i]) : "")), (v, i) => (i >= st.a.length ? "line-" : i === st.i && !st.mv ? "g2#" : "g2"), { max: 54, h: 42, idx: false, size: 20 });
    }
    if (st.done) ans(`[${answer.slice(0, 8).join(", ")}${n > 8 ? ", …" : ""}]`);
    g.text("floor", 0, y, "");
  },
};
