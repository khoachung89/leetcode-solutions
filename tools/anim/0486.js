const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 486, Predict the Winner. Do not track two scores, track one lead: how far the player to move will finish ahead on the piece that is left. After a move the roles swap, so the opponent's lead is simply subtracted. Viewers play, pause, step or scrub, switch language, change speed and try random two to five numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 9, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 2]] },
    ex1: { name: ["Hòa vẫn là thắng", "A tie still wins"], input: [[2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => r(0, 9))];
  },
  code: [
    ["hơn[i][i] = A[i]          (chỉ còn một số)", "lead[i][i] = A[i]          (one number left)"],
    ["với i từ cuối về đầu, j từ i + 1 tới cuối:", "for i from the end back, j from i + 1 on:"],
    ["    lấy trái:     A[i] − hơn[i + 1][j]", "    take left:     A[i] − lead[i + 1][j]"],
    ["    lấy phải:     A[j] − hơn[i][j − 1]", "    take right:     A[j] − lead[i][j − 1]"],
    ["    hơn[i][j] = số lớn hơn trong hai số đó", "    lead[i][j] = the larger of the two"],
    ["trả về hơn[0][n − 1] ≥ 0", "return lead[0][n − 1] ≥ 0"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = n - 1; i >= 0; i--) { D[i][i] = A[i]; for (let j = i + 1; j < n; j++) D[i][j] = Math.max(A[i] - D[i + 1][j], A[j] - D[i][j - 1]); } const L = D[0][n - 1], answer = L >= 0, sm = n <= 5, sg = [0, 0]; { let a = 0, b = n - 1, w = 0; while (a <= b) { sg[w] += A[a] >= A[b] ? A[a++] : A[b--]; w ^= 1; } } const g0 = sg[0] >= sg[1], p = (v) => (v < 0 ? `(${num(v)})` : num(v)), q = (v) => (v < 0 ? `(${numE(v)})` : numE(v)), tot = A.reduce((a, b) => a + b, 0);
    push(0, ["Người đi trước có thắng không?", "Does the first player win?"], ["Hai người lần lượt lấy <b>số ở một trong hai đầu</b>, cộng vào điểm mình. Cả hai chơi giỏi nhất có thể. <b>Hòa cũng tính người đi trước thắng</b>.", "Two players take turns, each taking <b>the number at either end</b> for their score. Both play as well as possible. <b>A tie counts as a win</b> for the first."], { v: 0 });
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], [`Người đi trước được ${num((tot + L) / 2)}, người đi sau được ${num((tot - L) / 2)}.`, `The first ends with ${numE((tot + L) / 2)}, the second with ${numE((tot - L) / 2)}.`], { v: 0 });
    push(1, ["Luôn lấy số lớn hơn?", "Always take the larger end?"], [g0 !== answer ? `Cả hai cùng làm vậy thì ${num(sg[0])} – ${num(sg[1])}: kết luận <b>sai</b>. Lấy số lớn có thể <b>mở đường</b> cho đối thủ tới số lớn hơn nữa.` : "Ở đây tình cờ ra đúng, nhưng lấy số lớn có thể <b>mở đường</b> cho đối thủ tới số lớn hơn nữa. Thử mọi ván thì có tới 2ⁿ ván.", g0 !== answer ? `If both do so it ends ${numE(sg[0])} – ${numE(sg[1])}: the <b>wrong</b> verdict. Taking the larger may <b>open the way</b> to an even larger one.` : "Right here by luck, but taking the larger may <b>open the way</b> to an even larger one. Trying every game means up to 2ⁿ games."], { v: 0 });
    push(2, ["Chỉ nhớ một số: người sắp đi hơn bao nhiêu", "Keep one number: the mover's lead"], ["Phần còn lại luôn là <b>một đoạn liền</b>. Lấy một số rồi tới lượt đối thủ, họ sẽ hơn mình ở phần còn lại, nên <b>trừ đi</b>. Còn một số thì hơn đúng số đó.", "What is left is always <b>one piece</b>. After taking a number the opponent moves and gets their own lead on the rest, so <b>subtract it</b>. With one number left the lead is that number."], { v: 1, i: n, lines: [0] });
    if (sm) for (let len = 2; len <= n; len++) for (let i = 0; i + len <= n; i++) { const j = i + len - 1, a = A[i] - D[i + 1][j], b = A[j] - D[i][j - 1]; push(2, [`Còn [${A.slice(i, j + 1).map(num).join(", ")}]: hơn ${num(D[i][j])}`, `Left [${A.slice(i, j + 1).map(numE).join(", ")}]: lead ${numE(D[i][j])}`], [`Lấy trái: ${num(A[i])} − ${p(D[i + 1][j])} = <b>${num(a)}</b>. Lấy phải: ${num(A[j])} − ${p(D[i][j - 1])} = <b>${num(b)}</b>. ${a === b ? "Như nhau." : a > b ? "Lấy trái." : "Lấy phải."}`, `Left: ${numE(A[i])} − ${q(D[i + 1][j])} = <b>${numE(a)}</b>. Right: ${numE(A[j])} − ${q(D[i][j - 1])} = <b>${numE(b)}</b>. ${a === b ? "The same." : a > b ? "Take left." : "Take right."}`], { v: 1, len, i, j, tk: a >= b ? i : j, lines: [1, 2, 3, 4] }); } else push(2, ["Tính từ đoạn ngắn tới đoạn dài", "From short pieces to long ones"], [`${num((n * (n + 1)) / 2)} đoạn.`, `${numE((n * (n + 1)) / 2)} pieces.`], { v: 1, i: 0, len: n, lines: [1, 2, 3, 4] });
    push(2, [`Cả mảng: hơn ${num(L)}`, `The whole array: lead ${numE(L)}`], [answer ? (L ? "Không âm: người đi trước <b>thắng</b>." : "Bằng 0 là hòa, vẫn tính là <b>thắng</b>.") : "Số âm: người đi trước <b>thua</b>.", answer ? (L ? "Not negative: the first player <b>wins</b>." : "0 is a tie, which counts as a <b>win</b>.") : "Negative: the first player <b>loses</b>."], { v: 1, len: n, fin: 1, lines: [5] });
    end(answer ? ["<b>Có</b>, người đi trước không thua.", "<b>Yes</b>, the first player does not lose."] : ["<b>Không</b>, người đi trước thua.", "<b>No</b>, the first player loses."], ["Mỗi đoạn tính một lần: <b>O(n²)</b>.", "Each piece once: <b>O(n²)</b>."], ["Trò chơi hai người: nhớ <b>phần hơn của người sắp đi</b>, đổi lượt thì đổi dấu.", "Two-player games: keep <b>the mover's lead</b>; changing turns flips the sign."], { v: 1, len: n, fin: 1 });
    return { answer, steps, A, n, D: sm ? D : [], sm, answer };
  },

  draw(st, g, { A, n, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { cells("a", A.map(mi), (v, q) => (st.j != null ? (q === st.tk ? "g2#" : q === st.i || q === st.j ? "g1!" : q > st.i && q < st.j ? "g0" : "-") : "g0"), { max: 48, h: 36, size: 17 }); y += 8; const rows = D.map((q, i) => q.map((v, j) => { if (!st.v || j < i) return ""; const len = j - i + 1; return i === j || (st.len && (len < st.len || (len === st.len && (st.i == null || i <= st.i)))) ? mi(v) : ""; })); table("t", rows, (v, i, j) => { if (j < i) return "line-"; if (st.fin && i === 0 && j === n - 1) return (answer ? "g2" : "red") + "#"; if (st.j != null) { if (i === st.i && j === st.j) return "g3#"; if ((i === st.i + 1 && j === st.j) || (i === st.i && j === st.j - 1)) return "g1!"; } return v === "" ? "line" : v[0] === "−" ? "red" : "g0"; }, { top: Array.from({ length: n }, (_, i) => String(i)), side: Array.from({ length: n }, (_, i) => String(i)), sw: 20, max: 50, h: 36, size: 16 }); note("lg", ["hàng: đầu trái, cột: đầu phải", "row: left end, column: right end"], { size: 13, c: "soft" }); }
    if (st.done) ans(answer ? ["thắng", "wins"] : ["thua", "loses"]);
    g.text("floor", 0, y, "");
  },
};
