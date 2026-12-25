const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 55, Jump Game. Arcs show every jump from the current index while a green bar, the reachable stretch, grows until it covers the last index or stops at a gap. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greedy algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 1, 1, 0, 1, 3]] },
    stuck: { name: ["Bị kẹt", "Stuck"], input: [[3, 2, 1, 0, 4]] },
    easy: { name: ["Đi được dễ dàng", "An easy one"], input: [[2, 3, 1, 1, 4]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, (_, i) => i ? Math.floor(Math.random() * 4) : 1 + Math.floor(Math.random() * 3))];
  },
  code: [
    ["reach = 0    # ô xa nhất tới được", "reach = 0    # farthest index we can get to"],
    "for i, step in enumerate(nums):",
    "    if i > reach:",
    "        return False",
    "    reach = max(reach, i + step)",
    "    if reach >= len(nums) - 1:",
    "        return True",
    "return True",
  ],

  record([a]) {
    const n = a.length, end = n - 1, steps = [], far = (i) => Math.min(end, i + a[i]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const span = (i) => Array.from({ length: far(i) - i }, (_, k) => [i, i + k + 1]);

    push(0, ["Có nhảy được tới ô cuối không?", "Can we jump to the last cell?"], [`Ta đứng ở ô 0 và muốn tới <b>ô ${end}</b>. Số trong ô là bước nhảy <b>dài nhất</b> từ ô đó, nhảy ngắn hơn cũng được.`, `We stand on index 0 and want to get to <b>index ${end}</b>. The number in a cell is the <b>longest</b> jump from there; shorter jumps are fine too.`], { at: 0 });
    push(0, n === 1 ? ["Đang đứng ở đích rồi", "Already at the goal"] : a[0] ? [`Từ ô 0 có ${far(0)} cách nhảy`, `Index 0 offers ${far(0)} jump${far(0) === 1 ? "" : "s"}`] : ["Từ ô 0 không nhảy được", "Index 0 offers no jump"],
      n === 1 ? ["Mảng chỉ có một ô, nên không cần nhảy.", "The array has just one cell, so no jump is needed."] : a[0] ? [`Ô 0 ghi <b>${a[0]}</b>, nên có thể đáp xuống ${far(0) === 1 ? "ô 1" : `bất kỳ ô nào từ 1 đến ${far(0)}`}. Ta chỉ cần trả lời <b>có</b> hoặc <b>không</b>.`, `Index 0 says <b>${a[0]}</b>, so we may land on ${far(0) === 1 ? "index 1" : `any index from 1 to ${far(0)}`}. The answer is just <b>true</b> or <b>false</b>.`] : ["Ô 0 ghi <b>0</b>, nên ta đứng yên một chỗ.", "Index 0 says <b>0</b>, so we cannot move at all."], { at: 0, arcs: span(0) });

    // Trap 1: always take the longest jump. Trap 2: try every choice.
    const hops = [];
    let p = 0;
    while (p < end && a[p]) { hops.push([p, far(p)]); p = far(p); }
    const good = a.map(() => false);
    good[end] = true;
    for (let i = end - 1; i >= 0; i--) for (let j = i + 1; j <= far(i); j++) if (good[j]) good[i] = true;
    push(1, ["Cứ nhảy xa nhất có thể?", "Always take the longest jump?"], p === end
      ? ["Lần này cách đó tới được đích, nhưng <b>không đáng tin</b>: cú nhảy xa nhất có thể rơi đúng vào ô 0 và kẹt, dù nhảy ngắn hơn thì thoát.", "This time it gets to the goal, but it is <b>not reliable</b>: the longest jump may land on a 0 and get stuck where a shorter one would escape."]
      : good[0] ? [`Kẹt ở ô ${p} vì ô đó ghi 0. Vậy mà đích <b>vẫn tới được</b> nếu chịu nhảy ngắn hơn ở một chỗ. Nhảy xa nhất chưa chắc tốt nhất.`, `Stuck at index ${p}, which says 0. Yet the goal <b>can be reached</b> with a shorter jump somewhere. Longest is not always best.`]
        : [`Kẹt ở ô ${p} vì ô đó ghi 0. Nhưng một lần kẹt <b>chưa chứng minh</b> được là không có đường nào khác.`, `Stuck at index ${p}, which says 0. But getting stuck once does <b>not prove</b> that no other way exists.`], { at: p, arcs: hops, hop: true });
    const ways = a.map(() => 0);
    ways[0] = 1;
    for (let i = 0; i < end; i++) for (let j = i + 1; j <= far(i); j++) ways[j] += ways[i];
    const calls = ways.reduce((x, y) => x + y, 0), most = Math.max(...ways);
    push(1, ["Hay thử hết mọi cách nhảy?", "Or try every choice?"], most > 1
      ? [`Số dưới mỗi ô là số lần ta ghé nó khi thử hết. Có ô bị ghé <b>${most} lần</b>, tổng cộng ${calls} lượt cho ${n} ô. Mảng dài ra thì con số này có thể tăng <b>theo cấp số nhân</b>.`, `Under each cell: how often we visit it when trying everything. One cell is visited <b>${most} times</b>, ${calls} visits in all for ${n} cells. On longer arrays this can grow <b>exponentially</b>.`]
      : [`Số dưới mỗi ô là số lần ta ghé nó khi thử hết: ở đây còn ít, ${calls} lượt. Nhưng với mảng dài và bước lớn, số cách nhảy tăng <b>theo cấp số nhân</b>.`, `Under each cell: how often we visit it when trying everything. Here it is small, ${calls} in all. But with long arrays and big jumps, the choices grow <b>exponentially</b>.`], { ways });

    push(2, ["Nhảy qua được thì dừng được", "If you can fly over it, you can land on it"], n > 1 && a[0] ? [`Từ ô 0 tới được ô ${far(0)}, nên mọi ô ở giữa cũng tới được: chỉ cần nhảy ngắn lại. Vùng tới được luôn <b>liền một dải</b> từ ô 0.`, `We can get from 0 to ${far(0)}, so every cell before it is reachable too: just jump shorter. The reachable cells always form <b>one unbroken stretch</b> from index 0.`]
      : ["Tới được một ô thì cũng dừng được ở mọi ô trước nó: chỉ cần nhảy ngắn lại. Vùng tới được luôn <b>liền một dải</b> từ ô 0.", "If we can get to a cell, we can also stop on every cell before it: just jump shorter. The reachable cells always form <b>one unbroken stretch</b> from index 0."], { arcs: span(0), reach: far(0), at: 0 });
    let reach = 0, answer = true;
    const chips = (i) => [{ c: "red", t: `i <strong>${i}</strong>` }, { c: "g2", t: `reach <strong>${reach}</strong>` }];
    push(2, ["Vậy chỉ cần nhớ một số", "So one number is enough"], ["<b>reach</b> là ô xa nhất tới được, lúc đầu là 0. Đi từ trái sang phải, ô nào nằm trong dải xanh thì được phép đẩy reach xa thêm.", "<b>reach</b> is the farthest index we can get to, 0 at first. Walk from left to right; every cell inside the green stretch may push reach further."], { reach: 0, calc: [{ c: "g2", t: "reach <strong>0</strong>" }], lines: [0] });
    for (let i = 0; i < n; i++) {
      if (i > reach) {
        answer = false;
        push(2, [`Ô ${i} nằm ngoài dải xanh`, `Index ${i} is outside the stretch`], [`${i} > reach = ${reach}. Mọi ô tới được đều đã thử, không ô nào vượt qua <b>khoảng trống</b> này. Trả về <b>false</b>.`, `${i} > reach = ${reach}. Every reachable cell has had its turn and none gets across this <b>gap</b>. Return <b>false</b>.`], { at: i, reach, gap: true, calc: chips(i), lines: [1, 2, 3] });
        break;
      }
      const old = reach, to = i + a[i];
      reach = Math.max(reach, to);
      const why = i === 0 ? ["Ta đang đứng ở ô 0.", "We start on index 0."] : [`${i} ≤ ${old} nên ô ${i} tới được.`, `${i} ≤ ${old}, so index ${i} is reachable.`];
      push(2, reach > old ? [`Ô ${i} đẩy reach lên ${reach}`, `Index ${i} pushes reach to ${reach}`] : [`Ô ${i} không giúp gì thêm`, `Index ${i} adds nothing`], reach > old
        ? [`${why[0]} Từ đây nhảy xa nhất tới ${i} + ${a[i]} = <b>${to}</b>, xa hơn ${old}.`, `${why[1]} The longest jump from here goes to ${i} + ${a[i]} = <b>${to}</b>, beyond ${old}.`]
        : [`${why[0]} Nhưng ${i} + ${a[i]} = ${to} không vượt ${old}, nên reach giữ nguyên <b>${reach}</b>.${a[i] ? "" : " Số 0 không sao, vì ta có thể nhảy qua nó."}`, `${why[1]} But ${i} + ${a[i]} = ${to} is not beyond ${old}, so reach stays <b>${reach}</b>.${a[i] ? "" : reach > i ? " The 0 is harmless: we can jump over it." : ""}`], { at: i, reach, arcs: span(i), calc: chips(i), lines: [1, 2, 4] });
      if (!a[i] && reach === i && reach < end) steps[steps.length - 1].text[0] = steps[steps.length - 1].text[0].replace(" Số 0 không sao, vì ta có thể nhảy qua nó.", "");
      if (reach >= end) {
        push(2, ["Dải xanh đã phủ tới đích", "The stretch covers the goal"], [`reach = ${reach} ≥ ${end}, ô cuối tới được. Trả về <b>true</b> ngay${i < end ? ", khỏi xét các ô còn lại" : ""}.`, `reach = ${reach} ≥ ${end}, so the last index can be reached. Return <b>true</b> at once${i < end ? ", without looking at the remaining cells" : ""}.`], { at: i, reach, calc: chips(i), lines: [5, 6] });
        break;
      }
    }
    if (answer !== good[0]) throw new Error("recorded run differs from the table of good cells");
    const look = { reach, gap: !answer, calc: [{ c: answer ? "g2" : "red", t: [`kết quả <strong>${answer}</strong>`, `answer <strong>${answer}</strong>`] }] };
    push(3, answer ? ["Tới được đích", "The goal can be reached"] : ["Không tới được đích", "The goal cannot be reached"], answer ? [`Dải xanh chạm ô ${end}. Kết quả: <b>true</b>.`, `The green stretch gets to index ${end}. Answer: <b>true</b>.`] : [`Dải xanh dừng ở ô ${reach}, đích là ô ${end}. Kết quả: <b>false</b>.`, `The green stretch ends at index ${reach}, the goal is index ${end}. Answer: <b>false</b>.`], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi ô được xét nhiều nhất một lần: thời gian <b>O(n)</b>. Chỉ nhớ một số reach: bộ nhớ <b>O(1)</b>.", "Each cell is looked at once at most: <b>O(n)</b> time. Only the number reach is kept: <b>O(1)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng hỏi nên nhảy <b>đường nào</b>. Hãy hỏi <b>xa nhất tới đâu</b>: vùng tới được liền một dải, nên một con số mô tả được tất cả.", "Do not ask <b>which way</b> to jump. Ask <b>how far</b> we can get: the reachable cells are one stretch, so a single number describes them all."], look);
    return { a, n, answer, steps };
  },

  draw(s, g, { a, n }) {
    const { W } = g, cw = Math.min(104, (W - 6) / Math.max(n, 5)), c = Math.min(cw - 5, 74), x0 = (W - cw * n) / 2, X = (i) => x0 + (i + .5) * cw;
    const y = 92 + c / 2, top = y - c / 2, idx = y + c / 2 + 13, bar = idx + 39, far = s.reach === undefined ? -1 : Math.min(n - 1, s.reach);
    a.forEach((v, i) => {
      const inside = i <= far, at = s.at === i;
      g.box("b" + i, X(i), y, c, c, { t: v, size: Math.min(26, c * .5), c: at ? "red" : inside ? "g2" : "soft", fill: inside ? "tint" : "pane", on: at || i === n - 1, dash: s.gap && !inside && !at, bold: at });
      g.text("i" + i, X(i), idx, String(i), { size: 14, c: at ? "red" : "soft", bold: at });
      if (s.ways) g.text("w" + i, X(i), bar, "×" + s.ways[i], { size: 16, bold: true, c: s.ways[i] > 1 ? "red" : "soft" });
    });
    g.text("goal", X(n - 1), idx + 17, ["đích", "goal"], { size: 14, bold: true, c: "ink" });
    (s.arcs || []).forEach(([p, q]) => g.line(s.hop ? `h${p}` : `a${p}-${q}`, X(p), top - 3, X(q), top - 4, { bend: Math.min(76, 16 + (q - p) * 13), arrow: true, c: "g1", w: s.hop || q === Math.max(...s.arcs.map((e) => e[1])) ? 3 : 2, layer: 2 }));
    if (s.reach !== undefined) {
      g.box("track", W / 2, bar, cw * n, 12, { r: 6, layer: 0 });
      g.box("bar", (x0 + X(far) + cw / 2) / 2, bar, X(far) + cw / 2 - x0, 12, { r: 6, c: "g2", fill: "solid" });
      g.tag("reach", X(far), bar + 8, bar + 32, `reach = ${s.reach}`, "g2");
      if (s.gap && far < n - 1) g.text("gap", Math.min((X(far) + cw / 2 + x0 + cw * n) / 2, W - 62), top - 16, ["không qua được", "no way across"], { size: 14, bold: true, c: "red" });
    }
    g.text("floor", 0, bar + 34, "");
  },
};
