const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 135, Candy. Children stand in a row with ratings as bars, and candies pile up under them in two sweeps, one from the left and one from the right. Viewers play, pause, step or scrub, switch language, change speed and try random ratings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 5, 4, 3, 2, 2]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[1, 0, 2]] },
    waves: { name: ["Lên xuống", "Ups and downs"], input: [[4, 2, 3, 5, 1, 3, 3, 2]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 6))];
  },
  code: [
    "candies = [1] * n",
    ["# trái sang phải: hơn bạn bên trái", "# left to right: beat the left neighbour"],
    "for i in range(1, n):",
    "    if ratings[i] > ratings[i - 1]:",
    "        candies[i] = candies[i - 1] + 1",
    ["# phải sang trái: hơn bạn bên phải, vẫn giữ luật trái", "# right to left: beat the right one, keep the left rule"],
    "for i in range(n - 2, -1, -1):",
    "    if ratings[i] > ratings[i + 1]:",
    "        candies[i] = max(candies[i], candies[i + 1] + 1)",
    "return sum(candies)",
  ],

  record([R]) {
    const n = R.length, steps = [], sum = (a) => a.reduce((x, y) => x + y, 0), say = (k) => `${k} ${k === 1 ? "candy" : "candies"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, r: R, c: null, a: null, wrong: [], ...extra });
    const left = (r) => { const c = r.map(() => 1); for (let i = 1; i < r.length; i++) if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1; return c; };
    const wrong = (r, c) => r.slice(1).map((_, i) => i).filter((i) => r[i] > r[i + 1] && c[i] <= c[i + 1] || r[i] < r[i + 1] && c[i] >= c[i + 1]);
    // Mend the row again and again until nothing is wrong: slow, but it gives the smallest amounts.
    const mend = (r) => {
      const c = r.map(() => 1);
      let rounds = 0, moved = true;
      while (moved) {
        moved = false; rounds++;
        for (let i = 0; i < r.length; i++) {
          const need = Math.max(i && r[i] > r[i - 1] ? c[i - 1] + 1 : 1, i < r.length - 1 && r[i] > r[i + 1] ? c[i + 1] + 1 : 1);
          if (c[i] < need) { c[i] = need; moved = true; }
        }
      }
      return { c, rounds };
    };
    const best = mend(R).c, total = sum(best);

    push(0, ["Chia kẹo cho cả hàng", "Candy for the whole row"], [`${n} bạn đứng thành hàng, cột càng cao thì điểm càng cao. Ai cũng được <b>ít nhất 1 viên</b>, và ai điểm cao hơn bạn đứng cạnh thì phải được <b>nhiều kẹo hơn</b> bạn đó.`, `${n === 1 ? "One child stands" : `${n} children stand`} in a row; a taller bar is a higher rating. Everyone gets <b>at least 1 candy</b>, and a child rated above a neighbour must get <b>more</b> than that neighbour.`]);
    push(0, [`Ở đây cần ít nhất ${total} viên`, `Here at least ${say(total)}`], [`Một cách chia: ${best.join(", ")}. Tổng <b>${total}</b> và không thể ít hơn. Hai bạn cạnh nhau bằng điểm thì <b>không ràng buộc</b> gì nhau.`, `One way: ${best.join(", ")}. The total is <b>${total}</b>, and it cannot be lower. Equal neighbours put <b>no rule</b> on each other.`], { c: best, a: best, plain: true });

    const own = wrong(R, left(R)).length > 0, T = own ? R : [3, 2, 1], tc = left(T), bad = wrong(T, tc), i0 = bad[0];
    push(1, ["Chỉ nhìn bạn bên trái thì thiếu", "Looking left only is not enough"], [`${own ? "" : "Thử với điểm 3, 2, 1. "}Đi từ trái, hơn điểm thì cho hơn một viên. Nhưng bạn điểm ${T[i0]} chỉ có ${tc[i0]} viên, không hơn bạn điểm ${T[i0 + 1]} bên phải: <b>sai luật</b>.`, `${own ? "" : "Try the ratings 3, 2, 1. "}Going from the left, a higher rating gets one more. But the child rated ${T[i0]} has only ${say(tc[i0])}, no more than the ${T[i0 + 1]} on the right: <b>rule broken</b>.`], { r: T, c: tc, a: tc, wrong: bad });
    const m = mend(T);
    push(1, ["Sai đâu sửa đó thì phải đi nhiều vòng", "Mending again and again is slow"], [`Sửa một bạn lại làm bạn kế bên sai. Hàng này cần <b>${m.rounds} vòng</b> mới yên. Hàng dốc xuống dài n thì cần khoảng n vòng: <b>O(n²)</b>.`, `Mending one child breaks the next. This row takes <b>${m.rounds} rounds</b> to settle. A downhill row of n children takes about n rounds: <b>O(n²)</b>.`], { r: T, c: tc, a: tc, wrong: bad });

    const c = Array(n).fill(1);
    let a = null;
    const now = (extra) => ({ c: [...c], a: a || [...c], calc: [{ c: "g0", t: [`tổng <strong>${sum(c)}</strong>`, `total <strong>${sum(c)}</strong>`] }], ...extra });
    push(2, ["Tách luật thành hai nửa", "Split the rule in two"], ["Nửa một: hơn điểm bạn <b>bên trái</b> thì nhiều kẹo hơn. Nửa hai: hơn điểm bạn <b>bên phải</b> thì nhiều kẹo hơn. Mỗi nửa chỉ cần <b>một lượt đi</b>.", "Half one: rated above the <b>left</b> neighbour, get more. Half two: rated above the <b>right</b> neighbour, get more. Each half needs only <b>one sweep</b>."]);
    push(2, ["Phát trước mỗi bạn 1 viên", "Give everyone 1 candy"], ["Đó là mức tối thiểu. Từ giờ chỉ thêm khi luật <b>bắt buộc</b>, nên không bao giờ thừa.", "That is the minimum. From now on we add only when a rule <b>forces</b> it, so nothing is wasted."], now({ lines: [0] }));
    for (let i = 1; i < n; i++) {
      const up = R[i] > R[i - 1];
      if (up) c[i] = c[i - 1] + 1;
      push(2, up ? [`Lượt trái: ${R[i]} > ${R[i - 1]}`, `Left sweep: ${R[i]} > ${R[i - 1]}`] : [`Lượt trái: ${R[i]} không hơn ${R[i - 1]}`, `Left sweep: ${R[i]} is not above ${R[i - 1]}`], up ? [`Phải hơn bạn bên trái đúng một viên: ${c[i - 1]} + 1 = <b>${c[i]}</b>.`, `One more than the left neighbour: ${c[i - 1]} + 1 = <b>${c[i]}</b>.`] : [`Bạn bên trái không đòi hỏi gì, để nguyên ${c[i]} viên.`, `The left neighbour demands nothing, so leave ${say(c[i])}.`], now({ at: i, by: i - 1, up, sweep: 1, lines: up ? [2, 3, 4] : [2, 3] }));
    }
    a = [...c];
    if (n > 1) {
      push(2, ["Nửa một đã xong", "Half one is done"], wrong(R, c).length ? ["Luật bên trái đúng với mọi bạn. Các chỗ đỏ còn sai <b>luật bên phải</b>. Giờ đi ngược lại từ phải sang trái.", "The left rule holds for everyone. The red spots still break the <b>right rule</b>. Now sweep back, from right to left."] : ["Luật bên trái đúng với mọi bạn, và luật bên phải cũng tình cờ đúng. Lượt về vẫn phải đi để <b>kiểm tra</b>.", "The left rule holds for everyone, and the right rule happens to hold too. The sweep back is still needed to <b>check</b>."], now({ wrong: wrong(R, c), lines: [5] }));
      for (let i = n - 2; i >= 0; i--) {
        const up = R[i] > R[i + 1], old = c[i], need = c[i + 1] + 1;
        if (up) c[i] = Math.max(old, need);
        push(2, up ? [`Lượt phải: ${R[i]} > ${R[i + 1]}`, `Right sweep: ${R[i]} > ${R[i + 1]}`] : [`Lượt phải: ${R[i]} không hơn ${R[i + 1]}`, `Right sweep: ${R[i]} is not above ${R[i + 1]}`], !up ? [`Bạn bên phải không đòi hỏi gì, để nguyên ${old} viên.`, `The right neighbour demands nothing, so leave ${say(old)}.`] : need > old ? [`Cần ${c[i + 1]} + 1 = ${need}, đang có ${old}. Lấy số lớn hơn: <b>${need}</b>. ${old > 1 ? "Luật bên trái vẫn đúng vì chỉ có thêm." : ""}`, `Needs ${c[i + 1]} + 1 = ${need}, has ${old}. Take the larger: <b>${need}</b>. ${old > 1 ? "The left rule still holds, since we only add." : ""}`] : [`Cần ${need}, mà đã có <b>${old}</b> từ lượt trái: đủ rồi, <b>không được giảm</b> xuống.`, `Needs ${need} and already has <b>${old}</b> from the left sweep: enough, and it <b>must not drop</b>.`], now({ at: i, by: i + 1, up, sweep: 2, lines: up ? [6, 7, 8] : [6, 7] }));
      }
    }
    if (sum(c) !== total || wrong(R, c).length) throw new Error("recorded run differs from mending until nothing changes");
    const look = now({ calc: undefined });
    push(3, [`Đáp án: ${total} viên`, `Answer: ${say(total)}`], [n > 1 ? `${c.join(" + ")} = <b>${total}</b>. Cả hai luật đều đúng cho mọi cặp cạnh nhau.` : `Chỉ có một bạn: <b>1</b> viên là đủ.`, n > 1 ? `${c.join(" + ")} = <b>${total}</b>. Both rules hold for every pair of neighbours.` : "There is just one child: <b>1</b> candy is enough."], { ...look, lines: [9] });
    push(3, ["Vì sao không thể ít hơn?", "Why can it not be lower?"], ["Mỗi bạn nhận đúng số lớn hơn trong hai yêu cầu: chuỗi điểm <b>tăng dần tới bạn từ bên trái</b>, và chuỗi <b>tăng dần tới bạn từ bên phải</b>. Bớt một viên là phạm luật.", "Each child gets exactly the larger of two demands: the run of ratings <b>climbing to them from the left</b>, and the run <b>climbing from the right</b>. One candy less breaks a rule."], look);
    push(3, ["Chi phí", "Cost"], ["Hai lượt đi qua hàng: thời gian <b>O(n)</b>. Mảng kẹo tốn bộ nhớ <b>O(n)</b>.", "Two sweeps over the row: <b>O(n)</b> time. The candy array takes <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một luật nhìn về <b>cả hai phía</b>, hãy tách thành hai lượt, mỗi lượt lo một phía, rồi lấy <b>số lớn hơn</b>.", "When a rule looks <b>both ways</b>, split it into two sweeps, one per side, then take the <b>larger</b> result."], look);
    return { n, most: Math.max(...best, ...steps.map((s) => s.c ? Math.max(...s.c) : 1)), answer: total, steps };
  },

  draw(st, g, { most }) {
    const { W } = g, r = st.r, n = r.length, cw = Math.min(96, (W - 6) / n), x0 = (W - cw * n) / 2, X = (i) => x0 + (i + .5) * cw;
    const tall = 96, high = Math.max(...r, 1), H = (v) => 8 + (tall - 8) * v / high, base = 10 + tall, tag = base + 18, disc = Math.min(20, cw - 10), gap = Math.min(disc * .82, 118 / most), floor = tag + 30 + disc + (most - 1) * gap, num = floor + 18;
    g.line("ground", x0, base + 1, x0 + cw * n, base + 1, { c: "ink", w: 2 });
    r.forEach((v, i) => {
      const at = st.at === i, by = st.by === i, bad = st.wrong.includes(i) || st.wrong.includes(i - 1);
      g.box("b" + i, X(i), base - H(v) / 2, cw * .62, H(v), { r: 4, c: at || bad ? "red" : by ? "g0" : "soft", fill: at || bad || by ? "tint" : "pane", on: at || by });
      g.text("r" + i, X(i), tag, v, { size: 18, bold: true, c: at || bad ? "red" : by ? "g0" : "ink" });
      if (!st.c) return;
      for (let k = 0; k < st.c[i]; k++) {
        const c = k < 1 ? "soft" : k < st.a[i] ? "g1" : "g2";
        g.box(`d${i}-${k}`, X(i), floor - disc / 2 - k * gap, disc, disc, { r: k < 1 || k < st.a[i] ? disc / 2 : 5, c: st.plain ? "g1" : c, fill: "tint", edge: 2, from: [X(i), tag + 20] });
      }
      g.text("c" + i, X(i), num, st.c[i], { size: 19, bold: true, c: at || bad ? "red" : by ? "g0" : "ink" });
    });
    // The comparison of two neighbours, between their ratings.
    const sign = (i) => r[i] > r[i + 1] ? ">" : r[i] < r[i + 1] ? "<" : "=";
    for (let i = 0; i < n - 1; i++) {
      const pair = st.at !== undefined && Math.min(st.at, st.by) === i, bad = st.wrong.includes(i);
      if (pair || bad || !st.c) g.text("s" + i, X(i) + cw / 2, tag, sign(i), { size: 18, bold: pair || bad, c: pair || bad ? "red" : "soft" });
      if (bad) g.text("w" + i, X(i) + cw / 2, num, ["sai", "bad"], { size: 14, bold: true, c: "red" });
    }
    const low = num + 46;
    if (st.at !== undefined) {
      const x1 = X(st.by), x2 = X(st.at), way = x2 > x1 ? 1 : -1;
      if (st.up) {
        g.line("arc", x1 + way * 4, num + 14, x2 - way * 4, num + 14, { bend: -way * 12, arrow: true, c: "red", w: 3 });
        g.text("plus", (x1 + x2) / 2 + (cw < 60 ? 0 : 0), num + 40, "+1", { size: 15, bold: true, c: "red" });
      }
    }
    const y = low + 18;
    if (st.c && !st.plain && st.r.length === n) {
      const two = st.a.some((v, i) => st.c[i] > v), w = two ? [150, 158] : [150], from = W / 2 - w.reduce((p, q) => p + q, 0) / 2;
      g.box("k1", from + 10, y, 16, 16, { r: 8, c: "g1", fill: "tint", edge: 2 });
      g.text("k1t", from + 24, y, ["thêm ở lượt trái", "left sweep"], { a: "start", size: 14 });
      if (two) {
        g.box("k2", from + w[0] + 18, y, 16, 16, { r: 5, c: "g2", fill: "tint", edge: 2 });
        g.text("k2t", from + w[0] + 32, y, ["thêm ở lượt phải", "right sweep"], { a: "start", size: 14 });
      }
    }
    g.text("floor", 0, y, "");
  },
};
