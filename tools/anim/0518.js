const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 518, Coin Change II. Bring in the coins one kind at a time. Because a kind that is finished never returns, every combination is built in just one order and is counted once. Viewers play, pause, step or scrub, switch language, change speed and try random amounts up to 12 with one to four kinds of coin.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, [1, 3, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [1, 2, 5]] },
    ex1: { name: ["Không trả được", "Cannot be paid"], input: [3, [2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [r(0, 12), Array.from(new Set(arr(r(1, 4), () => r(1, 7))))];
  },
  code: [
    ["cách[0] = 1, các ô khác = 0", "ways[0] = 1, all others 0"],
    ["với mỗi loại xu c:", "for each kind of coin c:"],
    ["    với a = c … số tiền,     từ nhỏ tới lớn:", "    for a = c … amount,     rising:"],
    ["        cách[a] += cách[a − c]", "        ways[a] += ways[a − c]"],
    ["trả về cách[số tiền]", "return ways[amount]"],
  ],

  record([A, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A + 1, sm = A <= 12 && C.length <= 5, d = Array(n).fill(0); d[0] = 1; const T = [[...d]]; C.forEach((c) => { for (let a = c; a <= A; a++) d[a] += d[a - c]; if (sm) T.push([...d]); }); const answer = d[A]; const o = Array(n).fill(0); o[0] = 1; for (let a = 1; a <= A; a++) for (const c of C) if (a >= c) o[a] += o[a - c]; const ord = o[A], cs = C.join(", ");
    push(0, [`Trả ${num(A)} đồng bằng các loại xu ${cs.length < 24 ? cs : "đã cho"}`, `Pay ${numE(A)} with coins ${cs.length < 24 ? cs : "as given"}`], ["Mỗi loại dùng <b>bao nhiêu lần cũng được</b>. Đếm số cách; <b>thứ tự không quan trọng</b>: 1 + 2 và 2 + 1 là một.", "Each kind may be used <b>any number of times</b>. Count the ways; <b>order does not matter</b>: 1 + 2 and 2 + 1 are one way."], { u: -1 });
    push(0, [`Có ${num(answer)} cách`, answer === 1 ? "There is 1 way" : `There are ${numE(answer)} ways`], [answer ? (A ? "Mỗi cách là một bộ xu khác nhau." : "Không trả đồng nào cũng là một cách.") : "Không bộ xu nào cho đúng số tiền này.", answer ? (A ? "Each way is a different set of coins." : "Paying nothing is one way.") : "No set of coins gives exactly this amount."], { u: -1 });
    push(1, ["Với mỗi số tiền, thử đồng xu cuối cùng?", "For each amount, try the last coin?"], ord !== answer && ord < 1e15 ? [`Ra <b>${num(ord)}</b>, <b>sai</b>: cách đó đếm mỗi <b>thứ tự</b> là một cách khác nhau.`, `That gives <b>${numE(ord)}</b>, <b>wrong</b>: it counts every <b>order</b> as a different way.`] : ["Nó đếm mỗi <b>thứ tự</b> thành một cách: 1 + 2 và 2 + 1 bị tính hai lần. Dễ ra số <b>quá lớn</b>.", "It counts each <b>order</b> as its own way: 1 + 2 and 2 + 1 are counted twice. The result easily gets <b>too large</b>."], { u: -1 });
    push(2, ["Đưa vào từng loại xu một", "Bring in one kind at a time"], ["Dùng xong loại này mới tới loại sau, <b>không quay lại</b>. Vậy mỗi bộ xu chỉ được xây theo <b>một thứ tự</b>. Chưa có xu nào: chỉ trả được 0 đồng, bằng 1 cách.", "Finish one kind before the next and <b>never go back</b>. So each set of coins is built in <b>one order</b> only. With no coins yet, only 0 can be paid, in 1 way."], { u: 0, k: n, lines: [0] });
    if (sm) C.forEach((c, i) => { const P = T[i], Q = T[i + 1]; let e = -1; for (let a = c; a <= A; a++) if (P[a] && Q[a - c]) e = a; if (e < 0) for (let a = A; a >= c; a--) if (Q[a - c]) e = a; if (e >= 0) push(2, [`Xu ${c}: trả ${e} đồng thì sao?`, `Coin ${c}: how to pay ${e}?`], [`Không dùng xu ${c}: <b>${P[e]}</b> cách ở ô ngay trên. Dùng ít nhất một: còn ${e - c} đồng, <b>${Q[e - c]}</b> cách ở ô bên trái <b>cùng hàng</b>. Tổng <b>${Q[e]}</b>.`, `Without coin ${c}: <b>${P[e]}</b> way${es(P[e])}, the cell above. With at least one: ${e - c} remains, <b>${Q[e - c]}</b> way${es(Q[e - c])}, further left <b>in the same row</b>. Together <b>${Q[e]}</b>.`], { u: i + 1, k: e + 1, e, c, lines: [1, 2, 3] }); push(2, c > A ? [`Xu ${c} quá lớn`, `Coin ${c} is too large`] : [`Xong xu ${c}`, `Coin ${c} is done`], [c > A ? "Không ô nào thay đổi." : `Trả ${A} đồng: <b>${Q[A]}</b> cách với các loại đã xét.`, c > A ? "No cell changes." : `Paying ${A}: <b>${Q[A]}</b> way${es(Q[A])} with the kinds seen so far.`], { u: i + 1, k: n, lines: [1, 2, 3] }); }); else push(2, ["Làm hết các loại xu", "Go through all the coins"], [`${num(C.length)} loại xu, ${num(n)} ô mỗi lượt.`, `${numE(C.length)} kind${es(C.length)} of coin, ${numE(n)} cells each pass.`], { u: 0, k: 0, lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cách.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi loại xu quét một lượt: <b>O(số tiền · số loại xu)</b>. Chỉ cần giữ một hàng.", "One pass per kind: <b>O(amount · kinds)</b>. One row of memory is enough."], ["Đếm tổ hợp: <b>loại xu ở vòng ngoài</b>. Đổi hai vòng lặp là thành đếm thứ tự.", "To count combinations put <b>the coins in the outer loop</b>. Swap the loops and you count orders."], { u: C.length, k: n });
    return { answer, steps, A, C, n, sm, T: sm ? T : [], as: num(answer), answer };
  },

  draw(st, g, { A, C, n, T, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const rows = T.map((q, i) => q.map((v, a) => (i < st.u || (i === st.u && a < st.k) ? String(v) : ""))), h = 34; y += 14; const top = y, R = table("t", rows, (v, i, a) => { if (st.e != null) { if (i === st.u && a === st.e) return "g2#"; if (i === st.u && a === st.e - st.c) return "g1!"; if (i === st.u - 1 && a === st.e) return "g0!"; } if (st.done && i === T.length - 1 && a === A) return "g2#"; return v === "" ? "line" : v === "0" ? "" : "g0"; }, { top: Array.from({ length: n }, (_, a) => String(a)), side: [["chưa có", "no coins"], ...C.map((c) => [`xu ${c}`, `coin ${c}`])], sw: 50, max: 40, h, size: 14.5 }); if (st.e != null) { const yy = R.Y(st.u) + 17, dx = R.X(st.e) - R.X(st.e - st.c); g.line("ar", R.X(st.e - st.c), yy, R.X(st.e), yy, { c: "g1", w: 2.4, bend: -Math.min(20, 10 + dx / 10), arrow: true, layer: 2 }); } y += 20; note("lg", ["cột: số tiền cần trả", "columns: amount to pay"], { size: 13, c: "soft" }); }
    if (st.done) ans([as + " cách", as.replace(/\./g, ",") + (as === "1" ? " way" : " ways")]);
    g.text("floor", 0, y, "");
  },
};
