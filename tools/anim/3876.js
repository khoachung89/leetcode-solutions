const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3876, Construct Uniform Parity Array II. Parity flips only when a smaller odd number is subtracted. The smallest odd can never turn even, so aim for all odd, and that needs the overall minimum to be odd. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 6, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 7]] },
    ex1: { name: ["Số nhỏ nhất là chẵn", "The smallest is even"], input: [[7, 2, 5, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 7), s = new Set(); while (s.size < n) s.add(r(1, 15)); return [r(0, 5) ? [...s] : [...s].map((v) => 2 * v)];
  },
  code: [
    ["nếu mọi số đều chẵn:   return true          (giữ nguyên hết)", "if every number is even:   return true          (keep them all)"],
    ["nhỏ = min(nums1)", "low = min(nums1)"],
    ["return nhỏ là số lẻ          (mọi số chẵn trừ đi nhỏ thì thành lẻ)", "return low is odd          (each even number minus low becomes odd)"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ev = A.every((v) => v % 2 === 0), lo = Math.min(...A), answer = ev || lo % 2 === 1, od = A.filter((v) => v % 2), mo = od.length ? Math.min(...od) : null, B = A.map((v) => (ev || v % 2 ? v : v > mo ? v - mo : v)), evs = A.map((v, i) => i).filter((i) => A[i] % 2 === 0), stuck = evs.find((i) => mo != null && A[i] < mo);
    push(0, ["Giữ nguyên, hoặc trừ một số nhỏ hơn", "Keep it, or subtract a smaller one"], ["Mỗi số có thể giữ nguyên, hoặc trừ đi <b>một số khác nhỏ hơn nó</b> trong mảng.", "Each number may stay, or lose <b>another, smaller number</b> of the array."], {});
    push(0, ["Thành toàn chẵn hoặc toàn lẻ?", "All even or all odd?"], [`Mảng này: <b>${answer ? "được" : "không được"}</b>.`, `This array: <b>${answer ? "yes" : "no"}</b>.`], { b: true });
    push(1, ["Thử trừ mọi cặp?", "Try every pair?"], ["100.000 số là <b>10 tỉ</b> cặp. Chỉ cần xem tính chẵn lẻ.", "100,000 numbers make <b>10 billion</b> pairs. Only parity matters."], {});
    push(1, ["Hướng tới toàn chẵn?", "Aim for all even?"], mo == null ? ["Ở đây vốn đã toàn chẵn. Nhưng chỉ cần có <b>một số lẻ</b> là không thể.", "Here all are even already. But a <b>single odd number</b> makes it impossible."] : [`Số lẻ nhỏ nhất là ${mo}. Nó <b>không có số lẻ nhỏ hơn để trừ</b>, nên mãi là số lẻ.`, `The smallest odd number is ${mo}. It has <b>no smaller odd to subtract</b>, so it stays odd forever.`], mo == null ? {} : { at: A.indexOf(mo) });
    push(2, ["Trừ số lẻ mới đổi chẵn lẻ", "Only subtracting an odd flips parity"], ["Chẵn − lẻ = lẻ, còn chẵn − chẵn = chẵn. Muốn đổi thì <b>phải trừ một số lẻ</b>.", "Even − odd = odd, while even − even = even. To flip, <b>subtract an odd number</b>."], {});
    if (ev) push(2, ["Mọi số đều chẵn", "Every number is even"], ["Không cần làm gì: <b>true</b>.", "Nothing to do: <b>true</b>."], { b: true, k: n, lines: [0] });
    else { push(2, [`Dùng số lẻ nhỏ nhất: ${mo}`, `Use the smallest odd: ${mo}`], ["Trừ số càng nhỏ thì <b>càng nhiều số trừ được nó</b>. Số lẻ thì giữ nguyên.", "The smaller it is, <b>the more numbers can subtract it</b>. Odd numbers just stay."], { at: A.indexOf(mo), k: 0, b: true, lines: [1] });
    evs.slice(0, 6).forEach((i) => push(2, A[i] > mo ? [`${A[i]} − ${mo} = ${A[i] - mo}`, `${A[i]} − ${mo} = ${A[i] - mo}`] : [`${A[i]} nhỏ hơn ${mo}`, `${A[i]} is less than ${mo}`], A[i] > mo ? ["Số chẵn này <b>đã thành số lẻ</b>.", "This even number <b>has become odd</b>."] : ["Không có số lẻ nào nhỏ hơn để trừ: <b>mắc kẹt ở số chẵn</b>.", "No smaller odd number to subtract: <b>stuck at even</b>."], { at: A.indexOf(mo), now: i, k: i + 1, b: true, lines: [2] }));
    if (!evs.length) push(2, ["Không có số chẵn nào", "There are no even numbers"], ["Mọi số đều lẻ sẵn: <b>true</b>.", "Everything is odd already: <b>true</b>."], { b: true, k: n, lines: [2] });
    push(2, [`Gọn lại: số nhỏ nhất là ${lo}`, `In short: the smallest number is ${lo}`], answer ? [`${lo} là số lẻ, nên <b>mọi số chẵn đều lớn hơn nó</b>.`, `${lo} is odd, so <b>every even number is larger</b>.`] : [`${lo} là số chẵn, nên <b>chính nó không cứu được</b>.`, `${lo} is even, so <b>it can never be fixed</b>.`], { at: A.indexOf(lo), k: n, b: true, lines: [1, 2] }); }
    end([`Đáp án: <b>${answer}</b>.`, `The answer: <b>${answer}</b>.`], ["Tìm số nhỏ nhất trong <b>một lượt</b>.", "Find the minimum in <b>one pass</b>."], ["Tìm phần tử <b>không thể thay đổi</b>. Nó quyết định cả mục tiêu.", "Find the item that <b>can never change</b>. It decides the goal."], { k: n, b: true, lines: [ev ? 0 : 2] });
    return { answer, steps, A, B, n, bad: answer ? [] : evs.filter((i) => A[i] < mo) };
  },

  draw(st, g, { A, B, n, bad, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("ln", ["xanh: số chẵn; cam: số lẻ", "blue: even; orange: odd"], { size: 13 }); cells("a", A, (v, i) => (v % 2 ? "g1" : "g0") + (i === st.at || i === st.now ? "!" : ""), { max: 56, h: 44 });
    if (st.b) { const k = st.k ?? n; note("bn", ["sau khi biến đổi", "after the changes"], { size: 13 }); cells("b", B.map((v, i) => (i < k ? v : "")), (v, i) => (v === "" ? "" : bad.includes(i) ? "red!" : (v % 2 ? "g1" : "g0") + (i === st.now ? "!" : "")), { max: 56, h: 44, idx: false }); if (k) note("on", B.slice(0, k).some((v, i) => v !== A[i]) ? A.map((v, i) => (v !== B[i] && i < k ? `${v}−${v - B[i]}` : "")).filter(Boolean).slice(0, 5).join(",  ") : ["giữ nguyên", "kept as they are"], { size: 14 }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
