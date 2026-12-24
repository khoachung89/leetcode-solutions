const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 956, Tallest Billboard. Rods are laid along two supports while a table keeps, for each height difference, the longest shorter support. Viewers play, pause, step or scrub, switch language, change speed and try random rods. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 5, 1]] },
    five: { name: ["Năm thanh", "Five rods"], input: [[1, 2, 3, 4, 5]] },
    none: { name: ["Không dựng được", "No billboard"], input: [[1, 2, 4]] },
  },
  random() {
    for (;;) {
      const a = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6));
      if (a.reduce((s, x) => s + x) <= 14) return [a];
    }
  },
  code: [
    ["dp = {0: 0}        # hiệu d -> chân thấp dài nhất", "dp = {0: 0}        # gap d -> longest shorter side"],
    "for r in rods:",
    ["    cur = dp.copy()                      # bỏ qua r", "    cur = dp.copy()                      # skip r"],
    "    for d, short in dp.items():",
    ["        better(cur, d + r, short)        # vào chân cao", "        better(cur, d + r, short)        # taller side"],
    ["        # vào chân thấp", "        # shorter side"],
    "        better(cur, abs(d - r), short + min(d, r))",
    "    dp = cur",
    "return dp[0]",
  ],

  record([rods]) {
    const n = rods.length, total = rods.reduce((s, x) => s + x, 0), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), sum = (l) => l.reduce((s, i) => s + rods[i], 0);
    const flip = (a, b) => sum(a) >= sum(b) ? { tall: a, low: b } : { tall: b, low: a };
    let dp = new Map([[0, { s: 0, tall: [], low: [], path: [] }]]);
    const row = (m) => [...m].map(([d, v]) => [d, v.s, v.by]);
    const log = rods.map((r, i) => {
      const old = dp, cur = new Map([...dp].map(([d, v]) => [d, { ...v, by: undefined }])), acts = [];
      for (const kind of ["tall", "low"]) {
        const moves = [];
        for (const [d, v] of old) {
          const to = kind === "tall" ? d + r : Math.abs(d - r), s = v.s + (kind === "tall" ? 0 : Math.min(d, r)), won = !cur.has(to) || cur.get(to).s < s;
          const sides = kind === "tall" ? { tall: [...v.tall, i], low: v.low } : flip([...v.low, i], v.tall);
          moves.push({ d, to, s, was: v.s, won, ...sides });
          if (won) cur.set(to, { s, ...sides, by: kind, path: [...v.path, [i, kind, d]] });
        }
        acts.push({ kind, moves, row: row(cur) });
      }
      dp = cur;
      return { i, r, old: row(old), acts };
    });
    const end = dp.get(0), answer = end.s;
    if (n <= 8) {
      let top = 0;
      const go = (i, a, b) => { if (i === n) { if (a === b) top = Math.max(top, a); return; } go(i + 1, a, b); go(i + 1, a + rods[i], b); go(i + 1, a, b + rods[i]); };
      go(0, 0, 0);
      if (top !== answer) throw new Error("trying every way disagrees");
    }
    // Put each rod on the lower side.
    const ga = [], gb = []; rods.forEach((_, i) => (sum(ga) <= sum(gb) ? ga : gb).push(i));
    const greedy = flip(ga, gb), gt = sum(greedy.tall), gl = sum(greedy.low), names = (l) => l.map((i) => rods[i]).join(" + ") || "0";
    // Two ways with the same difference, using the same first rods.
    let pair = null;
    const seen = new Map(), m = Math.min(n - 1, 6);
    const walk = (i, a, b) => {
      if (i === m) {
        const w = flip(a, b), d = sum(w.tall) - sum(w.low), s = sum(w.low), k = seen.get(d) || { d, lo: { ...w, s }, hi: { ...w, s } };
        if (s < k.lo.s) k.lo = { ...w, s }; if (s > k.hi.s) k.hi = { ...w, s };
        seen.set(d, k); return;
      }
      walk(i + 1, a, b); walk(i + 1, [...a, i], b); walk(i + 1, a, [...b, i]);
    };
    walk(0, [], []);
    for (const k of seen.values()) if (k.hi.s > k.lo.s && (!pair || (k.d > 0) - (pair.d > 0) > 0 || (k.d > 0) === (pair.d > 0) && k.hi.s - k.lo.s > pair.hi.s - pair.lo.s)) pair = k;
    const best = { tall: end.tall, low: end.low }, ways = (3 ** n).toLocaleString("en").replace(/,/g, " ");

    push(0, ["Vài thanh thép", "Some steel rods"], [`Có ${n} thanh với độ dài <b>${rods.join(", ")}</b>.`, `There ${n === 1 ? "is 1 rod" : `are ${n} rods`} of length <b>${rods.join(", ")}</b>.`]);
    push(0, ["Hai chân phải bằng nhau", "Two equal supports"], answer ? [`Hàn các thanh thành <b>hai chân cao bằng nhau</b>, ví dụ ${names(best.tall)} = ${names(best.low)}. Được phép bỏ bớt thanh. Tìm chiều cao lớn nhất.`, `Weld rods into <b>two supports of equal height</b>, such as ${names(best.tall)} = ${names(best.low)}. Rods may be left out. Find the greatest height.`] : ["Hàn các thanh thành <b>hai chân cao bằng nhau</b>, được phép bỏ bớt thanh. Tìm chiều cao lớn nhất, hoặc 0 nếu không dựng được.", "Weld rods into <b>two supports of equal height</b>; rods may be left out. Find the greatest height, or 0 if none works."], { bars: best });
    push(1, ["Thử mọi cách?", "Try every way?"], [`Mỗi thanh có 3 lựa chọn: chân này, chân kia hoặc bỏ. ${n} thanh là ${ways} cách, còn 20 thanh là <b>gần 3,5 tỉ cách</b>.`, `Each rod has 3 choices: one support, the other, or out. ${n} rod${n === 1 ? "" : "s"} give ${ways} ways, and 20 rods give <b>almost 3.5 billion</b>.`]);
    push(1, ["Cứ thêm vào chân thấp hơn?", "Always add to the lower side?"], gt !== gl ? [`Làm vậy kết thúc ở ${gt} và ${gl}, <b>lệch nhau ${gt - gl}</b>. ${answer ? `Trong khi có cách đạt ${answer} và ${answer}.` : "Ở đây cũng không có cách nào khác."}`, `That ends at ${gt} and ${gl}, <b>off by ${gt - gl}</b>. ${answer ? `Yet some way reaches ${answer} and ${answer}.` : "Here no other way works either."}`] : [`Lần này <b>may mắn</b> ra ${gt} và ${gl}. Đổi thứ tự hoặc thêm một thanh là cách này có thể hỏng.`, `This time it <b>happens to work</b>: ${gt} and ${gl}. Another order or one more rod can break it.`], { bars: greedy });
    push(2, ["Chỉ cần nhớ độ lệch", "Only the gap matters"], pair ? [`Hai cách này cùng lệch ${pair.d}, nên thêm thanh nào sau đó cũng lệch như nhau. Chỉ cần giữ cách có <b>chân thấp dài hơn</b>.`, `Both ways have a gap of ${pair.d}, so any later rod changes both gaps alike. Keep only the one with the <b>longer lower side</b>.`] : ["Các thanh thêm sau chỉ quan tâm hai chân <b>lệch nhau bao nhiêu</b>. Với mỗi độ lệch, chỉ cần giữ cách có chân thấp dài nhất.", "Later rods only care <b>how far apart</b> the sides are. For each gap, keep only the way with the longest lower side."], pair ? { bars: pair.lo, bars2: pair.hi } : {});
    push(2, ["Bảng theo độ lệch", "A table by gap"], ["Ô d ghi <b>chân thấp dài nhất</b> khi hai chân lệch nhau d. Lúc đầu chưa có thanh nào: lệch 0, chân thấp 0.", "Cell d holds the <b>longest lower side</b> when the sides differ by d. With no rods yet: gap 0, lower side 0."], { now: [[0, 0]], bars: { tall: [], low: [] }, lines: [0] });
    log.forEach(({ i, r, old, acts }) => acts.forEach(({ kind, moves, row }, k) => {
      const onPath = end.path.find((p) => p[0] === i && p[1] === kind), won = moves.filter((x) => x.won), ex = onPath && moves.find((x) => x.d === onPath[2]) || won.sort((a, b) => b.s - a.s || b.d - a.d)[0] || moves[0];
      const vi = k === 0 ? `Lệch tăng thêm ${r}, chân thấp <b>giữ nguyên</b>.` : ex.d >= r ? `Lệch giảm ${r}, chân thấp <b>dài thêm ${r}</b>.` : ex.d ? `Thanh này <b>vượt qua</b> chân cao cũ, nên chân cao cũ thành chân thấp.` : "Hai chân đang bằng nhau, nên giống như đặt vào chân cao.";
      const en = k === 0 ? `The gap grows by ${r} and the lower side <b>stays the same</b>.` : ex.d >= r ? `The gap shrinks by ${r} and the lower side <b>grows by ${r}</b>.` : ex.d ? `The rod <b>overtakes</b> the old taller side, which becomes the lower one.` : "The sides are even, so this equals adding to the taller one.";
      push(2, k === 0 ? [`Thanh ${r}: thêm vào chân cao`, `Rod ${r}: onto the taller side`] : [`Thanh ${r}: thêm vào chân thấp`, `Rod ${r}: onto the lower side`], [`${vi} ${won.length ? "Ô có màu là ô vừa tốt hơn." : "Không ô nào tốt hơn."}`, `${en} ${won.length ? "Coloured cells just improved." : "No cell improves."}`], {
        old, now: row, moves: moves.map((x) => [x.d, x.to, x.won]), kind, ex: [ex.d, ex.to], bars: ex, fresh: i, lines: k ? [5, 6] : [1, 2, 3, 4],
        calc: [{ t: [`lệch: ${ex.d} → ${ex.to}`, `gap: ${ex.d} → ${ex.to}`], c: k ? "g0" : "g1" }, { t: [`chân thấp: ${ex.was} → ${ex.s}`, `lower side: ${ex.was} → ${ex.s}`] }],
      });
    }));
    const last = { now: log[n - 1].acts[1].row.map(([d, s]) => [d, s]), win: true, bars: best };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Ô lệch 0 ghi ${answer}: <b>${names(best.tall)} = ${names(best.low)}</b>.`, `The cell for gap 0 holds ${answer}: <b>${names(best.tall)} = ${names(best.low)}</b>.`] : ["Ô lệch 0 vẫn ghi 0: <b>không có hai chân nào bằng nhau</b>.", "The cell for gap 0 still holds 0: <b>no two equal supports</b>."], { ...last, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi thanh quét bảng một lần: <b>O(n · S)</b> với S là tổng độ dài, nhiều nhất 5000. Bộ nhớ O(S).", "Each rod scans the table once: <b>O(n · S)</b>, where S is the total length, at most 5000. Memory O(S)."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi cần hai bên bằng nhau, hãy theo dõi <b>độ lệch</b> thay vì cả hai tổng. Các cách cùng độ lệch gộp lại thành một ô.", "When two sides must match, track <b>their difference</b> rather than both sums. Ways with the same difference collapse into one cell."], last);
    return { answer, steps, rods, total };
  },

  draw(st, g, { rods, total }) {
    const { W } = g, side = W > 640, u = Math.min(side ? 24 : 15, (W - 116) / total), x0 = W / 2 - total * u / 2 + 6, h = 28, gap = 8, wide = total * u + gap * (rods.length - 1), sum = (l) => l.reduce((s, i) => s + rods[i], 0);
    g.text("floor", 0, 262, "");
    const used = new Set(st.bars ? [...st.bars.tall, ...st.bars.low] : []);
    let x = W / 2 - wide / 2;
    const rod = (key, i, l, y, extra) => g.box(key + i, l + rods[i] * u / 2, y, rods[i] * u - 1, h - 4, { t: String(rods[i]), size: 15, bold: true, c: "ink", fill: "tint", r: 3, ...extra });
    rods.forEach((r, i) => { if (!used.has(i)) rod("r", i, x, 16, { fill: "pane", dim: st.now || st.bars ? .45 : undefined, c: st.now || st.bars ? "soft" : "ink" }); x += r * u + gap; });
    const bars = (key, b, y, off) => {
      const a = sum(b.tall), c = sum(b.low);
      [[b.tall, y, "g1", ["cao", "tall"], a], [b.low, y + h + 2, "g0", ["thấp", "low"], c]].forEach(([l, yy, col, name, v], k) => {
        g.text(`${key}n${k}`, x0 - 8, yy, name, { a: "end", size: 14, c: col, bold: true });
        let p = x0;
        l.forEach((i) => { rod(key, i, p, yy, { c: col, on: st.fresh === i, pop: st.fresh === i, dim: off }); p += rods[i] * u; });
        g.text(`${key}v${k}`, x0 + Math.max(a, 1) * u + 11, yy, String(v), { a: "start", size: 16, bold: true, c: col });
      });
      if (a > c) g.box(`${key}g`, x0 + (c + (a - c) / 2) * u, y + h + 2, (a - c) * u - 2, h - 6, { t: String(a - c), size: 14, c: "red", fill: "none", dash: true, r: 3 });
    };
    if (st.bars && (used.size || st.now)) bars("r", st.bars, st.now ? 54 : 70);
    if (st.bars2) bars("q", st.bars2, 158);
    if (!st.now) return;
    const N = total + 1, lab = 46, w = Math.min(side ? 46 : 34, (W - lab) / N), X = (d) => (W + lab) / 2 + (d - total / 2) * w, left = X(0) - w / 2 - 6, y1 = st.old ? 148 : 188, y2 = st.old ? 224 : 188, col = { tall: "g1", low: "g0" };
    g.text("hd", left, y1 - 26, ["lệch", "gap"], { a: "end", size: 14 });
    for (let d = 0; d < N; d++) g.text("h" + d, X(d), y1 - 26, String(d), { size: 13, c: st.ex?.[0] === d ? "ink" : "soft", bold: st.ex?.[0] === d });
    const line = (key, y, cells, name, fresh) => {
      const m = new Map(cells.map((c) => [c[0], c]));
      g.text(key, left, y, name, { a: "end", size: 14 });
      for (let d = 0; d < N; d++) {
        const c = m.get(d), by = fresh && c?.[2], win = st.win && d === 0, hot = fresh ? st.ex?.[1] === d : st.ex?.[0] === d;
        g.box(key + d, X(d), y, w - 2, 30, { t: c ? String(c[1]) : "", size: 15, bold: true, r: 4, c: win ? "g2" : by ? col[by] : c ? "ink" : "line", fill: win || by ? "tint" : c ? "pane" : "none", on: win || hot, pop: win });
      }
    };
    if (st.old) {
      line("o", y1, st.old, ["trước", "old"]);
      st.moves.forEach(([d, to, won]) => { const hot = st.ex[0] === d; g.line("m" + d, X(d), y1 + 17, X(to), y2 - 17, { c: won ? col[st.kind] : "line", w: hot ? 3.5 : won ? 2 : 1.5, arrow: hot, layer: won ? 1 : 0 }); });
    }
    line("w", y2, st.now, st.old ? ["sau", "new"] : ["thấp", "low"], true);
  },
};
