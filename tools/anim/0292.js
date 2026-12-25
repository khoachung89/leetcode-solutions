const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 292, Nim Game. Small piles are worked out one by one until the pattern shows: every multiple of 4 loses. Viewers play, pause, step or scrub, switch language, change speed and try random piles. It reads like a game theory visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7] },
    lose: { name: ["Bội của 4", "A multiple of 4"], input: [8] },
    small: { name: ["Lấy hết luôn", "Take them all"], input: [3] },
  },
  random() { return [1 + Math.floor(Math.random() * 16)]; },
  code: [
    "return n % 4 != 0",
  ],

  record([n]) {
    const steps = [], r = n % 4, top = 8, win = [false], big = n > 20, num = (v) => [String(v).replace(/\B(?=(\d{3})+$)/g, "."), String(v).replace(/\B(?=(\d{3})+$)/g, ",")], [N, Ne] = num(n);
    // win[k]: the player to move with k stones wins, worked out from smaller piles.
    for (let k = 1; k <= Math.max(top, big ? 0 : n); k++) win.push([1, 2, 3].some((t) => k >= t && !win[k - t]));
    const plain = big ? win[4 + r] : win[n], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`Đống có ${N} viên, bạn đi trước`, `${Ne} stone${n === 1 ? "" : "s"}, and you go first`], ["Mỗi lượt lấy <b>1, 2 hoặc 3</b> viên. Ai lấy <b>viên cuối cùng</b> thì thắng. Cả hai đều chơi giỏi nhất.", "Each turn takes <b>1, 2 or 3</b> stones. Whoever takes <b>the last one</b> wins. Both play perfectly."], { pile: true });
    push(0, plain ? ["Ở đây bạn thắng", "Here you win"] : ["Ở đây bạn thua", "Here you lose"], plain ? [`Nước đi đầu: lấy <b>${r}</b> viên.`, `The first move: take <b>${r}</b>.`] : ["Đi kiểu gì đối thủ cũng có cách đáp lại.", "Whatever you do, the other player has an answer."], { pile: true, take: plain ? r : 0 });
    push(1, ["Tính từng đống từ nhỏ tới lớn?", "Work out every pile from small to large?"], ["Được, nhưng tốn <b>O(n)</b>, mà n có thể tới <b>2 tỉ</b>. Hãy thử vài đống nhỏ để tìm quy luật.", "It works, but costs <b>O(n)</b>, and n can reach <b>2 billion</b>. Try a few small piles to find the pattern."], { table: 0 });

    push(2, ["1, 2, 3 viên: thắng ngay", "1, 2, 3 stones: win at once"], ["Chỉ cần <b>lấy hết</b>.", "Just <b>take them all</b>."], { table: 3 });
    push(2, ["4 viên: thua", "4 stones: lose"], ["Lấy 1, 2 hay 3 thì còn 3, 2 hay 1. Đối thủ <b>lấy hết phần còn lại</b>.", "Taking 1, 2 or 3 leaves 3, 2 or 1. The other player <b>takes all the rest</b>."], { table: 4, from: 4 });
    push(2, ["5, 6, 7 viên: thắng", "5, 6, 7 stones: win"], ["Lấy 1, 2 hoặc 3 để <b>đẩy đối thủ vào đống 4</b>.", "Take 1, 2 or 3 to <b>leave the other player with 4</b>."], { table: 7, to: 4 });
    push(2, ["8 viên: lại thua", "8 stones: lose again"], ["Đi kiểu gì cũng để lại 7, 6 hoặc 5, đều là <b>đống thắng cho đối thủ</b>.", "Any move leaves 7, 6 or 5, all of them <b>winning for the other player</b>."], { table: 8, from: 8 });
    push(2, ["Quy luật: bội của 4 thì thua", "The pattern: multiples of 4 lose"], ["Bạn lấy k viên, đối thủ lấy <b>4 − k</b>. Mỗi vòng mất đúng 4 viên, rồi lại về bội của 4, cho tới 0.", "You take k, the other player takes <b>4 − k</b>. Each round removes exactly 4, back to a multiple of 4, down to 0."], { table: 8, rule: true });
    const answer = r !== 0;
    push(2, [`${N} chia 4 dư ${r}`, `${Ne} leaves ${r} when divided by 4`], answer ? [`Lấy <b>${r}</b> viên trước, đối thủ nhận một bội của 4.`, `Take <b>${r}</b> first, and the other player gets a multiple of 4.`] : ["Bạn đang cầm một <b>bội của 4</b>.", "You are holding <b>a multiple of 4</b>."], { pile: true, take: r, lines: [0] });
    if (answer !== plain) throw new Error("recorded run differs from working out small piles");

    const end = { pile: true, take: r };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [0] });
    push(3, ["Chi phí", "Cost"], ["Một phép chia lấy dư: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "A single remainder: <b>O(1)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp bài trò chơi, hãy <b>tính tay vài trường hợp nhỏ</b>. Quy luật thường lộ ra rất sớm.", "For a game, <b>work out a few small cases by hand</b>. The pattern often shows up early."], end);
    return { n, r, win, answer, steps };
  },

  draw(st, g, { n, r, win }) {
    const { W } = g;
    if (st.pile) {
      // Stones in groups of four, the remainder on its own at the end; huge piles show the last three groups only.
      const whole = Math.floor(n / 4), shown = Math.min(whole, n > 20 ? 3 : 5), cols = shown + (r ? 1 : 0) + (whole > shown ? 1 : 0), gw = Math.min(104, (W - 6) / Math.max(3, cols)), s = Math.min(34, gw / 2 - 7), X = (k) => W / 2 + (k - (cols - 1) / 2) * gw, y = 72;
      let at = 0;
      if (whole > shown) g.text("dots", X(at++), y, "…", { size: 34, c: "ink" });
      const group = (key, count, col, on) => {
        const x = X(at++);
        g.box("g" + key, x, y, gw - 6, s * 2 + 22, { fill: "none", c: col, dash: true, layer: 0, r: 10 });
        for (let k = 0; k < count; k++) g.box(`s${key}-${k}`, x + (k % 2 - .5) * (s + 5), y + (Math.floor(k / 2) - .5) * (s + 5), s, s, { r: s / 2, c: col, fill: on ? "solid" : "tint", on });
      };
      for (let k = 0; k < shown; k++) group(k, 4, "g0", false);
      if (r) group("r", r, st.take ? "g2" : "g0", Boolean(st.take));
      g.text("cap", W / 2, 142, st.take ? [`lấy ${r}, còn ${n - r}`, `take ${r}, leaving ${n - r}`] : st.part && !r ? [`${n} = 4 × ${whole}`, `${n} = 4 × ${whole}`] : "", { size: 17, bold: true, c: st.take ? "g2" : "red" });
    } else {
      const pitch = Math.min(76, (W - 6) / 8), c = Math.min(52, pitch - 4), y = 88, X = (k) => W / 2 + (k - 4.5) * pitch;
      for (let k = 1; k <= 8; k++) {
        const known = k <= st.table, w = win[k], hot = st.from === k || st.to === k || st.rule && !w;
        g.box("t" + k, X(k), y, c, c, { t: String(k), size: c * .46, c: known ? w ? "g2" : "red" : "line", fill: known ? "tint" : "pane", on: hot, pop: st.from === k });
        g.text("w" + k, X(k), y + c / 2 + 16, known ? w ? ["thắng", "win"] : ["thua", "lose"] : "", { size: Math.min(15, pitch * .32), c: w ? "g2" : "red" });
      }
      if (st.from) for (let t = 1; t <= 3; t++) g.line("m" + t, X(st.from) - 4, y - c / 2 - 6, X(st.from - t), y - c / 2 - 6, { bend: -(8 + t * 11), arrow: true, c: "red", w: 2 });
      if (st.to) for (let t = 1; t <= 3; t++) g.line("m" + t, X(st.to + t), y - c / 2 - 6, X(st.to) + 4, y - c / 2 - 6, { bend: -(8 + t * 11), arrow: true, c: "g2", w: 2 });
    }
    g.text("floor", 0, 160, "");
  },
};
