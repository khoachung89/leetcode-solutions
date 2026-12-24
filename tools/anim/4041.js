const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4041, Minimum Operations to Form Subset Sum II. Any mix of doublings and halvings shrinks to halve first, then double, which lists the few values each number can become; a knapsack over sums then picks the cheapest mix. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a group knapsack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 3], 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 3], 8] },
    none: { name: ["Không làm được", "Impossible"], input: [[2, 2], 7] },
  },
  random() {
    return [Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () => 1 + Math.floor(Math.random() * 11)), 6 + Math.floor(Math.random() * 7)];
  },
  code: [
    "dp = [0] + [INF] * sum",
    "for x in nums:",
    ["    # chia d lần trước, rồi nhân m lần", "    # halve d times first, then double m times"],
    "    for d, m with 0 < (x >> d) << m <= sum:",
    "        cost[(x >> d) << m] = min(itself, d + m)",
    "    new = dp[:]",
    ["    for v, c in cost.items():        # chọn một giá trị cho x", "    for v, c in cost.items():        # pick one value for x"],
    "        for s in range(v, sum + 1):",
    "            new[s] = min(new[s], dp[s - v] + c)",
    "    dp = new",
    "return dp[sum] if dp[sum] < INF else -1",
  ],

  record([nums, S]) {
    const steps = [], INF = Infinity, n = nums.length, es = (x) => (x === 1 ? "" : "s"), menu = (x, one) => { const rows = [], best = new Map(); for (let d = 0; x >> d; d++) { const row = []; for (let m = 0, v = x >> d; v <= S; m++, v *= 2) { if (one && d && m) break; row.push({ v, c: d + m, d, m }); if (!best.has(v) || best.get(v).c > d + m) best.set(v, { v, c: d + m, d, m }); } rows.push(row); } return { rows, best }; };
    const solve = (one) => { let dp = [{ c: 0, pick: null }, ...Array(S).fill(null)]; const log = []; nums.forEach((x, i) => { const o = menu(x, one), nw = dp.map((e) => e); for (const b of o.best.values()) for (let s = b.v; s <= S; s++) if (dp[s - b.v] && (!nw[s] || dp[s - b.v].c + b.c < nw[s].c)) nw[s] = { c: dp[s - b.v].c + b.c, pick: { i, b, from: s - b.v, prev: dp[s - b.v].pick } }; log.push({ i, x, o, before: dp, after: nw }); dp = nw; }); return { log, end: dp[S] }; };
    const { log, end } = solve(false), answer = end ? end.c : -1, single = solve(true).end, one = single ? single.c : -1;
    if (n <= 4 && S <= 60) {
      const reach = nums.map((x) => { const c = new Map([[x, 0]]), q = [x]; for (const v of q) for (const u of [v * 2, v >> 1]) if (u > 0 && u <= 4 * S + 40 && !c.has(u)) { c.set(u, c.get(v) + 1); q.push(u); } return [...c].filter((e) => e[0] <= S); });
      let best = INF; const go = (i, s, c) => { if (s === S) best = Math.min(best, c); if (i === n || s >= S) return; go(i + 1, s, c); for (const [v, w] of reach[i]) if (s + v <= S) go(i + 1, s + v, c + w); }; go(0, 0, 0);
      if ((best === INF ? -1 : best) !== answer) throw new Error("the knapsack differs from trying every order of operations");
    }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, chain = ({ d, m }, x) => { const r = [x]; for (let i = 0; i < d; i++) r.push(r[r.length - 1] >> 1); for (let i = 0; i < m; i++) r.push(r[r.length - 1] * 2); return r; }, picks = (e) => { const a = Array(n).fill(null); for (let p = e?.pick; p; p = p.prev) a[p.i] = p.b; return a; }, rowsOf = (e) => nums.map((x, i) => { const b = picks(e)[i]; return { x, d: b?.d ?? 0, list: b ? chain(b, x) : [x], use: !!b }; }), sum = (e) => picks(e).filter(Boolean).map((b) => b.v).join(" + ");
    const good = end ? rowsOf(end) : nums.map((x) => ({ x, d: 0, list: [x], use: false })), chip = (e) => e ? [{ c: "g2", t: [`Tổng ${S}: <strong>${e.c}</strong> phép`, `Sum ${S}: <strong>${e.c}</strong> op${es(e.c)}`] }] : [{ c: "red", t: [`Tổng ${S}: chưa có cách`, `Sum ${S}: no way yet`] }], cell = (e) => e ? e.c : null;

    push(0, ["Biến đổi vài số để đủ tổng", "Change some numbers to reach a sum"], [`Mỗi phép <b>nhân đôi</b> một số, hoặc <b>chia đôi</b> bỏ phần lẻ, theo thứ tự nào cũng được. Sau đó chọn vài số có tổng đúng <b>${S}</b>. Cần ít phép nhất.`, `One operation <b>doubles</b> a number, or <b>halves</b> it and drops the remainder, in any order. Then choose some numbers that sum to exactly <b>${S}</b>. Use as few operations as possible.`], { chains: nums.map((x) => ({ x, d: 0, list: [x], use: true })), plain: true });
    push(0, end ? ["Một cách tốt nhất", "One best way"] : ["Có khi không làm được", "Sometimes it is impossible"], end ? [`${sum(end)} = ${S}, dùng <b>${answer}</b> phép. Số không cần thì bỏ qua.`, `${sum(end)} = ${S}, with <b>${answer}</b> operation${es(answer)}. A number we do not need is left out.`] : [`Biến đổi kiểu gì cũng không có tổng ${S}. Đáp án là <b>−1</b>.`, `No change gives the sum ${S}. The answer is <b>−1</b>.`], { chains: good });
    push(1, ["Chỉ nhân, hoặc chỉ chia?", "Only double, or only halve?"], one !== answer ? [`Nhân rồi chia thì về như cũ, nên tưởng rằng mỗi số chỉ cần một loại phép. Khi đó đáp án là <b>${one < 0 ? "−1" : one}</b>, <b>sai</b>: chia rồi nhân <b>không</b> về như cũ, ví dụ 3 → 1 → 2.`, `Doubling then halving gets you back, so one kind of operation per number seems enough. That gives <b>${one < 0 ? "−1" : one}</b>, which is <b>wrong</b>: halving then doubling does <b>not</b> get you back, as in 3 → 1 → 2.`] : ["Nhân rồi chia thì về như cũ, nên tưởng rằng mỗi số chỉ cần một loại phép. Ở đây tình cờ vẫn đúng, nhưng nói chung thì sai: chia rồi nhân <b>không</b> về như cũ, ví dụ 3 → 1 → 2.", "Doubling then halving gets you back, so one kind of operation per number seems enough. It happens to work here, but not in general: halving then doubling does <b>not</b> get you back, as in 3 → 1 → 2."], { chains: single ? rowsOf(single) : [{ x: 3, d: 1, list: [3, 1, 2], use: true }], fail: true });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], ["Mỗi số có thể thành vài chục giá trị. Với 100 số thì có hơn <b>10¹⁰⁰</b> cách kết hợp. Không thể.", "Each number can become dozens of values. With 100 numbers there are over <b>10¹⁰⁰</b> combinations. Impossible."], { chains: good });
    push(2, ["Chia trước, nhân sau", "Halve first, then double"], ["Hễ có “nhân rồi chia” liền nhau thì bỏ cả hai, tiết kiệm 2 phép. Nên chỉ cần xét: <b>chia d lần rồi nhân m lần</b>. Bảng: xuống một hàng là chia, sang phải một ô là nhân.", "Whenever a doubling is followed by a halving, drop both and save 2 operations. So only <b>halve d times, then double m times</b> matters. In the table, going down halves and going right doubles."], { at: 0, menu: log[0].o.rows, lines: [2, 3] });
    for (const r of log) {
      const kept = [...r.o.best.values()].sort((a, b) => a.v - b.v), dup = r.o.rows.flat().length - kept.length;
      push(2, [`Số ${r.x}: có thể thành gì?`, `${r.x}: what can it become?`], kept.length ? [`Các giá trị không quá ${S}: <b>${kept.map((b) => b.v).join(", ")}</b>. Số phép là số bước xuống cộng số bước sang phải.${dup ? " Giá trị lặp lại thì giữ cách rẻ hơn." : ""}`, `Values up to ${S}: <b>${kept.map((b) => b.v).join(", ")}</b>. The cost is steps down plus steps right.${dup ? " A repeated value keeps its cheaper way." : ""}`] : ["Không có giá trị nào vừa.", "No value fits."], { at: r.i, menu: r.o.rows, before: r.before.map(cell), lines: [1, 3, 4] });
      const ch = r.after.map((e, s) => s).filter((s) => r.after[s] !== r.before[s]), s = ch.includes(S) ? S : ch[ch.length - 1], e = r.after[s];
      push(2, [`Ghép số ${r.x} vào các tổng`, `Add ${r.x} into the sums`], ch.length ? [`Mỗi tổng cũ cộng thêm <b>một</b> giá trị của ${r.x}. Ví dụ tổng ${s} = ${e.pick.from} + <b>${e.pick.b.v}</b>, tốn ${r.before[e.pick.from].c} + ${e.pick.b.c} = <b>${e.c}</b> phép.`, `Each old sum takes <b>one</b> value of ${r.x}. For example sum ${s} = ${e.pick.from} + <b>${e.pick.b.v}</b>, costing ${r.before[e.pick.from].c} + ${e.pick.b.c} = <b>${e.c}</b>.`] : ["Không có tổng nào tốt hơn.", "No sum gets better."], { at: r.i, menu: r.o.rows, before: r.before.map(cell), after: r.after.map(cell), fresh: ch, link: ch.length ? [e.pick.from, s, e.pick.b] : null, calc: chip(r.after[S]), lines: [5, 6, 7, 8, 9] });
    }
    push(3, end ? [`Cần ${answer} phép`, `${answer} operation${es(answer)}`] : ["Đáp án là −1", "The answer is −1"], end ? [`Đọc ô tổng ${S}: <b>${answer}</b>. Cách làm: ${sum(end)}.`, `Read the cell for sum ${S}: <b>${answer}</b>. The way: ${sum(end)}.`] : [`Ô tổng ${S} vẫn trống, nên không có cách nào.`, `The cell for sum ${S} is still empty, so there is no way.`], { chains: good, calc: chip(end), lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số có vài chục giá trị, mỗi giá trị quét qua các tổng một lượt: khoảng vài chục lần <b>n · sum</b>, tức vài chục triệu bước. Bộ nhớ O(sum).", "Each number has a few dozen values, and each value scans the sums once: a few dozen times <b>n · sum</b>, some tens of millions of steps. Memory is O(sum)."], { chains: good });
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi tính, hãy <b>rút gọn chuỗi thao tác</b> về một dạng chuẩn. Từ vô số thứ tự chỉ còn một bảng nhỏ, rồi phần còn lại là bài xếp ba lô quen thuộc.", "Before computing, <b>shrink the sequence of operations</b> to one standard form. Endless orders become one small table, and the rest is a familiar knapsack."], { chains: good });
    return { nums, S, answer, steps, deep: Math.max(...log.map((r) => r.o.rows.length)) };
  },

  draw(st, g, { nums, S, deep }) {
    const { W } = g, side = W >= 640, n = nums.length, H = 76 + Math.max(deep, 3) * 38 + 104;
    if (st.chains) {
      const rows = st.chains, h = Math.min(62, (H - 30) / rows.length), most = Math.max(...rows.map((r) => r.list.length)), a = Math.min(side ? 96 : 74, (W - 70) / Math.max(most, 3)), w = Math.min(46, a - 22), x0 = W / 2 - (most * a + (st.plain ? 0 : 56)) / 2, y0 = 14 + (H - 30 - rows.length * h) / 2;
      rows.forEach((r, i) => {
        const y = y0 + (i + .5) * h;
        r.list.forEach((v, j) => {
          const last = j === r.list.length - 1, x = x0 + (j + .5) * a;
          g.box(j ? `h${i}-${j}` : "x" + i, x, y, w, 36, { t: v, size: 17, bold: true, c: last && r.use ? st.fail ? "red" : "g2" : "g0", fill: last && r.use ? "solid" : "pane", dim: !r.use && .35, r: 8 });
          if (j) { const half = j <= r.d; g.line(`a${i}-${j}`, x - a + w / 2 + 2, y, x - w / 2 - 2, y, { c: half ? "g3" : "g1", w: 2.5, arrow: true }); g.text(`o${i}-${j}`, x - a / 2, y - 13, half ? "÷2" : "×2", { size: 12, c: half ? "g3" : "g1", bold: true }); }
        });
        const e = x0 + r.list.length * a + 4;
        g.text("s" + i, e, y, r.use ? r.list.length > 1 ? [`${r.list.length - 1} phép`, `${r.list.length - 1} op${r.list.length > 2 ? "s" : ""}`] : st.plain ? "" : ["giữ nguyên", "kept"] : ["bỏ", "left out"], { a: "start", size: 13, c: "soft" });
      });
      g.text("floor", 0, H, "");
      return;
    }
    const b = Math.min(56, (W - 8) / n);
    nums.forEach((x, i) => g.box("x" + i, W / 2 + (i - (n - 1) / 2) * b, 20, Math.min(46, b - 6), 34, { t: x, size: 17, bold: true, r: 8, c: i === st.at ? "g1" : "g0", fill: i === st.at ? "solid" : "pane", dim: i > st.at && .45 }));
    const cols = Math.max(...st.menu.map((r) => r.length), 1), a = Math.min(58, (W - 70) / Math.max(cols, 4)), rh = 38, tx = W / 2 - cols * a / 2 + 14, ty = 62, seen = new Map();
    st.menu.flat().forEach((o) => { if (!seen.has(o.v) || seen.get(o.v).c > o.c) seen.set(o.v, o); });
    st.menu.forEach((row, d) => {
      const y = ty + (d + .5) * rh;
      g.text("d" + d, tx - 8, y, d ? "÷" + 2 ** d : "", { a: "end", size: 12, c: "g3", bold: true });
      row.forEach((o, m) => { const keep = seen.get(o.v) === o, pick = st.link && st.link[2].d === o.d && st.link[2].m === o.m; g.box(`t${d}-${m}`, tx + (m + .5) * a, y, a - 6, rh - 6, { t: "", c: pick ? "g2" : "g1", fill: pick ? "solid" : keep ? "tint" : "none", dash: !keep, dim: !keep && .4, r: 6 }); g.text(`v${d}-${m}`, tx + (m + .5) * a - 5, y, o.v, { size: 16, bold: true, c: pick ? "bg" : "ink", dim: !keep && .4 }); g.text(`c${d}-${m}`, tx + (m + 1) * a - 7, y + 8, o.c, { size: 11, a: "end", c: pick ? "bg" : "red", dim: !keep && .4 }); });
    });
    if (!st.before) g.text("cap", W / 2, H - 34, ["số đỏ nhỏ: cần mấy phép", "small red number: how many operations"], { size: side ? 14 : 12.5, c: "red" });
    if (st.before) {
      const w = Math.min(side ? 44 : 34, (W - 6) / (S + 1)), x0 = W / 2 - w * (S + 1) / 2, y1 = H - 86, y2 = H - 34, X = (s) => x0 + (s + .5) * w;
      for (let s = 0; s <= S; s++) {
        g.text("s" + s, X(s), H - 9, s, { size: Math.min(13, w * .55), c: s === S ? "g2" : "soft", bold: s === S });
        g.box("b" + s, X(s), y1, w - 3, 26, { t: st.before[s] ?? "", size: Math.min(15, w * .6), bold: true, c: st.link?.[0] === s ? "g0" : "line", fill: st.link?.[0] === s ? "tint" : "pane", r: 4 });
        if (st.after) { const f = st.fresh.includes(s), me = st.link?.[1] === s; g.box("q" + s, X(s), y2, w - 3, 26, { t: st.after[s] ?? "", size: Math.min(15, w * .6), bold: true, c: me ? "g2" : f ? "g1" : "line", fill: me ? "solid" : f ? "tint" : "pane", r: 4 }); }
      }
      if (st.link) g.line("go", X(st.link[0]), y1 + 15, X(st.link[1]), y2 - 16, { c: "g2", w: 2.5, arrow: true });
      else if (!st.after) g.text("cap", W / 2, y2, ["trên: số phép ít nhất cho mỗi tổng", "above: fewest operations per sum"], { size: side ? 14 : 12.5, c: "soft" });
    }
    g.text("floor", 0, H, "");
  },
};
