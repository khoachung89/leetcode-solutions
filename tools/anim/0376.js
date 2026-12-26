const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 376, Wiggle Subsequence. Draw the numbers as a path over hills. The best wiggle takes one point at every peak and every valley, so counting the changes of direction is all there is to do. Viewers play, pause, step or scrub, switch language, change speed and try random five to ten numbers from 0 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 7, 4, 4, 9, 12, 5, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 7, 4, 9, 2, 5]] },
    ex1: { name: ["Chỉ có tăng", "Only rising"], input: [[1, 2, 3, 5, 6, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => r(0, 12))];
  },
  code: [
    ["lên = 1,     xuống = 1", "up = 1,     down = 1"],
    ["với mỗi số, so với số NGAY TRƯỚC:", "for each number, compare with the one JUST BEFORE:"],
    ["    lớn hơn:     lên = xuống + 1", "    larger:     up = down + 1"],
    ["    nhỏ hơn:     xuống = lên + 1", "    smaller:     down = up + 1"],
    ["    bằng nhau:     không đổi gì", "    equal:     nothing changes"],
    ["trả về max(lên, xuống)", "return max(up, down)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let u = 1, d = 1, dir = 0; const pk = [0]; for (let i = 1; i < n; i++) { const t = Math.sign(A[i] - A[i - 1]), pu = u, pd = d; if (t > 0) u = d + 1; else if (t < 0) d = u + 1; let mv = 0; if (t && t !== dir) { pk.push(i); dir = t; } else if (t) { pk[pk.length - 1] = i; mv = 1; } S.push({ i, t, u, d, pu, pd, mv, pk: [...pk] }); } const answer = Math.max(u, d); if (pk.length !== answer) throw new Error("picks"); const sm = n <= 12, kp = pk.map((i) => A[i]), sh = (f) => kp.slice(0, 12).map(f).join(", ") + (kp.length > 12 ? ", …" : "");
    push(0, ["Dãy con lượn sóng dài nhất", "The longest wiggling subsequence"], ["Bỏ bớt vài số (giữ thứ tự) sao cho phần còn lại <b>lên rồi xuống rồi lên</b>… xen kẽ, hoặc bắt đầu bằng xuống. Giữ được nhiều nhất mấy số?", "Drop some numbers, keeping the order, so that the rest goes <b>up, then down, then up</b>… in turn, or starts with down. How many can stay at most?"], { k: 0 });
    push(0, [`Giữ được ${num(answer)} số`, `${numE(answer)} can stay`], [`Ví dụ <b>${sh(num)}</b>.`, `For example <b>${sh(numE)}</b>.`], { k: 0, fi: 1 });
    push(1, ["Với mỗi số, dò mọi số đứng trước?", "For each number, look at all before it?"], ["Làm như dãy con tăng dài nhất thì đúng, nhưng mất <b>O(n²)</b>. Ở đây có hình dạng đặc biệt nên không cần dò xa đến vậy.", "Working as for the longest rising subsequence is correct, but costs <b>O(n²)</b>. The special shape here makes looking that far back needless."], { k: 0 });
    push(2, ["Vẽ ra: chỉ cần các đỉnh và đáy", "Draw it: only peaks and valleys matter"], ["Trên một đoạn dốc đi lên liền nhau, chỉ lấy <b>điểm cao nhất</b> là lợi nhất. Vậy mỗi lần <b>đổi hướng</b> thì được thêm một số. Chỉ so với số ngay trước.", "Along one unbroken climb only <b>its highest point</b> is worth taking. So each <b>change of direction</b> adds one number. Compare only with the one just before."], { k: 1, pk: [0], u: 1, d: 1, lines: [0] });
    if (sm) S.forEach((t) => { const a = num(A[t.i - 1]), b = num(A[t.i]), x = numE(A[t.i - 1]), y1 = numE(A[t.i]); push(2, t.t === 0 ? [`${a} rồi ${b}: đi ngang, bỏ qua`, `${x} then ${y1}: flat, skip`] : t.mv ? [`${a} rồi ${b}: vẫn đang ${t.t > 0 ? "lên" : "xuống"}`, `${x} then ${y1}: still going ${t.t > 0 ? "up" : "down"}`] : [`${a} rồi ${b}: ${t.i === 1 || t.pk.length === 2 ? "bắt đầu" : "đổi sang"} đi ${t.t > 0 ? "lên" : "xuống"}`, `${x} then ${y1}: ${t.pk.length === 2 ? "start going" : "turn"} ${t.t > 0 ? "up" : "down"}`], t.t === 0 ? ["Hai số bằng nhau thì không tính là lên hay xuống.", "Equal numbers count as neither up nor down."] : t.mv ? [`${t.t > 0 ? "lên = xuống + 1" : "xuống = lên + 1"} vẫn ra <b>${t.t > 0 ? t.u : t.d}</b>. Chỉ dời điểm được chọn từ ${a} tới ${b}.`, `${t.t > 0 ? "up = down + 1" : "down = up + 1"} is still <b>${t.t > 0 ? t.u : t.d}</b>. Just move the chosen point from ${x} to ${y1}.`] : [`${t.t > 0 ? `lên = xuống + 1 = ${t.pd} + 1` : `xuống = lên + 1 = ${t.pu} + 1`} = <b>${t.t > 0 ? t.u : t.d}</b>.`, `${t.t > 0 ? `up = down + 1 = ${t.pd} + 1` : `down = up + 1 = ${t.pu} + 1`} = <b>${t.t > 0 ? t.u : t.d}</b>.`], { k: t.i + 1, pk: t.pk, u: t.u, d: t.d, ch: t.t, lines: t.t > 0 ? [1, 2] : t.t < 0 ? [1, 3] : [1, 4] }); }); else push(2, ["Đi một lượt", "One pass"], [`lên = ${num(u)}, xuống = ${num(d)}.`, `up = ${numE(u)}, down = ${numE(d)}.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Đi một lượt, nhớ hai số: <b>O(n)</b>, bộ nhớ O(1).", "One pass, two numbers kept: <b>O(n)</b>, O(1) memory."], ["<b>Vẽ dữ liệu ra</b> thường lộ ngay cách làm: ở đây là đếm số lần đổi hướng.", "<b>Drawing the data</b> often shows the way: here, count the changes of direction."], { k: n, pk, fi: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, best: pk, as: num(answer), answer };
  },

  draw(st, g, { A, n, sm, best, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(list too long to draw)"]); else { const lo = Math.min(...A), hi = Math.max(...A), cw = Math.min(56, (W - 20) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, hh = 130, yt = y + 30, Y = (v) => (hi === lo ? yt + hh / 2 : yt + hh - ((v - lo) / (hi - lo)) * hh), pk = st.fi ? best : st.pk || [], ps = new Set(pk); for (let i = 1; i < n; i++) { const on = i < st.k || st.fi, t = Math.sign(A[i] - A[i - 1]), cur = i === st.k - 1 && !st.fi; g.line("e" + i, X(i - 1), Y(A[i - 1]), X(i), Y(A[i]), { c: !on ? "line" : t > 0 ? "g2" : t < 0 ? "red" : "soft", w: cur ? 5 : on ? 2.8 : 1.8 }); } for (let q = 1; q < pk.length; q++) if (pk[q] - pk[q - 1] > 1) g.line("pk" + q, X(pk[q - 1]), Y(A[pk[q - 1]]), X(pk[q]), Y(A[pk[q]]), { c: "g0", w: 1.6, dash: true }); A.forEach((v, i) => { const p = ps.has(i), up = (i === 0 ? A[1] ?? v : A[i - 1]) <= v; g.box("d" + i, X(i), Y(v), p ? 16 : 9, p ? 16 : 9, { t: "", r: p ? 8 : 4.5, c: p ? "g0" : i < st.k || st.fi ? "soft" : "line", fill: "solid", layer: 2 }); g.text("n" + i, X(i), Y(v) + (i === 0 ? (up ? -19 : 19) : up ? -19 : 19), String(v), { size: 14.5, bold: p, c: p ? "g0" : "soft" }); }); y = yt + hh + 34; if (st.u) chips("ud", [[`lên ${st.u}`, `up ${st.u}`], [`xuống ${st.d}`, `down ${st.d}`]], (v, i) => (i ? (st.ch < 0 ? "red!" : "red") : st.ch > 0 ? "g2!" : "g2"), { size: 15, h: 30 }); else y += 36; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
