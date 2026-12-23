const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 403, Frog Jump. A frog crosses a river stone by stone, and every stone collects the set of jump lengths that can land on it. Viewers play, pause, step or scrub, switch language, change speed and try random stones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 3, 5, 6, 8, 12, 17]] },
    no: { name: ["Không qua được", "Cannot cross"], input: [[0, 1, 2, 3, 4, 8, 9, 11]] },
    grow: { name: ["Bước dài dần", "Growing jumps"], input: [[0, 1, 3, 6, 7, 10, 11, 14]] },
  },
  random() {
    const list = [0, 1];
    while (list.length < 8) { const next = list[list.length - 1] + 1 + Math.floor(Math.random() * (list.length < 4 ? 2 : 3)); if (next > 17) break; list.push(next); }
    return [list];
  },
  code: [
    ["jumps = {s: set() for s in stones}   # đá -> các bước nhảy đáp xuống đó", "jumps = {s: set() for s in stones}   # stone -> sizes of jumps landing there"],
    "jumps[stones[0]].add(0)",
    "for s in stones:",
    "    for k in jumps[s]:",
    "        for step in (k - 1, k, k + 1):",
    "            if step > 0 and s + step in jumps:",
    "                if s + step == last:",
    "                    return True",
    "                jumps[s + step].add(step)",
    "return len(stones) == 1",
  ],

  record([stones]) {
    const n = stones.length, last = stones[n - 1], on = new Set(stones), steps = [];
    // Independent answer: depth first search that remembers dead ends; also gives one crossing.
    const dead = new Set(), walk = (s, k) => {
      if (s === last) return [];
      const id = s + ":" + k;
      if (dead.has(id)) return null;
      for (const d of [k + 1, k, k - 1]) if (d > 0 && on.has(s + d)) { const rest = walk(s + d, d); if (rest) return [[s, d], ...rest]; }
      dead.add(id);
      return null;
    };
    const way = walk(0, 0), can = way !== null;
    const sets = new Map(stones.map((s) => [s, []]));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, sets: stones.map((s) => [...sets.get(s)]), ...extra });
    const stops = (path) => [0, ...path.map(([s, d]) => s + d)].join(" → ");

    push(0, ["Chú ếch muốn qua sông", "A frog wants to cross the river"], [`Có ${n} hòn đá, số trên đá là vị trí. Ếch bắt đầu ở đá 0 và phải tới đá cuối <b>${last}</b>. Rơi xuống nước là thua.`, `There ${n === 1 ? "is 1 stone" : `are ${n} stones`}; the number on a stone is its position. The frog starts on stone 0 and must reach the last one, <b>${last}</b>. No landing in the water.`], { frog: 0 });
    push(0, ["Luật nhảy", "The jumping rule"], ["Bước đầu tiên dài đúng 1. Sau một bước dài k, bước kế phải dài <b>k − 1, k hoặc k + 1</b>, và chỉ nhảy tới trước.", "The first jump has length 1. After a jump of length k, the next must be <b>k − 1, k or k + 1</b> long, and only forward."], { frog: 0, rule: true });
    push(0, can ? ["Ở đây ếch qua được", "Here the frog makes it"] : ["Ở đây ếch không qua được", "Here the frog cannot make it"], can ? [way.length ? `Một cách đi: <b>${stops(way)}</b>, với các bước dài ${way.map((x) => x[1]).join(", ")}.` : "Chỉ có một hòn đá, nên ếch <b>đã ở đích</b>.", way.length ? `One way: <b>${stops(way)}</b>, with jumps of length ${way.map((x) => x[1]).join(", ")}.` : "There is only one stone, so the frog <b>is already there</b>."] : ["Đi kiểu gì cũng tới lúc không còn hòn đá nào vừa bước. Ta cần một cách để <b>chắc chắn</b> điều đó.", "Whatever it does, at some point no stone fits its next jump. We need a way to be <b>sure</b> of that."], { frog: can ? last : 0, path: way || [] });

    // Always taking the longest possible jump.
    const greedy = [];
    let gs = 0, gk = 0;
    while (gs !== last) { const d = [gk + 1, gk, gk - 1].find((x) => x > 0 && on.has(gs + x)); if (!d) break; greedy.push([gs, d]); gs += d; gk = d; }
    push(1, ["Cứ nhảy xa nhất có thể?", "Always take the longest jump?"], gs === last ? ["Ở ví dụ này thì tới đích, nhưng <b>chỉ là may</b>. Với đá 0, 1, 3, 5, 6, 8, 12, 17, cách này kẹt ở đá 8 dù vẫn có đường qua.", "It works on this example, but <b>only by luck</b>. On stones 0, 1, 3, 5, 6, 8, 12, 17 it gets stuck at stone 8 although there is a way across."] : [`Đi ${stops(greedy)} rồi <b>kẹt ở đá ${gs}</b>: từ đó cần đá ${[gk - 1, gk, gk + 1].filter((x) => x > 0).map((x) => gs + x).join(", ")} mà không có.${can ? " Trong khi vẫn có đường qua." : " Nhưng kẹt một lần chưa nói lên là hết đường."}`, `It goes ${stops(greedy)} and is <b>stuck on stone ${gs}</b>: it would need stone ${[gk - 1, gk, gk + 1].filter((x) => x > 0).map((x) => gs + x).join(", ").replace(/, (\d+)$/, " or $1")}, and there is none.${can ? " Yet there is a way across." : " But one dead end does not prove there is no way."}`], { frog: gs, path: greedy, bad: gs !== last });
    push(1, ["Thử mọi đường thì bùng nổ", "Trying every route explodes"], [`Mỗi hòn đá có tới 3 lựa chọn, nên ${n} đá có thể tới 3 mũ ${n - 1} = <b>${3 ** Math.min(n - 1, 20)}</b> đường. Nhiều đường lại gặp nhau ở <b>cùng đá, cùng độ dài bước</b>.`, `Each stone offers up to 3 choices, so ${n} stones may mean 3 to the ${n - 1} = <b>${3 ** Math.min(n - 1, 20)}</b> routes. Many of them meet on the <b>same stone with the same jump length</b>.`], { frog: 0, rule: true });

    push(2, ["Mỗi đá nhớ các bước đã tới nó", "Each stone remembers its landings"], ["Chỉ biết ếch ở đâu là chưa đủ: bước kế còn tuỳ bước vừa rồi. Nên dưới mỗi đá, ta ghi <b>tập các độ dài bước</b> có thể đáp xuống đó.", "Knowing where the frog is does not suffice: the next jump depends on the last. So under each stone we keep the <b>set of jump lengths</b> that can land there."], { frog: 0, lines: [0] });
    sets.get(0).push(0);
    push(2, ["Bắt đầu với 0 ở đá đầu", "Start with 0 on the first stone"], ["Ghi 0 vào đá 0: bước kế dài 0 + 1 = <b>1</b>, đúng luật bước đầu. Rồi xét các đá <b>từ trái sang phải</b>.", "Write 0 under stone 0: the next jump is 0 + 1 = <b>1</b>, just as the rule says. Then handle the stones <b>from left to right</b>."], { frog: 0, fresh: [[0, 0]], lines: [1, 2] });

    let answer = false, skipped = [];
    const flush = () => {
      if (!skipped.length) return;
      const one = skipped.length === 1, many = skipped.length > 4, list = many ? [`${skipped.length} đá, từ ${skipped[0]} tới ${skipped[skipped.length - 1]}`, `${skipped.length} stones, from ${skipped[0]} to ${skipped[skipped.length - 1]}`] : [skipped.join(", "), skipped.join(", ")];
      push(2, one ? [`Đá ${list[0]}: không ai tới được`, `Stone ${list[1]}: out of reach`] : ["Những đá không ai tới được", "Stones out of reach"], [`Tập của ${one ? `đá ${list[0]}` : many ? list[0] : `các đá ${list[0]}`} rỗng, nên không có gì để nhảy tiếp. Bỏ qua.`, `The set${one ? "" : "s"} of ${many ? list[1] : `stone${one ? "" : "s"} ${list[1]}`} ${one ? "is" : "are"} empty, so there is nothing to jump on from. Skip.`], { empty: [...skipped], lines: [2, 3] });
      skipped = [];
    };
    for (const s of stones) {
      const set = sets.get(s);
      if (!set.length) { skipped.push(s); continue; }
      if (s === last) break;
      flush();
      for (const k of [...set]) {
        const tries = [k - 1, k, k + 1].filter((d) => d > 0).map((d) => [d, on.has(s + d)]), fresh = [], known = [];
        for (const [d, ok] of tries) {
          if (!ok) continue;
          if (s + d === last) { answer = true; sets.get(last).push(d); fresh.push([last, d]); break; }
          if (sets.get(s + d).includes(d)) known.push([s + d, d]); else { sets.get(s + d).push(d); fresh.push([s + d, d]); }
        }
        const good = [...fresh, ...known], wet = tries.filter(([d, ok]) => !ok), say = (l) => [
          good.length && [`Đáp được: ${good.map(([p, d]) => `đá <b>${p}</b> (bước ${d})`).join(", ")}.`, `Lands on: ${good.map(([p, d]) => `<b>${p}</b> (jump ${d})`).join(", ")}.`][l],
          known.length && (good.length === 1 ? ["Điều này đã được ghi từ trước.", "That was already noted."] : [`Riêng đá ${known.map((x) => x[0]).join(", ")} đã ghi từ trước.`, `Stone ${known.map((x) => x[0]).join(" and ")} had it noted already.`])[l],
          wet.length && [`Không có đá ở ${wet.map(([d]) => s + d).join(", ")}.`, `No stone at ${wet.map(([d]) => s + d).join(", ")}.`][l],
          !good.length && [`Tới đây với bước ${k} là <b>ngõ cụt</b>.`, `Arriving here with jump ${k} is a <b>dead end</b>.`][l],
        ].filter(Boolean).join(" ");
        if (answer) push(2, [`Từ đá ${s} chạm đá cuối!`, `From stone ${s} to the last stone!`], [`Đá ${s} có bước ${k}, nên nhảy ${last - s} là được: ${s} + ${last - s} = <b>${last}</b>. Trả về True ngay.`, `Stone ${s} has jump ${k}, so a jump of ${last - s} is allowed: ${s} + ${last - s} = <b>${last}</b>. Return True at once.`], { frog: s, k, tries: tries.filter(([d]) => d <= last - s), fresh, lines: [3, 4, 5, 6, 7] });
        else push(2, k ? [`Đá ${s}, tới bằng bước ${k}`, `Stone ${s}, reached by jump ${k}`] : ["Từ đá 0: chỉ có bước 1", "From stone 0: only a jump of 1"], [0, 1].map(say), { frog: s, k, tries, fresh, lines: [3, 4, 5, ...(good.length ? [6, 8] : [])] });
        if (answer) break;
      }
      if (answer) break;
    }
    if (!answer) {
      flush();
      answer = n === 1;
      push(2, n === 1 ? ["Chỉ có một hòn đá", "Only one stone"] : ["Hết đá mà chưa tới đích", "No stones left, goal not reached"], n === 1 ? ["Ếch bắt đầu ở đá cuối luôn, nên trả về True.", "The frog starts on the last stone, so return True."] : [`Đã xét mọi đá và mọi bước có thể. Tập của đá ${last} vẫn <b>rỗng</b>, nên trả về False.`, `Every stone and every possible jump was tried. The set of stone ${last} is still <b>empty</b>, so return False.`], { empty: n === 1 ? [] : [last], lines: [9] });
    }
    if (answer !== can) throw new Error("recorded run differs from the search");
    const end = { frog: can ? last : undefined, path: way || [] }, total = stones.reduce((a, s) => a + sets.get(s).length, 0);
    push(3, can ? ["Kết quả: qua được", "Result: it can cross"] : ["Kết quả: không qua được", "Result: it cannot cross"], can ? ["Trả về <b>True</b>. Các vòng cung là một đường đi hợp lệ.", "Return <b>True</b>. The arcs show one valid route."] : ["Trả về <b>False</b>. Không bỏ sót đường nào, vì mọi cặp (đá, bước) đều đã được xét.", "Return <b>False</b>. No route was missed, because every pair (stone, jump) was handled."], end);
    push(3, ["Chi phí", "Cost"], [`Ở đây chỉ có ${total} cặp (đá, bước). Mỗi tập có tối đa n số, mỗi số thử 3 bước: thời gian và bộ nhớ <b>O(n²)</b>.`, `Here there ${total === 1 ? "is just 1 pair" : `are just ${total} pairs`} (stone, jump). Each set holds at most n numbers with 3 tries each: <b>O(n²)</b> time and memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi vị trí chưa đủ để quyết định bước kế, hãy <b>thêm điều còn thiếu vào trạng thái</b>: ở đây là (đá, bước vừa nhảy).", "When the position alone does not settle what comes next, <b>add what is missing to the state</b>: here it is (stone, last jump)."], end);
    return { stones, n, last, answer, steps };
  },

  draw(st, g, { stones, last, steps }) {
    const { W } = g, side = W >= 640, u = Math.min(62, (W - 12) / (last + 1)), X = (p) => W / 2 + (p - last / 2) * u, base = side ? 142 : 124, sw = Math.min(u - 2, 46), sh = side ? 34 : 26, deep = Math.max(1, ...steps.map((s) => Math.max(...s.sets.map((x) => x.length)))), ch = side ? 32 : 25;
    g.box("river", W / 2, base + 4, Math.min(W, (last + 1) * u + 12), sh + 14, { c: "g0", fill: "tint", edge: 0, r: 8, layer: 0 });
    stones.forEach((s, i) => {
      const goal = s === last, cur = st.frog === s && st.k !== undefined, hit = st.fresh?.some((f) => f[0] === s), dry = st.empty?.includes(s);
      g.box("s" + s, X(s), base, sw, sh, { t: s, size: Math.min(17, Math.max(13, sw * .5)), r: Math.min(12, sw / 2), c: cur || dry ? "red" : hit ? "g2" : goal ? "g1" : "soft", fill: "pane", on: cur || hit || dry || goal, dash: dry });
      (st.sets[i] || []).forEach((k, q) => {
        const now = cur && st.k === k, fresh = st.fresh?.some((f) => f[0] === s && f[1] === k);
        g.box(`k${s}-${k}`, X(s), base + sh / 2 + 54 + q * ch, Math.min(sw, 34), ch - 3, { t: k, size: side ? 17 : 14, r: 5, c: now ? "red" : fresh ? "g2" : "line", fill: now || fresh ? "tint" : "pane", on: now || fresh, from: fresh && st.frog !== undefined ? [X(st.frog), base - 30] : undefined });
      });
    });
    if (st.part === 2) g.text("cap", W / 2, base + sh / 2 + 28, ["dưới mỗi đá: các độ dài bước đáp xuống được", "under each stone: the jump lengths that can land"], { size: 14 });
    const top = base - sh / 2 - 2;
    // A jump length sits on top of its arc.
    const pill = (key, x, y, t, c, w = 17) => g.box(key, x, y, w, 17, { t, size: 14, bold: true, c, ink: c, fill: "pane", edge: 0, r: 8, layer: 2 });
    // Jumps being tried: green arcs land, red dashed ones fall in the water.
    (st.tries || []).forEach(([d, ok]) => {
      const lift = (side ? 24 : 18) + (d - Math.max(1, st.k - 1)) * (side ? 26 : 20) + 6, tx = Math.min(W - 6, X(st.frog + d));
      g.line("j" + d, X(st.frog), top - 4, tx, ok ? top - 2 : base + 4, { bend: lift, arrow: true, c: ok ? "g2" : "red", dash: !ok, w: ok ? 3 : 2, layer: 1 });
      pill("jt" + d, (X(st.frog) + tx) / 2, top - lift - (ok ? 3 : -sh / 4), d, ok ? "g2" : "red");
    });
    (st.path || []).forEach(([s, d], q) => {
      const lift = Math.min(side ? 70 : 52, 16 + d * u * .22);
      g.line("w" + s, X(s), top - 2, X(s + d), top - 2, { bend: lift, arrow: true, c: st.bad ? "g1" : "g2", w: 3, layer: 1 });
      pill("wt" + s, (X(s) + X(s + d)) / 2, top - lift, d, st.bad ? "g1" : "g2");
    });
    if (st.rule) {
      // The three allowed lengths, on a small ruler of their own.
      const y = base + sh / 2 + (side ? 128 : 122), v = side ? 44 : 30, x0 = W / 2 - 4 * v;
      g.line("rl", x0 - 12, y, x0 + 8 * v + 12, y, { c: "line", w: 2 });
      const arc = (key, a, b, lift, c, text, dash) => { g.line(key, x0 + a * v, y - 4, x0 + b * v, y - 4, { bend: lift, arrow: true, c, w: 3, dash }); pill(key + "t", x0 + (a + b) / 2 * v, y - 4 - lift, text, c, text.length > 1 ? 42 : 17); };
      arc("r0", 0, 3, 28, "soft", "k");
      [[2, "k − 1", 18], [3, "k", 40], [4, "k + 1", 62]].forEach(([d, t, lift]) => arc("r" + d, 3, 3 + d, lift, "g2", t));
      for (let q = 0; q <= 8; q++) g.box("rp" + q, x0 + q * v, y, 8, 8, { r: 4, c: q === 3 ? "red" : "soft", fill: "solid" });
      g.text("rc", W / 2, y + 22, ["bước vừa rồi dài k, rồi ba lựa chọn", "last jump k, then three choices"], { size: 14 });
    }
    // The frog.
    if (st.frog !== undefined) {
      const f = side ? 26 : Math.min(18, Math.max(15, u * .9)), fx = X(st.frog), fy = top - f * .36;
      g.box("frog", fx, fy, f, f * .72, { r: f * .36, c: "g4", fill: "solid", layer: 2 });
      for (const e of [-1, 1]) { g.box("eye" + e, fx + e * f * .26, fy - f * .36, f * .34, f * .34, { r: f * .17, c: "g4", fill: "pane", edge: 2, layer: 2 }); g.box("pup" + e, fx + e * f * .26, fy - f * .36, f * .12, f * .12, { r: f * .06, c: "ink", fill: "solid", layer: 2 }); }
    }
    g.text("goal", Math.min(W - 18, X(last)), base + sh / 2 + 28, st.part === 2 ? "" : ["đích", "goal"], { size: 14, c: "g1", bold: true });
    g.text("floor", 0, base + sh / 2 + Math.max(148, 54 + deep * ch), "");
  },
};
