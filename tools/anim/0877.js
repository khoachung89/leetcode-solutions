const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 877, Stone Game. What is left is always one stretch of the row. For each stretch keep how far the player to move can get ahead: a pile taken, minus the lead the other player then gets. Viewers play, pause, step or scrub, switch language, change speed and try random an even number of piles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 1, 4, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 4, 5]] },
    ex1: { name: ["Đống to nằm giữa", "A big pile inside"], input: [[1, 100, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(1, 3), a = arr(n, () => r(1, 9)); if (a.reduce((x, y) => x + y) % 2 === 0) a[0]++; return [a];
  },
  code: [
    ["hơn[i][i] = đá[i]", "lead[i][i] = piles[i]"],
    ["với độ dài 2, 3, …, n,     mỗi đoạn i … j:", "for lengths 2, 3, …, n,     each stretch i … j:"],
    ["    trái = đá[i] − hơn[i+1][j]", "    left = piles[i] − lead[i+1][j]"],
    ["    phải = đá[j] − hơn[i][j−1]", "    right = piles[j] − lead[i][j−1]"],
    ["    hơn[i][j] = max(trái, phải)", "    lead[i][j] = max(left, right)"],
    ["trả về hơn cả hàng > 0", "return lead of the whole row > 0"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 6, D = Array.from({ length: n }, () => Array(n).fill(null)); for (let i = 0; i < n; i++) D[i][i] = A[i]; for (let L = 2; L <= n; L++) for (let i = 0; i + L <= n; i++) { const j = i + L - 1; D[i][j] = Math.max(A[i] - D[i + 1][j], A[j] - D[i][j - 1]); } const answer = D[0][n - 1] > 0, sum = A.reduce((a, b) => a + b, 0), p1 = (sum + D[0][n - 1]) / 2, p2 = sum - p1; let gv = 1; if (n <= 8) { const me = (i, j) => (i > j ? 0 : A[i] >= A[j] ? A[i] + op(i + 1, j) : A[j] + op(i, j - 1)), op = (i, j) => (i > j ? 0 : Math.min(me(i + 1, j) - A[i], me(i, j - 1) - A[j])); gv = me(0, n - 1); } const o0 = A.reduce((a, v, i) => a + (i % 2 ? 0 : v), 0), o1 = sum - o0, m = (v) => String(v).replace("-", "−"), br = (v) => (v < 0 ? `(${m(v)})` : String(v)), g1 = (sum + gv) / 2;
    push(0, ["Hai người lần lượt lấy đá", "Two players take piles"], [`${num(n)} đống đá xếp thành hàng, tổng ${num(sum)}. Mỗi lượt lấy trọn một đống ở <b>đầu trái hoặc đầu phải</b>. Cả hai chơi giỏi nhất. Người đi trước có được nhiều đá hơn không?`, `${numE(n)} piles in a row, ${numE(sum)} stones in all. A turn takes a whole pile from the <b>left or right end</b>. Both play perfectly. Does the first player get more?`], { L: 0 });
    push(0, ["Có, đi trước thắng", "Yes, the first player wins"], [`Chơi giỏi nhất thì người đi trước được <b>${num(p1)}</b>, người kia được <b>${num(p2)}</b>.`, `With perfect play the first gets <b>${numE(p1)}</b>, the other <b>${numE(p2)}</b>.`], { L: 0 });
    push(1, ["Lần nào cũng lấy đầu to hơn?", "Always take the bigger end?"], gv < 0 ? [`Người đi trước chơi vậy thì đối thủ giỏi giữ họ ở mức <b>${num(g1)}</b> trên ${num(sum)}: <b>thua</b>. Lấy đầu to có thể mở ra một đống to hơn cho đối thủ.`, `Playing like that, a good opponent holds the first player to <b>${numE(g1)}</b> of ${numE(sum)}: <b>a loss</b>. The bigger end may open an even bigger pile for the opponent.`] : ["Hàng này thì không sao, nhưng đầu to có thể mở ra một đống to hơn nữa cho đối thủ. Phải tính cả <b>nước đi sau</b>.", "Fine for this row, but the bigger end may open an even bigger pile for the opponent. One must count <b>the next moves</b> too."], { L: 0, tr: 1 });
    push(2, ["Phần còn lại luôn là một đoạn liền", "What is left is always one stretch"], ["Với mỗi đoạn i … j, nhớ <b>người sắp đi hơn đối thủ được bao nhiêu</b>. Lấy một đống xong thì đối thủ thành người sắp đi trên đoạn còn lại, nên phải <b>trừ đi</b> phần hơn của họ.", "For each stretch i … j remember <b>how far the player to move can get ahead</b>. After taking a pile the opponent is the one to move on the rest, so <b>subtract</b> their lead."], { L: 1, lines: [0] });
    if (sm) for (let L = 2; L <= n; L++) { const i = 0, j = L - 1, a = A[i] - D[i + 1][j], b = A[j] - D[i][j - 1]; push(2, [`Các đoạn dài ${L}`, `Stretches of length ${L}`], [`Đoạn đầu tiên: lấy trái ${A[i]} − ${br(D[i + 1][j])} = ${m(a)}, lấy phải ${A[j]} − ${br(D[i][j - 1])} = ${m(b)}. Chọn <b>${m(D[i][j])}</b>.`, `The first one: left ${A[i]} − ${br(D[i + 1][j])} = ${m(a)}, right ${A[j]} − ${br(D[i][j - 1])} = ${m(b)}. Take <b>${m(D[i][j])}</b>.`], { L, hi: j, lines: [1, 2, 3, 4] }); } else push(2, ["Tính từ đoạn ngắn tới đoạn dài", "From short stretches to long ones"], [`Cả hàng: hơn <b>${m(D[0][n - 1])}</b>.`, `Whole row: ahead by <b>${m(D[0][n - 1])}</b>.`], { L: 1, lines: [1, 2, 3, 4] });
    push(2, ["Vì sao lúc nào cũng thắng", "Why it is always a win"], [`Tô xen kẽ hai màu: tổng <b>${num(o0)}</b> và <b>${num(o1)}</b>. Số đống chẵn nên người đi trước luôn <b>lấy trọn được một màu</b>, tổng lại lẻ nên hai màu không bằng nhau. Cứ chọn màu nhiều hơn.`, `Colour the piles in turn: totals <b>${numE(o0)}</b> and <b>${numE(o1)}</b>. With an even count the first player can always <b>take all of one colour</b>, and an odd sum means they differ. Pick the larger.`], { L: n, alt: 1, lines: [5] });
    end(["<b>true</b>: người đi trước thắng.", "<b>true</b>: the first player wins."], ["Có n²/2 đoạn, mỗi đoạn O(1): <b>O(n²)</b>. Dùng mẹo hai màu thì <b>O(1)</b>.", "n²/2 stretches, O(1) each: <b>O(n²)</b>. With the two-colour trick it is <b>O(1)</b>."], ["Trò chơi hai người: nhớ <b>phần hơn của người sắp đi</b>, rồi <b>lấy được − phần hơn của đối thủ</b>.", "Two-player games: keep <b>the lead of the player to move</b>, then <b>gain − the opponent's lead</b>."], { L: n, alt: 1 });
    return { answer, steps, A: sm ? A : [], D: sm ? D : [], n, sm, answer };
  },

  draw(st, g, { A, D, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { const big = Math.max(...A); note("l0", ["các đống đá", "the piles"], { size: 12.5, c: "soft" }); cells("p", A.map(String), (v, i) => st.alt ? (i % 2 ? "g1" : "g0") : st.tr && (i === 0 || i === n - 1) ? (A[i] === Math.max(A[0], A[n - 1]) ? "red" : "") : st.hi != null && i <= st.hi ? (i === 0 || i === st.hi ? "g2!" : "g2") : "", { idx: true, max: 38 }); y += 4; note("l1", ["bảng phần hơn: hàng i, cột j", "table of leads: row i, column j"], { size: 12.5, c: "soft" }); table("d", D.map((a, i) => a.map((v, j) => v !== null && j - i < st.L ? String(v).replace("-", "−") : "")), (v, i, j) => { if (j < i) return "-"; if (st.hi != null) { if (i === 0 && j === st.hi) return "g2!"; if ((i === 1 && j === st.hi) || (i === 0 && j === st.hi - 1)) return "g1"; } if (j - i === st.L - 1 && st.L > 1) return "g2"; return j - i < st.L ? "g0" : ""; }, { top: A.map((_, i) => String(i)), side: A.map((_, i) => String(i)), sw: 24, max: 40, h: 26 }); }
    if (st.done) ans(["true: đi trước thắng", "true: first player wins"]);
    g.text("floor", 0, y, "");
  },
};
