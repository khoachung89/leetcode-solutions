const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1025, Divisor Game. Whoever holds an even number takes 1 and always hands back an odd one. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a game theory parity visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    odd: { name: ["Số lẻ", "An odd number"], input: [9] },
    two: { name: ["Nhỏ nhất mà thắng", "The smallest win"], input: [2] },
  },
  random() { return [2 + Math.floor(Math.random() * 11)]; },
  code: [
    "return n % 2 == 0",
  ],

  record([n]) {
    // Reference answer: work out win or lose for every smaller number.
    const win = [false, false];
    for (let v = 2; v <= n; v++) { win[v] = false; for (let x = 1; x < v && !win[v]; x++) if (v % x === 0 && !win[v - x]) win[v] = true; }
    const plain = win[n], steps = [], who = (k) => k % 2 ? "Bob" : "Alice", big = n > 14;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, left: n, took: 0, ...extra });

    push(0, ["Trò chơi trừ ước số", "The divisor game"], [`Trên bảng có số <b>${n}</b>. Đến lượt ai, người đó chọn một <b>ước nhỏ hơn số đó</b> rồi trừ đi. Ai không đi được nữa thì <b>thua</b>. Alice đi trước.`, `The board shows <b>${n}</b>. On your turn, pick a <b>divisor smaller than the number</b> and subtract it. Whoever cannot move <b>loses</b>. Alice starts.`]);
    push(0, plain ? ["Ở đây Alice thắng", "Here Alice wins"] : ["Ở đây Alice thua", "Here Alice loses"], ["Cả hai đều chơi giỏi nhất có thể.", "Both play as well as possible."]);
    push(1, ["Thử mọi ván chơi?", "Try every game?"], ["Có thể tính thắng thua cho từng số từ 1 lên: đúng, nhưng tốn <b>O(n²)</b>.", "One can work out win or lose for each number from 1 up: right, but <b>O(n²)</b>."]);
    push(1, ["Nhìn vào chẵn và lẻ", "Look at even and odd"], ["Ước của số lẻ <b>đều là số lẻ</b>, nên ai cầm số lẻ thì luôn trả lại <b>số chẵn</b>. Ai cầm số chẵn chỉ việc <b>trừ 1</b> để trả lại số lẻ.", "Divisors of an odd number <b>are all odd</b>, so an odd number always turns <b>even</b>. Whoever holds an even one just <b>takes 1</b> to hand back an odd one."]);

    let v = n, turn = 0;
    push(2, [`Alice cầm số ${n}, ${n % 2 ? "lẻ" : "chẵn"}`, `Alice holds ${n}, ${n % 2 ? "an odd number" : "an even number"}`], n % 2 ? ["Bob sẽ là người giữ số chẵn suốt ván.", "Bob will hold the even numbers all game."] : ["Alice sẽ giữ số chẵn suốt ván.", "Alice will hold the even numbers all game."], { turn, lines: [0] });
    while (v > 1) {
      let x = 1;
      if (v % 2) for (let k = 2; k < v; k++) if (v % k === 0) x = k;
      const old = v, name = who(turn);
      v -= x;
      if (!big || turn < 4 || v < 4) push(2, [`${name}: ${old} − ${x} = ${v}`, `${name}: ${old} − ${x} = ${v}`], old % 2 ? [`${old} lẻ, mọi ước đều lẻ. ${who(turn + 1)} nhận <b>số chẵn</b>.`, `${old} is odd and so are its divisors. ${who(turn + 1)} gets <b>an even number</b>.`] : [`${old} chẵn, trừ 1 là đủ. ${who(turn + 1)} nhận <b>số lẻ</b>.`, `${old} is even; taking 1 will do. ${who(turn + 1)} gets <b>an odd number</b>.`], { left: v, took: x, turn, lines: [0] });
      turn++;
    }
    push(2, [`${who(turn)} nhận số 1`, `${who(turn)} is left with 1`], [`1 không có ước nào nhỏ hơn. <b>${who(turn)} thua.</b>`, `1 has no smaller divisor. <b>${who(turn)} loses.</b>`], { left: 1, turn, stuck: true, lines: [0] });
    const answer = n % 2 === 0;
    if (answer !== plain || answer !== (who(turn) === "Bob")) throw new Error("the parity rule differs from the table");

    push(3, ["Xong", "Done"], [`${n} là số ${answer ? "chẵn" : "lẻ"}. Trả về <b>${answer}</b>.`, `${n} is ${answer ? "even" : "odd"}. Return <b>${answer}</b>.`], { lines: [0] });
    push(3, ["Chi phí", "Cost"], ["Một phép chia: <b>O(1)</b> thời gian và bộ nhớ.", "One division: <b>O(1)</b> time and memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài trò chơi: tìm <b>tính chất mà người thắng luôn giữ được</b>. Chưa thấy thì viết bảng thắng thua cho số nhỏ rồi nhìn quy luật (bài 292).", "In games, look for <b>something the winner can always keep</b>. If you do not see it, tabulate small numbers and spot the pattern (292)."]);
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, m = Math.min(n, 14), p = Math.min(46, (W - 12) / Math.max(m, 7)), d = p - 6, X = (i) => W / 2 + (i - (m - 1) / 2) * p, px = Math.min(110, W * .27), y = 128, alice = st.turn !== undefined && st.turn % 2 === 0, bob = st.turn !== undefined && !alice;
    [["Alice", -px, alice], ["Bob", px, bob]].forEach(([t, dx, on]) => g.box(t, W / 2 + dx, 30, 92, 38, { t, size: 18, bold: true, r: 19, c: on && st.stuck ? "red" : t === "Alice" ? "g0" : "g1", fill: on ? "tint" : "pane", on, dim: st.turn !== undefined && !on && .5 }));
    g.text("v", W / 2, 80, String(st.left), { size: 34, bold: true, c: st.left % 2 ? "g3" : "g2" });
    for (let i = 0; i < m; i++) { const gone = i >= st.left, now = gone && i < st.left + st.took; g.box("k" + i, X(i), y, d, d, { t: "", r: d / 2, c: now ? "red" : st.left % 2 ? "g3" : "g2", fill: gone ? "none" : "tint", dash: gone, on: now, dim: gone && !now && .3 }); }
    g.text("oe", W / 2, y + d / 2 + 22, st.left % 2 ? ["số lẻ", "odd"] : ["số chẵn", "even"], { size: 17, bold: true, c: st.left % 2 ? "g3" : "g2" });
    g.text("floor", 0, y + d / 2 + 38, "");
  },
};
