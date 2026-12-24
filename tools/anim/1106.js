const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1106, Parsing A Boolean Expression. Characters go onto a stack, and every closing bracket pops its group and pushes back a single true or false. Viewers play, pause, step or scrub, switch language, change speed and try random expressions. It reads like a stack based expression parser visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["&(|(f,t),!(f))"] },
    lie: { name: ["Ra kết quả sai", "Comes out false"], input: ["|(&(t,f),f)"] },
    deep: { name: ["Đảo ba lần", "Flipped three times"], input: ["!(!(!(t)))"] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), make = (d) => { if (!d) return "tf"[R(2)]; const op = "&|!"[R(3)], k = op === "!" ? 1 : 2 + (R(3) ? 0 : 1), at = R(k); return op + "(" + Array.from({ length: k }, (_, i) => make(i === at ? d - 1 : R(3) ? 0 : d - 1)).join(",") + ")"; };
    for (;;) { const e = make(2); if (e.length <= 15) return [e]; }
  },
  code: [
    "stack = []",
    "for ch in expression:",
    "    if ch == ',': continue",
    "    if ch != ')': stack.append(ch); continue",
    ["    lấy các giá trị ra tới '(' , nhớ có t hay f không", "    pop values back to '(' , noting any t and any f"],
    ["    bỏ '(' rồi lấy toán tử op", "    drop '(' and pop the operator op"],
    ["    '!': t nếu có f", "    '!': t if there was an f"],
    ["    '&': t nếu không có f", "    '&': t if there was no f"],
    ["    '|': t nếu có t", "    '|': t if there was a t"],
    ["    stack.append(kết quả)", "    stack.append(result)"],
    "return stack[-1] == 't'",
  ],

  record([e]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, V = { t: ["đúng", "true"], f: ["sai", "false"] };
    let uid = 0, stack = [], from = 0; const groups = [], shot = () => stack.map((q) => ({ ...q })); let deepest = 1; const plan = [];
    for (let i = 0; i < e.length; i++) {
      if (e[i] === ",") continue;
      if (e[i] !== ")") { stack.push({ id: uid++, ch: e[i], at: i, level: 0 }); deepest = Math.max(deepest, stack.length); continue; }
      const before = shot(), added = e.slice(from, i).replace(/,/g, ""); from = i + 1; const vals = []; while (stack.at(-1).ch !== "(") vals.unshift(stack.pop()); stack.pop(); const op = stack.pop(), t = vals.filter((q) => q.ch === "t").length, f = vals.length - t, ch = (op.ch === "!" ? f > 0 : op.ch === "&" ? !f : t > 0) ? "t" : "f";
      const g = { l: op.at, r: i, ch, level: 1 + Math.max(...vals.map((q) => q.level)) }; groups.push(g); stack.push({ id: uid++, ch, at: op.at, level: g.level }); plan.push({ i, before, after: shot(), added, vals: vals.map((q) => q.ch), op: op.ch, t, f, ch, size: vals.length + 2, count: groups.length });
    }
    const answer = stack.at(-1).ch === "t", last = shot();
    let q = e; while (q.length > 1) q = q.replace(/([&|!])\(([tf,]+)\)/, (_, o, x) => (o === "!" ? x === "f" : o === "&" ? !x.includes("f") : x.includes("t")) ? "t" : "f"); if ((q === "t") !== answer) throw new Error("rewriting the text gives " + q);
    const all = { done: groups.length, at: e.length }, A = answer ? "t" : "f";

    push(0, ["Một biểu thức đúng sai", "A true or false expression"], [`<b>t</b> là đúng, <b>f</b> là sai. Toán tử đứng <b>trước ngoặc</b>, các phần cách nhau bằng dấu phẩy.`, `<b>t</b> is true and <b>f</b> is false. Each operator stands <b>before its brackets</b>, with commas between the parts.`], { done: 0 });
    push(0, ["Ba toán tử", "Three operators"], ["<b>&</b> đúng khi mọi phần đều đúng. <b>|</b> đúng khi có ít nhất một phần đúng. <b>!</b> đảo ngược một phần.".replace("&<", "&amp;<"), "<b>&amp;</b> is true when every part is true. <b>|</b> is true when at least one is. <b>!</b> flips its single part."], { done: 0, ops: true });
    push(1, ["Gặp toán tử là tính luôn?", "Evaluate as soon as we see an operator?"], groups.length ? [`Đọc tới <b>${e[0].replace("&", "&amp;")}</b> thì chưa biết các phần của nó, có phần còn là <b>cả một biểu thức</b> khác. Phải <b>đợi</b>.`, `At <b>${e[0].replace("&", "&amp;")}</b> its parts are still unknown, and a part may be <b>a whole expression</b>. It has to <b>wait</b>.`] : ["Toán tử đứng trước các phần của nó, nên lúc gặp nó <b>chưa có gì để tính</b>. Phải <b>đợi</b>.", "An operator comes before its parts, so when we meet it there is <b>nothing to compute yet</b>. It has to <b>wait</b>."], { done: 0, ops: true });
    push(2, ["Cất vào ngăn xếp, đợi dấu )", "Stack it and wait for )"], ["Dấu <b>)</b> báo một nhóm đã đủ, và nhóm đó <b>nằm trên cùng</b> ngăn xếp. Tính xong thì cất lại một chữ t hoặc f.", "A <b>)</b> says a group is complete, and that group is <b>on top of the stack</b>. Work it out and push back one t or f."], { done: 0, stack: [], lines: [0, 1] });
    const cap = 12, name = (x) => x.replace("&", "&amp;");
    plan.slice(0, cap).forEach((p) => {
      const list = p.vals.join(", ");
      push(2, p.added ? ["Cất tới khi gặp dấu )", "Stack up to the next )"] : ["Lại gặp dấu )", "Another )"], p.added ? [`Cất thêm <b>${name([...p.added].join(" "))}</b>, bỏ qua dấu phẩy. Nhóm vừa đủ là <b>${name(p.op)}</b> với ${list}.`, `Push <b>${name([...p.added].join(" "))}</b>, skipping commas. The finished group is <b>${name(p.op)}</b> with ${list}.`] : [`Không có gì để cất. Nhóm trên cùng giờ là <b>${name(p.op)}</b> với ${list}.`, `Nothing to push. The group on top is now <b>${name(p.op)}</b> with ${list}.`], { done: p.count - 1, stack: p.before, hot: p.size, at: p.i, lines: p.added ? [2, 3] : [1, 4] });
      const why = p.op === "!" ? [`Phần bên trong là ${p.vals[0]}, <b>đảo lại</b> thành ${p.ch}.`, `The part inside is ${p.vals[0]}, which <b>flips</b> to ${p.ch}.`] : p.op === "&" ? (p.f ? [`Có <b>${p.f} chữ f</b>, nên cả nhóm là f.`, `There ${p.f === 1 ? "is" : "are"} <b>${s(p.f, "f", "f's")}</b>, so the whole group is f.`] : ["<b>Không có f</b> nào, nên cả nhóm là t.", "There is <b>no f</b>, so the whole group is t."]) : p.t ? [`Có <b>${p.t} chữ t</b>, nên cả nhóm là t.`, `There ${p.t === 1 ? "is" : "are"} <b>${s(p.t, "t", "t's")}</b>, so the whole group is t.`] : ["<b>Không có t</b> nào, nên cả nhóm là f.", "There is <b>no t</b>, so the whole group is f."];
      push(2, [`${p.op}(${p.vals.join(",")}) = ${p.ch}`, `${p.op}(${p.vals.join(",")}) = ${p.ch}`], why, { done: p.count, now: p.count - 1, stack: p.after, fresh: true, at: p.i, lines: [5, { "!": 6, "&": 7, "|": 8 }[p.op], 9] });
    });
    if (plan.length > cap) push(2, ["Các nhóm còn lại", "The remaining groups"], [`${plan.length - cap} nhóm nữa làm <b>đúng như vậy</b>.`, `${s(plan.length - cap, "more group is", "more groups are")} handled <b>the same way</b>.`], { ...all, stack: last, lines: [1, 9] });
    if (!plan.length) push(2, ["Chỉ có một chữ", "Just one letter"], [`Cất <b>${e}</b> vào là xong.`, `Push <b>${e}</b> and we are done.`], { ...all, stack: last, lines: [3] });
    push(3, [`Kết quả: ${V[A][0]}`, `Result: ${V[A][1]}`], [`Ngăn xếp còn đúng một chữ <b>${A}</b>, nên biểu thức <b>${V[A][0]}</b>.`, `One letter is left on the stack, <b>${A}</b>, so the expression is <b>${V[A][1]}</b>.`], { ...all, stack: last, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự vào và ra ngăn xếp nhiều nhất một lần: thời gian và bộ nhớ đều <b>O(n)</b>.", "Each character enters and leaves the stack at most once: <b>O(n)</b> time and memory."], { ...all, stack: last });
    push(3, ["Điều nên nhớ", "What to remember"], ["Ngoặc lồng nhau thì dùng <b>ngăn xếp</b>: nhóm mở sau cùng luôn <b>đóng trước</b>, nên nó nằm sẵn trên đỉnh.", "Nested brackets call for a <b>stack</b>: the group opened last <b>closes first</b>, so it is always on top."], { ...all, stack: last });
    return { answer, steps, e, groups, deepest };
  },

  draw(st, g, { e, groups, deepest }) {
    const { W } = g, side = W > 640, cx = W / 2, n = e.length, w = Math.min(side ? 46 : 30, (W - 6) / n), X = (i) => cx + (i - (n - 1) / 2) * w, deep = Math.max(1, ...groups.map((q) => q.level)), tone = (ch) => ch === "t" ? "g2" : ch === "f" ? "red" : "&|!".includes(ch) ? "g3" : "soft", hot = st.hot;
    [...e].forEach((ch, i) => { const op = "&|!".includes(ch); g.box("e" + i, X(i), 26, w - 3, 38, { t: ch, size: Math.min(20, w * 0.7), bold: ch !== ",", c: tone(ch), fill: st.at === i || (st.ops && op) ? "tint" : "pane", on: st.at === i || (st.ops && op), dim: st.at !== undefined && i > st.at }); });
    groups.slice(0, st.done).forEach((q, k) => g.box("g" + k, (X(q.l) + X(q.r)) / 2, 34 + q.level * 32, (q.r - q.l + 1) * w - 5, 26, { t: q.ch, size: 16, bold: true, c: tone(q.ch), fill: "tint", on: st.now === k }));
    const y = 34 + deep * 32 + 78, u = Math.min(side ? 52 : 42, (W - 10) / Math.max(deepest, 4)), full = Math.max(deepest, 4), S = (i) => cx + (i - (full - 1) / 2) * u;
    g.text("floor", 0, y + 50, "");
    if (st.stack) {
      g.text("sl", cx, y - 38, ["Ngăn xếp, đỉnh ở bên phải", "Stack, top on the right"], { size: 14 });
      g.line("sb", S(0) - u / 2, y + 26, S(full - 1) + u / 2, y + 26, { c: "soft", w: 2 });
      st.stack.forEach((q, i) => { const h = hot && i >= st.stack.length - hot, top = st.fresh && i === st.stack.length - 1; g.box("s" + q.id, S(i), y, u - 5, 40, { t: q.ch, size: 20, bold: true, c: tone(q.ch), fill: h || top ? "tint" : "pane", on: h || top, from: [X(q.at), 26] }); });
      if (!st.stack.length) g.text("se", cx, y, ["(trống)", "(empty)"], { size: 15 });
    }
  },
};
