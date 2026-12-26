const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4078, Three Fibonacci Sum. Slide a window of three neighbouring Fibonacci numbers and compare its sum with n; the sums only grow, so stop once they pass n. Viewers play, pause, step or scrub, switch language, change speed and try random values of n up to 300.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [24] },
    ex1: { name: ["Tổng khớp", "A sum that fits"], input: [16] },
    ex2: { name: ["Số nhỏ nhất", "The smallest number"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Math.random() < .5 ? [2, 4, 6, 10, 16, 26, 42, 68, 110, 178, 288][r(0, 10)] : r(1, 300)];
  },
  code: [
    "a, b, c = 0, 1, 1",
    "while a + b + c <= n:",
    "    if a + b + c == n:",
    "        return True",
    "    a, b, c = b, c, b + c",
    "return False",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = [0, 1, 1]; while (F.at(-1) + F.at(-2) + F.at(-3) < n) F.push(F.at(-1) + F.at(-2));
    const sums = F.slice(2).map((_, i) => F[i] + F[i + 1] + F[i + 2]), last = sums.length - 1, answer = sums[last] === n;
    let plain = false; for (let a = 0, b = 1; 2 * (a + b) <= n; [a, b] = [b, a + b]) if (2 * (a + b) === n) plain = true;
    if (plain !== answer) throw new Error("recorded run differs from twice-a-Fibonacci test");
    let any = null; for (let i = F.length - 1; i >= 0 && !any; i--) for (let j = i - 1; j >= 0 && !any; j--) for (let k = j - 1; k >= 0; k--) if (F[i] + F[j] + F[k] === n && !(i === j + 1 && j === k + 1)) { any = [k, j, i]; break; }
    const sum3 = (w, f) => w.map((i) => f(F[i])).join(" + ");
    push(0, [`${num(n)} có là tổng ba số Fibonacci liên tiếp?`, `Is ${numE(n)} a sum of three neighbours?`], ["Dãy Fibonacci: 0, 1, 1, 2, 3, 5, … Mỗi số bằng tổng hai số trước. Ba số được cộng phải đứng <b>liền nhau</b> trong dãy.", "Fibonacci: 0, 1, 1, 2, 3, 5, … Each number is the sum of the two before it. The three numbers must stand <b>side by side</b>."], { w: -1 });
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], answer ? [`<b>${sum3([last, last + 1, last + 2], num)} = ${num(n)}</b>, ba số liền nhau.`, `<b>${sum3([last, last + 1, last + 2], numE)} = ${numE(n)}</b>, three neighbours.`] : [`Không có ba số liền nhau nào cộng lại bằng ${num(n)}.`, `No three neighbours add up to ${numE(n)}.`], { w: answer ? last : -1, hit: answer });
    push(1, ["Cái bẫy: chọn ba số bất kỳ", "The trap: pick any three"], any ? [`${sum3(any, num)} = ${num(n)}, nhưng ba số này <b>không liền nhau</b>, nên không được tính.`, `${sum3(any, numE)} = ${numE(n)}, but these three are <b>not side by side</b>, so they do not count.`] : ["Thử mọi bộ ba bất kỳ vừa thừa, vừa dễ nhận nhầm bộ ba <b>không liền nhau</b>.", "Trying any three is wasteful, and may accept three that are <b>not side by side</b>."], { w: -1, any });
    push(1, ["Trượt một cửa sổ ba số", "Slide a window of three"], ["Mỗi chỗ bắt đầu chỉ có một bộ ba. Tổng <b>không bao giờ giảm</b>, nên vượt n là dừng được.", "Each start gives only one triple. The sums <b>only grow</b>, so once past n we can stop."], { w: 0, lines: [0] });
    const from = Math.max(0, sums.length - 12); if (from) push(2, ["Bỏ nhanh các tổng còn nhỏ", "Skip the small sums"], [`${num(from)} cửa sổ đầu đều có tổng dưới ${num(n)}.`, `The first ${numE(from)} windows all sum to less than ${numE(n)}.`], { w: from - 1, lines: [1, 4] });
    sums.forEach((s, i) => { if (i < from) return; const w = [i, i + 1, i + 2], cmp = s === n ? "=" : s < n ? "<" : ">"; push(2, [`${num(s)} ${cmp} ${num(n)}` + (s === n ? ": khớp" : s < n ? ": trượt tiếp" : ": dừng"), `${numE(s)} ${cmp} ${numE(n)}` + (s === n ? ": a match" : s < n ? ": slide on" : ": stop")], s === n ? ["Tìm thấy ba số liền nhau, trả về <b>True</b>.", "Three neighbours found, return <b>True</b>."] : s < n ? [`${sum3(w, num)} còn thiếu ${num(n - s)}. Bỏ số bên trái, lấy thêm số bên phải.`, `${sum3(w, numE)} is ${numE(n - s)} short. Drop the left number, take in the next on the right.`] : ["Đã vượt n, các tổng sau còn lớn hơn. Trả về <b>False</b>.", "Already past n, and later sums are larger still. Return <b>False</b>."], { w: i, hit: s === n, over: s > n, lines: s === n ? [1, 2, 3] : s < n ? [1, 2, 4] : [1, 5] }); });
    end(answer ? [`<b>True</b>: ${sum3([last, last + 1, last + 2], num)} = ${num(n)}.`, `<b>True</b>: ${sum3([last, last + 1, last + 2], numE)} = ${numE(n)}.`] : [`<b>False</b>: ${last ? `tổng nhảy từ ${num(sums[last - 1])} lên ${num(sums[last])}` : `tổng nhỏ nhất đã là ${num(sums[0])}`}, không có ${num(n)}.`, `<b>False</b>: ${last ? `the sums jump from ${numE(sums[last - 1])} to ${numE(sums[last])}` : `the smallest sum is already ${numE(sums[0])}`}, never ${numE(n)}.`], ["Dãy lớn rất nhanh: dưới 10⁹ chỉ khoảng 45 số. Thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "The sequence grows fast: only about 45 numbers below 10⁹. Time <b>O(log n)</b>, memory <b>O(1)</b>."], ["Đề đòi các phần tử <b>liên tiếp</b>? Trượt cửa sổ, đừng thử mọi bộ. Tổng chỉ tăng thì vượt đích là dừng.", "Must the items be <b>side by side</b>? Slide a window, do not try every set. If sums only grow, stop past the goal."], { w: last, hit: answer, over: !answer, lines: answer ? [3] : [5] });
    return { answer, steps, F, n, sums };
  },

  draw(st, g, { F, n, sums, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lo = Math.max(0, F.length - 10), inW = (i) => st.w >= 0 && i >= st.w && i <= st.w + 2, col = st.hit ? "g2" : st.over ? "red" : "g1";
    note("h", ["dãy Fibonacci", "Fibonacci numbers"], { size: 13.5 });
    cells("f", F.slice(lo).map(String), (v, k) => { const i = k + lo; return st.any ? (st.any.includes(i) ? "red" : "g0") : inW(i) ? col + "#" : st.w > i ? "line" : "g0"; }, { idx: false, max: 50 });
    y += 10;
    const top = Math.max(n, sums.at(-1)), sc = (W - 24) / top, bar = (k, list, c, fill) => { let x = 12; list.forEach((v, j) => { const w = v * sc; if (w > 0) g.box(k + j, x + w / 2, y + 15, Math.max(2, w - 2), 28, { t: w > 9 * String(v).length + 4 ? String(v) : "", size: 14, bold: true, r: 4, c, fill, ink: fill === "solid" ? undefined : "ink" }); x += w; }); y += 36; };
    note("n", "n = " + n, { size: 14, bold: true, c: "g0" }); bar("nb", [n], "g0", "tint");
    const T = st.any ? st.any.map((i) => F[i]) : st.w >= 0 ? [0, 1, 2].map((d) => F[st.w + d]) : null, tot = T ? T.reduce((a, b) => a + b) : 0;
    note("s", T ? `${T.join(" + ")} = ${tot}` : " ", { size: 14, bold: true, c: st.any ? "red" : col });
    if (T) bar("sb", T, st.any ? "red" : col, "tint"); else y += 36;
    if (st.done) ans(answer ? "True" : "False");
    g.text("floor", 0, y, "");
  },
};
