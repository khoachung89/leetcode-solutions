const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2833, Furthest Point From Origin. Only the final position matters, so walk the fixed moves first and send every blank the way that is already ahead: the answer is |L - R| plus the number of blanks. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 8 moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["_R__LL_"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["L_RL__R"] },
    ex1: { name: ["Không có chỗ trống", "No blanks"], input: ["LLRL"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => "LR__"[r(0, 3)]).join("")];
  },
  code: [
    "left = moves.count(\"L\")",
    "right = moves.count(\"R\")",
    "free = len(moves) - left - right",
    "return abs(left - right) + free",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, L = [...s].filter((c) => c === "L").length, R = [...s].filter((c) => c === "R").length, F = n - L - R, net = R - L, dir = net > 0 ? 1 : -1, answer = Math.abs(net) + F, toR = net + F, M = (v) => String(v).replace("-", "−");
    if (F <= 12) { let b = 0; for (let m = 0; m < 1 << F; m++) { let q = 0, p = 0; for (const c of s) p += c === "L" ? -1 : c === "R" ? 1 : (m >> q++) & 1 ? 1 : -1; b = Math.max(b, Math.abs(p)); } if (b !== answer) throw new Error("the formula differs from trying every choice"); }
    const D = dir < 0 ? ["trái", "left"] : ["phải", "right"], ways = 2 ** F;
    push(0, ["Đi xa điểm 0 nhất có thể", "Get as far from 0 as possible"], ["<b>L</b> là một bước sang trái, <b>R</b> là một bước sang phải, còn <b>_</b> thì được tự chọn. Đi hết chuỗi thì cách điểm 0 xa nhất là bao nhiêu?", "<b>L</b> is a step left, <b>R</b> a step right, and <b>_</b> is yours to choose. After all the moves, how far from 0 can you be?"], { pos: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer ? [`Đứng ở điểm ${M(dir * answer)}, cách điểm 0 là <b>${answer}</b> bước.`, `Standing at ${M(dir * answer)}, the distance from 0 is <b>${answer}</b>.`] : ["Bước trái và bước phải triệt tiêu hết nhau.", "The left and right moves cancel out."], { pos: dir * answer, fill: F, ok: 1 });
    push(1, F ? ["Cho mọi chỗ trống sang phải?", "Send every blank to the right?"] : ["Thử hết mọi cách chọn?", "Try every choice?"], !F ? ["Không có chỗ trống thì chỉ có một cách đi. Có chỗ trống thì mỗi chỗ <b>gấp đôi</b> số cách.", "Without blanks there is only one walk. Each blank would <b>double</b> the number of ways."] : Math.abs(toR) < answer ? [`Đi hết thì đứng ở ${M(toR)}, chỉ cách <b>${Math.abs(toR)}</b>, chưa xa nhất. Còn thử mọi cách chọn thì có ${num(ways)} cách; 50 chỗ trống là quá nhiều.`, `That ends at ${M(toR)}, a distance of only <b>${Math.abs(toR)}</b>, not the furthest. Trying every choice means ${numE(ways)} ways, and 50 blanks would be hopeless.`] : [`Ở đây thì đúng, vì bên trái không nhiều bước hơn. Nếu bên trái đang hơn thì phải <b>sang trái</b>. Còn thử hết thì có ${num(ways)} cách.`, `It works here, because left is not ahead. If left were ahead, the blanks should go <b>left</b>. Trying everything means ${numE(ways)} ways.`], F ? { pos: toR, fill: F, way: 1, bad: Math.abs(toR) < answer } : { pos: 0 });
    push(1, ["Thứ tự không quan trọng", "The order does not matter"], ["Chỉ <b>vị trí cuối</b> mới tính. Vậy cứ đi các bước cố định trước, rồi cho mọi chỗ trống đi <b>cùng một hướng</b>; tách ra hai hướng thì chúng triệt tiêu nhau.", "Only the <b>final position</b> counts. So walk the fixed moves first, then send all blanks <b>the same way</b>; splitting them only makes them cancel."], { pos: 0 });
    push(2, [`Đếm: ${L} trái, ${R} phải, ${F} trống`, `Count: ${L} left, ${R} right, ${F} blank`], ["Chỉ cần ba con số này.", "These three numbers are all we need."], { pos: 0, cnt: 1, lines: [0, 1, 2] });
    push(2, [`Các bước cố định đưa tới điểm ${M(net)}`, `The fixed moves lead to ${M(net)}`], [`${R} − ${L} = <b>${M(net)}</b>.`, `${R} − ${L} = <b>${M(net)}</b>.`], { pos: net, cnt: 1, fix: 1, lines: [3] });
    if (F) push(2, net ? [`Bên ${D[0]} đang hơn, đi tiếp bên ${D[0]}`, `${dir < 0 ? "Left" : "Right"} is ahead, so keep going ${D[1]}`] : ["Đang ở điểm 0: hướng nào cũng như nhau", "We are at 0: either way is equally good"], [net ? `Mỗi chỗ trống đi về bên ${D[0]} là xa thêm đúng 1.` : "Chọn bên trái.", net ? `Every blank sent ${D[1]} adds exactly 1 to the distance.` : "Choose left."], { pos: net, cnt: 1, fix: 1, lines: [3] }); else push(2, ["Không có chỗ trống nào để chọn", "No blanks to choose"], ["Vị trí này đã là cuối cùng.", "This position is final."], { pos: net, cnt: 1, fix: 1, lines: [3] });
    for (let k = 1; k <= F; k++) { if (steps.length > 60) break; const p = net + dir * k; push(2, [`Chỗ trống thứ ${k}: sang ${D[0]}, tới ${M(p)}`, `Blank ${k}: go ${D[1]}, to ${M(p)}`], [`Cách điểm 0 là <b>${Math.abs(p)}</b>.`, `The distance from 0 is <b>${Math.abs(p)}</b>.`], { pos: p, fill: k, cur: k, cnt: 1, fix: 1, lines: [3] }); }
    end([`|${L} − ${R}| + ${F} = <b>${answer}</b>.`, `|${L} − ${R}| + ${F} = <b>${answer}</b>.`], ["Đếm một lượt: <b>O(n)</b>, O(1) bộ nhớ.", "One counting pass: <b>O(n)</b> time, O(1) memory."], ["Được tự chọn mà muốn xa nhất? <b>Dồn hết về phía đang hơn</b>. Hỏi xem thứ tự có quan trọng không trước khi mô phỏng.", "Free choices and the largest distance? <b>Put them all on the leading side</b>. Before simulating, ask whether the order matters."], { pos: dir * answer, fill: F, cnt: 1, ok: 1, lines: [3] });
    return { answer, steps, s, n, L, R, F, dir };
  },

  draw(st, g, { s, n, L, R, F, dir, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    let q = 0; const way = st.way || dir, B = [...s].map((c) => (c === "_" ? ++q : 0)); y += 2;
    cells("m", [...s].map((c, i) => (B[i] && B[i] <= (st.fill || 0) ? (way < 0 ? "←" : "→") : c)), (v, i) => (B[i] ? (B[i] === st.cur ? "g1#" : B[i] <= (st.fill || 0) ? (st.bad ? "red" : "g2") : "line~") : s[i] === "L" ? "g0" : "g3"), { max: 46, h: 38, idx: false }); y += 34;
    const u = Math.min(34, (W - 26) / (2 * n)), X = (v) => W / 2 + v * u, yy = y, c = st.bad ? "red" : st.ok ? "g2" : "g1"; g.line("ax", X(-n), yy, X(n), yy, { c: "soft", w: 2 });
    const stp = u < 24 && n > 5 ? 2 : 1; for (let v = -n; v <= n; v++) { g.line("tk" + v, X(v), yy - 5, X(v), yy + 5, { c: "soft", w: v ? 1.4 : 3 }); if (v % stp === 0) g.text("tn" + v, X(v), yy + 20, String(v).replace("-", "−"), { size: 13, bold: v === 0, c: v === 0 ? "ink" : "soft" }); }
    if (st.pos) g.line("go", X(0), yy, X(st.pos), yy, { c, w: 6 }); g.box("me", X(st.pos), yy, 20, 20, { t: "", r: 10, c, fill: "solid" }); g.text("pl", Math.max(20, Math.min(W - 20, X(st.pos))), yy - 22, String(st.pos).replace("-", "−"), { size: 16, bold: true, c }); y += 36;
    note("n", st.cnt ? [`L: ${L}   R: ${R}   trống: ${F}`, `L: ${L}   R: ${R}   blank: ${F}`] : [" ", " "], { size: 15, bold: true, c: "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
