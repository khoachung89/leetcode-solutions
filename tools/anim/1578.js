const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1578, Minimum Time to Make Rope Colorful. Balloons of one color standing together form a group, and only one of each group may stay. Keep the one that is slowest to remove, and take away the cheaper of the kept one and each newcomer. Viewers play, pause, step or scrub, switch language, change speed and try random colors and times.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabbbcbb", [2, 4, 5, 1, 6, 3, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abaac", [1, 2, 3, 4, 5]] },
    ex1: { name: ["Không phải gỡ quả nào", "Nothing to remove"], input: ["abab", [10, 10, 10, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), k = r(0, 2); return [arr(n, () => "abc"[r(0, k)]).join(""), arr(n, () => r(1, 9))];
  },
  code: [
    ["tổng = 0,     giữ = 0", "total = 0,     keep = 0"],
    ["với mỗi quả i,     thời gian t:", "for each balloon i,     time t:"],
    ["    khác màu quả trước:     giữ = 0     (nhóm mới)", "    color differs from the last:     keep = 0     (new group)"],
    ["    tổng + min(giữ, t)     (gỡ quả rẻ hơn)", "    total + min(keep, t)     (remove the cheaper)"],
    ["    giữ = max(giữ, t)", "    keep = max(keep, t)"],
    ["trả về tổng", "return total"],
  ],

  record([s, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, T = [], X = []; let answer = 0, kp = 0, ki = -1, nv = 0; for (let i = 0; i < n; i++) { const t = D[i], nw = !i || s[i] !== s[i - 1], ok0 = nw ? 0 : kp, oi = nw ? -1 : ki; if (nw) kp = 0; else nv += Math.min(D[i], D[i - 1]); answer += Math.min(kp, t); let rm = -1; if (!nw) { rm = t > kp ? ki : i; X.push(rm); } if (t > kp) { kp = t; ki = i; } if (n <= 10) T.push({ i, t, nw, ok0, oi, rm, ki, kp, X: X.slice(), sum: answer }); } const sm = n <= 10 && Math.max(...D) <= 999, wr = []; for (let i = 1; i < n; i++) if (s[i] === s[i - 1]) wr.push(D[i] < D[i - 1] ? i : i - 1); const ws = [...new Set(wr)], left = [...s].map((c, i) => [c, i]).filter((z) => !ws.includes(z[1])), still = left.some((z, i) => i && z[0] === left[i - 1][0]);
    push(0, ["Không hai quả cùng màu đứng cạnh nhau", "No two neighbors of the same color"], ["Số dưới mỗi quả là <b>thời gian để gỡ</b> nó. Gỡ một số quả sao cho không còn hai quả cạnh nhau cùng màu, tốn ít thời gian nhất.", "The number under each balloon is the <b>time to remove</b> it. Remove some so no two neighbors share a color, in the least total time."], { X: [] });
    push(0, [`Ít nhất ${num(answer)}`, `At least ${numE(answer)}`], X.length ? (X.length <= 8 ? [`Gỡ các quả tốn ${X.map((i) => D[i]).join(" + ")} = ${num(answer)}.`, `Remove the ones costing ${X.map((i) => D[i]).join(" + ")} = ${numE(answer)}.`] : [`Gỡ ${num(X.length)} quả.`, `Remove ${numE(X.length)} balloons.`]) : ["Không phải gỡ quả nào.", "Nothing needs removing."], { X: sm ? X : [] });
    push(1, ["So từng cặp cạnh nhau, gỡ quả rẻ hơn?", "For each neighboring pair, drop the cheaper?"], still && sm ? ["So với quả ngay trước mà không để ý nó <b>đã bị gỡ</b> thì vẫn còn hai quả cùng màu chạm nhau.", "Comparing with the one just before, even when it is <b>already gone</b>, still leaves two of the same color touching."] : ["Phải để ý: quả ngay trước có thể <b>đã bị gỡ</b> rồi. Phải so với quả <b>đang giữ</b>.", "Careful: the one just before may be <b>already gone</b>. Compare with the one <b>being kept</b>."], { X: still && sm ? ws : [], bad: still });
    push(2, ["Mỗi nhóm cùng màu giữ đúng một quả", "Each same-color group keeps one"], ["Các nhóm không ảnh hưởng nhau. Trong nhóm, giữ quả <b>tốn thời gian nhất</b>, gỡ hết quả còn lại.", "Groups do not affect each other. In a group keep the <b>most expensive</b> balloon and remove the rest."], { X: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.nw ? [`Nhóm ${s[t.i]} mới: giữ quả ${t.t}`, `New group ${s[t.i]}: keep the ${t.t}`] : [`Cùng màu ${s[t.i]}: gỡ min(${t.ok0}, ${t.t}) = ${Math.min(t.ok0, t.t)}`, `Same color ${s[t.i]}: remove min(${t.ok0}, ${t.t}) = ${Math.min(t.ok0, t.t)}`], t.nw ? ["Khác màu quả trước.", "A different color from the last."] : [`Giữ quả ${t.kp}. Tổng: <b>${t.sum}</b>.`, `Keep the ${t.kp}. Total: <b>${t.sum}</b>.`], { X: t.X, i: t.i, ki: t.ki, d: t.i + 1, lines: t.nw ? [1, 2, 3, 4] : [1, 3, 4] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Chỉ cần nhớ quả đang giữ của nhóm hiện tại.", "Just remember the kept balloon of the current group."], { X: [], lines: [1, 2, 3, 4] });
    end([`Tốn ít nhất <b>${num(answer)}</b>.`, `The least time: <b>${numE(answer)}</b>.`], ["Một lượt: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b>, memory <b>O(1)</b>."], ["Chỉ được giữ một trong mỗi nhóm? Chi phí = <b>tổng − lớn nhất</b> của nhóm.", "Only one per group may stay? The cost is <b>sum − largest</b> of the group."], { X: sm ? X : [], lines: [5] });
    return { answer, steps, s: sm ? s : "", D: sm ? D : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, D, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dây bóng quá dài để vẽ)", "(rope too long to draw)"]); else { const CL = { a: "g0", b: "g1", c: "g3", d: "g4" }, u = Math.min(44, (W - 12) / n), Xi = (i) => W / 2 + (i - (n - 1) / 2) * u, r = Math.min(17, u / 2 - 2), y0 = y + 40, yr = y0 + 48; g.line("rope", Xi(0) - u / 2, yr, Xi(n - 1) + u / 2, yr, { c: "soft", w: 2 }); [...s].forEach((c, i) => { const cut = st.X.includes(i), wait = st.d != null && i >= st.d, yy = y0 - (cut ? 20 : 0), col = CL[c] || "g2"; if (!cut) g.line("l" + i, Xi(i), yy + r, Xi(i), yr, { c: "soft", w: 1.4 }); g.box("b" + i, Xi(i), yy, 2 * r, 2 * r, { t: c, size: 17, bold: true, r, c: cut ? "red" : col, fill: "tint", dash: cut, dim: wait, on: st.i === i || st.ki === i }); g.text("t" + i, Xi(i), yr + 15, String(D[i]), { size: 15, bold: true, c: cut ? "red" : st.ki === i ? "g2" : "ink" }); }); y = yr + 30; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
