const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 224, Basic Calculator. A reader walks along the expression; every open bracket puts the running result and its sign aside and starts a new level, and every close bracket folds that level back. Viewers play, pause, step or scrub, switch language, change speed and try random expressions. It reads like a stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["12-(3+2-(4-1))+5"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(1+(4+5+2)-3)+(6+8)"] },
    unary: { name: ["Dấu trừ đứng đầu", "A leading minus"], input: ["-(2 + 3) - (-4)"] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const make = (d) => { let s = Math.random() < .15 ? "-" : ""; const n = d ? 2 : R(2, 3); for (let i = 0; i < n; i++) s += (i ? "+-"[R(0, 1)] : "") + (d < 2 && Math.random() < (d ? .3 : .45) ? `(${make(d + 1)})` : String(R(0, 9) ? R(0, 9) : R(10, 20))); return s; };
    let s;
    do s = make(0); while (s.length > 16 || !s.includes("("));
    return [s];
  },
  code: [
    "result, sign, num, stack = 0, 1, 0, []",
    "for ch in s:",
    "    if ch.isdigit():",
    "        num = num * 10 + int(ch)",
    '    elif ch in "+-":',
    "        result += sign * num; num = 0",
    '        sign = 1 if ch == "+" else -1',
    '    elif ch == "(":',
    "        stack.append(result); stack.append(sign)",
    "        result, sign = 0, 1",
    '    elif ch == ")":',
    "        result += sign * num; num = 0",
    "        result = result * stack.pop() + stack.pop()",
    "return result + sign * num",
  ],

  record([s]) {
    const steps = [], M = (x) => x < 0 ? "−" + -x : String(x), S = (x) => x < 0 ? "−" : "+", In = (x) => x < 0 ? `(${M(x)})` : M(x), n = s.length;
    // Tokens [from, to, text], the level of every character, and the sign each number really has.
    const tokens = [];
    for (let i = 0; i < n; i++) { if (s[i] === " ") continue; if (/\d/.test(s[i])) { let j = i; while (/\d/.test(s[j + 1] || "")) j++; tokens.push([i, j, s.slice(i, j + 1)]); i = j; } else tokens.push([i, i, s[i]]); }
    const level = [], real = [];
    let depth = 0, most = 0, flip = [1], sg = 1, flat = 0, flatSign = 1;
    for (let i = 0; i < n; i++) { if (s[i] === "(") depth++; level[i] = depth; most = Math.max(most, depth); if (s[i] === ")") depth--; }
    for (const [a, b, w] of tokens) {
      if (/\d/.test(w)) { real.push([a, b, flip.at(-1) * sg, Number(w)]); flat += flatSign * Number(w); }
      else if (w === "(") { flip.push(flip.at(-1) * sg); sg = 1; } else if (w === ")") { flip.pop(); sg = 1; } else { sg = w === "+" ? 1 : -1; flatSign = sg; }
    }
    const answer = real.reduce((t, x) => t + x[2] * x[3], 0), pairs = tokens.filter((x) => x[2] === "(").length, sum = real.map(([, , g, v], i) => (i ? ` ${S(g)} ` : g < 0 ? "−" : "") + v).join("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Tính một biểu thức", "Work out an expression"], ["Chỉ có số, dấu cộng, dấu trừ, dấu ngoặc và khoảng trắng. Phải tự tính, <b>không được dùng eval</b>.", "There are only numbers, plus, minus, brackets and spaces. We must compute it ourselves, <b>without eval</b>."], {});
    push(0, [`Kết quả ở đây là ${M(answer)}`, `The result here is ${M(answer)}`], pairs ? ["Màu của mỗi ký tự cho biết nó nằm <b>sâu mấy lớp ngoặc</b>. Lớp trong phải tính xong trước.", "The colour of each character shows <b>how many brackets deep</b> it is. The inside must be finished first."] : ["Không có ngoặc nên cứ cộng trừ từ trái sang phải.", "There are no brackets, so just add and subtract from left to right."], { levels: true });
    push(1, ["Cách dễ nghĩ: cứ tính từ trái sang", "The obvious way: just go left to right"], flat !== answer ? [`Bỏ ngoặc đi rồi cộng trừ lần lượt thì ra <b>${M(flat)}</b>, đúng phải là ${M(answer)}. Dấu trừ trước ngoặc <b>đổi dấu cả cụm</b> bên trong.`, `Dropping the brackets and adding in order gives <b>${M(flat)}</b>, but the right answer is ${M(answer)}. A minus before a bracket <b>flips everything</b> inside.`] : [`Ở đây bỏ ngoặc đi vẫn ra ${M(flat)}, nhưng chỉ là may. Ví dụ 1−(2+3) là −4, bỏ ngoặc lại thành <b>2</b>.`, `Here dropping the brackets still gives ${M(flat)}, but that is luck. For example 1−(2+3) is −4, yet without brackets it becomes <b>2</b>.`], { strike: true });
    push(1, ["Tính ngoặc trong cùng rồi viết lại?", "Solve the innermost, then rewrite?"], pairs ? [`Được, nhưng mỗi cặp ngoặc phải tìm và viết lại chuỗi một lần, ở đây là ${pairs} lần. Chuỗi 300.000 ký tự với ngoặc lồng nhau thì tốn <b>hàng tỷ</b> thao tác.`, `That works, but each pair needs another search and rewrite, ${pairs} here. For 300,000 characters of nested brackets that means <b>billions</b> of operations.`] : ["Được, nhưng mỗi cặp ngoặc phải tìm và viết lại chuỗi một lần. Chuỗi 300.000 ký tự với ngoặc lồng nhau thì tốn <b>hàng tỷ</b> thao tác.", "That works, but each pair of brackets needs another search and rewrite. For 300,000 characters of nested brackets that means <b>billions</b> of operations."], { levels: true });
    push(2, ["Thật ra chỉ là một tổng có dấu", "It is only a sum with signs"], [`Phá hết ngoặc thì được ${sum}. Mỗi số chỉ cần biết <b>dấu thật</b> của nó. Dấu này phụ thuộc vào các ngoặc bao quanh.`, `With all brackets opened we get ${sum}. Each number only needs its <b>true sign</b>, and that depends on the brackets around it.`], { signs: true });

    let result = 0, sign = 1, num = 0, wait = false;
    const stack = [];
    const rows = (extra) => [...stack.map(([r, g]) => ({ r, g })), { r: result, g: sign, num: wait ? num : null, ...extra }];
    push(2, ["Ba con số cho mỗi lớp", "Three values for each level"], ["<b>result</b>: tổng tới lúc này. <b>sign</b>: dấu của thứ sắp tới. <b>num</b>: số đang đọc. Gặp ngoặc mở thì cất tạm rồi mở lớp mới.", "<b>result</b>: the total so far. <b>sign</b>: the sign of what comes next. <b>num</b>: the number being read. An open bracket puts them aside and starts a new level."], { levels: true, rows: rows(), at: [-1, -1], lines: [0] });
    for (const [a, b, w] of tokens) {
      const at = [a, b], view = (extra) => ({ levels: true, at, ...extra }), D = stack.length;
      if (/\d/.test(w)) {
        num = Number(w); wait = true;
        push(2, [`Đọc số ${w}`, `Read the number ${w}`], w.length > 1 ? [`Ghép từng chữ số: num = num × 10 + chữ số, được <b>${w}</b>. Chưa cộng vội, đợi tới dấu tiếp theo.`, `Build it digit by digit: num = num × 10 + digit, giving <b>${w}</b>. Do not add it yet; wait for the next symbol.`] : [`Giữ <b>${w}</b> trong num. Chưa cộng vội, vì có thể còn chữ số phía sau.`, `Keep <b>${w}</b> in num. Do not add it yet, as more digits could follow.`], view({ rows: rows({ hot: "n" }), lines: [1, 2, 3] }));
      } else if (w === "+" || w === "-") {
        const was = result, old = sign, add = sign * num, had = wait;
        result += add; num = 0; wait = false; sign = w === "+" ? 1 : -1;
        push(2, w === "+" ? ["Dấu cộng", "A plus"] : ["Dấu trừ", "A minus"], had ? [`Số trước đã đọc xong: ${M(was)} ${S(old)} ${Math.abs(add)} = <b>${M(result)}</b>. Số hoặc ngoặc tiếp theo mang dấu <b>${S(sign)}</b>.`, `The number before is complete: ${M(was)} ${S(old)} ${Math.abs(add)} = <b>${M(result)}</b>. The next number or bracket gets the sign <b>${S(sign)}</b>.`] : [`Không có số nào đang chờ, nên result vẫn là ${M(result)}. Thứ tiếp theo mang dấu <b>${S(sign)}</b>.`, `No number is waiting, so result stays ${M(result)}. What comes next gets the sign <b>${S(sign)}</b>.`], view({ rows: rows({ hot: had ? "rg" : "g" }), lines: [1, 4, 5, 6] }));
      } else if (w === "(") {
        const r = result, g = sign;
        stack.push([r, g]); result = 0; sign = 1;
        push(2, ["Mở ngoặc: cất lớp ngoài", "Open bracket: set the outer level aside"], [`Cất result = ${M(r)} và dấu <b>${S(g)}</b> vào ngăn xếp. Bắt đầu lớp ${D + 2} từ 0, như một biểu thức mới.`, `Put result = ${M(r)} and the sign <b>${S(g)}</b> on the stack. Level ${D + 2} starts from 0, like a fresh expression.`], view({ rows: rows({ fresh: true }), lines: [1, 7, 8, 9] }));
      } else {
        const was = result, old = sign, add = sign * num;
        if (wait) result += add;
        const had = wait;
        num = 0; wait = false;
        push(2, [`Đóng ngoặc: lớp ${D + 1} được ${M(result)}`, `Close bracket: level ${D + 1} makes ${M(result)}`], had ? [`Cộng nốt số đang chờ: ${M(was)} ${S(old)} ${Math.abs(add)} = <b>${M(result)}</b>. Lớp này đã xong.`, `Add the waiting number: ${M(was)} ${S(old)} ${Math.abs(add)} = <b>${M(result)}</b>. This level is finished.`] : [`Không còn số nào chờ, tổng của lớp này là <b>${M(result)}</b>.`, `No number is waiting, so this level makes <b>${M(result)}</b>.`], view({ rows: rows({ hot: "r" }), lines: [1, 10, 11] }));
        const [r, g] = stack.pop(), inner = result;
        result = inner * g + r || 0;
        push(2, [`Gộp vào lớp ${D}`, `Fold it into level ${D}`], [`Lấy ra dấu ${S(g)} và ${M(r)} đã cất: ${M(r)} ${S(g)} ${In(inner)} = <b>${M(result)}</b>. Cả cụm ngoặc giờ chỉ là một con số.`, `Take back the sign ${S(g)} and the ${M(r)}: ${M(r)} ${S(g)} ${In(inner)} = <b>${M(result)}</b>. The whole bracket is now a single number.`], view({ rows: rows({ hot: "r", idle: true }), lines: [12] }));
        // As in the code, sign keeps its inner value until the next symbol; with num = 0 it has no effect, so it is drawn faint.
      }
    }
    const was = result, old = sign, add = sign * num, had = wait;
    result = result + add || 0; num = 0; wait = false;
    if (result !== answer) throw new Error("the stack run and the signed sum disagree");
    push(2, ["Hết chuỗi", "End of the expression"], had ? [`Còn một số đang chờ trong num, cộng nốt: ${M(was)} ${S(old)} ${Math.abs(add)} = <b>${M(result)}</b>.`, `One number is still waiting in num, so add it: ${M(was)} ${S(old)} ${Math.abs(add)} = <b>${M(result)}</b>.`] : [`Không còn số nào chờ. Kết quả là <b>${M(result)}</b>.`, `No number is waiting. The result is <b>${M(result)}</b>.`], { levels: true, at: [n, n], rows: rows({ hot: "r" }), lines: [13] });
    const look = { signs: true, total: answer };
    push(3, [`Kết quả: ${M(answer)}`, `Result: ${M(answer)}`], [`Đúng bằng tổng có dấu lúc đầu: ${sum} = <b>${M(answer)}</b>.`, `It equals the signed sum from the start: ${sum} = <b>${M(answer)}</b>.`], { ...look, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự được đọc một lần: thời gian <b>O(n)</b>. Ngăn xếp cao nhất bằng độ sâu của ngoặc: bộ nhớ tối đa <b>O(n)</b>.", "Each character is read once: <b>O(n)</b> time. The stack is as tall as the brackets are deep: at most <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp cấu trúc lồng nhau: vào trong thì <b>cất việc đang làm</b>, ra ngoài thì <b>lấy lại và gộp</b>. Đó là việc của ngăn xếp.", "With nested structures: going in, <b>set your work aside</b>; coming out, <b>take it back and combine</b>. That is what a stack is for."], look);
    return { s, n, level, real, most, answer, steps, M };
  },

  draw(st, g, { s, n, level, real, most, M }) {
    const { W } = g, side = W >= 700, c = Math.min(side ? 50 : 34, (W - 6) / (n + .6)), x0 = (W - c * n) / 2, X = (i) => x0 + (i + .5) * c, y = 32 + c / 2, f = Math.max(14, Math.min(24, c * .62)), tone = ["g0", "g1", "g3", "g4"], hue = (d) => tone[d % 4];
    const at = st.at || [-1, -1], num = (i) => real.find(([a, b]) => i >= a && i <= b);
    if (at[0] >= 0 && at[0] < n) g.box("read", (X(at[0]) + X(at[1])) / 2, y, X(at[1]) - X(at[0]) + c + 2, c + 10, { c: "red", fill: "none", on: true, layer: 2 });
    [...s].forEach((ch, i) => {
      if (ch === " ") return;
      const gone = st.strike && "()".includes(ch), past = st.rows && i < at[0], sg = st.signs && num(i);
      const color = gone ? "red" : sg ? sg[2] < 0 ? "g1" : "g2" : st.levels ? hue(level[i]) : "line";
      g.box("c" + i, X(i), y, c - 2, c - 2, { t: ch === "-" ? "−" : ch, size: f, r: 4, c: color, fill: gone || sg || st.levels ? "tint" : "pane", on: gone, dash: gone, dim: past ? .45 : st.signs && !sg && .35, bold: true });
    });
    g.text("eq", W / 2, 10, st.levels && most ? ["mỗi màu là một lớp ngoặc", "each colour is one bracket level"] : ["biểu thức", "the expression"], { size: 14 });
    const y2 = y + c / 2 + 46;
    if (st.signs) {
      const m = real.length, pw = Math.min(84, (W - 6) / m), l = (W - pw * m) / 2;
      real.forEach(([a, b, sg, v], q) => {
        const px = l + (q + .5) * pw, mx = (X(a) + X(b)) / 2;
        g.line("sl" + q, mx, y + c / 2 + 2, px, y2 - 19, { c: sg < 0 ? "g1" : "g2", w: 2 });
        g.box("sv" + q, px, y2, pw - 6, 36, { t: (sg < 0 ? "−" : "+") + v, size: Math.min(19, (pw - 8) / (String(v).length + 1) * 1.6), c: sg < 0 ? "g1" : "g2", fill: "tint", on: true, bold: true, from: [mx, y] });
      });
      if (st.total !== undefined) g.box("tot", W / 2, y2 + 58, Math.max(110, M(st.total).length * 14 + 50), 40, { t: "= " + M(st.total), size: 22, c: "g2", fill: "solid" });
      else g.text("say", W / 2, y2 + 38, ["dấu thật của mỗi số", "the true sign of each number"], { size: 14 });
    }
    // One row per level; the last row is the level being worked on.
    const wide = Math.min(W, 560), l = (W - wide) / 2, lw = side ? 110 : 74, gap = 8, rest = wide - lw, cw = [rest * .42, rest * .22, rest * .36], cx = [0, 1, 2].map((q) => l + lw + cw.slice(0, q).reduce((a, b) => a + b, 0) + cw[q] / 2), rh = 46, ry = (d) => y + c / 2 + 62 + d * (rh + 8);
    g.text("floor", 0, Math.max(ry(most) + rh / 2, y2 + 78), "");
    if (!st.rows) return;
    ["result", "sign", "num"].forEach((w, q) => g.text("hd" + q, cx[q], ry(0) - rh / 2 - 13, w, { size: 15, bold: true, c: "ink" }));
    st.rows.forEach((r, d) => {
      const top = d === st.rows.length - 1, h = (k) => top && r.hot?.includes(k), color = hue(d), from = [cx[0], ry(Math.max(0, d - 1))];
      g.box("bk" + d, l + wide / 2, ry(d), wide - 2, rh, { c: color, fill: top ? "tint" : "none", edge: top ? 2 : 1, dash: !top, layer: 0 });
      g.text("ln" + d, l + 12, ry(d) - (top ? 0 : 9), [`lớp ${d + 1}`, `level ${d + 1}`], { a: "start", size: 15, bold: true, c: color });
      if (!top) g.text("kp" + d, l + 12, ry(d) + 10, ["đang cất", "set aside"], { a: "start", size: 13 });
      const t = M(r.r);
      g.box("r" + d, cx[0], ry(d), cw[0] - gap, rh - 12, { t, size: Math.min(20, (cw[0] - 12) / t.length * 1.6), c: h("r") ? "red" : color, on: h("r"), bold: h("r"), dim: !top && .75 });
      g.box("g" + d, cx[1], ry(d), cw[1] - gap, rh - 12, { t: r.g < 0 ? "−" : "+", size: 22, c: h("g") ? "red" : color, on: h("g"), bold: true, dim: top ? r.idle && .35 : .75 });
      if (top) { const v = r.num === null || r.num === undefined ? "" : String(r.num); g.box("n" + d, cx[2], ry(d), cw[2] - gap, rh - 12, { t: v || ["trống", "empty"], size: v ? Math.min(20, (cw[2] - 12) / v.length * 1.6) : 14, ink: v ? "ink" : "soft", c: h("n") ? "red" : color, on: h("n"), dash: !v }); }
    });
  },
};
