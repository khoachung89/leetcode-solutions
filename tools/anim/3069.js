const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3069, Distribute Elements Into Two Arrays I. Follow the rule exactly: each new number joins the list whose last number is larger. Only the two last numbers are compared. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 5 to 8 different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 3, 8, 5, 1, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 3, 8]] },
    ex1: { name: ["Dồn hết về một bên", "Everything goes to one side"], input: [[1, 9, 5, 7, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 8), S = new Set(); while (S.size < n) S.add(r(1, 20)); return [[...S]];
  },
  code: [
    "arr1, arr2 = [nums[0]], [nums[1]]",
    "for x in nums[2:]:",
    "    if arr1[-1] > arr2[-1]:",
    "        arr1.append(x)",
    "    else:",
    "        arr2.append(x)",
    "return arr1 + arr2",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, a = [0], b = [1], S = [];
    for (let i = 2; i < n; i++) { const p = a.at(-1), q = b.at(-1), one = A[p] > A[q]; S.push({ i, p, q, one, a: [...a], b: [...b] }); (one ? a : b).push(i); }
    const vals = (l) => l.map((i) => A[i]), answer = vals([...a, ...b]);
    let t1 = String(A[0]), t2 = String(A[1]), e1 = A[0], e2 = A[1]; for (const x of A.slice(2)) if (e1 - e2 > 0) { t1 += "," + x; e1 = x; } else { t2 += "," + x; e2 = x; }
    if (t1 + "," + t2 !== answer.join()) throw new Error("recorded run differs from the rule followed by hand");
    const alt = [...A.filter((_, i) => i % 2 === 0), ...A.filter((_, i) => i % 2)], ea = A.map((_, i) => i).filter((i) => i % 2 === 0), eb = A.map((_, i) => i).filter((i) => i % 2), cutList = (l) => `[${l.length > 12 ? l.slice(0, 12).join(", ") + ", …" : l.join(", ")}]`;
    push(0, ["Chia các số vào hai danh sách", "Deal the numbers into two lists"], ["Số đầu vào danh sách 1, số thứ hai vào danh sách 2. Mỗi số sau vào danh sách 1 nếu <b>số cuối</b> của danh sách này lớn hơn số cuối của danh sách 2, nếu không thì vào danh sách 2.", "The first number starts list 1, the second starts list 2. Each later one joins list 1 if list 1's <b>last number</b> is larger than list 2's, otherwise list 2."], { a: [], b: [] });
    push(0, ["Đáp án: nối danh sách 2 vào sau danh sách 1", "Answer: list 2 glued on after list 1"], [`Ở ví dụ này: <b>${cutList(answer)}</b>.`, `In this example: <b>${cutList(answer)}</b>.`], { a: [...a], b: [...b], good: 1 });
    push(1, alt.join() !== answer.join() ? ["Chia luân phiên, mỗi bên một số?", "Just take turns, one each?"] : ["Đem số mới ra so?", "Compare the new number?"], alt.join() !== answer.join() ? [`Hai số đầu làm ta tưởng vậy. Chia luân phiên ra ${cutList(alt)}, <b>sai</b>. Một bên có thể nhận <b>nhiều số liền nhau</b>.`, `The first two numbers suggest it. Taking turns gives ${cutList(alt)}, which is <b>wrong</b>. One side may get <b>several in a row</b>.`] : ["Dễ nhầm rằng số mới phải so với hai danh sách. Thật ra <b>giá trị của nó không ảnh hưởng</b> tới chỗ nó vào.", "It is easy to think the new number is compared with the lists. In fact <b>its own value does not matter</b> for where it goes."], alt.join() !== answer.join() ? { a: ea, b: eb, bad: 1 } : { a: [], b: [] });
    push(1, ["Chỉ nhìn hai số cuối", "Only look at the two last numbers"], ["Số sắp chia <b>không tham gia so sánh</b>. Vào chỗ rồi, nó thành số cuối mới và quyết định lượt sau.", "The number being placed is <b>not part of the comparison</b>. Once placed, it becomes the new last number and decides the next turn."], { a: [], b: [] });
    push(2, [`${A[0]} mở danh sách 1, ${A[1]} mở danh sách 2`, `${A[0]} starts list 1, ${A[1]} starts list 2`], ["Hai số này được chia sẵn, không cần so.", "These two are fixed, with nothing to compare."], { a: [0], b: [1], lines: [0] });
    S.forEach((q) => { const x = A[q.i], u = A[q.p], v = A[q.q], side = q.one ? 1 : 2; push(2, [`${u} ${q.one ? ">" : "<"} ${v}: ${x} vào danh sách ${side}`, `${u} ${q.one ? ">" : "<"} ${v}: ${x} joins list ${side}`], [q.one ? `Số cuối của danh sách 1 là ${u}, lớn hơn ${v}. Giờ số cuối của nó là <b>${x}</b>.` : `Số cuối của danh sách 1 là ${u}, không lớn hơn ${v}. Giờ danh sách 2 có số cuối là <b>${x}</b>.`, q.one ? `List 1 ends in ${u}, larger than ${v}. Now it ends in <b>${x}</b>.` : `List 1 ends in ${u}, not larger than ${v}. Now list 2 ends in <b>${x}</b>.`], { a: q.one ? [...q.a, q.i] : q.a, b: q.one ? q.b : [...q.b, q.i], now: q.i, p: q.p, q: q.q, lines: q.one ? [1, 2, 3] : [1, 4, 5] }); });
    end([`Nối lại: <b>${cutList(answer)}</b>.`, `Glued together: <b>${cutList(answer)}</b>.`], ["Mỗi số xem một lần, mỗi lần một phép so: <b>O(n)</b>.", "Each number is seen once, with one comparison: <b>O(n)</b>."], ["Luật đã cho rõ thì cứ <b>mô phỏng đúng từng bước</b>. Xem kỹ luật so <b>cái gì</b> với cái gì.", "When the rule is spelled out, <b>simulate it step by step</b>. Read closely <b>what</b> is compared with what."], { a: [...a], b: [...b], good: 1, lines: [6] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(46, (W - 12) / n), s = c - 5, X = (k) => W / 2 + (k - (n - 1) / 2) * c, h = 38;
    const lab = (k, w, c) => { g.text(k, X(0) - s / 2, y + 10, w, { size: 14.5, bold: true, a: "start", c }); y += 24; };
    lab("l0", ["các số ban đầu", "the numbers given"], "soft");
    const y0 = y + h / 2 + 2; y += h + 14;
    lab("l1", ["danh sách 1", "list 1"], "g0");
    const y1 = y + h / 2 + 2; y += h + 14;
    lab("l2", ["danh sách 2", "list 2"], "g3");
    const y2 = y + h / 2 + 2; y += h + 14;
    A.forEach((v, i) => {
      const p = st.a.indexOf(i), q = st.b.indexOf(i), out = p >= 0 || q >= 0, size = Math.min(19, s * .5);
      g.box("g" + i, X(i), y0, s, h, { t: out ? v : "", size, r: 7, c: "line", fill: "pane", dim: out ? .45 : 0, layer: 0 });
      const cmp = i === st.p || i === st.q, now = i === st.now;
      g.box("e" + i, X(p >= 0 ? p : q >= 0 ? q : i), p >= 0 ? y1 : q >= 0 ? y2 : y0, s, h, { t: v, size, bold: true, r: 7, c: st.good ? "g2" : st.bad ? "red" : now ? "g1" : q >= 0 ? "g3" : "g0", fill: now ? "solid" : "tint", ink: now ? undefined : "ink", on: cmp });
    });
    if (st.p !== undefined) note("cmp", [`viền đậm: hai số cuối đem so, ${A[st.p]} và ${A[st.q]}`, `thick border: the two last numbers compared, ${A[st.p]} and ${A[st.q]}`], { size: 14 });
    if (st.done) ans(answer.join(", "));
    g.text("floor", 0, y, "");
  },
};
