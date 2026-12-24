const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4009, Minimum Possible Maximum Waiting Time. Cars queue for two fuel pumps; what matters is only the fuel left and how soon each pump is free, so layer by layer a small set of states replaces every possible assignment. Viewers play, pause, step or scrub, switch language, change speed and try random queues. It reads like a layered DP scheduling visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 3, 3, 2], [8, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 8, 4, 6, 5], [16, 13]] },
    stop: { name: ["Thiếu xăng giữa chừng", "Running out midway"], input: [[3, 4, 5, 6], [7, 6]] },
  },
  random() {
    const d = Array.from({ length: 4 + Math.floor(Math.random() * 2) }, () => 2 + Math.floor(Math.random() * 6)), t = d.reduce((a, b) => a + b), x = 5 + Math.floor(Math.random() * (t - 8));
    return [d, [x, Math.max(2, t - x + Math.floor(Math.random() * 4) - 1)]];
  },
  code: [
    ["# trạng thái: xăng còn ở A, B; A, B bao lâu nữa rảnh", "# state: fuel left in A, B; seconds until A, B are free"],
    "states = {(fuel[0], fuel[1], 0, 0): 0}",
    "for d in demand:",
    "    nxt = {}",
    "    for (f0, f1, a0, a1), w in states.items():",
    ["        if f0 >= d:   # vào A, chờ a0", "        if f0 >= d:   # use A, wait a0"],
    "            keep_min(nxt, (f0 - d, f1, d, max(0, a1 - a0)), max(w, a0))",
    ["        if f1 >= d:   # vào B, chờ a1", "        if f1 >= d:   # use B, wait a1"],
    "            keep_min(nxt, (f0, f1 - d, max(0, a0 - a1), d), max(w, a1))",
    "    if not nxt: break",
    "    states = nxt",
    "return min(states.values()) if served else -1",
  ],

  record([demand, fuel]) {
    const n = demand.length, steps = [], es = (x) => (x === 1 ? "" : "s"), first = { f: [...fuel], a: [0, 0], w: 0, prev: null, pump: -1 }, layers = [[first]], tries = [0], key = (s) => [...s.f, ...s.a].join();
    const go = (s, i, d) => ({ f: s.f.map((x, t) => t === i ? x - d : x), a: s.a.map((x, t) => t === i ? d : Math.max(0, x - s.a[i])), w: Math.max(s.w, s.a[i]), wait: s.a[i], prev: s, pump: i });
    for (const d of demand) { const m = new Map(); let c = 0; for (const s of layers[layers.length - 1]) for (const i of [0, 1]) if (s.f[i] >= d) { const t = go(s, i, d), k = key(t); c++; if (!m.has(k) || t.w < m.get(k).w) m.set(k, t); } if (!m.size) break; layers.push([...m.values()].sort((x, y) => x.w - y.w)); tries.push(c); }
    const served = layers.length - 1, end = layers[served][0], answer = served ? end.w : -1, chain = (s) => { const o = []; for (; s; s = s.prev) o.unshift(s); return o; }, good = chain(end);
    if (n <= 12) { let bs = 0, bw = 0; const rec = (i, f, free, t, w) => { const can = i < n ? [0, 1].filter((p) => f[p] >= demand[i]) : []; if (!can.length) { if (i > bs || i === bs && w < bw) { bs = i; bw = w; } return; } for (const p of can) { const s = Math.max(t, free[p]); rec(i + 1, f.map((x, q) => q === p ? x - demand[i] : x), free.map((x, q) => q === p ? s + demand[i] : x), s, Math.max(w, s - t)); } }; bs = -1; rec(0, fuel, [0, 0], 0, 0); if (bs !== served || served && bw !== answer) throw new Error("layers differ from trying every assignment"); }
    const plan = (c) => { let t = 0; const blocks = []; c.slice(1).forEach((s, i) => { const start = t + s.wait; blocks.push({ i, pump: s.pump, d: demand[i], from: t, start }); t = start; }); return { blocks, left: c[c.length - 1].f }; };
    const greedy = (() => { let s = first; for (const d of demand) { const can = [0, 1].filter((i) => s.f[i] >= d); if (!can.length) break; s = go(s, can.length === 2 ? s.a[1] < s.a[0] ? 1 : 0 : can[0], d); } return s; })(), gc = chain(greedy), gs = gc.length - 1, worse = gs < served || greedy.w > end.w, P = (i) => "AB"[i], push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, best = plan(good), chip = (w) => [{ c: "g2", t: [`Chờ lâu nhất: <strong>${w}</strong>`, `Longest wait: <strong>${w}</strong>`] }];

    push(0, ["Hai cây xăng, một hàng xe", "Two pumps, one queue"], [`Mỗi xe cần một lượng xăng, đổ mất đúng ngần ấy giây. Xe đầu hàng chọn một cây <b>còn đủ xăng</b>, chờ cây đó rảnh rồi đổ. Xe sau được chọn ngay khi xe trước <b>bắt đầu</b> đổ. Không cây nào đủ thì dừng hẳn.`, `Each car needs some fuel and takes that many seconds. The front car picks a pump with <b>enough fuel left</b>, waits until it is free, then fills up. The next car picks as soon as the one before <b>starts</b>. If neither pump has enough, everything stops.`], { plan: { blocks: [], left: fuel } });
    push(0, served ? [`Phục vụ ${served} xe, chờ lâu nhất ${answer}`, `${served} car${es(served)} served, longest wait ${answer}`] : ["Không phục vụ được xe nào", "No car can be served"], served ? [`Trước hết phải phục vụ <b>nhiều xe nhất</b> (${served}), rồi mới làm cho xe chờ lâu nhất được chờ ít nhất: <b>${answer}</b> giây.`, `First serve as <b>many cars</b> as possible (${served}). Among those plans make the longest wait as short as possible: <b>${answer}</b> second${es(answer)}.`] : ["Xe đầu tiên cần nhiều hơn cả hai cây, nên đáp án là <b>−1</b>.", "The very first car needs more than either pump has, so the answer is <b>−1</b>."], { plan: best });
    push(1, ["Luôn vào cây rảnh trước?", "Always take the pump that frees first?"], worse ? [`Cứ vào cây rảnh sớm hơn thì ${gs < served ? `chỉ phục vụ được <b>${gs}</b> xe thay vì <b>${served}</b>: xăng còn lại bị chia vụn, không cây nào đủ cho xe tiếp theo` : `có xe chờ <b>${greedy.w}</b> giây, trong khi có thể chỉ <b>${answer}</b>`}.`, `Taking the pump that frees first ${gs < served ? `serves only <b>${gs}</b> car${es(gs)} instead of <b>${served}</b>: the fuel left is split so that no pump has enough for the next car` : `makes a car wait <b>${greedy.w}</b> seconds when <b>${answer}</b> is possible`}.`] : ["Ở đây tình cờ cũng tốt. Nhưng nói chung cách này có thể chia vụn lượng xăng còn lại, khiến không cây nào đủ cho xe tiếp theo.", "Here it happens to do well. But in general it can split the remaining fuel so that no pump has enough for a later car."], { plan: plan(gc), bad: worse });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], ["50 xe, mỗi xe hai lựa chọn: 2⁵⁰, hơn <b>một triệu tỉ</b> cách. Quá nhiều.", "50 cars with two choices each: 2⁵⁰, over <b>a thousand trillion</b> plans. Too many."], { plan: { blocks: [], left: fuel } });
    push(2, ["Xe sau chỉ cần biết bốn số", "The next car needs just four numbers"], ["Quá khứ không quan trọng. Chỉ cần: <b>xăng còn ở A, ở B</b>, và <b>bao lâu nữa</b> mỗi cây mới rảnh. Hai cách khác nhau mà ra cùng bốn số thì chỉ giữ cách có thời gian chờ lâu nhất nhỏ hơn.", "The past does not matter. All we need is <b>the fuel left in A and in B</b>, and <b>how soon</b> each pump is free. When two plans reach the same four numbers, keep the one with the shorter longest wait."], { plan: { blocks: [], left: fuel }, rows: layers[0], pick: 0, lines: [0, 1] });
    for (let i = 1; i <= served; i++) { const d = demand[i - 1], me = good[i], L = layers[i], drop = tries[i] - L.length; push(2, [`Xe ${i} cần ${d}`, `Car ${i} needs ${d}`], [`Từ ${layers[i - 1].length} trạng thái, thử cả hai cây: ${tries[i]} cách vừa xăng, ra <b>${L.length}</b> trạng thái${drop ? ` (${drop} cách bị trùng)` : ""}. Trong hình, xe ${i} vào ${P(me.pump)} và chờ <b>${me.wait}</b>.`, `From ${layers[i - 1].length} state${es(layers[i - 1].length)}, try both pumps: ${tries[i]} way${es(tries[i])} fit, giving <b>${L.length}</b> state${es(L.length)}${drop ? ` (${drop} repeated)` : ""}. In the picture, car ${i} takes ${P(me.pump)} and waits <b>${me.wait}</b>.`], { plan: plan(good.slice(0, i + 1)), cur: i - 1, rows: L.length > 6 && L.indexOf(me) > 5 ? [...L.slice(0, 5), me] : L.slice(0, 6), pick: Math.min(L.indexOf(me), 5), more: Math.max(0, L.length - 6), calc: chip(L[0].w), lines: [2, 3, 4, 5, 6, 7, 8, 10] }); }
    if (served < n) push(2, [`Xe ${served + 1} cần ${demand[served]}: dừng`, `Car ${served + 1} needs ${demand[served]}: stop`], [`Không trạng thái nào còn cây đủ ${demand[served]}. Mọi cách đều dừng ở đây, nên nhiều nhất là <b>${served}</b> xe.`, `No state has a pump with ${demand[served]} left. Every plan ends here, so at most <b>${served}</b> car${es(served)} can be served.`], { plan: best, stop: served, rows: layers[served].slice(0, 6), pick: 0, more: Math.max(0, layers[served].length - 6), lines: [4, 5, 7, 9] });
    push(3, [`Đáp án: ${answer < 0 ? "−1" : answer}`, `Answer: ${answer < 0 ? "−1" : answer}`], served ? [`Trong các trạng thái cuối, lấy thời gian chờ lâu nhất nhỏ nhất: <b>${answer}</b>.`, `Among the final states, take the smallest longest wait: <b>${answer}</b>.`] : ["Không xe nào được phục vụ.", "No car was served."], { plan: best, rows: served ? layers[served].slice(0, 6) : undefined, pick: 0, more: Math.max(0, layers[served].length - 6), calc: served ? chip(answer) : undefined, lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi xe có tối đa khoảng 22.000 trạng thái, vì xăng không quá 50 và chờ không quá 20: chừng <b>1 triệu</b> bước cho 50 xe.", "Each car has at most about 22,000 states, since fuel is at most 50 and waits at most 20: about <b>1 million</b> steps for 50 cars."], { plan: best });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng nhớ giờ tuyệt đối, hãy nhớ <b>còn bao lâu nữa</b>. Các con số nhỏ lại, nhiều cách khác nhau nhập làm một, và quy hoạch động chạy được.", "Do not remember clock time; remember <b>how much longer</b>. The numbers stay small, many plans merge into one, and dynamic programming works."], { plan: best });
    return { demand, n, answer, steps, T: Math.max(...[best, plan(gc)].flatMap((p) => p.blocks.map((b) => b.start + b.d)), 1), most: Math.min(6, Math.max(...layers.map((l) => l.length))) };
  },

  draw(st, g, { demand, n, T, most }) {
    const { W } = g, side = W >= 640, b = Math.min(side ? 56 : 44, (W - 70) / n), lab = side ? 90 : 56, wide = Math.min(620, W - 6) - lab - 12, x0 = W / 2 - (lab + wide) / 2 + lab, X = (t) => x0 + t / T * wide, done = st.plan.blocks.length, RY = [84, 142];
    g.text("ql", W / 2 - n * b / 2 - 8, 18, ["xe", "cars"], { a: "end", size: 13, c: "soft" });
    demand.forEach((d, i) => g.box("d" + i, W / 2 + (i - (n - 1) / 2) * b, 18, b - 6, 28, { t: d, size: Math.min(16, b * .42), bold: true, r: 7, c: st.stop === i || st.bad && i >= done ? "red" : i < done ? "g2" : "g0", fill: st.stop === i ? "solid" : i < done ? "tint" : "pane", on: st.cur === i }));
    [0, 1].forEach((p) => {
      g.box("lane" + p, (X(0) + X(T)) / 2, RY[p], wide + 4, 34, { c: "line", fill: "pane", r: 6, layer: 0 });
      g.text("P" + p, x0 - lab + 4, RY[p] - 8, ["cây " + "AB"[p], "pump " + "AB"[p]], { a: "start", size: 14, bold: true });
      g.text("F" + p, x0 - lab + 4, RY[p] + 9, [`còn ${st.plan.left[p]}`, `left ${st.plan.left[p]}`], { a: "start", size: 12.5, c: "soft" });
    });
    st.plan.blocks.forEach((e) => {
      const y = RY[e.pump], now = st.cur === e.i, w = e.d / T * wide;
      g.box("c" + e.i, X(e.start) + w / 2, y, w - 2, 30, { t: e.d, size: Math.min(15, w * .8), bold: true, r: 5, c: st.bad ? "red" : now ? "g1" : "g0", fill: now ? "solid" : "tint" });
      if (e.start > e.from) g.line("w" + e.i, X(e.from) + 2, y - 23, X(e.start) - 2, y - 23, { c: "red", w: 2.5, arrow: true });
    });
    g.text("cap", W / 2, 176, ["mũi tên đỏ: một xe đang chờ", "red arrow: a car waiting"], { size: side ? 14 : 13, c: "red" });
    const y0 = 200, h = 24;
    if (st.rows) {
      const cols = side ? [["xăng A", "fuel A"], ["xăng B", "fuel B"], ["A rảnh sau", "A free in"], ["B rảnh sau", "B free in"], ["chờ lâu nhất", "longest wait"]] : [["xăng A", "fuel A"], ["xăng B", "fuel B"], ["A rảnh", "A free"], ["B rảnh", "B free"], ["chờ", "wait"]], cw = Math.min(side ? 104 : 62, (W - 4) / 5), CX = (k) => W / 2 + (k - 2) * cw;
      cols.forEach((t, k) => g.text("h" + k, CX(k), y0, t, { size: side ? 13.5 : 12.5, c: "soft" }));
      st.rows.forEach((s, r) => { const me = r === st.pick; [...s.f, ...s.a, s.w].forEach((v, k) => g.box(`s${r}-${k}`, CX(k), y0 + 10 + (r + .5) * h, cw - 4, h - 4, { t: v, size: 14, bold: me, r: 4, c: me ? "g1" : k === 4 ? "g2" : "line", fill: me ? "tint" : "pane" })); });
      if (st.more) g.text("more", W / 2, y0 + 10 + most * h + 10, [`và ${st.more} trạng thái nữa`, `and ${st.more} more`], { size: 12.5, c: "soft" });
    }
    g.text("floor", 0, y0 + 10 + most * h + 14, "");
  },
};
