const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 899, Orderly Queue. With k = 1 the letters only turn around a ring, so every starting point is compared; with k = 2 or more any two neighbours can be swapped, so the string can be sorted. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a string rotation and bubble sort visualizer.",
  samples: {
    main: { name: ["k = 2: sắp được", "k = 2: sortable"], input: ["dbca", 2] },
    ring: { name: ["k = 1: chỉ xoay", "k = 1: only turns"], input: ["dbca", 1] },
    more: { name: ["k = 3", "k = 3"], input: ["baaca", 3] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n);
    return [Array.from({ length: 4 + R(2) }, () => "abcd"[R(4)]).join(""), 1 + R(3)];
  },
  code: [
    "if k == 1:",
    ["    # chỉ xoay vòng được: lấy cách xoay nhỏ nhất", "    # only rotations are possible: take the smallest"],
    "    return min(s[i:] + s[:i] for i in range(len(s)))",
    ["# k >= 2: đổi chỗ được hai chữ kề nhau, nên sắp được hết", "# k >= 2: neighbours can be swapped, so sort everything"],
    'return "".join(sorted(s))',
  ],

  record([s, k]) {
    const n = s.length, steps = [], ids = [...s].map((_, i) => i), word = (o) => o.map((i) => s[i]).join(""), turn = (o, by = 1) => [...o.slice(by), ...o.slice(0, by)], goal = [...s].sort().join("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: ids, k, ...extra });
    push(0, ["Xếp hàng chữ cái", "A queue of letters"], k === 1 ? ["Mỗi lượt: chuyển <b>chữ đầu tiên</b> xuống <b>cuối chuỗi</b>. Được làm bao nhiêu lượt cũng được.", "One move: send the <b>first letter</b> to the <b>end of the string</b>. Make as many moves as you like."] : [`Mỗi lượt: chọn một trong <b>${Math.min(k, n)} chữ đầu tiên</b> rồi chuyển nó xuống <b>cuối chuỗi</b>. Được làm bao nhiêu lượt cũng được.`, `One move: pick one of the <b>first ${Math.min(k, n)} letters</b> and send it to the <b>end of the string</b>. Make as many moves as you like.`], { window: true });
    push(0, ["Chuỗi nhỏ nhất có thể là gì?", "What is the smallest string?"], ["Tìm chuỗi đứng <b>trước nhất theo thứ tự từ điển</b> trong mọi chuỗi có thể tạo ra.", "Among all strings you can reach, find the one that comes <b>first in dictionary order</b>."], { window: true });

    // Every string that can be reached, found the slow way, to check the rule.
    let reach = 0, best = s;
    const seen = new Set([s]);
    if (n <= 7) {
      const line = [s];
      for (const w of line) { if (w < best) best = w; for (let i = 0; i < Math.min(k, n); i++) { const v = w.slice(0, i) + w.slice(i + 1) + w[i]; if (!seen.has(v)) { seen.add(v); line.push(v); } } }
      reach = seen.size;
    }
    push(1, ["Thử mọi chuỗi tạo được?", "Try every reachable string?"], [reach ? `Từ “${s}” với k = ${k} đi tới được <b>${reach}</b> chuỗi. ${k > 1 ? "Chuỗi 20 chữ có thể có tới 20! chuỗi, hơn 2 tỉ tỉ." : "Con số này nhỏ, và lý do của nó chính là lời giải."}` : "Số chuỗi tạo được có thể tăng tới n giai thừa. Không thể thử hết.", reach ? `From “${s}” with k = ${k} we can reach <b>${reach}</b> string${reach === 1 ? "" : "s"}. ${k > 1 ? "With 20 letters it can be 20!, over 2 billion billion." : "That is few, and the reason is the solution itself."}` : "The number of reachable strings can grow like n factorial. We cannot try them all."], { window: true });
    // Greedy: always send the largest of the first k letters away.
    let g = ids;
    const w0 = Math.min(k, n);
    let far = 0;
    for (let i = 1; i < w0; i++) if (s[i] > s[far]) far = i;
    g = [...ids.slice(0, far), ...ids.slice(far + 1), ids[far]];
    push(1, ["Cứ đẩy chữ lớn nhất ra sau?", "Always send the largest away?"], [`Chuyển <b>${s[far]}</b> xuống cuối ta được “${word(g)}”. Nhưng khi nào thì dừng? Đẩy mãi chỉ là đi vòng quanh. Cần hiểu rõ <b>những chuỗi nào tạo được</b>.`, `Sending <b>${s[far]}</b> to the end gives “${word(g)}”. But when do we stop? Going on just walks in circles. We need to know exactly <b>which strings can be reached</b>.`], { order: g, moved: ids[far] });

    let answer;
    if (k === 1) {
      push(2, ["k = 1: chuỗi là một vòng tròn", "k = 1: the string is a ring"], ["Chữ đầu xuống cuối, các chữ khác giữ nguyên thứ tự. Nối đuôi với đầu thành vòng thì <b>vòng không hề thay đổi</b>, chỉ điểm bắt đầu dời đi.", "The first letter goes to the end and the rest keep their order. Join the ends into a ring and <b>the ring never changes</b>; only the starting point moves."], { ring: true, start: 0, lines: [0, 1] });
      let at = 0;
      const tried = [];
      for (let i = 0; i < n; i++) {
        const w = word(turn(ids, i)), was = word(turn(ids, at)), better = i && w < was;
        if (better) at = i;
        tried.push(w);
        push(2, [`Bắt đầu từ chữ thứ ${i + 1}: ${w}`, `Start at letter ${i + 1}: ${w}`], !i ? ["Đây là chuỗi ban đầu, tạm giữ làm chuỗi nhỏ nhất.", "This is the string itself. Keep it as the smallest so far."] : better ? [`“${w}” đứng trước “${was}”, nên giữ <b>${w}</b>.`, `“${w}” comes before “${was}”, so keep <b>${w}</b>.`] : w === was ? [`Giống hệt “${was}”, không có gì mới.`, `The same as “${was}”, nothing new.`] : [`“${w}” đứng sau “${was}”, bỏ qua.`, `“${w}” comes after “${was}”, skip it.`], { ring: true, start: i, order: turn(ids, i), tried: [...tried], best: at, lines: [2] });
      }
      answer = word(turn(ids, at));
      const end = { ring: true, start: at, order: turn(ids, at), tried, best: at, end: true };
      push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Chỉ có ${n} điểm bắt đầu, và ${answer} là cách nhỏ nhất.${answer === goal ? " Lần này tình cờ trùng với chuỗi đã sắp." : ` Chuỗi đã sắp là ${goal}, nhưng k = 1 <b>không tới được</b>.`}`, `There are only ${n} starting point${n === 1 ? "" : "s"}, and ${answer} is the smallest.${answer === goal ? " This time it happens to be the sorted string." : ` The sorted string is ${goal}, but k = 1 <b>cannot reach it</b>.`}`], { ...end, lines: [2] });
      push(3, ["Chi phí và điều nên nhớ", "Cost, and what to remember"], ["So sánh n chuỗi dài n: <b>O(n²)</b>. Hãy tìm thứ <b>không đổi</b> sau mỗi lượt: với k = 1 đó là vòng tròn. Từ k = 2 trở lên không còn gì giữ lại, nên chỉ việc sắp xếp.", "Comparing n strings of length n: <b>O(n²)</b>. Look for what a move <b>cannot change</b>: for k = 1 it is the ring. From k = 2 on nothing is fixed, so simply sort."], end);
    } else {
      push(2, ["k = 2 là đủ để đổi chỗ", "k = 2 is enough to swap"], ["Nhìn hai chữ đầu. Chuyển chữ <b>thứ hai</b> đi trước, rồi mới tới chữ <b>thứ nhất</b>: ở cuối chuỗi chúng đã <b>đổi chỗ cho nhau</b>.", "Look at the first two letters. Send the <b>second</b> one away first, then the <b>first</b>: at the end of the string they have <b>swapped places</b>."], { window: true, pair: ids.slice(0, 2), k: 2, lines: [3] });
      if (n > 1) {
        const [a, b, ...rest] = ids, one = [a, ...rest, b], two = [...rest, b, a];
        push(2, [`Chuyển ${s[b]} xuống cuối`, `Send ${s[b]} to the end`], [`Chữ thứ hai, ${s[b]}, nằm trong 2 chữ đầu nên được phép chuyển.`, `The second letter, ${s[b]}, is among the first 2, so it may go.`], { order: one, pair: [a, b], moved: b, k: 2, lines: [3] });
        push(2, [`Rồi chuyển ${s[a]}`, `Then send ${s[a]}`], [`Trên vòng tròn, ${s[a]} ${s[b]} đã thành <b>${s[b]} ${s[a]}</b>, các chữ khác không đổi. Cả vòng xoay được, nên cặp kề nhau <b>nào</b> cũng làm vậy được.`, `On the ring, ${s[a]} ${s[b]} became <b>${s[b]} ${s[a]}</b> and nothing else changed. The ring can turn, so <b>any</b> neighbouring pair can do this.`], { order: two, pair: [a, b], moved: a, k: 2, lines: [3] });
      }
      push(2, ["Vậy cứ sắp xếp nổi bọt", "So bubble sort works"], ["Đổi chỗ được hai chữ kề nhau bất kỳ thì sắp được <b>mọi thứ tự</b>. Hãy xem “bọt” nổi lên với chuỗi ban đầu.", "If any two neighbours can swap, <b>every order</b> is within reach. Watch bubble sort on the original string."], { lines: [3] });
      let o = [...ids], swaps = 0;
      for (let end = n - 1; end > 0; end--) for (let i = 0; i < end; i++) if (s[o[i]] > s[o[i + 1]]) {
        [o[i], o[i + 1]] = [o[i + 1], o[i]]; swaps++; o = [...o];
        if (swaps <= 14) push(2, [`Đổi ${s[o[i + 1]]} và ${s[o[i]]}: ${word(o)}`, `Swap ${s[o[i + 1]]} and ${s[o[i]]}: ${word(o)}`], [`${s[o[i + 1]]} lớn hơn ${s[o[i]]} mà đứng trước, nên đổi chỗ hai chữ này.`, `${s[o[i + 1]]} is larger than ${s[o[i]]} but stands before it, so swap the two.`], { order: o, pair: [o[i], o[i + 1]], lines: [3, 4] });
      }
      if (!swaps) push(2, ["Chuỗi đã sắp sẵn", "Already sorted"], ["Không có cặp nào sai thứ tự, nên không cần lượt nào.", "No pair is out of order, so no move is needed."], { order: o, lines: [3, 4] });
      answer = word(o);
      push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Không chuỗi nào dùng đúng các chữ này mà nhỏ hơn chuỗi đã sắp. Khi viết code, chỉ cần <b>sắp xếp</b>, không cần mô phỏng các lượt.`, `No arrangement of these letters is smaller than the sorted one. In code we just <b>sort</b>; no need to simulate the moves.`], { order: o, end: true, lines: [4] });
      push(3, ["Chi phí", "Cost"], ["Sắp xếp: <b>O(n log n)</b>. Riêng khi k = 1 thì phải so n cách xoay, O(n²).", "Sorting: <b>O(n log n)</b>. Only when k = 1 do we compare the n rotations, O(n²)."], { order: o, end: true });
      push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi xem thao tác <b>làm được gì</b> thay vì mô phỏng. Đổi được hai phần tử kề nhau nghĩa là tới được mọi thứ tự. k = 1 là ngoại lệ, chỉ xoay vòng.", "Ask what the move <b>can do</b> instead of simulating it. Swapping any two neighbours means every order is possible. k = 1 is the exception: it only rotates."], { order: o, end: true });
    }
    if (reach && best !== answer) throw new Error("the rule differs from trying every string");
    return { answer, steps, s, n, one: k === 1 };
  },

  draw(st, g, { s, n, one }) {
    const { W } = g, side = W > 640, hue = (i) => ["g0", "g1", "g2", "g3", "g4"][(s.charCodeAt(i) - 97) % 5], cw = Math.min(side ? 72 : 54, (W - 12) / n), x0 = (W - cw * n) / 2, X = (p) => x0 + (p + .5) * cw, y = 58, bh = Math.min(cw - 8, 54);
    if (st.window) {
      const w = Math.min(st.k, n);
      g.box("win", x0 + w * cw / 2, y, w * cw + 2, bh + 18, { layer: 0, c: "red", dash: true, on: true, r: 10 });
      g.text("wl", Math.max(70, x0 + w * cw / 2), y - bh / 2 - 26, w === 1 ? ["được chọn", "may move"] : [`được chọn: ${w} chữ`, `may move: ${w} letters`], { size: 14, c: "red", bold: true });
    }
    st.order.forEach((id, p) => {
      const hot = st.pair?.includes(id) || st.moved === id;
      g.box("l" + id, X(p), y, cw - 8, bh, { t: s[id], size: 24, c: hue(id), fill: st.end ? "solid" : "tint", on: hot, pop: hot, r: 9 });
    });
    if (n > 1 && (st.window || st.moved !== undefined)) {
      g.line("mv", X(0), y + bh / 2 + 12, X(n - 1), y + bh / 2 + 12, { bend: -16, arrow: true, c: "soft" });
      g.text("ml", W / 2, y + bh / 2 + 44, ["chuyển xuống cuối", "send to the end"], { size: 14 });
    }
    const top = 158;
    if (!one) { g.text("floor", 0, top, ""); return; }
    // The ring on the left (or on top), the list of rotations beside it.
    const R = side ? 76 : 62, cx = side ? W / 2 - 150 : W * .27, cy = top + R + 26, spot = (i, r) => [cx + Math.cos(i / n * 2 * Math.PI - Math.PI / 2) * r, cy + Math.sin(i / n * 2 * Math.PI - Math.PI / 2) * r], lh = Math.min(34, (2 * R + 40) / n), lx = side ? W / 2 + 130 : W * .74;
    g.text("floor", 0, Math.max(cy + R + 26, top + 6 + lh * n), "");
    if (!st.ring) return;
    for (let i = 0; i < n; i++) {
      const [x1, y1] = spot(i, R), [x2, y2] = spot((i + 1) % n, R);
      if (n > 1) g.line("e" + i, x1, y1, x2, y2, { c: "line", w: 2 });
      const now = st.start === i;
      g.box("r" + i, x1, y1, 34, 34, { t: s[i], size: 18, c: now ? "red" : hue(i), fill: "tint", on: now, r: 17 });
    }
    const [ax, ay] = spot(st.start, R - 24), [bx, by] = spot(st.start, 12);
    g.line("hand", bx, by, ax, ay, { c: "red", w: 3, arrow: true, layer: 2 });
    (st.tried || []).forEach((w, i) => {
      const good = st.best === i, now = st.start === i && !st.end;
      g.box("t" + i, lx, top + 14 + lh * i + lh / 2 - 6, Math.min(W * .42, 34 + n * 13), lh - 5, { t: w, size: 17, c: good ? "g2" : now ? "red" : "line", fill: good ? "tint" : "pane", on: good || now, bold: good, dim: st.end && !good });
    });
  },
};
