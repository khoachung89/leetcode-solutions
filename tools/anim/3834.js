const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3834, Merge Adjacent Equal Elements. Everything left of the last merge is already clean, so keep it on a stack. A new number equal to the top merges, and the doubled value may merge again. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 4, 2, 1, 1, 3, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 1, 2]] },
    ex1: { name: ["Không gộp được gì", "Nothing to merge"], input: [[3, 7, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => [1, 1, 2, 2, 4, 3][r(0, 5)])];
  },
  code: [
    ["ngăn = rỗng            (không bao giờ có hai số kề bằng nhau)", "stack = empty            (never holds two equal neighbours)"],
    ["với mỗi x:", "for each x:"],
    ["    đặt x lên đỉnh", "    push x"],
    ["    khi hai số trên cùng bằng nhau:", "    while the top two are equal:"],
    ["        bỏ một số,  nhân đôi số còn lại", "        pop one,  double the other"],
    ["return ngăn", "return stack"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = [], log = []; A.forEach((x, i) => { s.push(x); if (i < 10) log.push({ i, x, s: s.slice(-12), eq: s.length > 1 && s.at(-1) === s.at(-2), top: s.at(-2) }); while (s.length > 1 && s.at(-1) === s.at(-2)) { const v = s.pop(); s[s.length - 1] *= 2; if (i < 10) log.push({ i, m: v, s: s.slice(-12), eq: s.length > 1 && s.at(-1) === s.at(-2) }); } }); const answer = s, merges = A.length - s.length, res = s.slice(0, 9).map(num).join("; "), resE = s.slice(0, 9).map(numE).join("; ");
    push(0, ["Hai số kề bằng nhau thì gộp", "Equal neighbours merge"], ["Luôn chọn cặp <b>bên trái nhất</b>, thay bằng tổng của chúng. Lặp tới khi hết cặp.", "Always take the <b>leftmost</b> pair and replace it by its sum. Repeat until none is left."], { i: -1 });
    push(0, [`Kết quả còn ${s.length} số`, `${s.length} number${es(s.length)} remain${s.length === 1 ? "s" : ""}`], [`<b>${res}</b>, sau ${merges} lần gộp.`, `<b>${resE}</b>, after ${merges} merge${es(merges)}.`], { i: -1 });
    push(1, ["Mỗi lần lại quét từ đầu?", "Scan from the start each time?"], ["Có thể tới n lần gộp, mỗi lần quét cả mảng: <b>O(n²)</b>.", "There can be n merges, each scanning the whole array: <b>O(n²)</b>."], { i: -1 });
    push(1, ["Cặp mới xuất hiện ở đâu?", "Where can a new pair appear?"], ["Chỉ <b>ngay cạnh số vừa gộp</b>. Bên trái nó đã sạch, vì cặp nào ở đó cũng đã được gộp trước.", "Only <b>right next to the merged number</b>. Its left side is clean, since pairs there were merged first."], { i: -1 });
    push(2, ["Giữ phần đã sạch trong ngăn xếp", "Keep the clean part on a stack"], ["Lần lượt đặt từng số lên đỉnh, rồi <b>gộp khi hai số trên cùng bằng nhau</b>.", "Push the numbers one by one and <b>merge while the top two are equal</b>."], { i: -1, s: [], lines: [0] });
    log.slice(0, 16).forEach((l) => push(2, l.m ? [`${num(l.m)} + ${num(l.m)} = ${num(2 * l.m)}`, `${numE(l.m)} + ${numE(l.m)} = ${numE(2 * l.m)}`] : [`Đặt ${num(l.x)} lên đỉnh`, `Push ${numE(l.x)}`], l.m ? (l.eq ? [`Số mới lại <b>bằng số bên dưới</b>: gộp tiếp.`, "The new number again <b>equals the one below</b>: merge on."] : ["Không còn bằng nhau, ngăn lại <b>sạch</b>.", "No longer equal: the stack is <b>clean</b> again."]) : l.eq ? [`Bằng số ngay dưới nó: <b>phải gộp</b>.`, "It equals the number just below: <b>merge</b>."] : l.top == null ? ["Ngăn đang trống, <b>không so với ai</b>.", "The stack was empty: <b>nothing to compare</b>."] : [`Khác ${num(l.top)} ở dưới, <b>để yên</b>.`, `It differs from ${numE(l.top)} below: <b>leave it</b>.`], { i: l.i, s: l.s, mg: !!l.m, eq: l.eq, lines: l.m ? [3, 4] : l.eq ? [2, 3] : [1, 2] }));
    end([`Kết quả: <b>${res}</b>.`, `Result: <b>${resE}</b>.`], ["Mỗi lần gộp bớt một số, nên tổng cộng <b>không quá 2n bước</b>.", "Each merge removes a number, so <b>at most 2n steps</b> in all."], ["Thay đổi chỉ ảnh hưởng <b>phần tử cuối cùng</b> của phần đã xử lý? Đó là ngăn xếp.", "A change affects only <b>the last item</b> of the processed part? That is a stack."], { i: A.length, s: s.slice(-12), lines: [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A, (v, i) => (i === st.i ? "g3!" : i < st.i ? "-" : ""), { max: 44, h: 36, idx: false });
    if (st.s) { note("sn", ["ngăn xếp (đỉnh ở bên phải)", "the stack (top on the right)"], { size: 13 }); const L = st.s.length; if (L) cells("s", st.s, (v, i) => (st.done ? "g2!" : st.eq && i >= L - 2 ? "g1!" : i === L - 1 ? "g2!" : "g0"), { max: 52, h: 44, idx: false }); else chips("e", [["trống", "empty"]], () => "-"); }
    if (st.done) ans([`còn ${answer.length} số`, `${answer.length} number${answer.length === 1 ? "" : "s"} left`]);
    g.text("floor", 0, y, "");
  },
};
