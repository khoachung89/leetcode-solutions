const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1249, Minimum Remove to Make Valid Parentheses. A closing bracket with nothing open can never be saved, and an opening one still waiting at the end can never be closed. Remove exactly those; a stack of positions finds them. Viewers play, pause, step or scrub, switch language, change speed and try random letters and brackets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["a)b(c(d)e"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["lee(t(c)o)de)"] },
    ex1: { name: ["Xoá hết", "Everything goes"], input: ["))(("] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: r(1, 11) }, () => "()()ab"[r(0, 5)]).join("")];
  },
  code: [
    ["ngăn xếp rỗng          (vị trí các dấu ( đang chờ)", "empty stack          (positions of ( still waiting)"],
    ["với từng ký tự, từ trái sang phải:", "for each character, left to right:"],
    ["    ( :     đẩy vị trí vào ngăn xếp", "    ( :     push its position"],
    ["    ) :     ngăn xếp còn phần tử thì lấy ra 1          (ghép cặp)", "    ) :     stack not empty: pop one          (a pair)"],
    ["             ngăn xếp rỗng thì xoá dấu ) này", "             stack empty: remove this )"],
    ["hết chuỗi:     xoá mọi dấu ( còn trong ngăn xếp", "at the end:     remove every ( still on the stack"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sk = [], T = [], rm = [], pr = []; [...s].forEach((c, i) => { if (c === "(") { sk.push(i); T.push({ i, k: 0, sk: [...sk], pr: pr.length, rm: [...rm] }); } else if (c === ")") { if (sk.length) { const o = sk.pop(); pr.push([o, i]); T.push({ i, k: 1, o, sk: [...sk], pr: pr.length, rm: [...rm] }); } else { rm.push(i); T.push({ i, k: 2, sk: [], pr: pr.length, rm: [...rm] }); } } }); const all = [...rm, ...sk], answer = [...s].filter((_, i) => !all.includes(i)).join(""), op = [...s].filter((c) => c === "(").length, cl = [...s].filter((c) => c === ")").length, sm = n <= 14 && T.length <= 11, q = (x) => (x.length > 16 ? x.slice(0, 15) + "…" : x) || '""';
    push(0, ["Xoá ít dấu ngoặc nhất", "Remove as few brackets as possible"], ["Sau khi xoá, mọi dấu ngoặc còn lại phải <b>ghép cặp đúng</b>. Chữ cái giữ nguyên.", "What remains must be <b>properly paired</b>. Letters stay."], { i: -1 });
    push(0, [`Xoá ${num(all.length)} dấu`, `Remove ${numE(all.length)}`], [`Còn lại: <b>${q(answer)}</b>`, `What remains: <b>${q(answer)}</b>`], { i: -1, rm: all, pr: 99 });
    push(1, ["Chỉ đếm số dấu ( và ) ?", "Just count ( and ) ?"], op === cl && all.length ? [`Ở đây có ${op} dấu ( và ${cl} dấu ), bằng nhau mà vẫn sai. <b>Thứ tự</b> cũng quan trọng.`, `Here there are ${op} ( and ${cl} ), equal and yet wrong. The <b>order</b> matters too.`] : [`Có ${num(op)} dấu ( và ${num(cl)} dấu ). Số lượng chưa đủ: ")(" có số bằng nhau mà vẫn sai.`, `There are ${numE(op)} ( and ${numE(cl)} ). Counting is not enough: ")(" is equal and still wrong.`], { i: -1 });
    push(2, ["Dấu nào chắc chắn phải xoá?", "Which ones must go for sure?"], ["Dấu <b>)</b> mà trước nó không còn ( nào chờ. Và dấu <b>(</b> mà tới cuối chuỗi vẫn chưa ai đóng.", "A <b>)</b> with no ( waiting before it. And a <b>(</b> that nobody has closed by the end."], { i: -1, sk: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, [["Dấu ( : vào ngăn xếp", "( : onto the stack"], [`Dấu ) ghép với dấu ( ở vị trí ${t.o}`, `) pairs with the ( at position ${t.o}`], ["Dấu ) không có ai để ghép: xoá", ") has nothing to pair with: remove"]][t.k], [[`Chờ người đóng. Đang chờ: ${t.sk.length}.`, `Waiting to be closed. Waiting now: ${t.sk.length}.`], ["Luôn ghép với dấu ( <b>gần nhất</b> đang chờ, tức là đỉnh ngăn xếp.", "Always the <b>nearest</b> one waiting, the top of the stack."], ["Ngăn xếp đang rỗng. Không cách nào cứu được nó.", "The stack is empty. Nothing can save it."]][t.k], { i: t.i, sk: t.sk, pr: t.pr, rm: t.rm, lines: [1, t.k + 2] })); else push(2, ["Đọc một lượt từ trái sang", "One pass from the left"], [`Ghép được ${num(pr.length)} cặp.`, `${numE(pr.length)} pair${es(pr.length)} found.`], { i: -1, sk: [], lines: [1, 2, 3, 4] });
    push(2, sk.length ? [`Hết chuỗi, còn ${num(sk.length)} dấu ( chưa đóng: xoá`, `At the end ${numE(sk.length)} ( still open: remove`] : ["Hết chuỗi, không còn dấu ( nào chờ", "At the end no ( is waiting"], [`Tổng cộng xoá ${num(all.length)} dấu, dấu nào cũng <b>bị ép</b> phải xoá nên đây là ít nhất.`, `${numE(all.length)} removed in all, each one <b>forced</b>, so this is the minimum.`], { i: -1, sk: sk.length <= 8 ? sk : [], pr: 99, rm: all, lines: [5] });
    end([`<b>${q(answer)}</b>`, `<b>${q(answer)}</b>`], ["Mỗi dấu vào và ra ngăn xếp nhiều nhất một lần: <b>O(n)</b>.", "Each bracket is pushed and popped at most once: <b>O(n)</b>."], ["Tìm thứ <b>chắc chắn phải bỏ</b>. Nếu chỉ bỏ những thứ đó mà đã đúng thì đó là ít nhất.", "Find what is <b>forced to go</b>. If removing only that already works, it is the minimum."], { i: -1, rm: all, pr: 99 });
    return { answer, steps, s: sm ? s : "", pairs: sm ? pr : [], sm, tx: q(answer), answer };
  },

  draw(st, g, { s, pairs, sm, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); else { const n = Math.max(1, s.length), u = Math.min(40, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, mx = Math.max(0, ...pairs.map(([a, b]) => b - a)), hh = pairs.length ? Math.min(44, 14 + mx * 6) : 0, y0 = y + hh + 22, rm = st.rm || []; pairs.slice(0, st.pr || 0).forEach(([a, b], k) => g.line("a" + a, X(a), y0 - 18, X(b), y0 - 18, { c: st.i === b ? "g1" : "g2", w: st.i === b ? 3.5 : 2.2, bend: 12 + (b - a) * 5 })); [...s].forEach((c, i) => { const br = c !== "a" && (c === "(" || c === ")"), dn = rm.includes(i), wt = (st.sk || []).includes(i) && !dn, pd = pairs.slice(0, st.pr || 0).some((p) => p.includes(i)); g.box("c" + i, X(i), y0, u - 4, 32, { t: c, size: 17, bold: br, r: 6, c: dn ? "red" : !br ? "line" : pd ? "g2" : wt ? "g3" : "g0", fill: br ? "tint" : "pane", on: st.i === i, dash: dn }); if (dn) g.text("x" + i, X(i), y0 + 26, "✗", { size: 14, bold: true, c: "red" }); }); y = y0 + 38; if (st.sk) { g.text("sl", W / 2, y + 6, ["ngăn xếp: vị trí các dấu ( đang chờ", "stack: positions of ( waiting"], { size: 13, c: "soft" }); y += 20; chips("sk", st.sk.length ? st.sk.map(String) : [g.t(["rỗng", "empty"])], (v, i) => (!st.sk.length ? "line" : i === st.sk.length - 1 ? "g3!" : "g3"), { size: 14, h: 27 }); } }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
