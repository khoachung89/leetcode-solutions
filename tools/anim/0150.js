const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 150, Evaluate Reverse Polish Notation. Numbers pile up on a stack; at each operator the top two leave the stack, are combined in the right order, and the result goes back on top. Viewers play, pause, step or scrub, switch language, change speed and try random expressions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["10", "2", "5", "-", "4", "+", "/"]] },
    minus: { name: ["Chia ra số lẻ, âm", "Uneven negative division"], input: [["4", "-7", "2", "/", "*"]] },
    leet: { name: ["Ví dụ dài của LeetCode", "Long LeetCode example"], input: [["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]] },
  },
  random() {
    while (true) {
      const ops = 3 + Math.floor(Math.random() * 2), out = [], st = [];
      let nums = 0, left = ops, ok = true;
      while (left && ok) {
        if (nums <= ops && (st.length < 2 || Math.random() < .5)) { const x = Math.floor(Math.random() * 14) - 3; st.push(x); out.push(String(x)); nums++; continue; }
        const b = st.pop(), a = st.pop(), op = "+-*/"[Math.floor(Math.random() * 4)];
        if (a === undefined || b === undefined || op === "/" && !b) { ok = false; break; }
        const r = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : Math.trunc(a / b) + 0;
        st.push(r); out.push(op); left--;
        if (Math.abs(r) > 9999) ok = false;
      }
      if (ok && st.length === 1) return [out];
    }
  },
  code: [
    "stack = []",
    "for tok in tokens:",
    ['    if tok in ("+", "-", "*", "/"):', '    if tok in ("+", "-", "*", "/"):'],
    ["        b = stack.pop()   # số bên phải ở trên cùng", "        b = stack.pop()   # right operand is on top"],
    "        a = stack.pop()",
    ["        # với /: cắt bỏ phần lẻ, về phía 0", "        # for /: cut the fraction, toward zero"],
    "        stack.append(a op b)",
    "    else:",
    "        stack.append(int(tok))",
    "return stack[-1]",
  ],

  record([tokens]) {
    const n = tokens.length, steps = [], M = (x) => String(x).replace(/^-/, "−"), isOp = (t) => t.length === 1 && "+-*/".includes(t);
    const calcOp = (a, op, b) => (op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : Math.trunc(a / b)) + 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: -1, stack: [], ...extra });

    // A plain run first: for the infix form, the deepest stack and one step where the order matters.
    const plain = [];
    let deep = 1, swap = null, ops = 0;
    for (const t of tokens) {
      if (!isOp(t)) plain.push({ v: Number(t), s: M(t) });
      else {
        const b = plain.pop(), a = plain.pop(), v = calcOp(a.v, t, b.v);
        ops++;
        if (!swap && (t === "-" || t === "/") && a.v && calcOp(b.v, t, a.v) !== v) swap = { a: a.v, b: b.v, op: t };
        plain.push({ v, s: `(${a.s} ${M(t)} ${b.s})` });
      }
      deep = Math.max(deep, plain.length);
    }
    const whole = plain[0].s.replace(/^\((.*)\)$/, "$1"), final = plain[0].v;

    push(0, ["Phép tính đứng sau hai số", "The operator comes after its numbers"], [`Bình thường ta viết 2 + 1. Ở đây viết <b>2 1 +</b>. Hãy tính giá trị của cả dãy ${n} ký hiệu này.`, `We usually write 2 + 1. Here it is written <b>2 1 +</b>. Find the value of this whole row of ${n} token${n === 1 ? "" : "s"}.`]);
    push(0, ["Viết theo kiểu quen thuộc", "In the usual notation"], ops ? [`Dãy này nghĩa là <b>${whole}</b>. Kiểu viết mới <b>không cần dấu ngoặc</b>.`, `This row means <b>${whole}</b>. The new notation <b>needs no brackets</b>.`] : [`Chỉ có một số, không có phép tính nào: nghĩa là <b>${whole}</b>.`, `There is one number and no operator: it means <b>${whole}</b>.`], { kinds: true });
    // The slow way: replace three tokens by one, again and again.
    const rows = [{ t: tokens.map(M) }];
    for (let row = tokens.slice(); row.length > 1 && rows.length < 4;) {
      const k = row.findIndex(isOp);
      row = [...row.slice(0, k - 2), String(calcOp(Number(row[k - 2]), row[k], Number(row[k - 1]))), ...row.slice(k + 1)];
      rows.push({ t: row.map(M), at: k - 2 });
    }
    push(1, ["Thay dần ngay trong dãy?", "Replace inside the row?"], ops ? ["Tìm phép tính đầu tiên, thay ba ký hiệu bằng một kết quả, rồi <b>dồn phần sau lại</b>. Với 10.000 ký hiệu, xấu nhất phải dời khoảng <b>25 triệu</b> lần.", "Find the first operator, replace three tokens with one result, then <b>shift the rest</b>. With 10,000 tokens that is up to about <b>25 million</b> moves."] : ["Dãy này chỉ có một số nên không có gì để thay. Với dãy dài 10.000 ký hiệu, dồn mảng sau mỗi phép tính tốn tới khoảng <b>25 triệu</b> lần dời.", "This row is a single number, so nothing is replaced. With 10,000 tokens, shifting after each operation costs up to about <b>25 million</b> moves."], { rows });
    const sw = swap || { a: 3, b: 10, op: "-" }, right = calcOp(sw.a, sw.op, sw.b), wrong = calcOp(sw.b, sw.op, sw.a);
    push(1, ["Lấy ngược thứ tự là sai", "The wrong order gives a wrong value"], [`Với <b>${M(sw.a)} ${M(sw.b)} ${M(sw.op)}</b>, số viết trước đứng bên trái. Đảo lại thì ra <b>${M(wrong)}</b> thay vì <b>${M(right)}</b>.`, `In <b>${M(sw.a)} ${M(sw.b)} ${M(sw.op)}</b> the number written first goes on the left. Swap them and you get <b>${M(wrong)}</b> instead of <b>${M(right)}</b>.`], { swap: { ...sw, right, wrong } });

    push(2, ["Luôn dùng hai số mới nhất", "Always the two newest numbers"], ["Mỗi phép tính dùng <b>hai số gần nhất chưa dùng</b>. Lấy cái mới nhất ra trước: đó đúng là <b>ngăn xếp</b>.", "Every operator uses the <b>two most recent unused numbers</b>. Newest out first: that is exactly a <b>stack</b>."], { lines: [0] });
    const stack = [];
    let id = 0;
    const snap = () => stack.map((x) => ({ ...x }));
    tokens.forEach((t, i) => {
      if (!isOp(t)) {
        stack.push({ v: Number(t), id: id++ });
        push(2, [`${M(t)} là số: đặt lên trên`, `${M(t)} is a number: put it on top`], stack.length === 1 ? ["Chưa biết sẽ dùng nó với phép nào, nên <b>cất vào ngăn xếp</b> đã.", "We do not know yet which operator needs it, so <b>keep it on the stack</b>."] : [`Ngăn xếp có ${stack.length} số đang chờ. <b>${M(t)}</b> là số mới nhất nên sẽ được lấy ra trước.`, `${stack.length} numbers are waiting. <b>${M(t)}</b> is the newest, so it will leave first.`], { at: i, stack: snap(), fresh: stack[stack.length - 1].id, lines: [1, 7, 8] });
        return;
      }
      const b = stack.pop(), a = stack.pop(), v = calcOp(a.v, t, b.v), exact = a.v / b.v, uneven = t === "/" && !Number.isInteger(exact);
      push(2, [`Gặp ${M(t)}: lấy ra hai số`, `Operator ${M(t)}: take two numbers`], [`Lấy ra trước là <b>b = ${M(b.v)}</b>, đứng bên phải. Lấy ra sau là <b>a = ${M(a.v)}</b>, đứng bên trái.`, `First out is <b>b = ${M(b.v)}</b>, which goes on the right. Next out is <b>a = ${M(a.v)}</b>, on the left.`], { at: i, stack: snap(), eq: { a, b, op: t }, lines: [2, 3, 4] });
      stack.push({ v, id: id++ });
      const dec = (x, vi) => M((Math.round(x * 100) / 100).toString()).replace(".", vi ? "," : "."), near = Math.abs(exact - Math.round(exact * 100) / 100) < 1e-9;
      push(2, [`${M(a.v)} ${M(t)} ${b.v < 0 ? `(${M(b.v)})` : b.v} = ${M(v)}, đặt trở lại`, `${M(a.v)} ${M(t)} ${b.v < 0 ? `(${M(b.v)})` : b.v} = ${M(v)}, put it back`], uneven
        ? [`Thương ${near ? "là" : "khoảng"} ${dec(exact, 1)}. Bỏ phần lẻ, <b>về phía số 0</b>: còn ${M(v)}${exact < 0 ? `, không phải ${M(v - 1)} như <b>//</b> của Python` : ""}.`, `The quotient is ${near ? "" : "about "}${dec(exact)}. Drop the fraction, <b>toward zero</b>: ${M(v)}${exact < 0 ? `, not ${M(v - 1)} as Python's <b>//</b> gives` : ""}.`]
        : [`Kết quả <b>${M(v)}</b> thay cho hai số vừa dùng. Phép tính sau sẽ xem nó như một số bình thường.`, `The result <b>${M(v)}</b> replaces the two numbers just used. Later operators treat it as any other number.`], { at: i, stack: snap(), eq: { a, b, op: t, v }, fresh: stack[stack.length - 1].id, lines: t === "/" ? [5, 6] : [6] });
    });
    if (stack.length !== 1 || stack[0].v !== final) throw new Error("recorded run differs from the plain run");
    push(2, ["Hết dãy, còn đúng một số", "End of the row, one number left"], ops ? ["Mỗi phép tính lấy hai và trả một, nên cuối cùng chỉ còn <b>một số</b>: giá trị của cả biểu thức.", "Each operator takes two and returns one, so in the end <b>one number</b> is left: the value of the whole expression."] : ["Không có phép tính nào, nên <b>số duy nhất</b> đó chính là giá trị.", "There was no operator, so that <b>only number</b> is the value."], { at: n, stack: snap(), lines: [9] });
    push(3, [`Đáp án: ${M(final)}`, `Answer: ${M(final)}`], ops ? [`<b>${whole} = ${M(final)}</b> (phép chia bỏ phần lẻ).`, `<b>${whole} = ${M(final)}</b> (division drops the fraction).`] : [`Giá trị là <b>${M(final)}</b>.`, `The value is <b>${M(final)}</b>.`], { at: n, stack: snap(), end: true, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký hiệu xử lý một lần: thời gian <b>O(n)</b>. Ngăn xếp có thể giữ khoảng nửa dãy: bộ nhớ <b>O(n)</b>.", "Each token is handled once: <b>O(n)</b> time. The stack may hold about half the row: <b>O(n)</b> memory."], { at: n, stack: snap(), end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi luôn cần <b>thứ mới nhất chưa dùng</b>, hãy nghĩ tới ngăn xếp. Và nhớ: lấy ra trước là số <b>bên phải</b>.", "When you always need <b>the newest unused thing</b>, think of a stack. And remember: first out is the <b>right</b> operand."], { at: n, stack: snap(), end: true });
    return { tokens, n, deep, answer: final, steps };
  },

  draw(s, g, { tokens, n, deep }) {
    const { W } = g, M = (x) => String(x).replace(/^-/, "−"), isOp = (t) => t.length === 1 && "+-*/".includes(t), fit = (x, w, most) => Math.min(most, (w - 6) / (String(x).length * .56));
    const cw = Math.min(58, W / n), X = (i, m = n) => W / 2 + (i - (m - 1) / 2) * cw, ch = 34, base = 96 + Math.max(deep, 3) * (ch + 4), phone = W < 500;
    g.text("floor", 0, base + 32, "");
    if (s.rows) {
      s.rows.forEach((r, k) => {
        const y = 24 + k * 54;
        r.t.forEach((t, i) => g.box(`r${k}-${i}`, X(i), y, cw - 4, 34, { t, size: fit(t, cw - 2, 18), c: r.at === i ? "red" : r.at !== undefined && i > r.at ? "g1" : "line", fill: r.at === i || r.at !== undefined && i > r.at ? "tint" : "pane", on: r.at === i }));
        if (k) g.line("rl" + k, X(r.at + (s.rows[k - 1].t.length > r.at + 2 ? 1 : 0)), y - 36, X(r.at), y - 19, { arrow: true, c: "red" });
      });
      if (s.rows.length > 1) g.text("cap", W / 2, 24 + s.rows.length * 54 - 14, ["đỏ: kết quả mới, cam: phần phải dồn lại", "red: new result, orange: must shift"], { size: 14 });
      return;
    }
    tokens.forEach((t, i) => {
      const op = isOp(t), now = s.at === i;
      g.box("t" + i, X(i), 28, cw - 4, 36, { t: M(t), size: fit(t, cw - 2, 20), c: now ? "red" : s.kinds ? op ? "g1" : "g0" : "line", on: now, fill: now || s.kinds ? "tint" : "pane", dim: s.at > i && !s.end && .4, bold: op });
    });
    if (s.kinds) {
      g.text("k1", W / 2 - 60, 72, ["xanh: số", "blue: numbers"], { c: "g0", size: 14, bold: true });
      g.text("k2", W / 2 + 60, 72, ["cam: phép tính", "orange: operators"], { c: "g1", size: 14, bold: true });
    }
    const ew = phone ? 54 : 76, eg = phone ? 25 : 38;
    // Centres of the three boxes in "a op b = c".
    const slots = (x) => [-1, 0, 1].map((k) => x + k * (ew + eg));
    if (s.swap) {
      const { a, b, op, right, wrong } = s.swap;
      [[a, b, right, "g2", ["✓ đúng thứ tự", "✓ right order"]], [b, a, wrong, "red", ["✕ ngược thứ tự", "✕ swapped"]]].forEach(([l, r, v, c, name], k) => {
        const y = 120 + k * 88, p = slots(W / 2);
        [l, r, v].forEach((x, i) => g.box(`w${k}-${i}`, p[i], y, ew, 38, { t: M(x), size: fit(M(x), ew, 20), c: i === 2 ? c : "line", fill: i === 2 ? "tint" : "pane", on: i === 2 }));
        g.text("wo" + k, (p[0] + p[1]) / 2, y, M(op), { size: 20, c: "ink", bold: true });
        g.text("we" + k, (p[1] + p[2]) / 2, y, "=", { size: 20, c: "ink" });
        g.text("wn" + k, W / 2, y - 33, name, { c, bold: true, size: 15 });
      });
      return;
    }
    if (s.part < 2) return;
    // The stack on the left, the work place on the right.
    const sw = phone ? 84 : 130, sx = phone ? 48 : W / 2 - 250, Y = (k) => base - 5 - (k + .5) * (ch + 4), ex = phone ? W - ew * 1.5 - eg - 3 : W / 2 + 130, ey = (Y(0) + 96) / 2 + 12;
    g.line("s1", sx - sw / 2 - 4, 88, sx - sw / 2 - 4, base, { c: "g0", w: 3 });
    g.line("s2", sx - sw / 2 - 4, base, sx + sw / 2 + 4, base, { c: "g0", w: 3 });
    g.line("s3", sx + sw / 2 + 4, base, sx + sw / 2 + 4, 88, { c: "g0", w: 3 });
    g.text("sn", sx, base + 18, ["ngăn xếp", "stack"], { c: "g0", bold: true, size: 15 });
    const p = slots(ex);
    s.stack.forEach((x, k) => {
      const fresh = s.fresh === x.id;
      g.box("v" + x.id, sx, Y(k), sw, ch, { t: M(x.v), size: fit(M(x.v), sw, 20), c: fresh || s.end ? "g2" : "g0", fill: "tint", on: fresh || s.end, from: fresh ? s.eq ? [p[2], ey] : [X(s.at), 28] : undefined });
    });
    if (!s.stack.length) g.text("none", sx, Y(0), ["rỗng", "empty"], { size: 14 });
    if (s.eq) {
      const { a, b, op, v } = s.eq, done = v !== undefined;
      g.box("v" + a.id, p[0], ey, ew, 40, { t: M(a.v), size: fit(M(a.v), ew, 20), c: "g3", fill: "tint", on: !done });
      g.box("v" + b.id, p[1], ey, ew, 40, { t: M(b.v), size: fit(M(b.v), ew, 20), c: "g1", fill: "tint", on: !done });
      g.text("eo", (p[0] + p[1]) / 2, ey, M(op), { size: 22, c: "red", bold: true });
      g.text("ee", (p[1] + p[2]) / 2, ey, "=", { size: 20, c: "ink" });
      g.box("er", p[2], ey, ew, 40, { t: done ? M(v) : "?", size: done ? fit(M(v), ew, 20) : 20, c: "g2", fill: done ? "tint" : "none", dash: !done, on: done });
      g.text("na", p[0], ey + 36, "a", { size: 15, c: "g3", bold: true });
      g.text("nb", p[1], ey + 36, "b", { size: 15, c: "g1", bold: true });
      g.text("na2", p[0], ey - 34, ["ra sau", "2nd out"], { size: 14, c: "g3" });
      g.text("nb2", p[1], ey - 34, ["ra trước", "1st out"], { size: 14, c: "g1" });
    }
  },
};
