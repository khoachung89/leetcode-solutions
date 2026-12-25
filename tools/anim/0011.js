const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 11, Container With Most Water. Two pointers close in from both ends of a row of walls with the water drawn between them, and a table of all pairs shows how each move rules out many containers at once. Viewers play, pause, step or scrub, switch language, change speed and try random walls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 8, 6, 2, 5, 4, 8, 3, 7]] },
    inner: { name: ["Hai vách cao ở giữa", "Tall walls inside"], input: [[2, 3, 10, 5, 7, 8, 9]] },
    tie: { name: ["Hai vách bằng nhau", "Equal walls"], input: [[4, 3, 2, 1, 4]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 5) }, () => 1 + Math.floor(Math.random() * 9))];
  },
  code: [
    "left, right = 0, len(height) - 1",
    "best = 0",
    "while left < right:",
    "    area = (right - left) * min(height[left], height[right])",
    "    best = max(best, area)",
    "    if height[left] < height[right]:",
    "        left += 1",
    "    else:",
    "        right -= 1",
    "return best",
  ],

  record([H]) {
    const n = H.length, steps = [], cells = {}, dead = [], all = n * (n - 1) / 2, area = (i, j) => (j - i) * Math.min(H[i], H[j]);
    // Check every pair: the introduction uses it, and it verifies the recorded run.
    let top = [0, 1, area(0, 1)];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (area(i, j) > top[2]) top = [i, j, area(i, j)];
    let L = 0, R = n - 1, best = null, measured = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, L: null, R: null, best, cells: { ...cells }, dead: [...dead], ...extra });
    const sum = ([i, j, a]) => `${j - i} × ${Math.min(H[i], H[j])} = <b>${a}</b>`;

    push(0, ["Chọn hai vách để giữ nước", "Pick two walls to hold water"], [`Có ${n} vách đứng cách đều nhau. Chọn <b>hai vách</b> sao cho phần nước giữa chúng nhiều nhất. Các vách ở giữa coi như không có.`, `There are ${n} evenly spaced walls. Choose <b>two</b> so that the water between them is as much as possible. Walls in between do not count.`]);
    push(0, ["Rộng nhân với vách thấp hơn", "Width times the lower wall"], [`Nước chỉ dâng tới <b>vách thấp hơn</b>, cao nữa thì tràn. Cặp tốt nhất ở đây: vách ${top[0]} và ${top[1]}, được ${sum(top)}.`, `Water rises only to the <b>lower wall</b>, then spills. The best pair here: walls ${top[0]} and ${top[1]}, giving ${sum(top)}.`], { L: top[0], R: top[1] });

    push(1, ["Cách dễ nghĩ: thử mọi cặp", "The obvious way: try every pair"], [`Mỗi ô trong bảng là một cặp. ${n} vách có <b>${all}</b> cặp. Với 100000 vách là gần <b>5 tỷ</b> cặp, quá chậm.`, `Each cell of the table is one pair. ${n} walls make <b>${all}</b> pair${all > 1 ? "s" : ""}. 100000 walls make almost <b>5 billion</b>, which is too slow.`], { table: true });
    const tall = H.map((_, i) => i).sort((a, b) => H[b] - H[a] || a - b).slice(0, 2).sort((a, b) => a - b), t = [...tall, area(...tall)];
    push(1, ["Lấy hai vách cao nhất?", "Take the two tallest walls?"], t[2] < top[2] ? [`Vách ${t[0]} và ${t[1]} cao nhất, nhưng chỉ được ${sum(t)}, <b>kém ${top[2]}</b>. Chiều rộng cũng quan trọng như chiều cao.`, `Walls ${t[0]} and ${t[1]} are the tallest, but hold only ${sum(t)}, <b>less than ${top[2]}</b>. Width matters as much as height.`] : [`Vách ${t[0]} và ${t[1]} được ${sum(t)}, lần này may mắn đúng. Nhưng nếu hai vách cao nhất đứng sát nhau thì chiều rộng chỉ là 1, nên không thể tin cách này.`, `Walls ${t[0]} and ${t[1]} hold ${sum(t)}, which happens to be right this time. If the two tallest stood side by side the width would be just 1, so this rule cannot be trusted.`], { L: t[0], R: t[1], wrong: t[2] < top[2], table: true, cells: { [t[0] + "," + t[1]]: t[2] }, now: [t[0], t[1]] });

    push(2, ["Bắt đầu từ cặp rộng nhất", "Start with the widest pair"], [`Đặt left ở vách đầu, right ở vách cuối: chiều rộng <b>${n - 1}</b>, lớn nhất có thể. Mọi cặp khác đều hẹp hơn, chỉ có thể thắng nhờ <b>cao hơn</b>.`, `Put left on the first wall and right on the last: width <b>${n - 1}</b>, the largest possible. Every other pair is narrower and can only win by being <b>taller</b>.`], { L, R, table: true, lines: [0, 1] });
    while (L < R) {
      const a = area(L, R), up = !best || a > best[2], was = best ? best[2] : 0, low = Math.min(H[L], H[R]);
      cells[L + "," + R] = a; measured++;
      if (up) best = [L, R, a];
      push(2, [`Đo cặp (${L}, ${R}): ${a}`, `Measure pair (${L}, ${R}): ${a}`], [`Rộng ${R - L}, nước cao min(${H[L]}, ${H[R]}) = ${low}, nên được <b>${a}</b>. ` + (a > was ? "Kỷ lục mới." : `Kỷ lục vẫn là ${was}.`), `Width ${R - L}, water height min(${H[L]}, ${H[R]}) = ${low}, so it holds <b>${a}</b>. ` + (a > was ? "A new best." : `The best stays ${was}.`)], { L, R, table: true, now: [L, R], up: a > was, lines: [2, 3, 4] });
      const goL = H[L] < H[R], out = goL ? L : R, skip = R - L - 1, fresh = [];
      for (let k = L + 1; k < R; k++) { const key = goL ? L + "," + k : k + "," + R; cells[key] = "x"; fresh.push(key); }
      dead.push(out);
      const equal = H[L] === H[R], side = goL ? ["trái", "left"] : ["phải", "right"];
      const lead = equal ? [`Hai vách bằng nhau, bỏ bên nào cũng được, ở đây bỏ vách ${out}. `, `The walls are equal, so either may go; here we drop wall ${out}. `] : [`Vách ${out} thấp hơn. `, `Wall ${out} is the lower one. `];
      const from = [L, R];
      if (goL) L++; else R--;
      push(2, [`Bỏ vách ${out} ở bên ${side[0]}`, `Drop wall ${out} on the ${side[1]}`], skip ? [`${lead[0]}Cặp nào còn dùng nó đều hẹp hơn mà nước không thể cao quá ${H[out]}, nên không hơn được ${a}. <b>Loại ${skip} cặp</b> khỏi phải đo.`, `${lead[1]}Every remaining pair with it is narrower, and its water cannot rise above ${H[out]}, so none beats ${a}. <b>${skip} pair${skip > 1 ? "s" : ""} ruled out</b> without measuring.`]
        : [`${lead[0]}Hai con trỏ gặp nhau, không còn cặp nào nữa. Dừng.`, `${lead[1]}The pointers meet, so no pair is left. Stop.`], { L, R, table: true, fresh, gone: out, ghost: from, lines: goL ? [5, 6] : [5, 7, 8] });
    }
    if (best[2] !== top[2]) throw new Error("recorded run differs from checking every pair");
    const end = { L: best[0], R: best[1], win: true };
    push(3, [`Đáp án: ${best[2]}`, `Answer: ${best[2]}`], [`Vách ${best[0]} và ${best[1]}: ${sum(best)}. Chỉ đo <b>${measured}</b> trên ${all} cặp.`, `Walls ${best[0]} and ${best[1]}: ${sum(best)}. We measured only <b>${measured}</b> of ${all} pair${all > 1 ? "s" : ""}.`], { ...end, table: true, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bước bỏ hẳn một vách, nên có n - 1 bước: thời gian <b>O(n)</b>. Chỉ cần hai con trỏ và best: bộ nhớ <b>O(1)</b>.", "Each step drops one wall for good, so there are n - 1 steps: <b>O(n)</b> time. Two pointers and best are all we keep: <b>O(1)</b> memory."], { ...end, table: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai con trỏ đúng ở đây vì mỗi lần di chuyển có <b>lý do để loại</b>: vách thấp đã cho kết quả tốt nhất của nó rồi. Bỏ vách cao thì không có lý do đó.", "Two pointers work here because each move has a <b>reason to discard</b>: the lower wall has already given its best. Dropping the taller wall has no such reason."], { ...end, table: true });
    return { H, n, answer: best[2], steps };
  },

  draw(st, g, { H, n }) {
    const { W } = g, wide = W > 640, CW = wide ? W * .54 : W, cw = Math.min(64, (CW - 8) / n), mid = wide && !st.table ? W / 2 : CW / 2, x0 = mid - cw * n / 2, X = (i) => x0 + (i + .5) * cw, top = 24, tall = wide ? 190 : 124, base = top + tall, max = Math.max(...H, 1), Y = (v) => v / max * (tall - 4), bw = Math.min(18, cw * .42);
    const pair = st.L !== null && st.L < st.R ? [st.L, st.R] : null, col = st.win ? "g2" : st.wrong ? "red" : "g0";
    g.line("ground", x0, base, x0 + cw * n, base, { c: "ink", w: 2, layer: 2 });
    if (pair && !st.fresh) {
      const [a, b] = pair, v = Math.min(H[a], H[b]);
      g.box("water", (X(a) + X(b)) / 2, base - Y(v) / 2, X(b) - X(a), Y(v), { layer: 0, c: "g0", fill: "tint", r: 0, edge: 0 });
    }
    if (st.part === 2 && st.best) { const [a, b] = st.best, v = Math.min(H[a], H[b]); g.box("bestbox", (X(a) + X(b)) / 2, base - Y(v) / 2, X(b) - X(a) + bw + 6, Y(v), { layer: 0, c: "g2", fill: "none", dash: true, edge: 2, r: 3 }); }
    H.forEach((v, i) => {
      const cur = pair ? pair.includes(i) : st.L === i, dead = st.part === 2 && st.dead.includes(i), just = st.gone === i;
      g.box("w" + i, X(i), base - Y(v) / 2, bw, Y(v), { c: just ? "red" : cur ? col : "soft", fill: just ? "none" : "solid", dash: just, on: just, r: 2, dim: dead && !just ? .3 : !cur && pair && st.part < 2 ? .45 : false });
      g.text("h" + i, X(i), base - Y(v) - 11, String(v), { size: 14, c: just ? "red" : cur ? col : "soft", bold: cur || just, dim: dead && !just && .5 });
      g.text("i" + i, X(i), base + 13, String(i), { size: 13, dim: dead && .5 });
    });
    const tagY = base + 46;
    if (st.part === 2) {
      if (st.L === st.R) g.tag("L", X(st.L), base + 23, tagY, "left = right", "g0");
      else { g.tag("L", X(st.L), base + 23, tagY, "left", "g0"); g.tag("R", X(st.R), base + 23, tagY, "right", "g0"); }
    }
    const say = base + 74;
    if (pair && !st.fresh) { const [a, b] = pair, v = Math.min(H[a], H[b]); g.text("area", mid - (st.best && st.part === 2 ? 72 : 0), say, [`${b - a} × ${v} = ${(b - a) * v}`, `${b - a} × ${v} = ${(b - a) * v}`], { c: col, bold: true, size: 17 }); }
    else if (st.gone !== undefined) g.text("area", mid - 72, say, st.fresh.length ? [`loại ${st.fresh.length} cặp`, `${st.fresh.length} ruled out`] : ["hết cặp", "no pair left"], { c: "red", bold: true, size: 16 });
    if (st.part === 2 && st.best) g.text("best", mid + 72, say, `best = ${st.best[2]}`, { c: "g2", bold: true, size: 17 });
    if (st.table) {
      // Every pair of walls: row = left wall, column = right wall.
      const TW = wide ? W * .42 : W, w = Math.min(wide ? 48 : 32, (TW - 30) / (n - 1)), h = wide ? Math.min(30, 212 / (n - 1)) : Math.min(24, 136 / (n - 1)), tx = (wide ? W * .58 : 0) + (TW - w * (n - 1) - 20) / 2 + 20, ty = wide ? 52 : say + 50;
      g.text("tt", tx + w * (n - 1) / 2 - 10, wide ? 14 : say + 22, ["bảng các cặp: dòng = trái, cột = phải", "all pairs: row = left, column = right"], { size: 14 });
      for (let j = 1; j < n; j++) g.text("tc" + j, tx + (j - .5) * w, ty - 9, String(j), { size: 13, c: st.part === 2 && j === st.R ? "g0" : "soft", bold: st.part === 2 && j === st.R });
      for (let i = 0; i < n - 1; i++) {
        g.text("tr" + i, tx - 10, ty + (i + .5) * h, String(i), { size: 13, c: st.part === 2 && i === st.L ? "g0" : "soft", bold: st.part === 2 && i === st.L });
        for (let j = i + 1; j < n; j++) {
          const v = st.cells[i + "," + j], cut = v === "x", hot = st.fresh?.includes(i + "," + j), win = st.best && st.part > 1 && st.best[0] === i && st.best[1] === j, now = st.now && st.now[0] === i && st.now[1] === j;
          g.box(`p${i}-${j}`, tx + (j - .5) * w, ty + (i + .5) * h, w - 3, h - 3, { t: v === undefined ? "" : cut ? "×" : String(v), size: Math.min(15, Math.max(13, h * .6)), r: 3, c: hot ? "red" : win ? "g2" : v !== undefined && !cut ? "g0" : "line", ink: hot ? "red" : cut ? "soft" : undefined, fill: win ? "solid" : v !== undefined && !cut || hot ? "tint" : "pane", on: now, dim: cut && !hot && .5 });
        }
      }
    }
    g.text("floor", 0, base + 78, "");
  },
};
