const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 691, Stickers to Spell Word. Stickers hand over their letters to the target word, and each set of covered letters becomes one state in a growing map with its fewest stickers. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a bitmask dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["with", "example", "science"], "thehat"] },
    greedy: { name: ["Tham lam thất bại", "Greedy fails"], input: [["abc", "def", "bcde"], "abcdef"] },
    none: { name: ["Không ghép được", "Impossible"], input: [["cat", "tag"], "cage"] },
  },
  random() {
    const word = (n, abc) => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join("");
    for (;;) {
      const stickers = [...new Set(Array.from({ length: 3 }, () => word(2 + Math.floor(Math.random() * 2), "abcde")))], input = [stickers, word(4 + Math.floor(Math.random() * 2), "abcde")];
      const run = this.record(input);
      if (run.widest < 5 && run.rows < 5 && run.steps.length < 40 && (run.answer > 1 || Math.random() < .1)) return input;
    }
  },
  code: [
    ["dp = [-1] * (1 << n); dp[0] = 0      # -1: chưa tới được", "dp = [-1] * (1 << n); dp[0] = 0      # -1: not reached"],
    "for mask in range(1 << n):",
    "    if dp[mask] < 0: continue",
    ["    first = first_uncovered(mask)    # chữ đầu tiên còn thiếu", "    first = first_uncovered(mask)    # first missing letter"],
    "    for cnt in counts:",
    "        if cnt[target[first]] == 0: continue",
    "        left, nxt = cnt.copy(), mask",
    "        for i in range(n):",
    "            if not nxt >> i & 1 and left[target[i]] > 0:",
    "                left[target[i]] -= 1; nxt |= 1 << i",
    "        if dp[nxt] < 0 or dp[nxt] > dp[mask] + 1:",
    "            dp[nxt] = dp[mask] + 1",
    "return dp[full]",
  ],

  record([stickers, target]) {
    const n = target.length, full = (1 << n) - 1, S = stickers.length, steps = [], num = (k, vi, one, many) => [`${k} ${vi}`, `${k} ${k === 1 ? one : many}`], stick = (k) => num(k, "nhãn dán", "sticker", "stickers");
    const word = (mask) => [...target].map((c, i) => mask >> i & 1 ? c : "·").join(""), big = (x) => x < 1e6 ? String(x) : null;
    // Use one sticker on a state: which positions it covers, and which of its letters it spends.
    const use = (mask, s) => { const spent = [], got = []; let next = mask; for (let i = 0; i < n; i++) if (!(next >> i & 1)) { const k = [...stickers[s]].findIndex((c, q) => c === target[i] && !spent.includes(q)); if (k >= 0) { spent.push(k); got.push(i); next |= 1 << i; } } return { next, spent, got }; };

    // The whole table first, for the answer in the introduction.
    const solve = () => { const d = new Map([[0, 0]]), from = new Map(); for (let m = 0; m < full; m++) if (d.has(m)) for (let s = 0; s < S; s++) { const { next } = use(m, s); if (next !== m && (!d.has(next) || d.get(next) > d.get(m) + 1)) { d.set(next, d.get(m) + 1); from.set(next, [m, s]); } } return { best: d.get(full) ?? -1, from }; };
    const plan = solve(), route = (from, end) => { const p = []; for (let m = end; m; m = from.get(m)[0]) p.unshift([from.get(m)[0], from.get(m)[1], m]); return p; };
    const paint = (path) => { const by = Array(n).fill(-1); for (const [a, s, b] of path) for (let i = 0; i < n; i++) if ((b & ~a) >> i & 1) by[i] = s; return by; };
    const dp = new Map(), from = new Map();
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, dp: [...dp], links: [...from].map(([to, [a, s]]) => [a, to, s]), by: Array(n).fill(-1), cur: -1, need: -1, spent: {}, fresh: [], off: [], ...extra });

    push(0, ["Cắt chữ từ nhãn dán", "Cut letters from stickers"], [`Có ${S} loại nhãn dán, mỗi loại dùng <b>bao nhiêu lần cũng được</b>. Cắt rời từng chữ để ghép thành từ “${target}”. Cần ít nhất mấy nhãn?`, `There ${S === 1 ? "is 1 kind" : `are ${S} kinds`} of sticker, and each may be used <b>as often as you like</b>. Cut out letters to spell “${target}”. How few stickers are enough?`]);
    const s0 = stickers.findIndex((_, s) => use(0, s).got.length);
    if (s0 >= 0) { const u = use(0, s0); push(0, [`Dùng một nhãn “${stickers[s0]}”`, `Use one “${stickers[s0]}”`], [`Nó cho được chữ ${u.got.map((i) => `<b>${target[i]}</b>`).join(", ")}. Các chữ còn lại của nhãn bỏ đi. Còn thiếu: ${word(~u.next & full).replace(/·/g, "").split("").join(", ") || "không thiếu gì"}.`, `It gives ${u.got.map((i) => `<b>${target[i]}</b>`).join(", ")}. Its other letters are thrown away. Still missing: ${word(~u.next & full).replace(/·/g, "").split("").join(", ") || "nothing"}.`], { by: paint([[0, s0, u.next]]), spent: { [s0]: u.spent }, fresh: u.got }); }
    if (plan.best > 0) { const p = route(plan.from, full), names = p.map(([, s]) => stickers[s]).join(" + "); push(0, [`Đáp án: ${stick(plan.best)[0]}`, `The answer: ${stick(plan.best)[1]}`], [`<b>${names}</b> là đủ. Màu của mỗi chữ cho biết nó đến từ loại nhãn nào. Làm sao biết chắc không thể ít hơn?`, `<b>${names}</b> will do. The colour of a letter tells which kind of sticker it came from. How can we be sure fewer is impossible?`], { by: paint(p) }); }
    else { const miss = [...target].findIndex((c) => !stickers.some((s) => s.includes(c))); push(0, ["Đáp án: −1", "The answer: −1"], [`Không nhãn nào có chữ <b>${target[miss]}</b>, nên không thể ghép được. Khi đó trả về −1.`, `No sticker has the letter <b>${target[miss]}</b>, so the word cannot be spelled. Then we return −1.`], { need: miss }); }

    {
      // Greedy: always the sticker that covers most missing letters.
      let m = 0; const used = [];
      while (m !== full && used.length < 20) { let b = 0; for (let s = 1; s < S; s++) if (use(m, s).got.length > use(m, b).got.length) b = s; const { next } = use(m, b); if (next === m) break; used.push([m, b, next]); m = next; }
      const names = used.map(([, s]) => stickers[s]).join(" + ");
      push(1, ["Tham lam: lấy nhãn được nhiều chữ nhất?", "Greedy: take the most useful sticker?"], m !== full
        ? ["Từ này không ghép được thì cách nào cũng thua. Còn với abc, def, bcde và từ abcdef: tham lam lấy bcde trước rồi tốn <b>3</b> nhãn, trong khi abc + def chỉ cần <b>2</b>.", "This word is impossible anyway. But with abc, def, bcde and the word abcdef, greedy grabs bcde first and needs <b>3</b> stickers, while abc + def needs only <b>2</b>."]
        : used.length > plan.best ? [`Lần nào cũng lấy nhãn phủ nhiều chữ nhất: ${names}, tốn <b>${used.length}</b> nhãn. Đáp án chỉ cần <b>${plan.best}</b>. Lợi trước mắt chưa chắc lợi về sau.`, `Always take the sticker that covers most: ${names}, <b>${used.length}</b> stickers. The answer needs only <b>${plan.best}</b>. The best next step is not always the best plan.`]
        : [`Ở đây cách này cũng ra ${used.length}. Nhưng với abc, def, bcde và từ abcdef, tham lam lấy bcde trước rồi tốn <b>3</b> nhãn, trong khi abc + def chỉ cần <b>2</b>.`, `Here it also gives ${used.length}. But with abc, def, bcde and the word abcdef, greedy grabs bcde first and needs <b>3</b> stickers, while abc + def needs only <b>2</b>.`], { by: paint(used) });
      const len = plan.best > 0 ? plan.best : n, many = big(S ** len);
      push(1, ["Thử mọi dãy nhãn dán?", "Try every sequence of stickers?"], [`Mỗi lượt có ${S} lựa chọn, đi ${len} lượt là ${S}^${len}${many ? ` = <b>${many}</b>` : ""} dãy. Đề cho tới 50 loại nhãn và từ dài 15 chữ: con số thành khổng lồ.`, `With ${S} choice${S === 1 ? "" : "s"} per turn, ${len} turn${len === 1 ? "" : "s"} make ${S}^${len}${many ? ` = <b>${many}</b>` : ""} sequences. The problem allows 50 kinds and 15 letters: the count explodes.`]);
    }

    dp.set(0, 0);
    push(2, ["Chỉ cần nhớ: đã phủ những ô nào", "Only remember which spots are covered"], [`Hai dãy nhãn khác nhau mà phủ cùng các ô thì <b>phần việc còn lại y như nhau</b>. Vậy mỗi tập ô đã phủ là một trạng thái: nhiều nhất 2^${n} = ${2 ** n}.`, `Two different sequences that cover the same spots leave <b>exactly the same work</b>. So each set of covered spots is one state: at most 2^${n} = ${2 ** n}.`], { cur: 0, lines: [0] });
    push(2, ["Luôn lo chữ thiếu đầu tiên", "Always serve the first missing letter"], ["Chữ thiếu đầu tiên sớm muộn cũng phải có nhãn phủ, mà thứ tự nhãn không quan trọng. Nên <b>phủ nó ngay</b>: chỉ thử những nhãn có chữ đó.", "Some sticker must cover the first missing letter sooner or later, and order does not matter. So <b>cover it now</b>: try only stickers that have it."], { cur: 0, need: 0, lines: [3, 5] });
    let widest = 1;
    for (let mask = 0; mask < full; mask++) {
      if (!dp.has(mask)) continue;
      const d = dp.get(mask), by = paint(route(from, mask)), need = [...target].findIndex((_, i) => !(mask >> i & 1)), ok = stickers.map((s, i) => i).filter((s) => stickers[s].includes(target[need])), off = stickers.map((_, i) => i).filter((s) => !ok.includes(s));
      const list = ok.map((s) => stickers[s]).join(", "), here = { cur: mask, need, by, off };
      push(2, [`Trạng thái ${word(mask)}: thiếu ${target[need]}`, `State ${word(mask)}: needs ${target[need]}`], ok.length
        ? [`Tới đây tốn ${stick(d)[0]}. Chữ thiếu đầu tiên là <b>${target[need]}</b>, có trong: ${list}.${off.length ? " Các nhãn khác bỏ qua." : ""}`, `Reaching it takes ${stick(d)[1]}. The first missing letter is <b>${target[need]}</b>, found in: ${list}.${off.length ? " Skip the rest." : ""}`]
        : [`Không nhãn nào có chữ <b>${target[need]}</b>. Trạng thái này là ngõ cụt.`, `No sticker has the letter <b>${target[need]}</b>. This state is a dead end.`], { ...here, lines: [1, 2, 3, 4, 5] });
      for (const s of ok) {
        const { next, spent, got } = use(mask, s), old = dp.get(next), win = old === undefined || old > d + 1;
        if (win) { dp.set(next, d + 1); from.set(next, [mask, s]); }
        const now = by.map((v, i) => got.includes(i) ? s : v), chars = got.map((i) => target[i]).join(", ");
        push(2, [`Dán “${stickers[s]}”: ${word(mask)} → ${word(next)}`, `Use “${stickers[s]}”: ${word(mask)} → ${word(next)}`], [`Lấy hết mức có thể: thêm được <b>${chars}</b>. ${old === undefined ? `Trạng thái mới, ghi <b>${d + 1}</b> nhãn.` : win ? `Trước đây cần ${old} nhãn, giờ chỉ cần <b>${d + 1}</b>.` : `Tốn ${d + 1} nhãn, mà trước đó đã có cách tốn ${old}, nên <b>không đổi</b>.`}`, `Take all it can give: <b>${chars}</b>. ${old === undefined ? `A new state; write down <b>${stick(d + 1)[1]}</b>.` : win ? `It used to need ${old}; now only <b>${d + 1}</b>.` : `That takes ${stick(d + 1)[1]}, but we already know a way with ${old}, so <b>nothing changes</b>.`}`], { ...here, by: now, spent: { [s]: spent }, fresh: got, to: next, via: s, win, lines: win ? [6, 7, 8, 9, 10, 11] : [6, 7, 8, 9, 10] });
        const rows = {}; for (const v of dp.values()) rows[v] = (rows[v] || 0) + 1;
        widest = Math.max(widest, ...Object.values(rows));
      }
    }
    const answer = dp.get(full) ?? -1;
    if (answer !== plan.best) throw new Error("recorded run differs from trying every sticker in every state");
    const path = answer > 0 ? route(from, full) : [], look = { by: paint(path), path: path.map((p) => p[2]), end: true, cur: answer > 0 ? full : -1 };
    push(3, answer > 0 ? [`Xong: ${stick(answer)[0]}`, `Done: ${stick(answer)[1]}`] : ["Không ghép được: −1", "Impossible: −1"], answer > 0 ? [`Đi theo các mũi tên đậm từ ô trống tới “${target}”: <b>${path.map(([, s]) => stickers[s]).join(" + ")}</b>.`, `Follow the thick arrows from nothing to “${target}”: <b>${path.map(([, s]) => stickers[s]).join(" + ")}</b>.`] : [`Đã đi hết các trạng thái mà không tới được “${target}”, nên trả về <b>−1</b>.`, `We visited every reachable state without getting to “${target}”, so return <b>−1</b>.`], { ...look, lines: [12] });
    push(3, ["Chi phí", "Cost"], [`Có 2^n trạng thái, mỗi trạng thái thử tối đa S nhãn, mỗi nhãn quét n chữ: <b>O(2^n · S · n)</b>. Ở đây chỉ gặp ${dp.size} trong ${2 ** n} trạng thái. Bộ nhớ O(2^n).`, `2^n states, up to S stickers in each, n letters per sticker: <b>O(2^n · S · n)</b>. Here we met only ${dp.size} of ${2 ** n} states. Memory O(2^n).`], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Mục tiêu ngắn (tới 15 ô) thì nghĩ ngay tới <b>bitmask</b>. Và khi thứ tự không quan trọng, hãy luôn xử lý <b>việc còn thiếu đầu tiên</b> để đỡ thử thừa.", "A short target (up to 15 spots) calls for a <b>bitmask</b>. And when order does not matter, always serve the <b>first missing item</b> to avoid useless tries."], look);
    return { stickers, target, n, S, widest, rows: Math.max(...dp.values()) + 1, word, answer, steps };
  },

  draw(st, g, { stickers, target, n, S, widest, rows, word }) {
    const { W } = g, side = W >= 640, areaW = side ? W * .44 : W, mid = areaW / 2, col = (s) => "g" + s % 5;
    // The target word.
    const c = side ? Math.min(58, areaW / n) : Math.min(44, (W - 4) / n), ty = side ? 74 : 50;
    const X = (i) => mid + (i - (n - 1) / 2) * c;
    [...target].forEach((ch, i) => {
      const s = st.by[i], need = st.need === i && s < 0, fresh = st.fresh.includes(i);
      g.box("t" + i, X(i), ty, c - 6, c - 6, { t: ch, size: c * .46, c: need ? "red" : s < 0 ? "line" : col(s), fill: s < 0 ? "none" : "tint", on: need || fresh, dash: s < 0 && !need, ink: s < 0 && !need ? "soft" : undefined, pop: fresh });
    });
    if (st.need >= 0 && st.by[st.need] < 0) g.tag("need", X(st.need), ty - c / 2 + 1, ty - c / 2 - 16, ["đang thiếu", "missing"]);
    // The stickers, letter by letter.
    const total = stickers.join("").length, gap = side ? 20 : 10, sy = ty + c / 2 + (side ? 62 : 30), p = Math.min(side ? 26 : 24, (areaW - 6 - gap * (S - 1) - 6 * S) / total);
    let x = mid - (total * p + 6 * S + gap * (S - 1)) / 2;
    stickers.forEach((w, s) => {
      const wide = w.length * p + 6, spent = st.spent[s], off = st.off.includes(s);
      g.box("s" + s, x + wide / 2, sy, wide, 34, { c: col(s), fill: "none", on: !!spent, edge: 1.5, dim: off });
      [...w].forEach((ch, q) => {
        const cx = x + 3 + (q + .5) * p, used = spent?.includes(q);
        if (used) g.box(`u${s}-${q}`, cx, sy, p - 2, 26, { c: col(s), fill: "solid", edge: 0, r: 4 });
        g.text(`c${s}-${q}`, cx, sy, ch, { size: Math.min(19, p * .85), c: used ? "bg" : "ink", bold: used, dim: off });
      });
      x += wide + gap;
    });
    // The states met so far: one row per number of stickers.
    const gx = side ? areaW + 40 : 0, gw = W - gx, lab = side ? 90 : 46, top = side ? 34 : sy + 48, rh = side ? 62 : 50, bw = Math.min(n * (side ? 12 : 10.5) + 14, (gw - lab) / widest - 6);
    const on = new Map(st.dp), row = {};
    [...on].sort((a, b) => a[0] - b[0]).forEach(([m, d]) => (row[d] ||= []).push(m));
    const pitch = Math.min(bw + 40, (gw - lab) / widest), at = (m) => { const r = row[on.get(m)]; return [gx + lab + (gw - lab) / 2 + (r.indexOf(m) - (r.length - 1) / 2) * pitch, top + on.get(m) * rh]; };
    for (const d in row) g.text("d" + d, gx, top + d * rh, side ? [`${d} nhãn`, d === "1" ? "1 sticker" : `${d} stickers`] : [`${d} nhãn`, `${d} used`], { size: 14, a: "start" });
    for (const [a, b, s] of st.links) {
      const [x1, y1] = at(a), [x2, y2] = at(b), hot = st.path?.includes(b) || st.win && st.to === b;
      g.line("l" + b, x1, y1 + 15, x2, y2 - 17, { c: col(s), w: hot ? 4.5 : 2, arrow: true, dim: st.end && !hot });
    }
    if (st.to !== undefined && !st.win) {
      const [x1, y1] = at(st.cur), [x2, y2] = at(st.to);
      if (y2 > y1) g.line("lost", x1, y1 + 15, x2, y2 - 17, { c: "red", w: 2.5, dash: true, arrow: true });
      else { const e = Math.sign(x2 - x1) || 1; g.line("lost", x1 + e * bw / 2, y1, x2 - e * (bw / 2 + 2), y2, { c: "red", w: 2.5, dash: true, arrow: true, bend: Math.abs(x2 - x1) > pitch * 1.2 ? 14 : 0 }); }
    }
    for (const [m] of st.dp) {
      const cur = m === st.cur, to = m === st.to;
      g.box("m" + m, ...at(m), bw, 28, { t: word(m), size: side ? 17 : 15, r: 14, c: cur ? "red" : to || st.path?.includes(m) ? "ink" : "line", fill: cur ? "tint" : "pane", on: cur || to });
    }
    g.text("floor", 0, top + (rows - 1) * rh + 12, "");
  },
};
