const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1541, Minimum Insertions to Balance a Parentheses String. Read the brackets from the left. Every closing bracket must come as a pair: add the missing half right there, add an opening one when none is waiting, and pay two for each one left open. Viewers play, pause, step or scrub, switch language, change speed and try random strings of brackets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["())))(()"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(()))"] },
    ex1: { name: ["Đã cân sẵn", "Already balanced"], input: ["())"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => (r(0, 1) ? "(" : ")")).join("")];
  },
  code: [
    ["chờ = 0,     chèn = 0", "waiting = 0,     added = 0"],
    ["đi từ trái sang:", "going left to right:"],
    ["    gặp \"(\":     chờ + 1", "    at \"(\":     waiting + 1"],
    ["    gặp \")\":     lấy luôn dấu \")\" kế bên;   không có thì chèn + 1", "    at \")\":     take the next \")\" too;   if there is none, added + 1"],
    ["        chờ > 0:     chờ − 1", "        waiting > 0:     waiting − 1"],
    ["        ngược lại:     chèn + 1          (thiếu dấu \"(\")", "        otherwise:     added + 1          (a \"(\" is missing)"],
    ["trả về chèn + 2 × chờ", "return added + 2 × waiting"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm0 = n <= 12, E = [], T = []; let open = 0, add = 0, i = 0; const stk = [];
    const o = (c, ins, k) => { E.push({ c, ins, k, d: 99 }); return E.length - 1; };
    while (i < n) { const k = T.length + 1; if (s[i] === "(") { open++; if (sm0) stk.push(o("(", 0, k)); T.push({ t: 0, open, add }); i++; } else { const two = s[i + 1] === ")", has = open > 0; if (!two) add++; if (has) open--; else add++; if (sm0) { let q; if (has) q = stk.pop(); else q = o("(", 1, k); E[q].d = k; E[o(")", 0, k)].d = k; E[o(")", two ? 0 : 1, k)].d = k; } T.push({ t: 1, two, has, open, add }); i += two ? 2 : 1; } }
    const left = open, answer = add + 2 * open, K = T.length + 1; if (sm0) for (let q = 0; q < 2 * left; q++) { const z = o(")", 1, K); E[z].d = K; } if (sm0) stk.forEach((q) => { E[q].d = K; });
    const sm = sm0 && E.length <= 14, a = s.split("(").length - 1, b = n - a, naive = Math.abs(2 * a - b);
    push(0, ["Mỗi dấu mở cần hai dấu đóng", "Each open bracket needs two closing ones"], ["Mỗi <b>(</b> phải được đóng bằng <b>hai dấu ) đứng liền nhau</b>. Chèn ít nhất bao nhiêu dấu để chuỗi cân?", "Every <b>(</b> must be closed by <b>two ) side by side</b>. What is the fewest brackets to insert to balance the string?"], { k: 0 });
    push(0, answer ? [`Chèn ít nhất ${num(answer)} dấu`, `Insert at least ${numE(answer)}`] : ["Không phải chèn gì", "Nothing to insert"], answer ? ["Các dấu viền đứt là dấu chèn thêm.", "The dashed ones are the insertions."] : ["Mỗi dấu mở đã có đủ một cặp đóng.", "Every open bracket already has its closing pair."], { k: K });
    push(1, ["Chỉ so số lượng hai loại dấu?", "Just compare the two counts?"], naive !== answer ? [`Có ${num(a)} dấu ( và ${num(b)} dấu ), lệch ${num(naive)}. Nhưng cần tới ${num(answer)}: <b>thứ tự</b> các dấu cũng quan trọng.`, `There are ${numE(a)} ( and ${numE(b)} ), off by ${numE(naive)}. Yet ${numE(answer)} are needed: the <b>order</b> matters too.`] : [`Ở đây đếm số lượng ra ${num(naive)}, đúng. Nhưng với <b>))(</b> thì số lượng khớp mà vẫn phải chèn 3 dấu.`, `Here comparing counts gives ${numE(naive)}, which is right. But in <b>))(</b> the counts match and 3 are still needed.`], { k: 0 });
    push(2, ["Sửa ngay khi thấy thiếu", "Fix each gap as it shows"], ["Đếm số dấu ( <b>đang chờ</b>. Mỗi khi gặp ), lấy <b>cả cặp</b>. Thiếu gì chèn nấy.", "Count the ( still <b>waiting</b>. At each ), take the <b>whole pair</b>. Insert whatever is missing."], { k: 0, open: 0, add: 0, lines: [0] });
    if (sm) T.forEach((t, q) => { const f = { k: q + 1, open: t.open, add: t.add }; if (!t.t) push(2, ["Gặp (: thêm một dấu chờ", "A (: one more waiting"], [`Đang có ${t.open} dấu ( chờ được đóng.`, `${t.open} ( now wait${t.open === 1 ? "s" : ""} to be closed.`], { ...f, lines: [1, 2] }); else push(2, t.two && t.has ? ["Cặp )) đóng một dấu (", "The pair )) closes one ("] : t.two ? ["Cặp )) mà không có ( nào chờ", "A pair )) with no ( waiting"] : t.has ? ["Dấu ) đứng một mình", "A lone )"] : ["Dấu ) một mình, cũng không có (", "A lone ), and no ( either"], t.two && t.has ? ["Không phải chèn gì.", "Nothing to insert."] : t.two ? ["Chèn một dấu <b>(</b> ở phía trước.", "Insert one <b>(</b> in front."] : t.has ? ["Chèn thêm một dấu <b>)</b> cho đủ cặp, rồi đóng một dấu ( đang chờ.", "Insert one <b>)</b> to complete the pair, then close a waiting (."] : ["Phải chèn cả <b>(</b> lẫn <b>)</b>.", "Insert both a <b>(</b> and a <b>)</b>."], { ...f, lines: t.has ? [1, 3, 4] : [1, 3, 5] }); }); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Mỗi dấu chỉ xem một lần.", "Each bracket is looked at once."], { k: 0, lines: [1, 2, 3, 4, 5] });
    push(2, left ? [`Còn ${num(left)} dấu ( chưa đóng`, `${numE(left)} ( still open`] : ["Hết chuỗi, không còn dấu ( nào chờ", "The end, and no ( is waiting"], left ? [`Mỗi dấu cần hai dấu ): chèn thêm ${num(2 * left)}.`, `Each needs two ): insert ${numE(2 * left)} more.`] : ["Không phải chèn thêm.", "Nothing more to insert."], { k: K, open: 0, add: answer, lines: [6] });
    end([`Chèn ít nhất <b>${num(answer)}</b> dấu.`, `At least <b>${numE(answer)}</b> insertion${es(answer)}.`], ["Đi một lượt, chỉ nhớ hai con số: <b>O(n)</b>.", "One pass with only two counters: <b>O(n)</b>."], ["Ngoặc chỉ có một loại thì không cần ngăn xếp: <b>một biến đếm</b> số dấu đang chờ là đủ.", "With a single kind of bracket no stack is needed: <b>one counter</b> of those waiting is enough."], { k: K, lines: [6] });
    return { answer, steps, E: sm ? E : [], s: sm ? s : "", sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { E, s, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const cur = E.map((e, i) => ({ ...e, i })).filter((e) => !e.ins || e.k <= st.k), u = Math.min(40, (W - 16) / Math.max(cur.length, 1)), x0 = W / 2 - (cur.length * u) / 2, y0 = y + 26; cur.forEach((e, p) => { const now = st.k && e.k === st.k, seen = e.k <= st.k, done = e.d <= st.k; g.box("e" + e.i, x0 + (p + 0.5) * u, y0, u - 4, 40, { t: e.c, size: 19, bold: true, r: 7, c: e.ins ? "g2" : done ? "g0" : seen ? "g1" : "line", fill: seen ? "tint" : "pane", dash: !!e.ins, on: now && !st.done }); }); y = y0 + 32; if (st.open != null) chips("sc", [g.t(["đang chờ: ", "waiting: "]) + st.open, g.t(["đã chèn: ", "added: "]) + st.add], (v, i) => (i ? "g2" : "g1"), { size: 15.5, h: 32 }); }
    if (st.done) ans([`${out} dấu`, outE]);
    g.text("floor", 0, y, "");
  },
};
