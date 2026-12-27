const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2231, Largest Number After Digit Swaps by Parity. Swaps inside one parity can produce any order, but an even place stays even and an odd place stays odd. Sort each parity from large to small and pour it back into its own places. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 4 to 7 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [314926] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1234] },
    ex1: { name: ["Đã lớn nhất sẵn", "Already the largest"], input: [9876] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [+[r(1, 9), ...arr(r(3, 6), () => r(0, 9))].join("")];
  },
  code: [
    "digits = [int(c) for c in str(num)]",
    "evens = sorted(d for d in digits if d % 2 == 0)",
    "odds = sorted(d for d in digits if d % 2 == 1)",
    "result = 0",
    "for d in digits:",
    "    pool = odds if d % 2 else evens",
    "    result = result * 10 + pool.pop()   # largest left",
    "return result",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(N)].map(Number), n = D.length, pool = [0, 1].map((q) => D.filter((d) => d % 2 === q).sort((a, b) => b - a)), at = [0, 0], src = D.map((d) => at[d % 2]++), Rs = D.map((d, i) => pool[d % 2][src[i]]), answer = +Rs.join("");
    { const a = D.slice(); for (let i = 0; i < n; i++) { let b = i; for (let j = i + 1; j < n; j++) if (a[j] % 2 === a[i] % 2 && a[j] > a[b]) b = j; [a[i], a[b]] = [a[b], a[i]]; } if (+a.join("") !== answer) throw new Error("differs from swapping place by place"); }
    const all = D.slice().sort((a, b) => b - a), wrong = +all.join(""), bi = all.findIndex((d, i) => d % 2 !== D[i] % 2), par = (d) => (d % 2 ? ["lẻ", "odd"] : ["chẵn", "even"]), ls = (q, e) => pool[q].join(", ");
    push(0, ["Đổi chỗ các chữ số cùng chẵn hoặc cùng lẻ", "Swap digits of the same parity"], [`Được đổi <b>chẵn với chẵn</b>, <b>lẻ với lẻ</b>, bao nhiêu lần cũng được. Làm ${num(N)} lớn nhất có thể.`, `You may swap <b>even with even</b> and <b>odd with odd</b>, as often as you like. Make ${numE(N)} as large as possible.`], { u: -1 });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], answer === N ? ["Số này không thể lớn hơn nữa.", "This number cannot get any larger."] : ["Chỗ nào chẵn vẫn chẵn, chỗ nào lẻ vẫn lẻ.", "Even places are still even, odd places are still odd."], { u: -1, show: 1 });
    push(1, ["Xếp hết từ lớn đến nhỏ?", "Sort all digits from large to small?"], wrong !== answer ? [`Ra <b>${num(wrong)}</b>, nhưng không được phép: vị trí thứ ${bi + 1} vốn là số ${par(D[bi])[0]}, giờ lại chứa số ${par(all[bi])[0]} ${all[bi]}.`, `That gives <b>${numE(wrong)}</b>, which is not allowed: place ${bi + 1} held an ${par(D[bi])[1]} digit and now holds the ${par(all[bi])[1]} digit ${all[bi]}.`] : ["Ở đây tình cờ đúng. Nhưng với 1234 thì ra 4321: chỗ của số lẻ 1 lại chứa số chẵn 4, không được phép.", "It happens to work here. But 1234 would give 4321: the place of the odd 1 would hold the even 4, which is not allowed."], { u: -1, all: wrong !== answer ? all : 0 });
    push(1, ["Mỗi nhóm tự do trong chỗ của mình", "Each group is free within its own places"], ["Đổi chỗ nhiều lần thì xếp được nhóm theo <b>mọi thứ tự</b>. Nhưng chỗ chẵn mãi là chỗ chẵn. Vậy chỗ bên trái nhất của mỗi nhóm nhận số <b>lớn nhất</b> của nhóm đó.", "Repeated swaps can put a group in <b>any order</b>, but an even place always stays even. So the leftmost place of each group gets the <b>largest</b> digit of that group."], { u: -1 });
    push(2, ["Tách hai nhóm, xếp từ lớn đến nhỏ", "Split into two groups, large to small"], [`Chẵn: ${pool[0].length ? ls(0) : "không có"}. Lẻ: ${pool[1].length ? ls(1) : "không có"}.`, `Even: ${pool[0].length ? ls(0) : "none"}. Odd: ${pool[1].length ? ls(1) : "none"}.`], { u: 0, pool: 1, lines: [0, 1, 2, 3] });
    D.forEach((d, i) => push(2, [`Chỗ ${i + 1} là ${par(d)[0]}: đặt ${Rs[i]}`, `Place ${i + 1} is ${par(d)[1]}: put ${Rs[i]}`], [`${Rs[i]} là số ${par(d)[0]} lớn nhất còn lại.`, `${Rs[i]} is the largest ${par(d)[1]} digit left.`], { u: i + 1, now: i, pool: 1, lines: [4, 5, 6] }));
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Sắp xếp các chữ số: <b>O(n log n)</b> với n chữ số, mà n không quá 10.", "Sorting the digits: <b>O(n log n)</b> for n digits, and n is at most 10."], ["Được đổi chỗ thoải mái trong một nhóm nghĩa là <b>sắp xếp tự do trong nhóm đó</b>. Hãy tìm điều <b>không đổi</b>: ở đây là chẵn lẻ của từng chỗ.", "Free swaps within a group mean the group <b>can be sorted freely</b>. Look for what <b>never changes</b>: here, the parity of each place."], { u: n, show: 1, lines: [7] });
    return { answer, steps, D, Rs, pool, src };
  },

  draw(st, g, { D, Rs, pool, src, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const n = D.length, lab = (k, Y, t, c) => g.text(k, 4, Y, g.t(t), { size: 13.5, a: "start", bold: true, c }), c = Math.min(42, (W - 84) / n), x0 = 76 + (W - 84 - n * c) / 2, X = (i) => x0 + (i + .5) * c, col = (d) => (d % 2 ? "g3" : "g0"), bx = (k, i, Y, t, l, o = {}) => g.box(k, X(i), Y, c - 5, 36, { t, size: Math.min(19, c * .55), bold: true, r: 7, ...look(l), ...o });
    lab("l0", y + 20, ["số đã cho", "given"]); D.forEach((d, i) => bx("d" + i, i, y + 20, d, col(d) + (i === st.now ? "#!" : ""))); y += 48;
    if (st.all) { lab("la", y + 20, ["xếp hết", "sorted"]); st.all.forEach((d, i) => bx("w" + i, i, y + 20, d, d % 2 !== D[i] % 2 ? "red#" : col(d))); y += 48; }
    if (st.pool) { const seen = [0, 1].map((q) => D.slice(0, st.u).filter((d) => d % 2 === q).length), Y = [y + 20, y + 62], R = y + 118;
      lab("p0", Y[0], ["chẵn", "even"], "g0"); lab("p1", Y[1], ["lẻ", "odd"], "g3"); lab("lr", R, ["kết quả", "result"], "g2");
      pool.forEach((p, q) => { if (!p.length) g.text("no" + q, X(0) - c / 2 + 2, Y[q], g.t(["không có", "none"]), { size: 14, a: "start" }); p.forEach((d, j) => { g.box("s" + q + "_" + j, X(j), Y[q], c - 5, 36, { t: "", r: 7, c: "line", fill: "none", dash: true, layer: 0 }); if (j >= seen[q]) bx("v" + q + "_" + j, j, Y[q], d, col(d)); }); });
      D.forEach((d, i) => { g.box("r" + i, X(i), R, c - 5, 36, { t: "", r: 7, c: col(d), fill: "none", dash: true, layer: 0 }); if (i < st.u) bx("v" + (d % 2) + "_" + src[i], i, R, Rs[i], i === st.now ? "g2#" : "g2"); }); y += 144; }
    if (st.show) { lab("lr", y + 20, ["kết quả", "result"], "g2"); Rs.forEach((d, i) => bx("v" + (d % 2) + "_" + src[i], i, y + 20, d, "g2#")); y += 48; }
    note("lg", ["xanh dương: chẵn · tím: lẻ", "blue: even · purple: odd"], { size: 13 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
