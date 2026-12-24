const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4023, Elevator Requests II. Served floors always form one stretch around the start, so a small table over floors done below and above, with the elevator at either end, is enough; each second costs the number of requests still waiting. Viewers play, pause, step or scrub, switch language, change speed and try random floors. It reads like an interval DP visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, 5, [4, 9, 0, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, 5, [0, 2, 9]] },
    here: { name: ["Có yêu cầu ngay tại chỗ", "A request right here"], input: [8, 3, [3, 7, 1]] },
  },
  random() {
    const s = 3 + Math.floor(Math.random() * 4), pick = (a, m) => a.sort(() => Math.random() - .5).slice(0, m), lo = pick(Array.from({ length: s }, (_, i) => i), 1 + Math.floor(Math.random() * 2)), hi = pick(Array.from({ length: 9 - s }, (_, i) => s + 1 + i), 1 + Math.floor(Math.random() * 2));
    return [10, s, [...lo, ...hi].sort(() => Math.random() - .5)];
  },
  code: [
    ["# cost[a][b][side]: đã xong a tầng dưới, b tầng trên", "# cost[a][b][side]: a floors done below, b above"],
    "cost[0][0] = 0",
    "for a, b with a + b growing:",
    ["    wait = số yêu cầu chưa xong trước bước này", "    wait = requests not served before this move"],
    ["    # đứng ở đầu dưới: vừa ghé tầng dưới thứ a", "    # at the lower end: just reached the a-th floor below"],
    "    cost[a][b][LOW] = min(cost[a-1][b][s] + dist * wait for s)",
    ["    # đứng ở đầu trên: vừa ghé tầng trên thứ b", "    # at the upper end: just reached the b-th floor above"],
    "    cost[a][b][HIGH] = min(cost[a][b-1][s] + dist * wait for s)",
    "return min(cost[A][B])",
  ],

  record([n, start, requests]) {
    const steps = [], lo = requests.filter((x) => x < start).sort((a, b) => b - a), hi = requests.filter((x) => x > start).sort((a, b) => a - b), A = lo.length, B = hi.length, K = A + B, abs = Math.abs, es = (x) => (x === 1 ? "" : "s"), at = (a, b, s) => s ? b ? hi[b - 1] : start : a ? lo[a - 1] : start;
    const cost = Array.from({ length: A + 1 }, () => Array.from({ length: B + 1 }, () => [null, null])); cost[0][0] = [{ c: 0, prev: null, f: start }, { c: 0, prev: null, f: start }];
    for (let d = 1; d <= K; d++) for (let a = Math.max(0, d - B); a <= Math.min(A, d); a++) { const b = d - a, w = K - d + 1; for (const s of [0, 1]) { const pa = s ? a : a - 1, pb = s ? b - 1 : b; if (pa < 0 || pb < 0) continue; const f = at(a, b, s); for (const q of [0, 1]) { const p = cost[pa][pb][q]; if (!p) continue; const c = p.c + abs(p.f - f) * w; if (!cost[a][b][s] || c < cost[a][b][s].c) cost[a][b][s] = { c, prev: p, f, w, d: abs(p.f - f) }; } } }
    const end = cost[A][B].filter(Boolean).reduce((x, y) => y.c < x.c ? y : x), answer = end.c, order = (e) => { const o = []; for (; e.prev; e = e.prev) o.unshift(e.f); return o; };
    const walk = (o) => { const seg = [], when = new Map(requests.includes(start) ? [[start, 0]] : []); let t = 0, p = start; for (const f of o) { const e = t + abs(p - f); seg.push([t, p, e, f]); for (const r of requests) if (!when.has(r) && r >= Math.min(p, f) && r <= Math.max(p, f)) when.set(r, t + abs(p - r)); t = e; p = f; } return { seg, when: [...when], t, sum: [...when].reduce((s, x) => s + x[1], 0) }; };
    if (K <= 7) { let best = Infinity; const go = (o, left) => { if (!left.length) best = Math.min(best, walk(o).sum); left.forEach((x, i) => go([...o, x], left.filter((_, j) => j !== i))); }; go([], [...lo, ...hi]); if (best !== answer) throw new Error("the table differs from trying every order"); }
    const near = (() => { let L = [...lo, ...hi], p = start; const o = []; if (L.length > 60) return null; while (L.length) { const x = L.reduce((a, b) => abs(b - p) < abs(a - p) ? b : a); o.push(x); p = x; L = L.filter((y) => y !== x); } return walk(o); })(), best = walk(order(end)), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 40) steps.push({ part, title, text, ...extra }); }, terms = [...best.when].map((x) => x[1]).join(" + "), bad = near && near.sum > answer;

    push(0, ["Ghé hết các tầng đang gọi", "Visit every floor that called"], [`Trục ngang là thời gian, trục dọc là tầng. Thang máy ở tầng ${start}, mỗi giây đi một tầng. Đi <b>ngang qua</b> tầng nào là xong tầng đó. Mỗi người bị phạt bằng số giây phải chờ.`, `Time runs right, floors run up. The elevator is at floor ${start} and moves one floor per second. <b>Passing</b> a floor serves it. Each request costs the seconds it had to wait.`]);
    push(0, ["Tổng thời gian chờ nhỏ nhất", "The smallest total waiting"], [`Thanh màu dài bằng thời gian chờ. Đường tốt nhất có tổng ${best.when.length > 1 ? terms + " = " : ""}<b>${answer}</b>.`, `Each coloured bar is as long as the wait. The best path totals ${best.when.length > 1 ? terms + " = " : ""}<b>${answer}</b>.`], { path: best });
    push(1, ["Luôn tới tầng gần nhất?", "Always go to the nearest floor?"], bad ? [`Cứ tới tầng gần nhất thì tổng là <b>${near.sum}</b>, nhiều hơn <b>${answer}</b>. Gần nhất lúc này có thể kéo thang máy ra xa những người còn lại.`, `Always taking the nearest floor totals <b>${near.sum}</b>, more than <b>${answer}</b>. The nearest one now can pull the elevator away from everybody else.`] : ["Ở đây tình cờ cũng tốt nhất. Nhưng tầng gần nhất lúc này có thể kéo thang máy ra xa những người còn lại, nên nói chung cách này sai.", "Here it happens to be best too. But the nearest floor now can pull the elevator away from everybody else, so in general it fails."], { path: near || best, bad });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["Tới 1.500 yêu cầu thì số thứ tự là 1500!, một số có hơn <b>4.000 chữ số</b>. Không thể.", "With up to 1,500 requests there are 1500! orders, a number with over <b>4,000 digits</b>. Impossible."]);
    push(2, ["Phần đã xong luôn liền một dải", "What is done is always one stretch"], ["Vì đi ngang qua là xong, các tầng đã xong luôn liền nhau quanh chỗ bắt đầu, và thang máy đứng ở <b>một trong hai đầu</b>. Chỉ cần nhớ: xong mấy tầng dưới, mấy tầng trên, đang ở đầu nào.", "Since passing serves a floor, the floors done form one stretch around the start, and the elevator is at <b>one of its two ends</b>. So remember only: how many below, how many above, and which end."], { cells: [[0, 0]], lines: [0, 1] });
    push(2, ["Tính tiền theo từng giây", "Pay second by second"], ["Khỏi cần nhớ đã mấy giờ: mỗi giây trôi qua, <b>mỗi người còn chờ</b> thêm 1. Đi d giây khi còn w người chờ thì cộng <b>d × w</b>. Cộng hết lại đúng bằng tổng độ dài các thanh.", "No need to remember the clock: each second adds 1 for <b>everyone still waiting</b>. Moving d seconds with w waiting adds <b>d × w</b>. Together that is exactly the total length of the bars."], { path: best, slices: true, lines: [3] });
    if (K <= 12) { const done = [[0, 0]];
      for (let d = 1; d <= K; d++) for (let a = Math.max(0, d - B); a <= Math.min(A, d); a++) {
        const b = d - a, c = cost[a][b], say = c.map((e, s) => e && [`Đứng ở tầng ${e.f}: ${e.prev.c} + ${e.d} × ${e.w} = <b>${e.c}</b>.`, `At floor ${e.f}: ${e.prev.c} + ${e.d} × ${e.w} = <b>${e.c}</b>.`]).filter(Boolean); done.push([a, b]);
        push(2, [`Xong ${a} tầng dưới, ${b} tầng trên`, `${a} done below, ${b} above`], [`Trước bước này còn ${K - d + 1} người chờ. ${say.map((x) => x[0]).join(" ")}`, `${K - d + 1} still waiting before this move. ${say.map((x) => x[1]).join(" ")}`], { path: walk(order(c.filter(Boolean).reduce((x, y) => y.c < x.c ? y : x))), cells: [...done], now: [a, b], lines: c[0] && c[1] ? [2, 3, 4, 5, 6, 7] : c[0] ? [2, 3, 4, 5] : [2, 3, 6, 7] });
      } }
    const all = []; for (let a = 0; a <= A && K <= 12; a++) for (let b = 0; b <= B; b++) all.push([a, b]);
    push(3, [`Tổng nhỏ nhất: ${answer}`, `Smallest total: ${answer}`], [`Ô cuối cùng là xong tất cả. Lấy số nhỏ hơn trong hai đầu: <b>${answer}</b>.`, `The last cell means everything is served. Take the smaller of its two ends: <b>${answer}</b>.`], { path: best, cells: K <= 12 ? all : undefined, calc: [{ c: "g2", t: [`Tổng chờ: <strong>${answer}</strong>`, `Total wait: <strong>${answer}</strong>`] }], lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Có khoảng m² trạng thái, mỗi trạng thái thử hai cách tới: <b>O(m²)</b>, chừng 2 triệu bước với 1.500 yêu cầu. Chỉ cần giữ một lớp nên bộ nhớ O(m).", "There are about m² states with two ways into each: <b>O(m²)</b>, around 2 million steps for 1,500 requests. Only one layer is kept, so memory is O(m)."], { path: best });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đi trên một đường thẳng thì phần đã xong là <b>một đoạn</b>, và ta đứng ở một đầu. Muốn tính tổng thời gian chờ, hãy cộng <b>số người còn chờ</b> theo từng giây.", "Moving along a line, what is done is <b>one stretch</b> with us at an end. To total waiting times, add up <b>how many still wait</b> every second."], { path: best });
    return { start, requests, lo, hi, A, B, cost, answer, steps, T: Math.max(best.t, near?.t ?? 0, 1), big: K > 12 };
  },

  draw(st, g, { start, requests, lo, hi, A, B, cost, T, big }) {
    const { W } = g, side = W >= 640, fl = [...new Set([start, ...requests])], L = Math.min(...fl), M = Math.max(...fl), left = Math.max(34, (W - 620) / 2), wide = Math.min(W - left - 18, 580), X = (t) => left + 6 + t / T * (wide - 8), PH = 176, Y = (f) => 16 + (M - f) / Math.max(1, M - L) * (PH - 16), axis = PH + 14, when = new Map(st.path?.when || []), col = st.bad ? "red" : "g2";
    if (!big) fl.forEach((f) => { const call = requests.includes(f); g.line("f" + f, X(0), Y(f), X(T) + 8, Y(f), { c: "line", w: 1, layer: 0 }); g.text("t" + f, X(0) - 16, Y(f), f, { a: "end", size: 14, bold: call, c: call ? "ink" : "soft" }); });
    g.line("axis", X(0), axis, X(T) + 8, axis, { c: "soft", w: 1.5, layer: 0 });
    const step = [1, 2, 5, 10, 20, 50].find((s) => T / s <= 10); if (step) for (let t = 0; t <= T; t += step) g.text("h" + t, X(t), axis + 13, t, { size: 12, c: "soft" });
    if (!big) requests.forEach((f) => { const t = when.get(f), e = t ?? 0; g.line("w" + f, X(0), Y(f), X(st.path && t === undefined ? st.path.t : e), Y(f), { c: t === undefined ? "g1" : col, w: 7, dim: .45, layer: 0 }); g.box("q" + f, X(st.path && t === undefined ? st.path.t : e), Y(f), 22, Math.max(14, Math.min(20, 159 / Math.max(1, M - L))), { t: st.path ? t === undefined ? "…" : t : "?", size: 13, bold: true, r: 5, c: t === undefined ? "g1" : col, fill: t === undefined ? "pane" : "solid", layer: 2 }); });
    if (st.slices) st.path.seg.forEach(([a, f, b, h], i) => { const left = requests.filter((r) => when.get(r) > a).length; g.line("sl" + i, X(b), 6, X(b), axis, { c: "g3", w: 1.5, dash: true, layer: 0 }); g.text("sw" + i, (X(a) + X(b)) / 2, axis + 34, `${b - a}×${left}`, { size: Math.min(14, (X(b) - X(a)) * .5 + 4), bold: true, c: "g3" }); });
    g.box("s", X(0), Y(start), 12, 12, { t: "", r: 6, c: "g0", fill: "solid", layer: 1 });
    st.path?.seg.forEach(([a, f, b, h], i) => g.line("p" + i, X(a), Y(f), X(b), Y(h), { c: st.bad ? "red" : "g0", w: 3.5, layer: 1 }));
    const y0 = axis + 40, h = 34;
    if (st.cells) {
      const lab = side ? 96 : 62, w = Math.min(side ? 120 : 84, (W - lab - 4) / (B + 1)), tx = W / 2 - (lab + w * (B + 1)) / 2 + lab;
      for (let b = 0; b <= B; b++) g.text("cb" + b, tx + (b + .5) * w, y0, [`trên: ${b}`, `above: ${b}`], { size: 12.5, c: "soft" });
      for (let a = 0; a <= A; a++) {
        g.text("ra" + a, tx - 8, y0 + 14 + (a + .5) * h, [`dưới: ${a}`, `below: ${a}`], { a: "end", size: 12.5, c: "soft" });
        for (let b = 0; b <= B; b++) { const have = st.cells.some((e) => e[0] === a && e[1] === b), now = st.now && st.now[0] === a && st.now[1] === b, c = cost[a][b], t = !have ? "" : a + b === 0 ? "0" : c.map((e, s) => e ? `${s ? "↑" : "↓"}${e.c}` : "").filter(Boolean).join("  "); g.box(`c${a}-${b}`, tx + (b + .5) * w, y0 + 14 + (a + .5) * h, w - 5, h - 5, { t, size: Math.min(15, w * .19), bold: now, r: 5, c: now ? "g1" : have ? "g0" : "line", fill: now ? "solid" : "pane" }); }
      }
      g.text("cap", W / 2, y0 + 14 + (A + 1) * h + 13, ["↓ đứng ở đầu dưới, ↑ đứng ở đầu trên", "↓ at the lower end, ↑ at the upper end"], { size: 12.5, c: "soft" });
    } else if (!st.slices) g.text("cap", W / 2, y0, st.path ? ["số trong ô: phục vụ lúc mấy giây", "number in a box: when it was served"] : ["thanh sẽ dài theo thời gian chờ", "bars will grow with the wait"], { size: side ? 14 : 13, c: "soft" });
    else g.text("cap", W / 2, y0 + 22, ["tím: số giây × số người còn chờ", "purple: seconds × still waiting"], { size: side ? 14 : 13, c: "g3" });
    g.text("floor", 0, big ? y0 + 20 : y0 + 14 + (A + 1) * h + 18, "");
  },
};
