const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2601, Prime Subtraction Operation. Make each number as small as possible while still above the one before it, because that leaves the most room for the rest. The part cut off is the largest prime that fits; the line shows the level to stay above. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 10, 9, 14, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 9, 6, 10]] },
    ex1: { name: ["Không cứu được", "Beyond help"], input: [[5, 8, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), (() => { let b = 3; return () => (b += r(0, 3), r(1, 9) < 3 ? r(1, 6) : b); })())];
  },
  code: [
    ["trước = 0", "prev = 0"],
    ["với mỗi x từ trái sang phải:", "for each x from left to right:"],
    ["    p = số nguyên tố lớn nhất nhỏ hơn x − trước", "    p = largest prime below x − prev"],
    ["    có p thì x = x − p          (nhỏ nhất có thể, vẫn lớn hơn trước)", "    if p exists:   x = x − p          (as small as possible, still above prev)"],
    ["    x ≤ trước:   trả về sai", "    x ≤ prev:   return false"],
    ["    trước = x", "    prev = x"],
    ["trả về đúng", "return true"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v <= 60), pr = (v) => { if (v < 2) return false; for (let d = 2; d * d <= v; d++) if (v % d === 0) return false; return true; }, T = [], P = [], F = []; let b = 0, answer = true; for (let i = 0; i < n; i++) { let p = A[i] - b - 1; while (p > 1 && !pr(p)) p--; if (p < 2) p = 0; const x = A[i] - p, bad = x <= b; P.push(p); F.push(x); if (sm) T.push({ i, p, x, b, bad }); if (bad) { answer = false; break; } b = x; } const k0 = F.length;
    let gb = 0, gi = -1; for (let i = 0; i < n; i++) { if (A[i] <= gb) { gi = i; break; } gb = A[i]; }
    push(0, ["Làm mảng tăng dần", "Make the array increase"], ["Mỗi số được trừ <b>nhiều nhất một lần</b> một số nguyên tố <b>nhỏ hơn nó</b>. Có làm được không?", "Each number may lose <b>at most one</b> prime <b>smaller than itself</b>. Can the array become strictly increasing?"], {});
    push(0, answer ? ["Làm được", "Yes, it can"] : ["Không làm được", "No, it cannot"], answer ? [sm ? `Thành <b>${F.join(", ")}</b>.` : "Có cách trừ phù hợp.", sm ? `It becomes <b>${F.join(", ")}</b>.` : "There is a way."] : ["Có một số không thể lớn hơn số trước nó.", "Some number cannot get above the one before."], { k: k0, fin: true });
    push(1, ["Chỉ trừ khi bị sai thứ tự?", "Subtract only when out of order?"], gi > 0 ? [`Giữ nguyên ${A[gi - 1]} thì ${A[gi]} đứng sau không thể lớn hơn. Phải <b>hạ từ trước</b>.`, `Keep ${A[gi - 1]} and the ${A[gi]} after it can never be larger. It must be <b>lowered earlier</b>.`] : ["Mảng này đã tăng sẵn, nhưng thường phải <b>hạ số phía trước</b> để chừa chỗ.", "This one already increases, but often an <b>earlier number</b> must come down."], { bad: gi > 0 ? gi : null });
    push(2, ["Càng nhỏ càng tốt", "The smaller the better"], ["Số phía sau chỉ cần <b>lớn hơn</b> số này. Hạ nó xuống thấp nhất không bao giờ thiệt.", "Later numbers only need to be <b>larger</b>. Lowering this one as far as possible never hurts."], { k: 0, lines: [0] });
    T.forEach((t) => push(2, t.bad ? [`${A[t.i]} không lớn hơn ${t.b}`, `${A[t.i]} is not above ${t.b}`] : t.p ? [`${A[t.i]} − ${t.p} = ${t.x}`, `${A[t.i]} − ${t.p} = ${t.x}`] : [`Giữ nguyên ${A[t.i]}`, `Keep ${A[t.i]}`], t.bad ? ["Trừ thêm chỉ nhỏ đi nữa: <b>dừng, không được</b>.", "Subtracting only makes it smaller: <b>stop, impossible</b>."] : t.p ? [`Cần lớn hơn ${t.b}. ${t.p} là số nguyên tố lớn nhất <b>nhỏ hơn ${A[t.i] - t.b}</b>.`, `It must exceed ${t.b}. ${t.p} is the largest prime <b>below ${A[t.i] - t.b}</b>.`] : [`Không có số nguyên tố nào nhỏ hơn ${A[t.i] - t.b}.`, `There is no prime below ${A[t.i] - t.b}.`], { k: t.i + 1, cur: t.i, ...t, stop: t.bad, lines: t.bad ? [1, 2, 4] : t.p ? [1, 2, 3, 5] : [1, 2, 5] })); if (!T.length) push(2, ["Hạ từng số", "Lower each number"], ["Tra số nguyên tố lớn nhất vừa đủ.", "Look up the largest prime that fits."], { lines: [1, 2, 3, 4, 5] });
    end(answer ? ["Đáp án: <b>được</b>.", "The answer: <b>yes</b>."] : ["Đáp án: <b>không</b>.", "The answer: <b>no</b>."], ["Lập sẵn bảng số nguyên tố, mỗi số tìm nhị phân: <b>O(n log M)</b>.", "Sieve primes once, then search: <b>O(n log M)</b>."], ["Phải tăng dần? <b>Tham lam</b>: giữ số hiện tại thấp nhất có thể.", "Must increase? <b>Greedy</b>: keep the current number as low as possible."], { k: k0, fin: true, lines: answer ? [6] : [4] });
    return { answer, steps, A, P, F, n, sm, answer };
  },

  draw(st, g, { A, P, F, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const k = st.k || 0, H = 100, mx = Math.max(...A), sw = 46, cw = Math.min(42, (W - 16 - sw) / n), x0 = W / 2 - (cw * n + sw) / 2 + sw, X = (i) => x0 + cw * (i + 0.5), top = y + 6, base = top + H, h = (v) => v / mx * H; A.forEach((v, i) => { const dn = i < k, a = dn ? F[i] : v; g.box("b" + i, X(i), base - Math.max(3, h(a)) / 2, cw - 8, Math.max(3, h(a)), { r: 3, c: (i === st.cur && st.stop) || i === st.bad || (st.fin && !answer && i === F.length - 1) ? "red" : dn ? "g2" : "g0", fill: "tint", on: i === st.cur }); if (dn && P[i]) g.box("d" + i, X(i), base - h(a) - h(P[i]) / 2, cw - 8, h(P[i]), { r: 3, c: "g1", fill: "pane", dash: true }); }); if (st.cur != null && st.b) { const yy = base - h(st.b); g.line("q", X(st.cur - 1) - cw / 2, yy, X(st.cur) + cw / 2, yy, { c: "ink", w: 2, dash: true, layer: 2 }); } y = base + 8; table("t", [A, P.concat(Array(n - P.length).fill(0)).map((p, i) => (i < k ? (p ? "−" + p : "–") : "")), A.map((_, i) => (i < k ? F[i] : ""))], (v, i, j) => (v === "" ? "~" : i === 2 ? ((j === st.cur && st.stop) || (st.fin && !answer && j === F.length - 1) ? "red!" : j === st.cur ? "g2!" : "g2") : i === 1 ? (v === "–" ? "-" : "g1") : j === st.bad ? "red!" : j === st.cur ? "g0!" : ""), { side: [["số", "number"], ["trừ", "minus"], ["còn", "left"]].map((q) => g.t(q)), sw, max: 42, h: 28, size: 14 }); }
    if (st.done) ans(answer ? ["được", "yes"] : ["không", "no"]);
    g.text("floor", 0, y, "");
  },
};
