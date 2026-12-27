const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2562, Find the Array Concatenation Value. One pointer at each end: glue the two numbers together, first one in front, add the result, and step inwards. A lone middle number is added as it is. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 14, 13, 8, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 52, 2, 4]] },
    ex1: { name: ["Một số", "One number"], input: [[6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => (r(0, 1) ? r(1, 9) : r(10, 99)))];
  },
  code: [
    "total = 0",
    "i, j = 0, len(nums) - 1",
    "while i < j:",
    "    total += int(str(nums[i]) + str(nums[j]))",
    "    i += 1",
    "    j -= 1",
    "if i == j:",
    "    total += nums[i]",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let i = 0, j = n - 1, answer = 0; while (i < j) { const v = +(String(A[i]) + A[j]), was = answer; answer += v; S.push({ i, j, a: A[i], b: A[j], v, was, s: answer }); i++; j--; } const mid = i === j ? i : -1, before = answer; if (mid >= 0) answer += A[mid];
    const Q = [...A]; let plain = 0; while (Q.length) { const a = Q.shift(), b = Q.pop(); plain += b === undefined ? a : a * 10 ** String(b).length + b; } if (plain !== answer) throw new Error("recorded run differs from really removing the numbers");
    const T = [...S.map((q) => q.v), ...(mid >= 0 ? [A[mid]] : [])], f = S[0], bad = S.find((q) => q.b > 9), sh = (g) => T.slice(0, 6).map(g).join(" + ") + (T.length > 6 ? " + …" : "");
    push(0, ["Ghép số đầu với số cuối", "Glue the first and last numbers"], ["Mỗi lượt lấy số đầu và số cuối, viết liền nhau thành một số rồi cộng vào tổng. Còn <b>một số ở giữa</b> thì cộng chính nó.", "Each round takes the first and the last number, writes them side by side as one number, and adds it. A <b>lone middle number</b> is added as it is."], { i: -1, j: n });
    push(0, [`Tổng: ${num(answer)}`, `The total: ${numE(answer)}`], [T.length > 1 ? `${sh(num)} = <b>${num(answer)}</b>.` : "Chỉ có một số, không ghép với gì cả.", T.length > 1 ? `${sh(numE)} = <b>${numE(answer)}</b>.` : "There is only one number, with nothing to glue it to."], { i: -1, j: n, k: T.length, fin: 1 });
    push(1, ["Ghép bằng số đầu × 10 + số cuối?", "Glue with first × 10 + last?"], bad ? [`${num(bad.a)} × 10 + ${num(bad.b)} = <b>${num(bad.a * 10 + bad.b)}</b>, trong khi viết liền phải là <b>${num(bad.v)}</b>. Nhân 10 chỉ đúng khi số sau có một chữ số.`, `${numE(bad.a)} × 10 + ${numE(bad.b)} = <b>${numE(bad.a * 10 + bad.b)}</b>, but side by side they read <b>${numE(bad.v)}</b>. Times 10 only works when the second number has one digit.`] : ["Chỉ đúng khi số sau có một chữ số. 5 và 12 thì ra 62, trong khi viết liền phải là <b>512</b>.", "That only works when the second number has one digit. 5 and 12 would give 62, but side by side they read <b>512</b>."], bad ? { i: bad.i, j: bad.j, bad: 1 } : { i: -1, j: n });
    push(1, ["Nối như nối chữ, và không xóa gì", "Join them as text, and delete nothing"], ["Đổi hai số thành chữ, nối lại, rồi đọc thành số. Xóa khỏi đầu mảng thì phải dời cả mảng, nên chỉ <b>dời hai con trỏ</b> vào giữa.", "Turn both into text, join, and read it back as a number. Deleting from the front would shift the whole array, so just <b>move two pointers</b> inwards."], { i: -1, j: n });
    push(2, n > 1 ? ["Hai con trỏ ở hai đầu", "One pointer at each end"] : ["Hai con trỏ cùng một chỗ", "Both pointers on the same spot"], ["Tổng bắt đầu từ 0.", "The total starts at 0."], { i: 0, j: n - 1, k: 0, s: 0, lines: [0, 1] });
    S.slice(0, 25).forEach((q, k) => { push(2, [`${num(q.a)} và ${num(q.b)} viết liền thành ${num(q.v)}`, `${numE(q.a)} and ${numE(q.b)} read ${numE(q.v)}`], ["Số bên trái đứng trước.", "The left number goes in front."], { i: q.i, j: q.j, k: k + 1, now: k, s: q.was, lines: [2, 3] }); push(2, [`Cộng ${num(q.v)}: tổng ${num(q.s)}`, `Add ${numE(q.v)}: total ${numE(q.s)}`], q.j - q.i === 1 ? ["Hai con trỏ đi qua nhau: không còn số nào.", "The pointers pass each other: no numbers are left."] : q.j - q.i === 2 ? ["Hai con trỏ gặp nhau ở số giữa.", "The pointers meet on the middle number."] : ["Cả hai con trỏ tiến vào một ô.", "Both pointers move one step in."], { i: q.i + 1, j: q.j - 1, k: k + 1, s: q.s, lines: [3, 4, 5] }); });
    if (mid >= 0 && n < 50) push(2, [`Số giữa đứng một mình: cộng ${num(A[mid])}`, `The middle one is alone: add ${numE(A[mid])}`], [`${num(before)} + ${num(A[mid])} = <b>${num(answer)}</b>. Không ghép nó với chính nó.`, `${numE(before)} + ${numE(A[mid])} = <b>${numE(answer)}</b>. It is not glued to itself.`], { i: mid, j: mid, k: T.length, now: T.length - 1, s: answer, lines: [6, 7] });
    end([`Tổng là <b>${num(answer)}</b>.`, `The total is <b>${numE(answer)}</b>.`], ["Mỗi số chỉ xem một lần: <b>O(n)</b>.", "Each number is seen once: <b>O(n)</b>."], ["Lấy dần từ hai đầu? Dùng <b>hai con trỏ</b> và đừng quên số giữa khi có số lượng lẻ.", "Taking from both ends? Use <b>two pointers</b>, and remember the middle number when the count is odd."], { i: -1, j: n, k: T.length, fin: 1, lines: [8] });
    return { answer, steps, A, n, T, as: num(answer) };
  },

  draw(st, g, { A, n, T, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("b", ["(mảng dài quá, không vẽ)", "(the array is too long to draw)"]); else {
      cells("a", A.map(String), (v, i) => (st.i < 0 ? "g0" : i === st.i || i === st.j ? (st.bad ? "red#" : i === st.i && i === st.j ? "g1#" : i === st.i ? "g1#" : "g3#") : i < st.i || i > st.j ? "line-" : "g0"), { max: 56, h: 46, size: 20 });
      if (st.k !== undefined) { note("h", ["các số đã ghép", "the glued numbers"], { size: 13.5 }); chips("t", T.map((v, i) => (i < st.k ? String(v) : " ")), (v, i) => (i >= st.k ? "line-" : i === st.now ? "g2#" : "g2"), { min: 58, h: 36, size: 18 }); }
      if (st.s !== undefined) note("s", [`tổng: ${st.s}`, `total: ${st.s}`], { size: 16, bold: true, c: "ink" });
    }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
