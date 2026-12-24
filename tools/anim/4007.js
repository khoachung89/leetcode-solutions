const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4007, Widest Possible Fence. Planks stand alone or stack in twos to one common height; every pair of plank lengths adds its number of joints to the tally of a single height, and whole planks of that height come on top. Viewers play, pause, step or scrub, switch language, change speed and try random planks. It reads like a two sum counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 5, 7, 5, 4, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 7]] },
    ones: { name: ["Nhiều tấm giống nhau", "Many equal planks"], input: [[1, 1, 1, 1, 2]] },
  },
  random() {
    return [Array.from({ length: 6 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 6))];
  },
  code: [
    "cnt = Counter(planks)",
    "pairs = defaultdict(int)",
    "for u in sorted(cnt):",
    ["    pairs[2 * u] += cnt[u] // 2        # hai tấm bằng nhau", "    pairs[2 * u] += cnt[u] // 2        # two equal planks"],
    "    for v in cnt, v > u:",
    ["        pairs[u + v] += min(cnt[u], cnt[v])", "        pairs[u + v] += min(cnt[u], cnt[v])"],
    ["# cộng các tấm cao đúng H", "# add the planks that are exactly H tall"],
    "return max(pairs[H] + cnt[H] for H in every height)",
  ],

  record([planks]) {
    const n = planks.length, steps = [], es = (x) => (x === 1 ? "" : "s"), cnt = new Map(); planks.forEach((p) => cnt.set(p, (cnt.get(p) || 0) + 1));
    const vals = [...cnt.keys()].sort((a, b) => a - b), pairs = new Map(); vals.forEach((u, i) => { pairs.set(2 * u, (pairs.get(2 * u) || 0) + (cnt.get(u) >> 1)); for (const v of vals.slice(i + 1)) pairs.set(u + v, (pairs.get(u + v) || 0) + Math.min(cnt.get(u), cnt.get(v))); });
    const width = (H) => (pairs.get(H) || 0) + (cnt.get(H) || 0), hs = [...new Set([...vals, ...pairs.keys()])].filter((H) => width(H)).sort((a, b) => a - b), best = hs.reduce((a, b) => width(b) > width(a) ? b : a), answer = width(best), single = vals.reduce((a, b) => cnt.get(b) > cnt.get(a) ? b : a), alone = cnt.get(single);
    const fence = (H, only) => { const left = planks.map((_, i) => i), cols = [], take = (v) => { const k = left.findIndex((i) => planks[i] === v); return k < 0 ? -1 : left.splice(k, 1)[0]; }; for (let i; (i = take(H)) >= 0;) cols.push([i]); if (!only) for (const v of [...vals].reverse()) if (2 * v >= H) while (left.some((i) => planks[i] === v) && left.filter((i) => planks[i] === H - v).length > (2 * v === H ? 1 : 0)) cols.push([take(v), take(H - v)]); return { H, cols, left }; }, F = fence(best);
    if (n <= 60) for (const H of hs) if (fence(H).cols.length !== width(H)) throw new Error("the tally differs from building the fence");
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, chip = [{ c: "g2", t: [`Rộng nhất: <strong>${answer}</strong>`, `Widest: <strong>${answer}</strong>`] }], loose = { cols: [], left: planks.map((_, i) => i), H: 0 }, stacks = F.cols.filter((c) => c.length === 2).length, whole = answer - stacks, view = (extra = {}) => ({ cnt: vals.map((v) => cnt.get(v)), ...extra });

    push(0, ["Dựng hàng rào cao bằng nhau", "Build a fence of one height"], ["Mỗi tấm ván rộng 1. Một cột của hàng rào là <b>một tấm nguyên</b> hoặc <b>hai tấm chồng lên nhau</b>. Mọi cột phải cao bằng nhau.", "Each plank is 1 wide. A column of the fence is <b>one whole plank</b> or <b>two planks stacked</b>. All columns must have the same height."], { fence: loose });
    push(0, ["Hàng rào rộng nhất", "The widest fence"], [`Chọn chiều cao <b>${best}</b>: ${whole} tấm nguyên và ${stacks} cặp chồng, rộng <b>${answer}</b>. Tấm nào không dùng thì bỏ.`, `Pick height <b>${best}</b>: ${whole} whole plank${es(whole)} and ${stacks} stacked pair${es(stacks)}, <b>${answer}</b> wide. Unused planks are left out.`], { fence: F });
    push(1, ["Chỉ dùng tấm nguyên?", "Use whole planks only?"], alone < answer ? [`Lấy chiều cao gặp nhiều nhất, ${single}, thì chỉ rộng <b>${alone}</b>. Ghép đôi mới được <b>${answer}</b>.`, `The most common height, ${single}, gives a width of only <b>${alone}</b>. Stacking in pairs reaches <b>${answer}</b>.`] : [`Lấy chiều cao gặp nhiều nhất, ${single}, ở đây tình cờ đã đạt ${answer}. Nhưng nói chung các cặp chồng có thể tạo ra hàng rào rộng hơn.`, `The most common height, ${single}, happens to reach ${answer} here. But in general stacked pairs can make a wider fence.`], { fence: fence(single, true), bad: alone < answer });
    push(1, ["Dò lại cho từng chiều cao?", "Rescan for every height?"], ["1.000 tấm có thể tạo ra khoảng 500.000 chiều cao. Mỗi chiều cao lại dò 1.000 giá trị thì thành <b>500 triệu</b> lần tra bảng. Quá chậm.", "1,000 planks can make about 500,000 heights. Scanning 1,000 values for each means <b>500 million</b> lookups. Too slow."], { fence: loose });
    push(2, ["Đếm theo độ dài", "Count by length"], ["Các tấm cùng độ dài thì như nhau, nên chỉ cần biết <b>mỗi độ dài có mấy tấm</b>.", "Planks of equal length are the same to us, so we only need <b>how many there are of each length</b>."], { table: view(), lines: [0] });
    push(2, ["Mỗi cặp độ dài chỉ có một tổng", "Each pair of lengths has one sum"], ["Độ dài u và v chỉ ghép ra <b>đúng một</b> chiều cao u + v, và ghép được min(số tấm u, số tấm v) cặp. Vậy cứ đi qua từng cặp độ dài và <b>cộng vào ô của chiều cao đó</b>. Với cùng một chiều cao, các cặp độ dài không tranh nhau tấm nào.", "Lengths u and v make <b>exactly one</b> height, u + v, with min(count of u, count of v) stacks. So go through the pairs of lengths and <b>add to that height's cell</b>. For one height, different pairs of lengths never compete for a plank."], { table: view({ tally: hs.map(() => 0) }), lines: [1, 2, 4, 5] });
    const tally = new Map(hs.map((h) => [h, 0]));
    if (vals.length <= 14) vals.forEach((u, i) => {
      const add = [], same = cnt.get(u) >> 1; if (same) add.push([u, 2 * u, same]); for (const v of vals.slice(i + 1)) add.push([v, u + v, Math.min(cnt.get(u), cnt.get(v))]); add.forEach(([, h, c]) => tally.set(h, tally.get(h) + c)); if (!add.length) return;
      push(2, [`Ghép với tấm dài ${u}`, `Stack onto length ${u}`], [`Có ${cnt.get(u)} tấm dài ${u}. ${same ? `Hai tấm ${u} cho chiều cao ${2 * u}. ` : ""}${add.filter((e) => e[0] !== u).length ? `Ghép với từng độ dài lớn hơn: ${add.filter((e) => e[0] !== u).map(([v, h, c]) => `${h} thêm ${c}`).join(", ")}.` : ""}`, `There ${cnt.get(u) === 1 ? "is" : "are"} ${cnt.get(u)} of length ${u}. ${same ? `Two of them make height ${2 * u}. ` : ""}${add.filter((e) => e[0] !== u).length ? `With each longer length: ${add.filter((e) => e[0] !== u).map(([v, h, c]) => `${h} gets ${c}`).join(", ")}.` : ""}`], { table: view({ tally: hs.map((h) => tally.get(h)), u, add }), lines: [2, 3, 4, 5] });
    });
    const plus = vals.filter((v) => hs.includes(v));
    push(2, ["Cộng thêm các tấm nguyên", "Add the whole planks"], [`Tấm cao đúng H tự đứng một mình, và không ghép với ai cho chiều cao H, nên cộng thẳng vào. Lớn nhất là ở chiều cao <b>${best}</b>: ${width(best) - (cnt.get(best) || 0)} + ${cnt.get(best) || 0} = <b>${answer}</b>.`, `A plank exactly H tall stands alone and never joins a stack of height H, so just add it. The largest is at height <b>${best}</b>: ${width(best) - (cnt.get(best) || 0)} + ${cnt.get(best) || 0} = <b>${answer}</b>.`], { table: view({ tally: hs.map(width), plus, best }), calc: chip, lines: [6, 7] });
    push(3, [`Rộng nhất: ${answer}`, `Widest: ${answer}`], [`Hàng rào cao ${best}, rộng <b>${answer}</b>.`, `A fence ${best} tall and <b>${answer}</b> wide.`], { fence: F, calc: chip, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Với d độ dài khác nhau chỉ có khoảng d²/2 cặp: <b>O(d²)</b>, chừng 500.000 bước. Bộ nhớ cũng O(d²) cho bảng chiều cao.", "With d different lengths there are about d²/2 pairs: <b>O(d²)</b>, around 500,000 steps. The table of heights takes O(d²) memory too."], { fence: F });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng hỏi “với tổng này thì những cặp nào hợp?”. Hãy đi qua <b>từng cặp</b> và để nó tự cộng vào <b>tổng của mình</b>.", "Do not ask “which pairs fit this sum?”. Go through <b>each pair</b> and let it add itself to <b>its own sum</b>."], { fence: F });
    return { planks, n, vals, hs, answer, steps, tall: Math.max(best, ...planks) };
  },

  draw(st, g, { planks, n, vals, hs, tall }) {
    const { W } = g, side = W >= 640, H = 210, fs = (t, w, m) => Math.min(m, w * 1.6 / String(t).length);
    if (st.fence) {
      const { cols, left, H: h } = st.fence, u = 150 / tall, base = 172, gap = cols.length && left.length ? .8 : 0, a = Math.min(side ? 48 : 38, (W - 8) / (cols.length + left.length + gap)), x0 = W / 2 - (cols.length + left.length + gap) * a / 2, w = a - 5;
      if (h) { g.line("top", x0 - 2, base - h * u, x0 + cols.length * a, base - h * u, { c: st.bad ? "red" : "g2", w: 2, dash: true, layer: 0 }); g.text("wide", x0 + cols.length * a / 2, base + 20, [`rộng ${cols.length}`, `${cols.length} wide`], { size: 14, bold: true, c: st.bad ? "red" : "g2" }); }
      const put = (i, x, y, c, dim) => { const p = planks[i]; g.box("p" + i, x, y - p * u / 2, w, Math.max(10, p * u - 3), { t: p, size: Math.min(fs(p, w, 16), p * u * .9), bold: true, r: 4, c, fill: c === "line" ? "pane" : "tint", dim: dim && .55 }); };
      cols.forEach((c, k) => { let y = base; c.forEach((i, z) => { put(i, x0 + (k + .5) * a, y, st.bad ? "red" : z ? "g3" : c.length > 1 ? "g1" : "g2"); y -= planks[i] * u; }); });
      left.forEach((i, k) => put(i, x0 + (cols.length + gap + k + .5) * a, base, "g0", cols.length > 0));
      g.line("ground", x0 - 4, base + 1, x0 + (cols.length + left.length + gap) * a + 4, base + 1, { c: "soft", w: 1.5, layer: 0 });
    } else {
      const t = st.table, m = vals.length, a = Math.min(side ? 84 : 56, (W - 8) / m), V = (k) => W / 2 + (k - (m - 1) / 2) * a;
      vals.forEach((v, k) => { const add = t.add?.find((e) => e[0] === v), me = t.u === v; g.box("v" + k, V(k), 22, a - 8, 32, { t: v, size: fs(v, a - 10, 17), bold: true, r: 7, c: me ? "g1" : add ? "g3" : "g0", fill: me ? "solid" : add ? "tint" : "pane", dim: t.u !== undefined && !me && !add && .4 }); g.text("c" + k, V(k), 49, `×${t.cnt[k]}`, { size: 13, c: "soft", bold: true }); if (add) { g.text("s" + k, V(k), 74, `= ${add[1]}`, { size: fs(add[1] + "--", a, 14), c: "g3" }); g.text("m" + k, V(k), 92, `+${add[2]}`, { size: 14, bold: true, c: "g2" }); } });
      if (!t.tally) g.text("cap", W / 2, 84, ["trên: độ dài, dưới: có mấy tấm", "above: length, below: how many"], { size: side ? 14 : 13, c: "soft" });
      else {
        const k = hs.length, per = Math.min(k, Math.max(7, Math.ceil(k / 2)) > 9 ? 9 : k > 9 ? Math.ceil(k / 2) : k), b = Math.min(side ? 56 : 42, (W - 6) / per);
        g.text("hl", W / 2, 114, ["số cột cho mỗi chiều cao", "columns for each height"], { size: side ? 14 : 13, c: "soft" });
        hs.forEach((h, i) => { const row = Math.floor(i / per), inRow = Math.min(per, k - row * per), x = W / 2 + (i % per - (inRow - 1) / 2) * b, y = 130 + row * 42, hot = t.add?.some((e) => e[1] === h), top = t.best === h, pl = t.plus?.includes(h); g.text("hh" + i, x, y, h, { size: fs(h, b, 12.5), c: top ? "g2" : "soft", bold: top }); g.box("t" + i, x, y + 19, b - 5, 24, { t: t.tally[i] || "", size: 15, bold: true, r: 5, c: top || hot ? "g2" : pl ? "g1" : "line", fill: top ? "solid" : hot || pl ? "tint" : "pane" }); });
      }
    }
    g.text("floor", 0, H, "");
  },
};
