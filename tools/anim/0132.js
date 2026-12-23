const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 132, Palindrome Partitioning II. Palindromes grow outward from every center of the string, and each one draws an arrow that improves the fewest-cuts number standing at its right end. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabacc"] },
    banana: { name: ["banana", "banana"], input: ["banana"] },
    whole: { name: ["Cả chuỗi đối xứng", "One palindrome"], input: ["abcba"] },
  },
  random() {
    const set = Math.random() < .5 ? "ab" : "abc";
    return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => set[Math.floor(Math.random() * set.length)]).join("")];
  },
  code: [
    ["# cuts[k]: số nhát cắt ít nhất cho k chữ đầu", "# cuts[k]: fewest cuts for the first k letters"],
    "cuts = [k - 1 for k in range(n + 1)]",
    "for center in range(n):",
    ["    # tâm là một chữ, hoặc khe giữa hai chữ", "    # the center is a letter, or a gap between two"],
    "    for l, r in ((center, center), (center, center + 1)):",
    "        while l >= 0 and r < n and s[l] == s[r]:",
    "            cuts[r + 1] = min(cuts[r + 1], cuts[l] + 1)",
    "            l -= 1; r += 1",
    "return cuts[n]",
  ],

  record([s]) {
    const n = s.length, steps = [], M = (x) => x < 0 ? "−" + -x : String(x), q = (x) => `<b>${x}</b>`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, s, ...extra });
    const pal = (x) => { for (let i = 0, j = x.length - 1; i < j; i++, j--) if (x[i] !== x[j]) return false; return true; };
    const say = (k) => [`${k} nhát cắt`, `${k} cut${k === 1 ? "" : "s"}`];
    // Longest palindrome at the front, again and again.
    const greedy = (x) => { const out = []; let a = 0; while (a < x.length) { let e = x.length; while (!pal(x.slice(a, e))) e--; out.push(x.slice(a, e)); a = e; } return out; };
    // The answer by the last piece, checking every start: used to show it early and to verify the run.
    const solve = (x) => {
      const cut = [-1], from = [0];
      for (let k = 1; k <= x.length; k++) { cut[k] = Infinity; for (let l = 0; l < k; l++) if (cut[l] + 1 < cut[k] && pal(x.slice(l, k))) { cut[k] = cut[l] + 1; from[k] = l; } }
      const out = [];
      for (let k = x.length; k > 0; k = from[k]) out.unshift(x.slice(from[k], k));
      return out;
    };
    const best = solve(s), least = best.length - 1;

    push(0, ["Cắt thành các mảnh đối xứng", "Cut into palindromes"], ["Mảnh đối xứng (palindrome) đọc xuôi hay ngược đều như nhau. Cần cắt ít nhất <b>bao nhiêu nhát</b> để mọi mảnh đều đối xứng?", "A palindrome reads the same in both directions. What is the <b>fewest cuts</b> that make every piece a palindrome?"]);
    push(0, [`Ở đây cần ${say(least)[0]}`, `Here it takes ${say(least)[1]}`], least ? [`${best.join(" | ")}: ${best.length} mảnh, <b>${say(least)[0]}</b>. Một chữ đứng riêng luôn là đối xứng, nên lúc nào cũng cắt được.`, `${best.join(" | ")}: ${best.length} pieces, <b>${say(least)[1]}</b>. A single letter is always a palindrome, so some way always exists.`] : [`${q(s)} vốn đã đối xứng, không cần cắt: <b>0</b>.`, `${q(s)} is already a palindrome, so no cut is needed: <b>0</b>.`], { pieces: best });

    const mine = greedy(s), T = mine.length > best.length ? s : "aaba", G = greedy(T), B = solve(T);
    push(1, ["Tham: cứ lấy mảnh dài nhất", "Greedy: take the longest piece"], [`${T === s ? "" : `Thử với ${q(T)}. `}Từ trái sang, mỗi lần lấy mảnh đối xứng <b>dài nhất</b>: ${G.join(" | ")}, tốn ${say(G.length - 1)[0]}.`, `${T === s ? "" : `Try ${q(T)}. `}From the left, always take the <b>longest</b> palindrome: ${G.join(" | ")}, which costs ${say(G.length - 1)[1]}.`], { s: T, pieces: G, bad: true });
    push(1, [`Có cách chỉ tốn ${say(B.length - 1)[0]}`, `Another way needs ${say(B.length - 1)[1]}`], [`${B.join(" | ")}. Mảnh đầu ngắn hơn lại để dành được mảnh tốt cho phía sau. Chọn tham là <b>sai</b>.`, `${B.join(" | ")}. A shorter first piece leaves a better piece for later. The greedy choice is <b>wrong</b>.`], { s: T, pieces: B });
    push(1, ["Thử mọi cách cắt thì quá nhiều", "Trying every way is too much"], n > 1 ? [`Mỗi khe giữa hai chữ có thể cắt hoặc không: 2^${n - 1} = <b>${2 ** (n - 1)}</b> cách. Với 2.000 chữ thì không bao giờ chạy xong.`, `Each gap between letters is cut or not: 2^${n - 1} = <b>${2 ** (n - 1)}</b> ways. With 2,000 letters it would never finish.`] : ["Mỗi khe giữa hai chữ có thể cắt hoặc không. Với 2.000 chữ có 2^1999 cách, không bao giờ chạy xong.", "Each gap between letters is cut or not. With 2,000 letters there are 2^1999 ways, which would never finish."], { gaps: true });

    const cuts = Array.from({ length: n + 1 }, (_, k) => k - 1), from = cuts.map((_, k) => k - 1);
    const now = (extra) => ({ cuts: [...cuts], ...extra });
    push(2, ["Nhìn vào mảnh cuối cùng", "Look at the last piece"], ["Nếu mảnh cuối bắt đầu ở mốc l, phần trước nó cần cuts[l] nhát, cộng <b>1 nhát</b> tách mảnh cuối. Vậy mỗi mốc chỉ cần nhớ một số: ít nhát nhất tính tới đó.", "If the last piece starts at mark l, the part before it needs cuts[l] cuts, plus <b>1 cut</b> to split off the last piece. So each mark keeps one number: the fewest cuts up to there."], { blank: true, lines: [0] });
    push(2, ["Bắt đầu từ cách tệ nhất", "Start from the worst case"], ["Cắt rời từng chữ: k chữ cần k − 1 nhát. Mốc 0 ghi <b>−1</b>, để mảnh bắt đầu ngay từ đầu chuỗi tốn −1 + 1 = <b>0</b> nhát.", "Cut every letter apart: k letters need k − 1 cuts. Mark 0 holds <b>−1</b>, so a piece that starts at the very beginning costs −1 + 1 = <b>0</b> cuts."], now({ lines: [1] }));
    push(2, ["Cho mảnh đối xứng nở ra từ tâm", "Grow palindromes from a center"], ["Thay vì hỏi từng đoạn “có đối xứng không?”, đứng ở mỗi tâm và nới ra hai bên khi hai chữ ở hai đầu <b>còn giống nhau</b>. Mỗi mảnh gặp được thì cập nhật mốc cuối của nó.", "Instead of asking “is it a palindrome?” for every stretch, stand at each center and widen while the two end letters are <b>still equal</b>. Each palindrome found updates the mark at its right end."], now({ lines: [2, 3, 4, 5] }));
    const compact = n > 12;
    for (let c = 0; c < n; c++) for (const even of [0, 1]) {
      let l = c, r = c + even;
      while (l >= 0 && r < n && s[l] === s[r]) {
        const old = cuts[r + 1], offer = cuts[l] + 1, won = offer < old, piece = s.slice(l, r + 1);
        if (won) { cuts[r + 1] = offer; from[r + 1] = l; }
        const nl = l - 1, nr = r + 1;
        // What stops the growth, and whether the gap to the right of this letter is a center too.
        const stop = nl < 0 || nr >= n ? ["Chạm mép chuỗi, dừng.", "It reaches the edge of the string: stop."] : s[nl] !== s[nr] ? [`Nới nữa thì ${s[nl]} khác ${s[nr]}, dừng.`, `One wider, ${s[nl]} differs from ${s[nr]}: stop.`] : ["", ""];
        const gap = !even && stop[0] && c + 1 < n && s[c] !== s[c + 1] ? [` Khe ${s[c]}, ${s[c + 1]} cũng không làm tâm được.`, ` The gap ${s[c]}, ${s[c + 1]} cannot be a center.`] : ["", ""];
        if (!compact) push(2, l === r ? [`Tâm là chữ ${s[c]} thứ ${c + 1}`, `Center: letter ${c + 1}, ${s[c]}`] : l === c ? [`Tâm là khe giữa: ${piece}`, `Center: the gap in ${piece}`] : [`Nở ra: ${piece}`, `It grows: ${piece}`], [
          `cuts[${l}] + 1 = ${q(M(offer))}, ${won ? `<b>ít hơn</b> ${M(old)} ở mốc ${r + 1}: ghi lại.` : `không ít hơn ${M(old)} ở mốc ${r + 1}: giữ.`} ${stop[0]}${gap[0]}`,
          `cuts[${l}] + 1 = ${q(M(offer))}, ${won ? `<b>fewer than</b> ${M(old)} at mark ${r + 1}: write it down.` : `not fewer than ${M(old)} at mark ${r + 1}: keep.`} ${stop[1]}${gap[1]}`], now({ l, r, c, even, won, lines: l === c ? [2, 4, 5, 6] : [5, 6, 7] }));
        l--; r++;
      }
    }
    if (compact) push(2, ["Chạy qua mọi tâm", "Run through every center"], [`${n} chữ và ${n - 1} khe đều lần lượt làm tâm.`, `All ${n} letters and ${n - 1} gaps take their turn as the center.`], now({ lines: [2, 4, 5, 6, 7] }));
    if (cuts[n] !== least) throw new Error("recorded run differs from checking every last piece");
    const pieces = [];
    for (let k = n; k > 0; k = from[k]) pieces.unshift(s.slice(from[k], k));
    const look = now({ pieces, end: true });
    push(3, [`Đáp án: ${say(least)[0]}`, `Answer: ${say(least)[1]}`], least ? [`Đọc ở mốc cuối: cuts[${n}] = <b>${least}</b>. Lần ngược xem mỗi mốc được ghi từ đâu thì ra ${pieces.join(" | ")}.`, `Read the last mark: cuts[${n}] = <b>${least}</b>. Tracing back where each number came from gives ${pieces.join(" | ")}.`] : [`Đọc ở mốc cuối: cuts[${n}] = <b>0</b>. Cả chuỗi là một mảnh.`, `Read the last mark: cuts[${n}] = <b>0</b>. The whole string is one piece.`], { ...look, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Có khoảng 2n tâm, mỗi tâm nới ra nhiều nhất n bước: thời gian <b>O(n²)</b>. Chỉ cần một hàng cuts: bộ nhớ <b>O(n)</b>, khỏi lưu bảng đối xứng.", "About 2n centers, each widening at most n steps: <b>O(n²)</b> time. One row of cuts is enough: <b>O(n)</b> memory, with no table of palindromes."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn chia một dãy sao cho tốt nhất, hãy hỏi về <b>mảnh cuối</b>, phần trước đã có lời giải sẵn. Muốn tìm đoạn đối xứng, hãy <b>nở từ tâm</b>.", "To split a sequence in the best way, ask about the <b>last piece</b>: the part before it is already solved. To find palindromes, <b>grow from the center</b>."], look);
    return { n, answer: cuts[n], steps };
  },

  draw(st, g) {
    const { W } = g, S = st.s, len = S.length, M = (x) => x < 0 ? "−" + -x : String(x);
    const p = Math.min(88, (W - 46) / Math.max(len, 1)), x0 = (W - p * len) / 2, X = (k) => x0 + k * p, C = (i) => X(i) + p / 2, c = Math.min(p - 8, 56), y = 68, low = y + 80, h = 34, by = low + 18;
    const on = st.l !== undefined;
    if (on) g.box("window", (X(st.l) + X(st.r + 1)) / 2, y, (st.r - st.l + 1) * p - 1, c + 14, { c: "red", fill: "tint", on: true, r: 10, layer: 0 });
    let a = 0;
    if (st.pieces) st.pieces.forEach((w, i) => {
      g.box("piece" + i, (X(a) + X(a + w.length)) / 2, y, w.length * p - 6, c + 12, { c: st.bad ? "soft" : "g2", fill: "tint", on: true, r: 10, layer: 0 });
      a += w.length;
      if (a < len) g.line("cut" + a, X(a), y - c / 2 - 16, X(a), y + c / 2 + 16, { c: "red", w: 3, dash: true, layer: 2 });
    });
    if (st.gaps) for (let k = 1; k < len; k++) {
      g.line("cut" + k, X(k), y - c / 2 - 8, X(k), y + c / 2 + 8, { c: "red", w: 2, dash: true, layer: 2 });
      g.text("gap" + k, X(k), y + c / 2 + 20, "?", { c: "red", bold: true, size: 16 });
    }
    [...S].forEach((ch, i) => {
      const ends = on && (i === st.l || i === st.r);
      g.box("c" + i, C(i), y, c, c, { t: ch, size: c * .5, c: ends ? "red" : "line", on: ends, bold: ends, fill: st.pieces || on && i >= st.l && i <= st.r ? "none" : "pane" });
    });
    if (on) {
      const cx = st.even ? X(st.c + 1) : C(st.c);
      g.text("ctr", cx, y - c / 2 - 21, ["tâm", "center"], { size: 14, bold: true, c: "red" });
    }
    if (st.cuts || st.blank) {
      const w = Math.min(p - 6, 46);
      for (let k = 0; k <= len; k++) {
        const to = on && k === st.r + 1, of = on && k === st.l, last = st.end && k === len;
        g.text("k" + k, X(k), low - 12, k, { size: 14, c: to ? "red" : of ? "g1" : "soft", bold: to || of });
        g.box("v" + k, X(k), by, w, h, { t: st.blank ? "?" : M(st.cuts[k]), size: 18, bold: to || last, c: to && st.won || last ? "red" : to ? "soft" : of ? "g1" : "line", on: to || of || last, fill: to && st.won || last || of ? "tint" : "pane" });
      }
      if (on) {
        const x1 = X(st.l), x2 = X(st.r + 1), deep = Math.min(26, 14 + (x2 - x1) * .1);
        g.line("arc", x1 + 4, by + h / 2 + 4, x2 - 4, by + h / 2 + 5, { bend: -deep, arrow: true, c: st.won ? "red" : "soft", w: 3 });
        g.text("plus", (x1 + x2) / 2, by + h / 2 + deep + 18, "+1", { size: 16, bold: true, c: st.won ? "red" : "soft" });
      }
      g.text("cap", W / 2, by + 86, W < 500 ? ["cuts[k]: ít nhát nhất cho k chữ đầu", "cuts[k]: fewest cuts, first k letters"] : ["cuts[k] ở mốc k: số nhát cắt ít nhất cho k chữ đầu", "cuts[k] at mark k: the fewest cuts for the first k letters"], { size: 14 });
    }
    g.text("floor", 0, by + 86, "");
  },
};
