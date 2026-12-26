const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 454, 4Sum II. Cut the four arrays into two halves that do not care about each other. Count every sum of the first half in a table, then let each sum of the second half look up its exact opposite. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of two or three small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, -1], [-2, 0, 1], [-1, 2, 0], [0, 1, -1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2], [-2, -1], [-1, 2], [0, 2]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0], [0, 0], [0, 0], [0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 3); return [0, 1, 2, 3].map(() => arr(n, () => r(-3, 3)));
  },
  code: [
    ["đếm = {}", "count = {}"],
    ["với mỗi a trong A, b trong B:", "for each a in A, b in B:"],
    ["    đếm[a + b] += 1", "    count[a + b] += 1"],
    ["với mỗi c trong C, d trong D:", "for each c in C, d in D:"],
    ["    tổng += đếm[−(c + d)]          (không có thì 0)", "    total += count[−(c + d)]          (0 if missing)"],
    ["trả về tổng", "return total"],
  ],

  record([A, B, C, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = new Map(); A.forEach((a) => B.forEach((b) => M.set(a + b, (M.get(a + b) || 0) + 1))); let answer = 0; const G = C.map((c) => D.map((d) => { const k = M.get(-(c + d)) || 0; answer += k; return k; })), sm = n <= 4 && [...A, ...B, ...C, ...D].every((v) => Math.abs(v) < 50), S = [...M.keys()].sort((a, b) => a - b), p = (v) => (v < 0 ? `(${num(v)})` : num(v)), q = (v) => (v < 0 ? `(${numE(v)})` : numE(v)); let ex = null; for (let i = 0; i < n && !ex; i++) for (let j = 0; j < n && !ex; j++) for (let k = 0; k < n && !ex; k++) for (let l = 0; l < n && !ex; l++) if (A[i] + B[j] + C[k] + D[l] === 0) ex = [A[i], B[j], C[k], D[l]];
    push(0, ["Bốn mảng, mỗi mảng lấy một số, tổng bằng 0", "Four arrays, one number from each, sum 0"], ["Đếm số cách chọn <b>vị trí</b>: cùng giá trị nhưng khác vị trí là <b>hai cách</b>.", "Count the choices of <b>places</b>: the same values at different places are <b>two ways</b>."], { l: 0, r: 0 });
    push(0, [`Có ${num(answer)} cách`, answer === 1 ? "There is 1 way" : `There are ${numE(answer)} ways`], ex ? [`Ví dụ ${num(ex[0])} + ${ex.slice(1).map(p).join(" + ")} = 0.`, `For example ${numE(ex[0])} + ${ex.slice(1).map(q).join(" + ")} = 0.`] : ["Không cách chọn nào cho tổng 0.", "No choice sums to 0."], { l: 0, r: 0 });
    push(1, ["Bốn vòng lặp lồng nhau?", "Four nested loops?"], [`Ở đây ${num(n ** 4)} bộ. Với 200 số mỗi mảng thì là <b>1,6 tỉ</b> bộ. Tra số thứ tư trong bảng thì đỡ một vòng, vẫn O(n³).`, `Here that is ${numE(n ** 4)} choice${es(n ** 4)}. With 200 numbers in each array it is <b>1.6 billion</b>. Looking up the fourth number saves one loop, still O(n³).`], { l: 0, r: 0 });
    push(2, ["Tách đôi: a + b = −(c + d)", "Cut in half: a + b = −(c + d)"], [`Hai nửa <b>không liên quan nhau</b>. Mỗi nửa chỉ có ${num(n * n)} tổng, thay vì ${num(n ** 4)} bộ.`, `The halves <b>do not depend on each other</b>. Each has just ${numE(n * n)} sum${es(n * n)} instead of ${numE(n ** 4)} choices.`], { l: 0, r: 0, lines: [0] });
    if (sm) { push(2, ["Nửa đầu: mọi tổng a + b", "First half: every a + b"], ["Điền bảng bên trái, rồi <b>đếm mỗi tổng xuất hiện mấy lần</b>.", "Fill the left table, then <b>count how often each sum appears</b>."], { l: n, r: 0, ch: 1, lines: [1, 2] }); let run = 0; C.forEach((c, i) => { const g = G[i].reduce((a, b) => a + b, 0); run += g; push(2, [`c = ${num(c)}: tra ${n} tổng`, `c = ${numE(c)}: look up ${n} sum${es(n)}`], [D.map((d, j) => `${num(c + d + 0)} cần ${num(-(c + d) + 0)}: <b>${G[i][j]}</b>`).join("; ") + `. Tổng tới giờ: <b>${run}</b>.`, D.map((d, j) => `${numE(c + d + 0)} needs ${numE(-(c + d) + 0)}: <b>${G[i][j]}</b>`).join("; ") + `. So far: <b>${run}</b>.`], { l: n, r: i + 1, ch: 1, cur: i, lines: [3, 4] }); }); } else push(2, ["Đếm nửa đầu, tra nửa sau", "Count one half, look up the other"], [`${num(M.size)} tổng khác nhau trong bảng.`, `${numE(M.size)} different sums in the table.`], { l: 0, r: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cách.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi nửa n² tổng: <b>O(n²)</b> thời gian và bộ nhớ.", "n² sums per half: <b>O(n²)</b> time and memory."], ["<b>Gặp nhau ở giữa</b>: tách phương trình thành hai vế độc lập, nhớ một vế, tra vế kia.", "<b>Meet in the middle</b>: split the equation into two independent sides, store one, look up the other."], { l: sm ? n : 0, r: sm ? n : 0, ch: sm ? 1 : 0 });
    return { answer, steps, A: sm ? A : [], B, C, D, n, G: sm ? G : [], S: sm ? S : [], N: sm ? S.map((s) => M.get(s)) : [], sm, as: num(answer), answer };
  },

  draw(st, g, { A, B, C, D, n, G, S, N, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v + 0).replace("-", "−"); if (!sm) note("b", ["(số quá lớn hoặc quá nhiều để vẽ)", "(numbers too large or too many to draw)"]); else { const hw = W / 2, cw = Math.min(44, (hw - 44) / n), rh = 34, y0 = y + 48, tb = (key, ox, P, Q, up, ti, cur, col) => { const xs = ox + (hw - (n * cw + 28)) / 2, X = (j) => xs + 28 + (j + 0.5) * cw; g.text(key + "h", X((n - 1) / 2), y0 - 40, ti, { size: 14, bold: true, c: "soft" }); Q.forEach((v, j) => g.text(key + "t" + j, X(j), y0 - 18, mi(v), { size: 14.5, bold: true, c: "soft" })); P.forEach((v, i) => { g.text(key + "s" + i, xs + 12, y0 + (i + 0.5) * rh, mi(v), { size: 14.5, bold: true, c: i === cur ? "ink" : "soft" }); Q.forEach((w, j) => { const see = i < up, [c, on] = col(i, j); g.box(key + i + "_" + j, X(j), y0 + (i + 0.5) * rh, cw - 4, rh - 4, { t: see ? mi(v + w) : "", size: 15, bold: true, r: 5, c: see ? c : "line", fill: see ? "tint" : "none", on: see && on }); }); }); }; const need = new Set(st.cur != null ? D.map((d) => -(C[st.cur] + d)) : []); tb("L", 0, A, B, st.l, "a + b", -1, (i, j) => [need.has(A[i] + B[j]) ? "g2" : "g0", need.has(A[i] + B[j])]); tb("R", hw, C, D, st.r, "c + d", st.cur, (i, j) => [G[i][j] ? "g2" : "soft", i === st.cur && G[i][j] > 0]); y = y0 + n * rh + 14; if (st.ch) chips("m", S.map((s, i) => `${mi(s)} ×${N[i]}`), (v, i) => (need.has(S[i]) ? "g2#" : "g0"), { size: 14, h: 28 }); else y += 34; note("lg", st.ch ? ["dưới: mỗi tổng a + b có mấy lần", "below: how often each a + b appears"] : [" ", " "], { size: 13, c: "soft" }); }
    if (st.done) ans([as + " cách", as.replace(/\./g, ",") + (as === "1" ? " way" : " ways")]);
    g.text("floor", 0, y, "");
  },
};
