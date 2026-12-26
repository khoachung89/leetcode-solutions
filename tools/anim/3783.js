const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3783, Mirror Distance of an Integer. Peel the last digit off with modulo 10 and push it onto the end of the reversed number, so zeros at the end vanish by themselves. Then take the absolute difference. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 2 to 4 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1204] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [25] },
    ex1: { name: ["Số 0 ở cuối", "Zeros at the end"], input: [300] },
    ex2: { name: ["Đọc xuôi ngược như nhau", "Same both ways"], input: [121] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(10, 9999)];
  },
  code: [
    "rev, x = 0, n",
    "while x:",
    "    rev = rev * 10 + x % 10",
    "    x //= 10",
    "return abs(n - rev)",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const back = Number([...String(n)].reverse().join("")), answer = Math.abs(n - back), z = String(n).length - String(back).length;
    push(0, ["Một số cách hình trong gương bao xa?", "How far is a number from its mirror image?"], [`Đọc ngược các chữ số của <b>${num(n)}</b>, rồi lấy <b>khoảng cách</b> giữa hai số.`, `Read the digits of <b>${numE(n)}</b> backwards, then take the <b>distance</b> between the two.`], { x: n });
    push(0, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], [`Số đảo là ${num(back)}, cách ${num(n)} đúng <b>${num(answer)}</b>.`, `The mirror is ${numE(back)}, and it is <b>${numE(answer)}</b> away from ${numE(n)}.`], { x: n, rev: back, line: 1 });
    push(1, n < back ? ["Quên trị tuyệt đối thì ra số âm", "Forget the absolute value: negative"] : z ? ["Số 0 ở cuối đi đâu?", "Where do the end zeros go?"] : ["Đừng tưởng số đảo luôn nhỏ hơn", "The mirror is not always smaller"], n < back ? [`${num(n)} − ${num(back)} = <b>${num(n - back)}</b>. Số đảo có thể <b>lớn hơn</b> số gốc, mà khoảng cách thì không âm.`, `${numE(n)} − ${numE(back)} = <b>${numE(n - back)}</b>. The mirror can be <b>larger</b>, but a distance is never negative.`] : z ? [`Đọc ngược thành <b>${[...String(n)].reverse().join("")}</b>. Các số 0 đứng đầu không có giá trị, còn <b>${num(back)}</b>.`, `Backwards it reads <b>${[...String(n)].reverse().join("")}</b>. Leading zeros are worth nothing, leaving <b>${numE(back)}</b>.`] : [`Ở đây ${num(back)} ≤ ${num(n)}. Nhưng 25 thì đảo thành 52, <b>lớn hơn</b>, nên vẫn cần trị tuyệt đối.`, `Here ${numE(back)} ≤ ${numE(n)}. But 25 becomes 52, which is <b>larger</b>, so the absolute value is still needed.`], { x: n, rev: back, line: 1, bad: n < back });
    push(1, ["Lấy chữ số cuối, nối vào số mới", "Take the last digit, attach it to the new number"], ["<b>x mod 10</b> là chữ số cuối. Nhân số đảo với 10 rồi cộng vào là nối thêm một chữ số.", "<b>x mod 10</b> is the last digit. Multiplying the mirror by 10 and adding it attaches one digit."], { x: n });
    push(2, ["Số đảo bắt đầu từ 0", "The mirror starts at 0"], [`x là bản sao của n: <b>${num(n)}</b>.`, `x is a copy of n: <b>${numE(n)}</b>.`], { x: n, rev: 0, lines: [0] });
    let rev = 0, x = n; while (x) { const d = x % 10, old = rev; rev = rev * 10 + d; x = Math.floor(x / 10); push(2, [`Nối ${d}: số đảo = ${num(rev)}`, `Attach ${d}: mirror = ${numE(rev)}`], [`${num(old)} × 10 + ${d} = <b>${num(rev)}</b>.${rev === 0 ? " Số 0 ở cuối tự <b>biến mất</b>." : ""} ${x ? `x còn ${num(x)}.` : "x đã hết chữ số."}`, `${numE(old)} × 10 + ${d} = <b>${numE(rev)}</b>.${rev === 0 ? " A zero at the end simply <b>vanishes</b>." : ""} ${x ? `x is now ${numE(x)}.` : "x has no digits left."}`], { x, rev, d, lines: [1, 2, 3] }); }
    if (rev !== back) throw new Error("mirror differs");
    push(2, [`|${num(n)} − ${num(rev)}| = ${num(answer)}`, `|${numE(n)} − ${numE(rev)}| = ${numE(answer)}`], ["Trị tuyệt đối cho khoảng cách, bất kể số nào lớn hơn.", "The absolute value gives the distance, whichever is larger."], { x: 0, rev, line: 1, lines: [4] });
    end([`Khoảng cách gương là <b>${num(answer)}</b>.`, `The mirror distance is <b>${numE(answer)}</b>.`], [`Mỗi chữ số một vòng, ở đây ${String(n).length} vòng: <b>O(log n)</b> thời gian, O(1) bộ nhớ.`, `One round per digit, ${String(n).length} here: <b>O(log n)</b> time, O(1) memory.`], ["Cặp phép <b>mod 10</b> và <b>chia 10</b> bóc từng chữ số từ phải sang. Cùng kiểu với bài 7 và bài 9.", "<b>Mod 10</b> and <b>divide by 10</b> peel digits off from the right. Same idea as problems 7 and 9."], { x: 0, rev, line: 1 });
    return { answer, steps, n, back, sn: [num(n), numE(n)], sb: [num(back), numE(back)], sa: [num(answer), numE(answer)], sm: [num(n - back), numE(n - back)] };
  },

  draw(st, g, { n, back, sn, sb, sa, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const D = [...String(n)], left = st.x ? String(st.x).length : 0;
    note("h1", ["các chữ số của n", "the digits of n"], { size: 13 });
    cells("n", D, (v, i) => (st.rev === undefined || st.line ? "g0" : i < left ? (i === left - 1 ? "g1!" : "g0") : i === left && st.d !== undefined ? "g1#" : "line-~"), { idx: false, h: 40, max: 52 });
    if (st.rev !== undefined) { const R = [...String(st.rev)]; note("h2", ["số đảo", "the mirror"], { size: 13 }); cells("r", R, (v, i) => (st.line ? "g3" : i === R.length - 1 && st.d !== undefined ? "g1#" : "g3"), { idx: false, h: 40, max: 52 }); }
    if (st.line) { const hi = Math.max(n, back), x0 = 34, x1 = W - 34, P = (v) => x0 + v / hi * (x1 - x0), a = P(n), b = P(back), yy = y + 46, cl = (t, q) => Math.max(t.length * 4.6 + 4, Math.min(W - t.length * 4.6 - 4, q)); g.line("ax", x0, yy, x1, yy, { c: "line", w: 2 }); if (n !== back) g.line("df", a, yy, b, yy, { c: st.bad ? "red" : "g2", w: 6 }); g.box("pa", a, yy, 14, 14, { t: "", r: 7, c: "g0", fill: "solid" }); g.box("pb", b, yy, 14, 14, { t: "", r: 7, c: "g3", fill: "solid" }); const ta = "n = " + g.t(sn), tb = g.t(["đảo = ", "mirror = "]) + g.t(sb); g.text("ta", cl(ta, a), yy - 20, ta, { size: 14, bold: true, c: "g0" }); g.text("tb", cl(tb, b), yy + 20, tb, { size: 14, bold: true, c: "g3" }); y = yy + 36; note("dd", st.bad ? [`n − đảo = ${sm[0]}: sai dấu`, `n − mirror = ${sm[1]}: wrong sign`] : [`khoảng cách ${sa[0]}`, `distance ${sa[1]}`], { size: 14, bold: true, c: st.bad ? "red" : "g2" }); }
    if (st.done) ans(sa);
    g.text("floor", 0, y, "");
  },
};
