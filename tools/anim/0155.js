const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 155, Min Stack. Next to every value, the stack keeps the smallest value from the bottom up to it. Popping brings the previous minimum back for free, so every call takes O(1). Viewers play, pause, step or scrub, switch language, change speed and try random calls on a small stack.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MinStack", "push", "push", "push", "push", "getMin", "pop", "top", "getMin"], [[], [5], [3], [7], [2], [], [], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"], [[], [-2], [0], [-3], [], [], [], []]] },
    ex1: { name: ["Nhiều số nhỏ nhất bằng nhau", "Equal minimums"], input: [["MinStack", "push", "push", "push", "getMin", "pop", "getMin", "pop", "getMin"], [[], [1], [1], [4], [], [], [], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const ops = ["MinStack", "push", "push"], args = [[], [r(-9, 20)], [r(-9, 20)]]; let d = 2; while (ops.length < 9) { const k = r(0, 5); if (k < 2 && d < 5) { ops.push("push"); args.push([r(-9, 20)]); d++; } else if (k === 2 && d > 1) { ops.push("pop"); args.push([]); d--; } else if (k > 2) { ops.push(k === 3 ? "top" : "getMin"); args.push([]); } } return [ops, args];
  },
  code: [
    "def push(val):",
    "    low = min(val, stack[-1][1]) if stack else val",
    "    stack.append((val, low))",
    "def pop(): stack.pop()",
    "def top(): return stack[-1][0]",
    "def getMin(): return stack[-1][1]",
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [null], S = [], q = [], plain = [], one = [null]; let low = Infinity, deep = 0, demo = null, w = -1;
    for (let i = 1; i < ops.length; i++) {
      const o = ops[i], copy = () => q.map((z) => [...z]);
      if (o === "push") { const v = args[i][0], under = q.length ? q.at(-1)[1] : null; q.push([v, under === null ? v : Math.min(v, under)]); plain.push(v); low = Math.min(low, v); answer.push(null); one.push(null); S.push({ o, i, v, under, m: q.at(-1)[1], q: copy() }); }
      else if (o === "pop") { S.push({ o, i, v: q.at(-1)[0], left: q.length > 1 ? q.at(-2)[1] : null, q: copy() }); q.pop(); plain.pop(); answer.push(null); one.push(null); }
      else { const x = o === "top" ? q.at(-1)[0] : q.at(-1)[1], y0 = o === "top" ? plain.at(-1) : Math.min(...plain); if (x !== y0) throw new Error("differs from scanning the stack"); answer.push(x); one.push(o === "top" ? x : low); S.push({ o, i, v: x, q: copy() }); if (w < 0 && one[i] !== x) { w = i; demo = copy(); } }
      if (q.length > deep) { deep = q.length; if (w < 0) demo = copy(); }
    }
    const toy = ops.length <= 12 && deep <= 6, calls = toy ? ops.slice(1).map((o, i) => `${o}(${args[i + 1].join(", ").replace("-", "−")})`) : [], outs = answer.filter((x) => x !== null), shown = outs.slice(0, 12).map(num).join(", ") || "∅", none = { q: [], now: -1, got: 0 };
    push(0, ["Ngăn xếp biết số nhỏ nhất", "A stack that knows its minimum"], ["Ngoài <b>push</b>, <b>pop</b>, <b>top</b>, còn có <b>getMin</b> trả về số nhỏ nhất đang có. Lệnh nào cũng phải O(1).", "Besides <b>push</b>, <b>pop</b> and <b>top</b>, <b>getMin</b> returns the smallest value inside. Every call must be O(1)."], none);
    push(0, [`Kết quả: ${shown}`, `The results: ${shown}`], ["Chỉ top và getMin trả về giá trị.", "Only top and getMin return a value."], { ...none, got: ops.length });
    push(1, ["Giữ một biến min?", "Keep a single min variable?"], w > 0 ? [`Sai: getMin trả về ${num(one[w])}, mà ${num(one[w])} đã bị lấy ra. Đúng phải là <b>${num(answer[w])}</b>. Muốn biết thì lại phải quét cả ngăn xếp.`, `Wrong: getMin returns ${numE(one[w])}, but ${numE(one[w])} is already gone. It should be <b>${numE(answer[w])}</b>. Finding that means scanning the whole stack.`] : ["Ở đây tình cờ đúng. Nhưng khi <b>lấy ra đúng số nhỏ nhất</b>, biến đó không biết số nhỏ kế tiếp là gì.", "It happens to work here. But once the <b>smallest itself is popped</b>, the variable does not know the next smallest."], { q: w > 0 ? demo : [], plain: true, now: w, wrong: w > 0, varv: w > 0 ? one[w] : null, right: w > 0 ? answer[w] : null });
    push(1, ["Mỗi tầng tự nhớ min của nó", "Each level remembers its own min"], ["Ghi kèm số nhỏ nhất <b>từ đáy tới tầng đó</b>. Phần bên dưới không đổi, nên số đã ghi luôn đúng.", "Write down the smallest <b>from the bottom to that level</b>. What lies below never changes, so the note stays right."], { ...none, q: toy ? demo || [] : [] });
    if (toy) for (const x of S) {
      const call = calls[x.i - 1], e = { q: x.q, now: x.i, got: x.i + 1, o: x.o };
      if (x.o === "push") push(2, [`${call}: ghi kèm min ${num(x.m)}`, `${call}: note min ${numE(x.m)}`], x.under === null ? ["Ngăn xếp đang rỗng nên min là chính nó.", "The stack is empty, so the min is the value itself."] : [`So với min của tầng dưới: min(${num(x.v)}, ${num(x.under)}) = <b>${num(x.m)}</b>.`, `Compare with the min one level down: min(${numE(x.v)}, ${numE(x.under)}) = <b>${numE(x.m)}</b>.`], { ...e, lines: [0, 1, 2] });
      if (x.o === "pop") push(2, [`pop(): bỏ ${num(x.v)}`, `pop(): remove ${numE(x.v)}`], x.left === null ? ["Ngăn xếp thành rỗng.", "The stack becomes empty."] : [`Min ghi kèm đi theo nó. Tầng dưới đã nhớ sẵn min là <b>${num(x.left)}</b>.`, `Its noted min goes with it. The level below already remembers <b>${numE(x.left)}</b>.`], { ...e, lines: [3] });
      if (x.o === "top") push(2, [`top(): trả về ${num(x.v)}`, `top(): return ${numE(x.v)}`], ["Đọc giá trị ở tầng trên cùng.", "Read the value on the top level."], { ...e, lines: [4] });
      if (x.o === "getMin") push(2, [`getMin(): trả về ${num(x.v)}`, `getMin(): return ${numE(x.v)}`], ["Đọc min ghi ở tầng trên cùng, <b>không quét gì</b>.", "Read the min noted on the top level, <b>no scanning</b>."], { ...e, lines: [5] });
    }
    else push(2, ["Chạy hết các lệnh", "Run all the calls"], [`${num(ops.length - 1)} lệnh.`, `${numE(ops.length - 1)} calls.`], { ...none, lines: [0, 1, 2, 3, 4, 5] });
    end([`Kết quả: <b>${shown}</b>.`, `The results: <b>${shown}</b>.`], ["Mỗi lệnh <b>O(1)</b>. Bộ nhớ O(n), thêm một số cho mỗi tầng.", "<b>O(1)</b> per call. O(n) memory, one more number per level."], ["Ngăn xếp chỉ đổi ở đỉnh, nên <b>mỗi tầng có thể nhớ sẵn</b> một kết quả tính từ đáy: min, max hay tổng.", "A stack changes only at the top, so <b>each level can remember</b> a result counted from the bottom: min, max or sum."], { q: toy ? q.map((z) => [...z]) : [], now: -1, got: ops.length });
    return { answer, steps, calls, toy, deep, ops };
  },

  draw(st, g, { calls, toy, deep, ops, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const neg = (v) => String(v).replace("-", "−");
    if (!toy) note("b", ["(nhiều lệnh quá, không vẽ)", "(too many calls to draw)"]); else {
      chips("c", calls.map((t, i) => t + (i + 1 < st.got && answer[i + 1] !== null ? " → " + neg(answer[i + 1]) : "")), (v, i) => (i + 1 === st.now ? (st.wrong ? "red#" : "g1#") : i + 1 < st.now ? "line" : "soft"), { size: 12.5, h: 26, min: 108 });
      y += 4;
      const w = 92, h = 34, xl = W / 2 - w / 2 - 2, xr = W / 2 + w / 2 + 2, base = y + 22 + deep * h, m = st.q.length;
      const heads = m > 0 || st.now > 0; if (heads) g.text("hv", xl, y + 9, ["giá trị", "value"], { size: 13 });
      if (heads && !st.plain) g.text("hm", xr, y + 9, ["min tới đây", "min so far"], { size: 13 });
      st.q.forEach(([v, low], i) => {
        const yy = base - (i + .5) * h, top = i === m - 1, gone = top && st.o === "pop";
        g.box("v" + i, xl, yy, w, h - 5, { t: neg(v), size: 16, bold: true, r: 6, ...look(gone ? "red#" : top && (st.o === "push" || st.o === "top") ? "g1#" : "g0") });
        if (!st.plain) g.box("m" + i, xr, yy, w, h - 5, { t: neg(low), size: 16, bold: true, r: 6, ...look(gone ? "red#" : top && st.o === "getMin" ? "g1#" : i === m - 2 && st.o === "push" ? "g2!" : "g2") });
      });
      g.line("fl", xl - w / 2 - 4, base + 2, xr + w / 2 + 4, base + 2, { c: "soft", w: 3 });
      if (m) g.text("tp", xl - w / 2 - 8, base - (m - .5) * h, ["đỉnh", "top"], { size: 13.5, a: "end", c: "g3", bold: true });
      if (st.varv !== null && st.varv !== undefined) { g.text("vl", xr, base - 74, ["biến min", "min variable"], { size: 13 }); g.box("vb", xr, base - 50, w, h - 5, { t: neg(st.varv), size: 16, bold: true, r: 6, ...look("red#") }); g.text("vr", xr, base - 20, g.t(["đúng: ", "right: "]) + neg(st.right), { size: 13.5, bold: true, c: "g2" }); }
      y = base + 12;
    }
    g.text("floor", 0, y, "");
  },
};
