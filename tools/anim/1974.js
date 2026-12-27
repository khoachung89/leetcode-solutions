const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1974, Minimum Time to Type Word Using Special Typewriter. After typing a letter the pointer sits on it, so every hop is independent; take the shorter way round the circle of 26 letters and add one second per letter typed. Viewers play, pause, step or scrub, switch language, change speed and try random words of 3 to 6 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bza"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["zjpc"] },
    ex1: { name: ["Một chữ lặp lại", "One letter repeated"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => String.fromCharCode(97 + r(0, 25))).join("")];
  },
  code: [
    "total = 0",
    "cur = 0    # 'a'",
    "for ch in word:",
    "    nxt = ord(ch) - ord(\"a\")",
    "    d = abs(nxt - cur)",
    "    total += min(d, 26 - d) + 1",
    "    cur = nxt",
    "return total",
  ],

  record([w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, L = "abcdefghijklmnopqrstuvwxyz", H = []; let cur = 0, tot = 0, fwd = 0;
    for (const ch of w) { const x = L.indexOf(ch), f = (x - cur + 26) % 26, b = (26 - f) % 26, m = Math.min(f, b), dir = f <= b ? 1 : -1; tot += m + 1; fwd += f + 1; H.push({ from: cur, x, f, b, m, dir, tot }); cur = x; }
    const answer = tot; { let best = new Map([[0, 0]]); let p = 0, s = 0; for (const ch of w) { const x = L.indexOf(ch); let d = 0; while ((p + d) % 26 !== x && (p - d + 26) % 26 !== x) d++; s += d + 1; p = x; } if (s !== answer) throw new Error("recorded run differs from a step-by-step search"); }
    let far = 0; H.forEach((h, i) => { if (h.f > H[far].f) far = i; }); const way = (h, dir, len) => Array.from({ length: len + 1 }, (_, i) => (h.from + dir * i + 26 * 26) % 26), cost = H.map((h) => h.m + 1), F = H[far];
    const word = w.length > 12 ? w.slice(0, 12) + "…" : w;
    push(0, [`Gõ "${word}" trên vòng 26 chữ`, `Type "${word}" on a circle of 26 letters`], ["Con trỏ bắt đầu ở <b>a</b>. Xoay sang chữ bên cạnh mất <b>1 giây</b>, gõ chữ đang trỏ cũng mất <b>1 giây</b>.", "The pointer starts at <b>a</b>. Turning to a neighbouring letter takes <b>1 second</b>, and typing the letter takes <b>1 second</b>."], { cur: 0, k: 0 });
    push(0, [`Đáp án: ${num(answer)} giây`, `The answer: ${numE(answer)} second${es(answer)}`], [`Xoay ${num(answer - n)} bước và gõ ${num(n)} lần.`, `${numE(answer - n)} step${es(answer - n)} of turning and ${numE(n)} letter${es(n)} typed.`], { cur: 0, k: n });
    push(1, fwd > answer ? [`Chỉ xoay một chiều: ${num(fwd)} giây`, `Turning one way only: ${numE(fwd)} seconds`] : ["Chỉ xoay một chiều?", "Turning one way only?"], fwd > answer ? [`Từ ${L[F.from]} tới ${L[F.x]} theo chiều kim đồng hồ mất tận <b>${F.f} bước</b>, trong khi đi ngược lại chỉ ${F.b}.`, `Going clockwise from ${L[F.from]} to ${L[F.x]} takes <b>${F.f} steps</b>, while the other way takes only ${F.b}.`] : ["Từ này không phải vòng xa nên vẫn đúng. Nhưng từ a tới z thì mất 25 bước thay vì 1.", "This word never needs the long way, so it still works. But a to z would take 25 steps instead of 1."], fwd > answer ? { cur: F.from, to: F.x, path: way(F, 1, F.f), bad: 1, k: 0 } : { cur: 0, k: 0 });
    push(1, ["Mỗi chặng tự chọn đường ngắn", "Each hop takes its own short way"], ["Gõ xong thì con trỏ <b>luôn nằm ở chữ vừa gõ</b>, đi đường nào cũng vậy. Các chặng không ảnh hưởng nhau, nên cứ lấy <b>đường ngắn hơn</b>.", "After typing, the pointer <b>always sits on that letter</b>, whichever way it came. Hops do not affect each other, so just take the <b>shorter way</b>."], { cur: 0, k: 0 });
    H.forEach((h, i) => push(2, h.m ? [`${L[h.from]} → ${L[h.x]}: xoay ${h.m}, gõ 1`, `${L[h.from]} → ${L[h.x]}: turn ${h.m}, type 1`] : [`Đang ở ${L[h.x]} rồi: chỉ gõ`, `Already on ${L[h.x]}: just type`], h.m ? [`Xuôi ${h.f} bước, ngược ${h.b} bước. ${h.f === h.b ? "Hai đường bằng nhau" : h.dir > 0 ? "Đi xuôi" : "Đi ngược"}. Tổng: <b>${num(h.tot)}</b> giây.`, `Clockwise ${h.f}, counter-clockwise ${h.b}. ${h.f === h.b ? "Both ways are equal" : h.dir > 0 ? "Go clockwise" : "Go counter-clockwise"}. Total: <b>${numE(h.tot)}</b> seconds.`] : [`Không phải xoay. Tổng: <b>${num(h.tot)}</b> giây.`, `No turning needed. Total: <b>${numE(h.tot)}</b> second${es(h.tot)}.`], { cur: h.from, to: h.x, path: way(h, h.dir, h.m), k: i + 1, now: i, fb: [h.f, h.b], lines: i ? [2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6] }));
    end([`Ít nhất <b>${num(answer)}</b> giây.`, `The fastest way takes <b>${numE(answer)}</b> second${es(answer)}.`], ["Mỗi chữ một phép tính: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One calculation per letter: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Trên vòng tròn n chỗ, khoảng cách là <b>min(d, n − d)</b>. Các chặng độc lập thì tối ưu từng chặng là đủ.", "On a circle of n places, the distance is <b>min(d, n − d)</b>. When hops are independent, the best of each is the best of all."], { cur: H[n - 1].x, k: n, lines: [7] });
    return { answer, steps, w, n, cost, H, L, as: num(answer) };
  },

  draw(st, g, { w, n, cost, H, L, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const set = new Set(st.path || []), R = Math.min(128, W / 2 - 22), q = ring("r", [...L], (v, i) => (i === st.to ? (st.bad ? "red#" : "g1#") : i === st.cur ? "g0#" : set.has(i) ? (st.bad ? "red" : "g1") : st.done && w.includes(v) ? "g2" : "line"), { R, r: 13 }), here = st.to ?? st.cur, [a, b] = q.at(here, R - 50), [c, d] = q.at(here, R - 19);
    g.line("hand", a, b, c, d, { c: st.bad ? "red" : st.to === undefined ? "g0" : "g1", w: 3, arrow: true });
    if (st.fb) { g.text("c1", W / 2, q.cy - 12, g.t(["xuôi ", "clockwise "]) + st.fb[0], { size: 14.5, bold: true, c: st.fb[0] <= st.fb[1] ? "g1" : "soft" }); g.text("c2", W / 2, q.cy + 12, g.t(["ngược ", "counter "]) + st.fb[1], { size: 14.5, bold: true, c: st.fb[1] <= st.fb[0] ? "g1" : "soft" }); }
    if (st.bad) g.text("c1", W / 2, q.cy, g.t([`${st.path.length - 1} bước`, `${st.path.length - 1} steps`]), { size: 15, bold: true, c: "red" });
    y += 6; table("w", [[...w], [...w].map((_, i) => (i < st.k ? String(cost[i]) : ""))], (v, i, j) => (st.now === j ? (i ? "g1" : "g1#") : i ? (j < st.k ? "g2" : "line-") : "g0"), { side: [["chữ", "letter"], ["giây", "seconds"]], sw: 64 });
    if (st.done) ans([`${as} giây`, `${as.replace(".", ",")} second${as === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
