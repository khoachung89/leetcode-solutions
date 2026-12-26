const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3745, Maximize Expression of Three Elements. Two numbers are added and one is subtracted, so take the two largest and the smallest. After sorting they sit at three different positions. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers, some negative.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 6, 2, -5, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 2, 5]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-5, -1, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(-9, 9))];
  },
  code: [
    "s = sorted(nums)",
    "a, b = s[-1], s[-2]",
    "c = s[0]",
    "return a + b - c",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let answer = -Infinity; if (n <= 60) { for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = 0; k < n; k++) if (k !== i && k !== j) answer = Math.max(answer, A[i] + A[j] - A[k]); } else { const t = [...A].sort((x, z) => x - z); answer = t[n - 1] + t[n - 2] - t[0]; }
    const id = A.map((_, i) => i), P = [...id].sort((x, z) => A[x] - A[z] || x - z), v = P.map((i) => A[i]), a = v[n - 1], b = v[n - 2], c = v[0], pr = (x, f) => (x < 0 ? `(${f(x)})` : f(x)), ex = (x, z, w, f) => `${f(x)} + ${pr(z, f)} − ${pr(w, f)}`, ways = n * (n - 1) * (n - 2) / 2, ia = P[n - 1], ib = P[n - 2], ic = P[0];
    if (a + b - c !== answer) throw new Error("greedy differs from brute force");
    const rest = id.filter((i) => i !== ia && i !== ib), iz = rest.reduce((x, i) => (Math.abs(A[i]) < Math.abs(A[x]) ? i : x), rest[0]), z = A[iz], bad = a + b - z;
    push(0, ["Làm a + b − c lớn nhất", "Make a + b − c as large as possible"], ["Chọn ba phần tử ở <b>ba vị trí khác nhau</b>: hai số được cộng, một số bị trừ.", "Pick three elements at <b>three different positions</b>: two are added, one is subtracted."], { P: id });
    push(0, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], [`${ex(a, b, c, num)} = <b>${num(answer)}</b>.`, `${ex(a, b, c, numE)} = <b>${numE(answer)}</b>.`], { P: id, a: ia, b: ib, c: ic });
    push(1, bad < answer ? ["Trừ số gần 0 nhất? Phí mất", "Subtract the number nearest 0? A waste"] : ["Thử mọi bộ ba?", "Try every triple?"], bad < answer ? [`Trừ ${num(z)} thì được ${num(bad)}, kém <b>${num(answer)}</b>. ${c < 0 ? `Trừ ${num(c)} lại là <b>cộng thêm ${num(-c)}</b>.` : ""} Còn thử hết thì có ${num(ways)} bộ ba.`, `Subtracting ${numE(z)} gives ${numE(bad)}, short of <b>${numE(answer)}</b>. ${c < 0 ? `Subtracting ${numE(c)} really <b>adds ${numE(-c)}</b>.` : ""} Trying everything means ${numE(ways)} triple${es(ways)}.`] : [`Có <b>${num(ways)}</b> cách chọn, tăng theo n³.`, `There ${ways === 1 ? "is" : "are"} <b>${numE(ways)}</b> way${es(ways)}, growing like n³.`], bad < answer ? { P: id, a: ia, b: ib, c: iz, bad: 1 } : { P: id });
    push(1, ["Ba phần không ảnh hưởng nhau", "The three parts do not interfere"], ["Hai số cộng: <b>càng lớn càng tốt</b>. Số trừ: <b>càng nhỏ càng tốt</b>. Sắp xếp là thấy cả ba.", "The two added: <b>as large as possible</b>. The one subtracted: <b>as small as possible</b>. Sorting shows all three."], { P: id });
    push(2, ["Sắp xếp tăng dần", "Sort in rising order"], ["Số nhỏ dồn về bên trái, số lớn về bên phải.", "Small numbers go left, large ones go right."], { P, lines: [0], e: 1 });
    push(2, [`a = ${num(a)}, số lớn nhất`, `a = ${numE(a)}, the largest`], ["Lấy ô cuối cùng.", "Take the last box."], { P, a: ia, e: 1, lines: [1] });
    push(2, [`b = ${num(b)}, số lớn thứ hai`, `b = ${numE(b)}, the second largest`], a === b ? ["Lấy ô áp chót. Giá trị bằng a cũng được, vì đó là <b>vị trí khác</b>.", "Take the box before it. It may equal a, since it is <b>another position</b>."] : ["Lấy ô áp chót.", "Take the box before it."], { P, a: ia, b: ib, e: 1, lines: [1] });
    push(2, [`c = ${num(c)}, số nhỏ nhất`, `c = ${numE(c)}, the smallest`], ["Lấy ô đầu tiên. Vì n ≥ 3, nó <b>không bao giờ trùng</b> với hai ô cuối.", "Take the first box. Since n ≥ 3, it is <b>never one of</b> the last two."], { P, a: ia, b: ib, c: ic, e: 1, lines: [2] });
    push(2, [`${ex(a, b, c, num)} = ${num(answer)}`, `${ex(a, b, c, numE)} = ${numE(answer)}`], ["Đổi bất kỳ số nào sang số khác cũng không làm kết quả lớn hơn.", "Swapping any of them for another number cannot make this larger."], { P, a: ia, b: ib, c: ic, e: 1, sum: 1, lines: [3] });
    end([`Lớn nhất là <b>${num(answer)}</b>.`, `The largest value is <b>${numE(answer)}</b>.`], ["Sắp xếp: <b>O(n log n)</b>. Quét một lượt giữ hai số lớn nhất và số nhỏ nhất thì chỉ <b>O(n)</b>.", "Sorting: <b>O(n log n)</b>. One pass keeping the two largest and the smallest needs only <b>O(n)</b>."], ["Biểu thức <b>tách rời từng phần</b> thì tối ưu từng phần. Nhớ kiểm tra các lựa chọn không giành nhau một vị trí.", "When an expression <b>splits into separate parts</b>, optimise each one. Just check that the choices never fight over a position."], { P, a: ia, b: ib, c: ic, e: 1, sum: 1 });
    return { answer, steps, A: A.map(num), n, sa: [num(answer), numE(answer)], sb: [num(bad), numE(bad)] };
  },

  draw(st, g, { A, n, sa, sb }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(56, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * p, top = 30, role = (q) => (q === st.a ? "a" : q === st.b ? "b" : q === st.c ? "c" : ""), cc = (t) => (t === "c" ? (st.bad ? "red" : "g3") : "g2"), any = st.a !== undefined;
    st.P.forEach((q, i) => { const t = role(q); g.box("n" + q, X(i), top + 4, p - 6, 44, { t: A[q], size: Math.min(20, p * .42), bold: true, r: 7, ink: "ink", c: t ? cc(t) : any ? "line" : "g0", fill: t || !any ? "tint" : "pane", on: !!t }); if (t) g.text("r" + t, X(i), top + 40, t, { size: 16, bold: true, c: cc(t) }); });
    y = top + 60;
    if (any) { const w = Math.min(56, (W - 60) / 4), xs = [-1.5, 0, 1.5].map((k) => W / 2 + k * (w + 6) - (st.sum || st.bad || !st.e ? w * .62 : 0)), yy = y + 24; ["a", "b", "c"].forEach((t, k) => { const q = st[t]; g.box("e" + t, xs[k], yy, w, 40, { t: q === undefined ? t : A[q], size: 18, bold: true, r: 7, c: q === undefined ? "line" : cc(t), fill: q === undefined ? "pane" : "tint", dash: q === undefined, ink: q === undefined ? "soft" : "ink" }); if (k) g.text("op" + k, (xs[k - 1] + xs[k]) / 2, yy, k === 1 ? "+" : "−", { size: 20, bold: true, c: "ink" }); }); if (st.sum || st.bad || !st.e) g.text("eq", xs[2] + w / 2 + 10, yy, "= " + g.t(st.bad ? sb : sa), { size: 18, bold: true, a: "start", c: st.bad ? "red" : "g2" }); y = yy + 30; }
    if (st.done) ans(sa);
    g.text("floor", 0, y, "");
  },
};
