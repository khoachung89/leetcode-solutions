const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 45, Jump Game II. The cells reachable with 0, 1, 2 jumps form windows that sit side by side, and the next window stretches while the current one is scanned. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greedy, level by level BFS visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 1, 1, 2, 3, 1, 1, 1]] },
    stuck: { name: ["Nhảy xa thì kẹt", "Long jump gets stuck"], input: [[2, 3, 0, 1, 4]] },
    ones: { name: ["Toàn số 1", "All ones"], input: [[1, 1, 1, 1, 1]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 5), a = Array.from({ length: n }, () => Math.floor(Math.random() * 5));
    // The last cell must be reachable: lift any cell where the way would end.
    for (let i = 0, far = 0; i < n - 1; i++) { far = Math.max(far, i + a[i]); if (far === i) { a[i] = 1; far = i + 1; } }
    return [a];
  },
  code: [
    "def jump(nums):",
    "    jumps = 0",
    ["    current_end = 0  # vùng hiện tại hết ở đây", "    current_end = 0  # end of the current window"],
    ["    farthest = 0     # vùng sau sẽ hết ở đây", "    farthest = 0     # end of the next window"],
    "    for i in range(len(nums) - 1):",
    "        farthest = max(farthest, i + nums[i])",
    "        if i == current_end:",
    "            jumps += 1",
    "            current_end = farthest",
    "    return jumps",
  ],

  record([nums]) {
    const n = nums.length, last = n - 1, steps = [], s = (x) => x === 1 ? "" : "s";
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, wins: [], ...extra });

    // Independent answer and one shortest route: plain BFS over single cells.
    const dist = Array(n).fill(-1), from = Array(n).fill(-1), queue = [0];
    dist[0] = 0;
    for (const i of queue) for (let j = i + 1; j <= Math.min(last, i + nums[i]); j++) if (dist[j] < 0) { dist[j] = dist[i] + 1; from[j] = i; queue.push(j); }
    const best = [last];
    while (best[0] > 0) best.unshift(from[best[0]]);
    const hops = (r) => r.slice(1).map((j, k) => [r[k], j]);
    const answer = dist[last];

    push(0, ["Tới ô cuối bằng ít lần nhảy nhất", "Reach the last cell in the fewest jumps"], [`Đứng ở ô 0. Số trong ô là <b>quãng nhảy xa nhất</b> từ ô đó, nhảy ngắn hơn cũng được. Cần tới ô ${last}.`, `Start on cell 0. The number in a cell is the <b>longest jump</b> allowed from it; a shorter one is fine too. The goal is cell ${last}.`], { goal: true });
    if (last) push(0, [`Ở đây cần ${answer} lần nhảy`, `Here it takes ${answer} jump${s(answer)}`], [`Một đường ngắn nhất: ô <b>${best.join(" → ")}</b>.`, `One shortest route: cells <b>${best.join(" → ")}</b>.`], { goal: true, arcs: hops(best), good: true });
    else push(0, ["Đã đứng sẵn ở ô cuối", "Already on the last cell"], ["Mảng chỉ có một ô, nên cần <b>0</b> lần nhảy.", "There is only one cell, so <b>0</b> jumps are needed."], { goal: true });

    const ways = Array(n).fill(0);
    ways[0] = 1;
    for (let i = 0; i < last; i++) for (let j = i + 1; j <= Math.min(last, i + nums[i]); j++) ways[j] += ways[i];
    const all = [];
    if (n <= 14) for (let i = 0; i < last; i++) for (let j = i + 1; j <= Math.min(last, i + nums[i]); j++) all.push([i, j]);
    const many = ways[last] > 1e6 ? ["hơn một triệu", "over a million"] : [`${ways[last]}`, `${ways[last]}`];
    push(1, ["Thử mọi đường đi?", "Try every route?"], last ? [`Ở đây có <b>${many[0]}</b> đường khác nhau tới ô cuối. Mảng dài thêm thì số đường có thể tăng theo <b>hàm mũ</b>.`, `Here <b>${many[1]}</b> different route${s(ways[last])} lead${ways[last] === 1 ? "s" : ""} to the last cell. In longer arrays the number can grow <b>exponentially</b>.`] : ["Ở đây không có gì để thử. Nhưng với mảng dài, số đường có thể tăng theo <b>hàm mũ</b>.", "Nothing to try here. But in long arrays the number of routes can grow <b>exponentially</b>."], { goal: true, arcs: all, thin: true });
    const greedy = [0];
    while (greedy.at(-1) < last && nums[greedy.at(-1)] > 0) greedy.push(Math.min(last, greedy.at(-1) + nums[greedy.at(-1)]));
    const end = greedy.at(-1), used = greedy.length - 1;
    push(1, ["Lần nào cũng nhảy xa nhất?", "Always take the longest jump?"], !last ? ["Mảng này không cần nhảy. Với mảng khác, nhảy xa nhất có thể rơi vào ô có số nhỏ và <b>tốn thêm lần nhảy</b>.", "No jump is needed here. In other arrays the longest jump may land on a small number and <b>cost extra jumps</b>."]
      : end < last ? [`Rơi vào ô ${end}, nơi có số 0: <b>kẹt luôn</b>. Nhảy xa nhất chưa chắc rơi vào chỗ tốt.`, `We land on cell ${end}, which holds 0: <b>stuck</b>. The longest jump may land in a bad place.`]
      : used > answer ? [`Đi ${greedy.join(" → ")} mất <b>${used}</b> lần, trong khi chỉ cần <b>${answer}</b>. Nhảy xa mà rơi vào ô có số nhỏ thì thiệt.`, `The route ${greedy.join(" → ")} takes <b>${used}</b> jumps, but <b>${answer}</b> ${answer === 1 ? "is" : "are"} enough. A long jump onto a small number is a loss.`]
      : [`Lần này may, vẫn đúng ${answer} lần. Nhưng ở mảng khác, nhảy xa nhất có thể rơi vào ô có số nhỏ, tốn thêm lần nhảy hoặc kẹt.`, `Lucky this time: still ${answer} jump${s(answer)}. In other arrays the longest jump may land on a small number and cost extra jumps, or get stuck.`], { goal: true, arcs: hops(greedy), bad: end < last || used > answer });

    // wins[k] = [first, last] cell first reached with k jumps.
    let wins = [[0, 0]], jumps = 0, currentEnd = 0, farthest = 0;
    const chips = () => [{ c: "g2", t: `jumps = <strong>${jumps}</strong>` }, { c: "g0", t: `current_end = <strong>${currentEnd}</strong>` }, { c: "g1", t: `farthest = <strong>${farthest}</strong>` }];
    const show = (title, text, extra = {}) => push(2, title, text, { calc: chips(), wins: wins.map((w) => [...w]), next: farthest > wins.at(-1)[1] && wins.at(-1)[1] < last ? [wins.at(-1)[1] + 1, Math.min(last, farthest)] : undefined, ...extra });
    show(["Đừng chọn đường, hãy chia vùng", "Do not pick a route, group the cells"], ["Các ô cần cùng số lần nhảy nằm <b>liền nhau</b> thành một vùng. Chỉ cần biết vùng sau <b>kéo xa tới đâu</b>.", "Cells that need the same number of jumps sit <b>side by side</b> in one window. All we need is <b>how far the next window reaches</b>."], { lines: [1, 2, 3] });
    for (let i = 0; i < last; i++) {
      if (currentEnd >= last) {
        show(["Vùng này đã chứa ô cuối", "This window holds the last cell"], [`Các ô còn lại (từ ô ${i} tới ô ${last - 1}) không thể gặp hết vùng, nên jumps <b>giữ nguyên ${jumps}</b>.`, `The loop still visits ${i === last - 1 ? `cell ${i}` : `cells ${i} to ${last - 1}`} but never meets the end of a window, so jumps <b>stays ${jumps}</b>.`], { lines: [4, 5, 6] });
        break;
      }
      const reach = i + nums[i], old = farthest;
      farthest = Math.max(farthest, reach);
      const to = Math.min(reach, last), over = reach > last;
      show([`Ô ${i}: nhảy tới được ô ${to}`, `Cell ${i}: can reach cell ${to}`], nums[i] === 0 ? [`Số 0 nên không nhảy được từ đây. farthest vẫn là <b>${farthest}</b>.`, `It holds 0, so no jump starts here. farthest stays <b>${farthest}</b>.`]
        : reach > old ? [`${i} + ${nums[i]} = ${reach}${over ? ", vượt cả ô cuối" : ""}. Xa hơn trước, nên vùng sau <b>kéo dài tới ô ${to}</b>.`, `${i} + ${nums[i]} = ${reach}${over ? ", past the last cell" : ""}. Farther than before, so the next window <b>stretches to cell ${to}</b>.`]
        : [`${i} + ${nums[i]} = ${reach}, không xa hơn ${old}. Vùng sau <b>giữ nguyên</b>.`, `${i} + ${nums[i]} = ${reach}, no farther than ${old}. The next window <b>stays as it is</b>.`], { i, arcs: nums[i] ? [[i, to]] : [], lines: [4, 5] });
      if (i === currentEnd) {
        const start = currentEnd + 1;
        jumps++; currentEnd = farthest;
        wins.push([start, Math.min(last, farthest)]);
        const w = wins.at(-1);
        show([`Hết vùng: nhảy lần thứ ${jumps}`, `Window finished: jump number ${jumps}`], [`Đã xét hết mọi ô của vùng cũ. Phải nhảy thêm một lần, và vùng mới là ${w[0] === w[1] ? `ô <b>${w[0]}</b>` : `ô <b>${w[0]} tới ${w[1]}</b>`}.`, `Every cell of the old window has been checked. One more jump is needed, and the new window is ${w[0] === w[1] ? `cell <b>${w[0]}</b>` : `cells <b>${w[0]} to ${w[1]}</b>`}.`], { i, lines: [6, 7, 8] });
      }
    }
    if (!last) show(["Vòng lặp không chạy lần nào", "The loop never runs"], ["Vòng lặp dừng trước ô cuối, mà ô cuối là ô 0. Vậy jumps vẫn là <b>0</b>.", "The loop stops before the last cell, which is cell 0. So jumps is still <b>0</b>."], { lines: [4] });
    if (jumps !== answer) throw new Error("windows differ from BFS");
    push(3, [`Xong: ${jumps} lần nhảy`, `Done: ${jumps} jump${s(jumps)}`], [`Ô cuối nằm trong vùng số <b>${jumps}</b>${last ? ". Mỗi lần nhảy đưa ta sang đúng một vùng" : ""}.`, `The last cell lies in window <b>${jumps}</b>${last ? ". Each jump moves us exactly one window on" : ""}.`], { goal: true, wins, arcs: hops(best), good: true, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ được xét <b>một lần</b>: thời gian O(n). Chỉ giữ ba biến: bộ nhớ thêm O(1).", "Each cell is checked <b>once</b>: O(n) time. Only three variables are kept: O(1) extra memory."], { goal: true, wins });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây là <b>BFS không cần hàng đợi</b>: vì mỗi tầng là một đoạn liền nhau, chỉ cần nhớ đầu mút của nó. Vòng lặp dừng trước ô cuối để không đếm dư một lần.", "This is <b>BFS without a queue</b>: each level is one unbroken stretch, so its end is all we store. The loop stops before the last cell so as not to count one jump too many."], { goal: true, wins });
    return { nums, answer: jumps, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, last = n - 1, pitch = Math.min(100, (W - 6) / n), c = Math.min(66, pitch - 6), X = (k) => W / 2 + (k - last / 2) * pitch, top = W < 500 ? 78 : 112, y = top + c / 2, low = y + c / 2 + 52;
    const cur = st.wins.length - 1, where = (k) => st.wins.findIndex(([a, b]) => k >= a && k <= b);
    (st.arcs || []).forEach(([a, b]) => {
      const dx = X(b) - X(a), color = st.thin ? "soft" : st.bad ? "red" : st.good ? "g2" : "g1";
      g.line(`a${a}-${b}`, X(a) + 5, y - c / 2 - 4, X(b) - 5, y - c / 2 - 5, { bend: Math.min(top - 10, 12 + dx * .2), arrow: true, c: color, w: st.thin ? 1.5 : 3 });
    });
    nums.forEach((v, k) => {
      const w = where(k), on = k === st.i, next = st.next && k >= st.next[0] && k <= st.next[1], goal = st.goal && k === last;
      g.box("v" + k, X(k), y, c, c, { t: `${v}`, size: Math.min(26, c * .5), c: on ? "red" : w >= 0 ? w === cur && st.part === 2 ? "g0" : "g2" : next ? "g1" : goal ? "g2" : "line", fill: w >= 0 && w === cur && st.part === 2 ? "tint" : "pane", on: on || goal, dash: next });
      g.text("ix" + k, X(k), y + c / 2 + 15, on ? `i=${k}` : `${k}`, { size: 14, c: on ? "red" : "soft", bold: on });
    });
    if (st.goal && !st.wins.length) g.text("goal", Math.min(W - 24, X(last)), low, ["đích", "goal"], { size: 15, c: "g2", bold: true });
    if (st.wins.length) {
      const bar = (key, [a, b], k, o) => g.box(key, (X(a) + X(b)) / 2, low, X(b) - X(a) + pitch - 5, 32, { t: `${k}`, size: 18, bold: true, r: 8, ...o });
      st.wins.forEach((w, k) => bar("w" + k, w, k, { c: k === cur && st.part === 2 ? "g0" : "g2", fill: k === cur && st.part === 2 ? "solid" : "tint" }));
      if (st.next) bar("w" + (cur + 1), st.next, cur + 1, { c: "g1", dash: true, fill: "none" });
      g.text("cap", W / 2, low + 34, ["Mỗi thanh là một vùng: số lần nhảy ít nhất để tới đó", "Each bar is a window: fewest jumps to get there"], { size: W < 500 ? 13.5 : 16 });
      if (st.part === 2) {
        const w = Math.min(W, 460), x = W / 2 - w / 2;
        [["g0", ["đang xét", "current"]], ["g1", ["vùng sau", "next"]], ["g2", ["đã xong", "finished"]]].forEach(([color, words], k) => {
          const kx = x + w * (k + .5) / 3 - 34;
          g.box("k" + k, kx, low + 62, 18, 14, { c: color, fill: k ? k === 1 ? "none" : "tint" : "solid", dash: k === 1, r: 4 });
          g.text("kt" + k, kx + 15, low + 62, words, { a: "start", size: 14 });
        });
      }
    }
    g.text("floor", 0, low + 62, "");
  },
};
