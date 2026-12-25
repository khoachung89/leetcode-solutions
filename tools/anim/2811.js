const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2811, Check if it is Possible to Split Array. The last piece of length two must have been legal, so some neighbouring pair needs a sum of at least m. One such pair is also enough: peel single numbers off both ends until only the pair is left. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a threshold.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 5, 2, 1], 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 1], 4] },
    ex1: { name: ["Không cặp nào đủ lớn", "No pair is large enough"], input: [[2, 1, 3], 5] },
    ex2: { name: ["Mảng dài 2 luôn được", "Length 2 always works"], input: [[1, 1], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(1, 9)), r(5, 17)];
  },
  code: [
    ["độ dài ≤ 2:   trả về đúng", "length ≤ 2:   return true"],
    ["với mỗi cặp kề nhau:", "for each neighbouring pair:"],
    ["    nums[i] + nums[i + 1] ≥ m:   trả về đúng", "    nums[i] + nums[i + 1] ≥ m:   return true"],
    ["trả về sai", "return false"],
  ],

  record([A, m]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, P = []; for (let i = 0; i + 1 < n; i++) P.push(A[i] + A[i + 1]); const w = P.findIndex((v) => v >= m), answer = n <= 2 || w >= 0, all = A.reduce((a, b) => a + b, 0);
    push(0, ["Cắt mảng thành từng số lẻ", "Cut the array into single numbers"], [`Mỗi lần cắt một đoạn làm hai. Phần nào <b>dài hơn 1</b> thì tổng phải ít nhất <b>${m}</b>.`, `Each cut splits a piece in two. A part <b>longer than 1</b> must sum to at least <b>${m}</b>.`], {});
    push(0, answer ? ["Được", "Yes, it can be done"] : ["Không được", "No, it cannot be done"], n <= 2 ? ["Mảng dài 1 hoặc 2 thì <b>luôn được</b>.", "Length 1 or 2 <b>always works</b>."] : answer ? [`Nhờ cặp <b>${A[w]}, ${A[w + 1]}</b>.`, `Thanks to the pair <b>${A[w]}, ${A[w + 1]}</b>.`] : ["Không cặp kề nhau nào đủ lớn.", "No neighbouring pair is large enough."], { w: n > 2 && w >= 0 ? w : null });
    push(1, ["Thử mọi chỗ cắt?", "Try every place to cut?"], ["Tính cho mọi đoạn tốn <b>O(n³)</b>. Chạy được, nhưng có điều đơn giản hơn nhiều.", "Working out every piece takes <b>O(n³)</b>. It runs, but there is something far simpler."], {});
    if (n > 2) push(2, ["Nghĩ về lần cắt cuối cùng", "Think about the last cut"], [`Trước khi ra hai số lẻ phải có một <b>đoạn dài 2</b>. Đoạn đó hợp lệ khi tổng ≥ ${m}.`, `Before the last two singles there was a <b>piece of length 2</b>. It was legal only if its sum is ≥ ${m}.`], { sum: sm, lines: [1, 2] }); else push(2, ["Mảng quá ngắn: luôn được", "Too short to fail"], ["Cắt ra chỉ còn các số lẻ, không cần điều kiện tổng.", "Cutting leaves only single numbers, so no sum is checked."], { lines: [0] });
    if (n > 2 && sm) { for (let i = 0; i < P.length && (w < 0 || i <= w); i++) push(2, [`${A[i]} + ${A[i + 1]} = ${P[i]}`, `${A[i]} + ${A[i + 1]} = ${P[i]}`], P[i] >= m ? [`≥ ${m}: <b>cặp này đủ</b>.`, `≥ ${m}: <b>this pair is enough</b>.`] : [`Nhỏ hơn ${m}.`, `Less than ${m}.`], { sum: true, i, lines: [1, 2] }); if (w >= 0) { let l = 0, q = n - 1; const cut = []; while (l < w || q > w + 1) { const L = l < w, z = L ? l : q; if (L) l++; else q--; cut.push(z); push(2, [`Gọt số ${A[z]} ở ${L ? "đầu" : "cuối"}`, `Peel ${A[z]} off the ${L ? "front" : "back"}`], [`Phần còn lại chứa cặp ${A[w]}, ${A[w + 1]} nên tổng <b>vẫn ≥ ${m}</b>.`, `What stays contains ${A[w]}, ${A[w + 1]}, so its sum is <b>still ≥ ${m}</b>.`], { cut: [...cut], l, q, w, lines: [2] }); } push(2, ["Cắt nốt cặp cuối", "Cut the last pair"], ["Hai số lẻ thì không cần điều kiện gì.", "Two single numbers need no condition."], { cut: A.map((_, i) => i), l: 1, q: 0, lines: [2] }); } } else if (n > 2) push(2, ["Tìm một cặp đủ lớn", "Look for one large pair"], [answer ? `Có cặp tổng ${P[w]}.` : "Không có cặp nào.", answer ? `A pair sums to ${P[w]}.` : "There is none."], { lines: [1, 2] });
    end(answer ? ["Cắt hết được: <b>đúng</b>.", "Fully split: <b>true</b>."] : ["Không cắt hết được: <b>sai</b>.", "It cannot be split: <b>false</b>."], ["Xem mỗi cặp một lần: <b>O(n)</b>.", "One look per pair: <b>O(n)</b>."], ["Trông như quy hoạch động? Thử tìm <b>điều kiện cần ở bước cuối</b> rồi xem nó có đủ không.", "Looks like dynamic programming? Find <b>what the last step needs</b>, then ask if that is enough."], { w: n > 2 && w >= 0 ? w : null, lines: [n <= 2 ? 0 : answer ? 2 : 3] });
    return { answer, steps, A, m, sm, n, answer, P };
  },

  draw(st, g, { A, m, sm, n, answer, P }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const c = Math.min(46, (W - 16) / (n + 0.6)), cut = st.cut || [], gap = (i) => { let z = 0; for (let k = 1; k <= i; k++) if (cut.includes(k) || cut.includes(k - 1)) z += 1; return z; }, tot = gap(n - 1), e = cut.length ? Math.min(8, (W - 16 - c * n) / Math.max(1, tot)) : 0, X = (i) => W / 2 + (i + 0.5 - n / 2) * c + (gap(i) - tot / 2) * e, yy = y + 20; A.forEach((v, i) => g.box("a" + i, X(i), yy, c - 5, 36, { t: String(v), size: 17, bold: true, ...look(cut.includes(i) ? "g2" : st.cut ? (i === st.w || i === st.w + 1 ? "g1!" : "g0") : st.w != null ? (i === st.w || i === st.w + 1 ? "g2!" : "") : st.i != null ? (i === st.i || i === st.i + 1 ? (P[st.i] >= m ? "g2!" : "g1!") : "") : "") })); y = yy + 28; if (st.sum) { P.forEach((v, i) => { const on = st.i == null || i <= st.i, x = (X(i) + X(i + 1)) / 2; g.box("p" + i, x, y + 14, Math.min(34, c - 6), 26, { t: on ? String(v) : "", size: 13, ...look(on ? (v >= m ? "g2!" : i === st.i ? "red!" : "red") : "~") }); }); y += 34; note("nn", ["hàng dưới: tổng của hai số kề nhau", "lower row: sums of neighbours"], { size: 12.5 }); } }
    chips("z", [`m = ${m}`], () => "soft", { size: 13 });
    if (st.done) ans(answer ? ["được", "yes"] : ["không được", "no"]);
    g.text("floor", 0, y, "");
  },
};
