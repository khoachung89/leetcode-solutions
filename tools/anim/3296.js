const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3296, Minimum Number of Seconds to Make Mountain Height Zero. Asking how long it takes is hard, but asking whether T seconds is enough is easy, because the workers act side by side. More time never hurts, so binary search finds the smallest T that works. Viewers play, pause, step or scrub, switch language, change speed and try random mountains and workers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [3, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [2, 1, 1]] },
    ex1: { name: ["Chỉ một người làm", "A single worker"], input: [5, [1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = arr(r(1, 3), () => r(1, 4)); w.splice(r(0, w.length), 0, r(1, 2)); return [r(3, 7), w];
  },
  code: [
    ["thấp = 1,     cao = giờ của người nhanh nhất làm một mình", "low = 1,     high = time for the fastest worker alone"],
    ["khi thấp < cao:", "while low < high:"],
    ["    T = ở giữa thấp và cao", "    T = halfway between low and high"],
    ["    mỗi người:   x lớn nhất mà   t × (1 + 2 + … + x) ≤ T", "    each worker:   largest x with   t × (1 + 2 + … + x) ≤ T"],
    ["    cộng các x lại ≥ H:   cao = T          (đủ, thử ít hơn)", "    the x's add up to ≥ H:   high = T          (enough, try less)"],
    ["    ngược lại:   thấp = T + 1", "    otherwise:   low = T + 1"],
    ["trả về thấp", "return low"],
  ],

  record([H, W0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mn = Math.min(...W0), top = mn * (H * (H + 1) / 2), ds = (t, T) => { const c = Math.floor(T / t); let x = Math.floor((Math.sqrt(8 * c + 1) - 1) / 2); while (x * (x + 1) / 2 > c) x--; while ((x + 1) * (x + 2) / 2 <= c) x++; return x; }, sm = top <= 60 && W0.length <= 5, T = []; let lo = 1, hi = top; while (lo < hi) { const m = lo + Math.floor((hi - lo) / 2); const X = sm ? W0.map((t) => ds(t, m)) : []; let s = 0; for (const t of W0) { s += ds(t, m); if (!sm && s >= H) break; } const ok = s >= H; T.push({ lo, hi, m, X, s, ok }); if (ok) hi = m; else lo = m + 1; } const answer = lo, XA = sm ? W0.map((t) => ds(t, answer)) : [];
    push(0, [`Hạ ngọn núi cao ${num(H)}`, `Bring down a mountain of height ${numE(H)}`], ["Người hệ số t làm đơn vị thứ nhất mất t giây, thứ hai 2t, thứ ba 3t… Mọi người làm <b>cùng lúc</b>.", "A worker with factor t needs t seconds for the first unit, 2t for the second, 3t for the third… All work <b>at once</b>."], {});
    push(0, [`Ít nhất ${num(answer)} giây`, `At least ${numE(answer)} second${es(answer)}`], sm ? [`Khi đó họ làm được ${XA.join(" + ")} = ${num(XA.reduce((a, b) => a + b, 0))} đơn vị.`, `By then they finish ${XA.join(" + ")} = ${numE(XA.reduce((a, b) => a + b, 0))} units.`] : ["Sớm hơn một giây là không đủ.", "One second less is not enough."], { m: answer, X: XA, ok: true });
    push(1, ["Giao từng đơn vị một?", "Hand out one unit at a time?"], ["Luôn giao cho người xong sớm nhất: đúng, nhưng <b>H lần</b> và phải lập luận kỹ.", "Always give it to whoever finishes first: right, but <b>H rounds</b> and a careful proof."], {});
    push(2, ["Hỏi ngược: T giây có đủ không?", "Ask instead: is T seconds enough?"], ["Mỗi người cứ làm hết sức trong T giây, rồi cộng lại. Đủ rồi thì <b>thêm giờ vẫn đủ</b>, nên tìm nhị phân được.", "Everyone does all they can in T seconds; add it up. Enough stays enough <b>with more time</b>, so binary search works."], { lines: [0] });
    T.slice(0, 14).forEach((t) => push(2, [`Thử T = ${num(t.m)}: ${t.ok ? "đủ" : "chưa đủ"}`, `Try T = ${numE(t.m)}: ${t.ok ? "enough" : "not enough"}`], [`${sm ? `${t.X.join(" + ")} = <b>${num(t.s)}</b>` : "Tổng"} ${t.ok ? "≥" : "<"} ${num(H)}. ${t.ok ? `Tìm tiếp từ ${num(t.lo)} tới ${num(t.m)}.` : `Tìm tiếp từ ${num(t.m + 1)} tới ${num(t.hi)}.`}`, `${sm ? `${t.X.join(" + ")} = <b>${numE(t.s)}</b>` : "The sum is"} ${t.ok ? "≥" : "<"} ${numE(H)}. ${t.ok ? `Search on from ${numE(t.lo)} to ${numE(t.m)}.` : `Search on from ${numE(t.m + 1)} to ${numE(t.hi)}.`}`], { ...t, lines: t.ok ? [1, 2, 3, 4] : [1, 2, 3, 5] }));
    if (!T.length) push(2, ["Chỉ có một khả năng", "Just one possibility"], ["Thấp đã bằng cao.", "Low already equals high."], { lines: [1] });
    end([`Ít nhất <b>${num(answer)}</b> giây.`, `At least <b>${numE(answer)}</b> second${es(answer)}.`], ["Mỗi lần thử hỏi mọi người một lượt: <b>O(w × log(kết quả lớn nhất))</b>.", "Each try asks every worker once: <b>O(w × log(largest answer))</b>."], ["“Ít nhất bao nhiêu” mà kiểm tra thì dễ? <b>Tìm nhị phân trên đáp án</b>.", "“What is the least” when checking is easy? <b>Binary search the answer</b>."], { m: answer, X: XA, ok: true, lines: [6] });
    return { answer, steps, H, W0, top, sm };
  },

  draw(st, g, { H, W0, top, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(thời gian quá dài để vẽ)", "(times too long to draw)"]); else { const u = (Math.min(W, 640) - 62) / top, x0 = W / 2 - top * u / 2 + 18, X = (v) => x0 + v * u, y0 = y + 6; W0.forEach((t, i) => { const cy = y0 + 14 + i * 34; g.text("l" + i, x0 - 26, cy, "t = " + t, { size: 13 }); for (let j = 1, s = 0; s + j * t <= top; s += j * t, j++) { const dn = st.X && j <= st.X[i], w = j * t * u; g.box("s" + i + "_" + j, X(s) + w / 2, cy, Math.max(2, w - 1.5), 26, { t: w >= 15 ? j : "", size: 13, bold: true, r: 3, ...look(dn ? (st.ok ? "g2" : "g1") : st.X ? "-" : "g0") }); } }); y = y0 + W0.length * 34 + 2; g.line("ax", X(0), y, X(top), y, { c: "soft", w: 1.5 }); const sp = Math.max(1, Math.ceil(24 / u)); for (let v = 0; v <= top; v += sp) if (st.m == null || Math.abs(v - st.m) * u > 18) g.text("x" + v, X(v), y + 12, v, { size: 12 }); if (st.m != null) { g.line("m", X(st.m), y0 - 4, X(st.m), y + 3, { c: st.ok ? "g2" : "red", w: 3, layer: 2 }); g.text("mt", X(st.m), y + 12, st.m, { size: 14, bold: true, c: st.ok ? "g2" : "red" }); }
    if (st.lo != null) { const h = y + 27; g.box("rg", (X(st.lo) + X(st.hi)) / 2, h, Math.max(4, (st.hi - st.lo) * u), 7, { t: "", r: 3, ...look("g3#") }); y = h + 10; note("rn", [`tím: còn tìm trong ${st.lo}–${st.hi}`, `purple: still searching ${st.lo}–${st.hi}`], { size: 13 }); chips("z", [[`làm được: ${st.s}`, `done: ${st.s}`], [`cần: ${H}`, `needed: ${H}`]], (_, i) => (i ? "" : st.ok ? "g2!" : "red!"), { size: 14 }); } else { y += 24; note("n", ["mỗi khối: một đơn vị độ cao", "each block: one unit of height"], { size: 13 }); } }
    if (st.done) ans([`${answer} giây`, `${answer} second${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
