const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 282, Expression Add Operators. Operators drop into the gaps between digits, a tree shows every choice tried, and the last term is taken back whenever a multiplication arrives. Viewers play, pause, step or scrub, switch language, change speed and try random digits. It reads like a backtracking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["232", 8] },
    zero: { name: ["Có chữ số 0", "With a zero"], input: ["105", 5] },
    one: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["123", 6] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), d = [R(1, 9), R(0, 9), R(1, 9)], [a, b, c] = d;
    return [d.join(""), [a + b + c, a - b + c, a * b + c, a + b * c, a * b * c, a * 10 + b - c, a * b - c, R(1, 30)][R(0, 7)]];
  },
  code: [
    "def backtrack(i, expr, value, last):",
    "    if i == n:",
    "        if value == target: result.append(expr)",
    "        return",
    "    for j in range(i, n):",
    ["        if j > i and num[i] == '0': break   # cấm 05", "        if j > i and num[i] == '0': break   # no 05"],
    "        text = num[i:j+1]; cur = int(text)",
    "        if i == 0: backtrack(j+1, text, cur, cur)",
    "        else:",
    "            backtrack(j+1, expr+'+'+text, value+cur, cur)",
    "            backtrack(j+1, expr+'-'+text, value-cur, -cur)",
    "            backtrack(j+1, expr+'*'+text,",
    "                      value-last+last*cur, last*cur)",
  ],

  record([num, target]) {
    const n = num.length, steps = [], M = (x) => x < 0 ? "−" + -x : String(x), In = (x) => x < 0 ? `(${M(x)})` : M(x), sign = { "": "", "+": "+", "-": "−", "*": "×" }, nice = (e) => e.replace(/-/g, "−").replace(/\*/g, "×");
    // The whole search first: every call in order, as a tree. Long inputs keep only the first calls.
    const found = [], calls = [], CAP = 60;
    let count = 0;
    const node = (x) => { count++; if (calls.length < CAP) { x.id = calls.length; calls.push(x); } else x.id = -1; return x; };
    const go = (i, expr, value, last, up) => {
      if (i === n) { if (value === target) { found.push(expr); if (up) up.hit = true; } return; }
      for (let j = i; j < n; j++) {
        if (j > i && num[i] === "0") { if (count < CAP) node({ i: j + 1, up, cut: true, op: "", text: num.slice(i, j + 1), from: i, value, last }); else count++; break; }
        const text = num.slice(i, j + 1), cur = Number(text);
        const kids = i === 0 ? [["", cur, cur]] : [["+", value + cur, cur], ["-", value - cur, -cur], ["*", value - last + last * cur, last * cur]];
        for (const [op, v, l] of kids) { const x = node({ i: j + 1, from: i, up, op, text, cur, value: v, last: l, before: value, lastBefore: last }); go(j + 1, expr + op + text, v, l, x); }
      }
    };
    go(0, "", 0, 0, null);
    // An independent check for short inputs: every filling of the gaps, worked out by the usual rules.
    if (n <= 5) {
      const all = [], evaluate = (e) => { let t = 0; for (const m of e.matchAll(/([+-]?)([\d*]+)/g)) t += (m[1] === "-" ? -1 : 1) * m[2].split("*").reduce((a, b) => a * Number(b), 1); return t; };
      for (let c = 0; c < 4 ** (n - 1); c++) { let e = num[0], q = c; for (let k = 1; k < n; k++) { e += ["", "+", "-", "*"][q % 4] + num[k]; q = Math.floor(q / 4); } if (!e.split(/[+*-]/).some((x) => x.length > 1 && x[0] === "0") && evaluate(e) === target) all.push(e); }
      if (JSON.stringify(all.sort()) !== JSON.stringify([...found].sort())) throw new Error("the search and the plain check disagree");
    }
    const path = (x) => { const p = []; for (; x; x = x.up) p.unshift(x); return p; }, words = (x) => path(x).map((y) => y.op + y.text).join("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ops: [], ...extra });
    // Turn an expression into operands for the picture: [first digit, digit after the last, operator before].
    const split = (e) => { const out = []; let at = 0; for (const m of e.matchAll(/([+*-]?)(\d+)/g)) { out.push([at, at + m[2].length, m[1]]); at += m[2].length; } return out; };
    const gaps = n - 1, total = 4 ** gaps, F = (x) => [x.toLocaleString("vi-VN"), x.toLocaleString("en-US")];

    push(0, [`Đặt dấu để được ${M(target)}`, `Place signs to reach ${M(target)}`], [`Cho dãy chữ số <b>${num}</b>. Vào mỗi khe giữa hai chữ số, đặt +, −, × hoặc <b>để trống</b> (dính thành số dài hơn).`, `Take the digits <b>${num}</b>. In each gap between two digits put +, −, × or <b>nothing</b>, which joins them into a longer number.`]);
    push(0, found.length ? [`Ở đây có ${found.length} cách`, `Here ${found.length === 1 ? "there is 1 way" : `there are ${found.length} ways`}`] : ["Ở đây không có cách nào", "Here there is no way"], found.length ? [`Ví dụ ${nice(found[0])} = <b>${M(target)}</b>. Phải tìm <b>mọi</b> cách. Số có nhiều chữ số không được bắt đầu bằng 0.`, `For example ${nice(found[0])} = <b>${M(target)}</b>. We must find <b>every</b> way. A number with several digits cannot start with 0.`] : [`Không cách đặt dấu nào cho ra ${M(target)}, nên trả về danh sách rỗng.`, `No choice of signs gives ${M(target)}, so the answer is an empty list.`], found.length ? { ops: split(found[0]), equals: target } : {});
    push(1, ["Viết hết ra rồi tính từng cái?", "Write them all, then work each out?"], [`${gaps} khe, mỗi khe 4 lựa chọn: tối đa <b>${F(total)[0]}</b> biểu thức. Với 10 chữ số là 262.144. Đọc lại từng biểu thức từ đầu để tính thì <b>lặp rất nhiều việc</b>.`, `${gaps} gap${gaps === 1 ? "" : "s"} with 4 choices each: up to <b>${F(total)[1]}</b> expression${total === 1 ? "" : "s"}. With 10 digits that is 262,144. Reading each one again from the start <b>repeats a lot of work</b>.`], {});
    const d = [...num].map(Number), own = n === 3 && d[0] && d[1] && d[2] > 1, [a, b, c] = own ? d : [2, 3, 2], T = { digits: `${a}${b}${c}`, ops: [[0, 1, ""], [1, 2, "+"], [2, 3, "*"]], toy: !own };
    push(1, ["Vừa đi vừa tính thì vướng dấu ×", "Computing as we go trips over ×"], [`Xét ${a}+${b}×${c}. Tính dồn từ trái: ${a}+${b} = ${a + b}, rồi × ${c} được <b>${(a + b) * c}</b>. Sai: nhân phải làm trước, đúng ra là <b>${a + b * c}</b>.`, `Take ${a}+${b}×${c}. Going left to right, ${a}+${b} = ${a + b}, then × ${c} makes <b>${(a + b) * c}</b>. Wrong: the product comes first, so it is <b>${a + b * c}</b>.`], { ...T, equals: (a + b) * c, wrong: true });
    push(2, ["Nhớ thêm số hạng cuối", "Remember the last term as well"], [`Sau ${a}+${b}, giữ hai số: value = ${a + b} và <b>last = ${b}</b>, số hạng vừa cộng vào. Phần còn lại, ${a}, đã chắc chắn.`, `After ${a}+${b}, keep two numbers: value = ${a + b} and <b>last = ${b}</b>, the term just added. The rest, ${a}, is settled for good.`], { ...T, ops: T.ops.slice(0, 2), value: a + b, last: b, lines: [0] });
    push(2, ["Gặp ×: gỡ ra, nhân, cộng lại", "On ×: take it out, multiply, put it back"], [`${a + b} − ${b} + ${b} × ${c} = <b>${a + b * c}</b>. Chỉ số hạng cuối bị ảnh hưởng, nên không phải tính lại từ đầu.`, `${a + b} − ${b} + ${b} × ${c} = <b>${a + b * c}</b>. Only the last term is touched, so nothing is computed again from the start.`], { ...T, value: a + b * c, last: b * c, changed: true, lines: [11, 12] });

    const small = count <= CAP, tree = small ? calls : null, limit = small ? calls.length : 28, got = [];
    const seen = [];
    for (const x of calls.slice(0, limit)) {
      seen.push(x.id);
      const P = path(x), rest = num.slice(x.i), end = x.i === n, ops = P.map((y) => [y.from, y.i, y.op]), base = { ops, at: x.id, seen: [...seen], tree: small, rest: x.i };
      if (x.cut) { push(2, [`${x.text} bắt đầu bằng 0: cấm`, `${x.text} starts with 0: not allowed`], [`Số 0 đứng một mình thì được, nhưng <b>${x.text}</b> thì không. Dừng, không kéo dài số này nữa.`, `A 0 on its own is fine, but <b>${x.text}</b> is not. Stop making this number longer.`], { ...base, got: [...got], value: x.value, last: x.up ? x.last : undefined, lines: [4, 5] }); continue; }
      if (end && x.hit) got.push(words(x));
      const how = x.op === "" ? [`Số đầu tiên không có dấu phía trước: value = last = ${x.text}.`, `The first number has no sign before it: value = last = ${x.text}.`] : x.op === "*" ? [`Gỡ ${M(x.lastBefore)}, cộng lại ${In(x.lastBefore)} × ${x.cur}: ${M(x.before)} − ${In(x.lastBefore)} + ${In(x.last)} = <b>${M(x.value)}</b>.`, `Take out ${M(x.lastBefore)}, put back ${In(x.lastBefore)} × ${x.cur}: ${M(x.before)} − ${In(x.lastBefore)} + ${In(x.last)} = <b>${M(x.value)}</b>.`] : [`${M(x.before)} ${sign[x.op]} ${x.cur} = <b>${M(x.value)}</b>. Số hạng cuối là ${M(x.last)}.`, `${M(x.before)} ${sign[x.op]} ${x.cur} = <b>${M(x.value)}</b>. The last term is ${M(x.last)}.`];
      const what = end ? x.hit ? [`Hết chữ số và <b>đúng bằng ${M(target)}</b>: ghi lại!`, `No digits left, and it <b>equals ${M(target)}</b>: record it!`] : [`Hết chữ số, khác ${M(target)}: bỏ.`, `No digits left, and it is not ${M(target)}: drop it.`] : [`Còn “${rest}” để xếp tiếp.`, `“${rest}” is still to be placed.`];
      push(2, [`${nice(words(x))}${end ? ` = ${M(x.value)}` : ""}`, `${nice(words(x))}${end ? ` = ${M(x.value)}` : ""}`], [`${how[0]} ${what[0]}`, `${how[1]} ${what[1]}`], { ...base, got: [...got], value: x.value, last: x.last, changed: x.op === "*", hit: end && x.hit, miss: end && !x.hit, lines: [...(x.op === "" ? [6, 7] : x.op === "+" ? [6, 9] : x.op === "-" ? [6, 10] : [6, 11, 12]), ...(end ? [1, 2] : [])] });
    }
    if (!small) push(2, ["Tua nhanh", "Fast forward"], [`Còn ${F(count - limit)[0]} lần gọi nữa, đều là +, − hoặc × với một số dài hơn dần. Tổng cộng tìm được <b>${found.length}</b> cách.`, `There are ${F(count - limit)[1]} more calls, all of them +, − or × with longer and longer numbers. In total they find <b>${found.length}</b> way${found.length === 1 ? "" : "s"}.`], { got: found.slice(0, 6), lines: [4, 5, 6, 9, 10, 11, 12] });
    const look = { got: found, seen: [...seen], tree: small, done: true, ops: found.length ? split(found[0]) : [], equals: found.length ? target : undefined };
    push(3, [`Tìm được ${found.length} cách`, `Found ${found.length} way${found.length === 1 ? "" : "s"}`], found.length ? [`${found.slice(0, 6).map((e) => `<b>${nice(e)}</b>`).join(", ")}${found.length > 6 ? ", ..." : ""} đều bằng ${M(target)}. Trong đáp án, × được viết là *.`, `${found.slice(0, 6).map((e) => `<b>${nice(e)}</b>`).join(", ")}${found.length > 6 ? ", ..." : ""} ${["", "equals", "both equal"][found.length] || "all equal"} ${M(target)}. In the answer × is written as *.`] : [`Đã thử hết mà không biểu thức nào bằng ${M(target)}: danh sách rỗng.`, `Everything was tried and nothing equals ${M(target)}: an empty list.`], { ...look, lines: [2] });
    push(3, ["Chi phí", "Cost"], ["Mỗi khe có 4 lựa chọn, và chép chuỗi tốn O(n): thời gian <b>O(4ⁿ · n)</b>. Nhưng mỗi phép tính chỉ là <b>O(1)</b>. Đệ quy sâu tối đa n: bộ nhớ O(n), chưa kể đáp án.", "Each gap has 4 choices and copying the text costs O(n): <b>O(4ⁿ · n)</b> time. But each calculation is just <b>O(1)</b>. The recursion is at most n deep: O(n) memory besides the answer."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thử từng bước mà có phép ưu tiên cao hơn, hãy giữ riêng <b>phần còn có thể đổi</b> (số hạng cuối). Nhờ vậy sửa lại được trong một phép tính.", "When building step by step with an operator that binds tighter, keep <b>the part that may still change</b> (the last term) apart. Then one small correction is enough."], look);
    return { num, n, target, answer: found, steps, tree: tree && tree.map((x) => ({ id: x.id, up: x.up ? x.up.id : -1, i: x.i, op: sign[x.op], text: x.text, cut: !!x.cut, hit: !!x.hit })), M, nice };
  },

  draw(st, g, { num, n, tree, M, nice }) {
    const { W } = g, side = W >= 700, digits = st.digits || num, m = digits.length, sign = { "+": "+", "-": "−", "*": "×" };
    // The digits, with an operator (or a link that glues) in each gap.
    const eq = st.equals !== undefined, cell = Math.min(side ? 50 : 42, (W - 90) / (m * 1.7)), gap = cell * .8, wide = m * cell + (m - 1) * gap + (eq ? 96 : 0), x0 = (W - wide) / 2, X = (k) => x0 + cell / 2 + k * (cell + gap), y = 28;
    const used = st.ops.length ? st.ops.at(-1)[1] : 0, plan = st.ops.length > 0;
    [...digits].forEach((ch, k) => {
      const q = st.ops.findIndex(([a, b]) => k >= a && k < b), cur = st.at !== undefined && q === st.ops.length - 1 && q >= 0;
      g.box("d" + k, X(k), y, cell, cell, { t: ch, size: cell * .54, bold: true, c: q < 0 ? "line" : cur ? "red" : "g0", fill: q < 0 ? "pane" : "tint", on: cur, dim: plan && k >= used && .45 });
      if (!k) return;
      const op = st.ops.find(([a]) => a === k), glued = q >= 0 && !op, gx = X(k) - cell / 2 - gap / 2;
      if (glued) g.line("glue" + k, X(k - 1) + cell / 2, y, X(k) - cell / 2, y, { c: cur ? "red" : "g0", w: 6 });
      else if (op) g.text("op" + k, gx, y, sign[op[2]], { size: 26, bold: true, c: cur || st.wrong && op[2] === "*" ? "red" : "g0" });
      else g.box("slot" + k, gx, y, gap * .62, gap * .62, { r: 20, fill: "none", c: "soft", dash: true, dim: plan && .45 });
    });
    if (eq) g.text("eq", X(m - 1) + cell / 2 + 14, y, `= ${M(st.equals)}${st.wrong ? " ✗" : ""}`, { size: 22, bold: true, a: "start", c: st.wrong ? "red" : "g2" });
    if (st.toy) g.text("toy", W / 2, y + cell / 2 + 16, ["ví dụ nhỏ", "a small example"], { size: 14 });
    // value = what is settled + the last term.
    const yp = y + cell / 2 + 62, bw = Math.min(side ? 150 : 98, (W - 60) / 3), gapb = 28, px = (q) => W / 2 + (q - 1) * (bw + gapb), fit = (t) => Math.min(21, (bw - 12) / Math.max(t.length, 3) * 1.6);
    if (st.last !== undefined) {
      const parts = [[M(st.value - st.last), ["đã chắc chắn", "settled"], "g0"], [M(st.last), ["số hạng cuối", "last term"], "g1"], [M(st.value), "value", st.hit ? "g2" : st.miss ? "soft" : "ink"]];
      parts.forEach(([t, w, col], q) => {
        const on = q === 1 && st.changed || q === 2 && st.hit;
        g.text("pc" + q, px(q), yp - 30, w, { size: 14, bold: true, c: col });
        g.box("pb" + q, px(q), yp, bw, 38, { t: t + (q === 2 && st.hit ? " ✓" : q === 2 && st.miss ? " ✗" : ""), size: fit(t + "  "), bold: true, c: col, fill: q === 1 || on ? "tint" : "pane", on, dash: q === 1 });
        if (q) g.text("ps" + q, px(q) - bw / 2 - gapb / 2, yp, q === 1 ? "+" : "=", { size: 20, c: "ink" });
      });
    }
    const yt = yp + 48, lift = side ? 46 : 42;
    if (st.tree && tree) {
      // Leaf columns are as wide as their words, so the whole tree fits a phone.
      const kids = tree.map((x) => tree.filter((z) => z.up === x.id)), roots = tree.filter((x) => x.up < 0), word = (x) => x.op + x.text, need = (x) => word(x).length * 8 + 3.4;
      const leaves = tree.filter((x) => !kids[x.id].length), sum = leaves.reduce((a, x) => a + need(x), 0), k = Math.min(side ? 2.6 : 1.7, (W - 4) / sum), pos = {};
      let lx = (W - sum * k) / 2;
      const place = (x) => { if (kids[x.id].length) { kids[x.id].forEach(place); const ks = kids[x.id]; pos[x.id] = (pos[ks[0].id] + pos[ks.at(-1).id]) / 2; } else { pos[x.id] = lx + need(x) * k / 2; lx += need(x) * k; } };
      roots.forEach(place);
      const rootX = (pos[roots[0].id] + pos[roots.at(-1).id]) / 2, Y = (i) => yt + 10 + i * lift, on = new Set();
      for (let q = st.at; q !== undefined && q >= 0; q = tree[q].up) on.add(q);
      g.box("root", rootX, Y(0), 14, 14, { r: 7, c: st.at !== undefined ? "g0" : "soft", fill: "solid" });
      for (const x of tree) {
        const seen = st.seen.includes(x.id), now = x.id === st.at, line = on.has(x.id), ok = x.hit && seen, px_ = x.up < 0 ? rootX : pos[x.up], py = x.up < 0 ? Y(0) + 7 : Y(tree[x.up].i) + 12, w = kids[x.id].length ? word(x).length * 9 + 14 : Math.min(need(x) * k - 1.6, word(x).length * 9 + 14);
        g.line("te" + x.id, px_, py, pos[x.id], Y(x.i) - 12, { c: line ? "g0" : "line", w: line ? 4 : 1.5, dash: x.cut, dim: !seen && !st.done });
        g.box("tn" + x.id, pos[x.id], Y(x.i), w, 24, { t: word(x), size: k > 1.3 ? 15 : 13, r: 4, c: ok ? "g2" : x.cut && seen || now ? "red" : line ? "g0" : "soft", fill: ok ? "solid" : now || line ? "tint" : "pane", on: now || line, dash: x.cut, dim: !seen && .4, bold: ok || now });
      }
    }
    const yl = yt + 10 + Math.min(n, 4) * lift + 34;
    g.text("floor", 0, yl + 14, "");
    if (st.got?.length) {
      const list = st.got.slice(0, side ? 6 : 5), lw = Math.min(130, (W - 80) / list.length), lx = W / 2 + 34 - lw * list.length / 2;
      g.text("gl", lx - 6, yl, ["tìm được:", "found:"], { size: 14, a: "end", c: "g2", bold: true });
      list.forEach((e, q) => g.box("f" + e, lx + (q + .5) * lw, yl, lw - 8, 28, { t: nice(e), size: Math.min(17, (lw - 14) / e.length * 1.7), c: "g2", fill: "tint", on: true }));
    } else if (st.tree) g.text("gl", W / 2, yl, ["cây các lựa chọn, chưa tìm được cách nào", "the tree of choices, nothing found yet"].map((x, q) => st.done ? ["không có cách nào", "nothing found"][q] : x), { size: 14 });
  },
};
