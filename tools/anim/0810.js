const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 810, Chalkboard XOR Game. Numbers on a board are drawn as columns of bits beside their XOR, and Alice and Bob erase them in turn while the safe and losing moves are marked. Viewers play, pause, step or scrub, switch language, change speed and try random boards. It reads like a game theory visualizer.",
  samples: {
    main: { name: ["Số lượng chẵn", "Even count"], input: [[3, 5, 6, 4]] },
    odd: { name: ["Số lượng lẻ", "Odd count"], input: [[1, 6, 3, 2, 5]] },
    zero: { name: ["XOR bằng 0 sẵn", "XOR already 0"], input: [[1, 2, 3]] },
  },
  random() {
    return [Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 8))];
  },
  code: [
    "x = 0",
    "for v in nums:",
    "    x ^= v",
    ["# XOR đang là 0: Alice thắng ngay", "# the XOR is already 0: Alice wins at once"],
    "if x == 0:",
    "    return True",
    ["# chẵn số: Alice luôn còn nước an toàn", "# even count: Alice always has a safe move"],
    "if len(nums) % 2 == 0:",
    "    return True",
    ["# lẻ số: Alice xóa xong, Bob giữ thế chẵn", "# odd count: after Alice's move Bob has the even count"],
    "return False",
  ],

  record([a]) {
    const n = a.length, X = a.reduce((x, y) => x ^ y, 0), ans = X === 0 || n % 2 === 0, steps = [], P = ["Alice", "Bob"], cnt = (k) => `${k} number${k === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, T: a, gone: {}, turn: null, after: false, pick: -1, pairs: false, log: null, bits: true, ...extra });
    // Independent answer: play out every position (a set of numbers still on the board).
    if (n <= 10) {
      const memo = new Map(), wins = (left) => {
        if (memo.has(left)) return memo.get(left);
        let x = 0; for (let i = 0; i < n; i++) if (left >> i & 1) x ^= a[i];
        let w = x === 0;
        for (let i = 0; i < n && !w; i++) if (left >> i & 1 && (x ^ a[i]) !== 0 && !wins(left ^ 1 << i)) w = true;
        memo.set(left, w); return w;
      };
      if (wins((1 << n) - 1) !== ans) throw new Error("the rule differs from playing out the whole game");
    }

    push(0, ["Hai người thay nhau xóa số", "Two players erase numbers in turn"], [`Trên bảng có ${n} số. Alice đi trước, mỗi lượt phải xóa <b>đúng một số</b>. Cả hai đều chơi giỏi nhất có thể.`, `The board has ${cnt(n)}. Alice goes first, and each turn erases <b>exactly one number</b>. Both play as well as possible.`], { bits: false });
    push(0, ["XOR của cả bảng", "The XOR of the board"], [`Viết mỗi số thành các bit. Ở mỗi hàng, XOR là <b>1 nếu số bit 1 là lẻ</b>, là 0 nếu chẵn. Cả bảng đang có XOR = <b>${X}</b>.`, `Write each number in bits. In every row the XOR is <b>1 if the count of 1s is odd</b>, and 0 if it is even. This board has XOR = <b>${X}</b>.`], { lines: [0, 1, 2] });
    push(0, ["Ai làm XOR thành 0 thì thua", "Whoever makes the XOR 0 loses"], ["Xóa xong mà XOR còn lại bằng 0 thì <b>người vừa xóa thua</b>. Ngược lại, ai tới lượt mà XOR đã bằng 0 sẵn thì thắng. Bảng trống có XOR là 0.", "If the XOR is 0 after your move, <b>you lose</b>. And if it is already 0 when your turn begins, you win. An empty board has XOR 0."]);
    push(0, [ans ? "Ở đây Alice thắng" : "Ở đây Bob thắng", ans ? "Here Alice wins" : "Here Bob wins"], [`Câu hỏi: Alice có <b>chắc chắn thắng</b> không? Với bảng này là <b>${ans}</b>. Vì sao biết được?`, `The question: is Alice <b>sure to win</b>? For this board the answer is <b>${ans}</b>. How can we tell?`]);

    let f = 1; for (let i = 2; i <= n; i++) f *= i;
    push(1, ["Thử mọi thứ tự xóa?", "Try every order of erasing?"], [`${n} số có thể bị xóa theo ${n}! = <b>${f}</b> thứ tự. Đề cho tới <b>1000 số</b>: 1000! có hơn 2500 chữ số.`, `${cnt(n)} can be erased in ${n}! = <b>${f}</b> order${f === 1 ? "" : "s"}. The problem allows <b>1000 numbers</b>, and 1000! has over 2500 digits.`]);
    push(1, ["Nhớ lại từng thế cờ thì sao?", "Remember every position?"], [`Mỗi thế là một tập số còn trên bảng: 2^${n} = <b>${2 ** n}</b> thế. Với 1000 số là 2^1000, vẫn vô vọng. Phải tìm ra <b>quy luật</b>.`, `A position is a set of numbers still on the board: 2^${n} = <b>${2 ** n}</b> of them. With 1000 numbers that is 2^1000, still hopeless. We need a <b>pattern</b>.`]);

    const hit = a.indexOf(X);
    push(2, ["Xóa số a thì XOR thành X ^ a", "Erasing a turns the XOR into X ^ a"], X === 0 ? ["XOR hai lần cùng một số thì tự triệt tiêu, nên bỏ a cũng là XOR thêm a. Hàng dưới cùng cho thấy XOR còn lại sau khi xóa từng số.", "XORing the same number twice cancels it, so removing a is the same as XORing a once more. The bottom row shows the XOR left after erasing each number."]
      : [`Bỏ a cũng giống XOR thêm a lần nữa. Kết quả bằng 0 đúng khi <b>a = X</b>. ${hit >= 0 ? `Ở đây xóa ${X} là thua ngay.` : `Ở đây không số nào bằng ${X} nên chưa nước nào thua ngay.`}`, `Removing a is the same as XORing it once more. That gives 0 exactly when <b>a = X</b>. ${hit >= 0 ? `Here erasing ${X} loses at once.` : `No number here equals ${X}, so no move loses at once.`}`], { after: true });
    const toy = X || 5;
    push(2, ["Khi nào hết nước an toàn?", "When is there no safe move?"], [`Chỉ khi <b>mọi số đều bằng X</b>. Thử 4 số ${toy}: chúng triệt tiêu từng cặp nên X = 0, không phải ${toy}. Số lượng chẵn thì cảnh này <b>không thể xảy ra</b>.`, `Only when <b>every number equals X</b>. Try four ${toy}s: they cancel in pairs, so X = 0, not ${toy}. With an even count this <b>cannot happen</b>.`], { T: [toy, toy, toy, toy], pairs: true });
    push(2, ["Ai gặp số lượng chẵn thì không thua", "The even player is never stuck"], ["XOR khác 0 và còn chẵn số: luôn có nước an toàn. Đối thủ nhận số lượng <b>lẻ</b>, xóa một số, rồi trả lại số lượng <b>chẵn</b>. Cứ thế tới cuối.", "XOR not 0 and an even count: a safe move always exists. The opponent gets an <b>odd</b> count, erases one, and hands back an <b>even</b> count. So it goes to the end."], { lines: X === 0 ? [3, 4] : n % 2 ? [9, 10] : [6, 7] });

    const gone = {}, log = [];
    if (X === 0) push(2, ["XOR đã là 0: Alice thắng ngay", "The XOR is already 0: Alice wins"], ["Alice tới lượt mà XOR bằng 0 sẵn, nên thắng <b>không cần xóa số nào</b>. Số lượng chẵn hay lẻ không còn quan trọng.", "It is Alice's turn and the XOR is already 0, so she wins <b>without erasing anything</b>. Even or odd no longer matters."], { turn: 0, lines: [3, 4, 5] });
    else {
      const champ = ans ? 0 : 1;
      for (let who = 0, x = X; ; who = 1 - who) {
        const left = a.map((_, i) => i).filter((i) => !(i in gone)), safe = left.filter((i) => (x ^ a[i]) !== 0), risky = left.length - safe.length, k = left.length, i = safe.length ? safe[0] : left[0], me = P[who], y = x ^ a[i];
        if ((k % 2 === 0) !== (who === champ) || who === champ && !safe.length) throw new Error("the even player has no safe move");
        const o = { gone: { ...gone }, turn: who, after: true, pick: i, log: log.map((z) => [...z]), lines: ans ? [6, 7, 8] : [9, 10] };
        if (!safe.length) {
          push(2, [`${me} hết nước an toàn`, `${me} has no safe move`], [k === 1 ? `Chỉ còn số ${a[i]}. ${me} buộc phải xóa nó, bảng trống nên XOR = 0. <b>${me} thua, ${P[1 - who]} thắng</b>.` : `Còn ${k} số và số nào cũng bằng XOR. ${me} xóa số nào cũng ra 0. <b>${me} thua, ${P[1 - who]} thắng</b>.`, k === 1 ? `Only the ${a[i]} is left. ${me} must erase it, and the empty board has XOR 0. <b>${me} loses, ${P[1 - who]} wins</b>.` : `${cnt(k)} are left and all equal the XOR. Whatever ${me} erases gives 0. <b>${me} loses, ${P[1 - who]} wins</b>.`], { ...o, lost: true });
          break;
        }
        push(2, [`${me} xóa ${a[i]}, XOR còn ${y}`, `${me} erases ${a[i]}, leaving XOR ${y}`], who === champ
          ? [`Còn ${k} số, <b>chẵn</b>, nên chắc chắn có nước an toàn. ${risky ? `${me} tránh số ${x} và xóa ${a[i]}.` : `Lúc này xóa số nào cũng an toàn, ${me} chọn ${a[i]}.`}`, `${k} numbers are left, an <b>even</b> count, so a safe move must exist. ${risky ? `${me} avoids the ${x} and erases ${a[i]}.` : `Right now every move is safe, and ${me} picks ${a[i]}.`}`]
          : [`Còn ${k} số, <b>lẻ</b>. ${risky ? `${me} vẫn tránh được số ${x}` : `${me} chưa bị dồn`}, nhưng xóa xong lại trao số lượng chẵn cho ${P[1 - who]}.`, `${k} numbers are left, an <b>odd</b> count. ${risky ? `${me} can still avoid the ${x}` : `${me} is not trapped yet`}, but this move hands an even count to ${P[1 - who]}.`], o);
        gone[i] = who; log.push([who, a[i], y]); x = y;
      }
    }

    const end = X === 0 ? {} : { gone: { ...gone }, log: log.map((z) => [...z]) };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], X === 0 ? ["XOR ban đầu bằng 0, nên Alice thắng.", "The XOR starts at 0, so Alice wins."] : ans ? [`XOR = ${X} khác 0, nhưng có ${n} số, là <b>số chẵn</b>. Alice luôn giữ thế chẵn nên thắng.`, `The XOR is ${X}, not 0, but there are ${n} numbers, an <b>even</b> count. Alice always holds the even side and wins.`] : [`XOR = ${X} khác 0 và có ${n} số, là <b>số lẻ</b>. Bob giữ thế chẵn nên Alice thua.`, `The XOR is ${X}, not 0, and ${n === 1 ? "there is 1 number" : `there are ${n} numbers`}, an <b>odd</b> count. Bob holds the even side, so Alice loses.`], { lines: X === 0 ? [4, 5] : ans ? [7, 8] : [10] });
    push(3, ["Chi phí", "Cost"], ["Chỉ XOR một lượt rồi xem số lượng chẵn hay lẻ: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>. Không cần chơi thử ván nào.", "One pass of XOR, then check whether the count is even: <b>O(n)</b> time, <b>O(1)</b> memory. No game has to be played."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Với trò chơi hai người, hãy tìm một <b>tính chất giữ được qua mỗi lượt</b>, như chẵn lẻ ở đây. Có nó rồi thì không cần thử từng nước.", "In a two-player game, look for a <b>property that survives every turn</b>, like even and odd here. With it, there is no need to try moves."], end);
    return { n, bits: Math.max(3, Math.max(...a, 1).toString(2).length), answer: ans, steps };
  },

  draw(st, g, { n, bits }) {
    const { W } = g, side = W >= 640, T = st.T, m = T.length, panel = side && st.log ? 250 : 0, lab = 28, gap = side ? 40 : 18, pitch = Math.min(side ? 84 : 58, (W - panel - lab - gap - 2) / (Math.max(m, n) + 1)), c = pitch - (side ? 16 : 8), bh = side ? 38 : 31;
    const wide = lab + pitch * (m + 1) + gap, x0 = (W - panel - wide) / 2 + lab, X = (i) => x0 + (i + .5) * pitch + (i === m ? gap : 0), who = ["g0", "g1"], name = ["Alice", "Bob"];
    const left = T.map((_, i) => i).filter((i) => !(i in st.gone)), x = left.reduce((s, i) => s ^ T[i], 0), k = left.length, ty = side ? 86 : 78, th = side ? 52 : 44, by = ty + th / 2 + 12 + bh / 2, mid = x0 + (pitch * m) / 2;
    if (st.turn !== null) g.box("turn", mid, 16, side ? 300 : 250, 28, { t: [`lượt ${name[st.turn]}: còn ${k} số, ${k % 2 ? "lẻ" : "chẵn"}`, `${name[st.turn]}'s turn: ${k} left, ${k % 2 ? "odd" : "even"}`], size: 16, c: who[st.turn], fill: "tint", on: true });
    else g.text("count", mid, 16, k ? [`${k} số trên bảng, ${k % 2 ? "lẻ" : "chẵn"}`, `${k} on the board, ${k % 2 ? "odd" : "even"}`] : ["bảng trống", "empty board"], { size: 16, c: "ink", bold: true });
    T.forEach((v, i) => {
      const by1 = st.gone[i], out = by1 !== undefined, picked = st.pick === i, bad = st.after && !out && (x ^ v) === 0;
      g.box("t" + i, X(i), ty, c, th, { t: String(v), size: side ? 26 : 21, c: picked ? "red" : out ? who[by1] : "ink", on: picked, fill: out ? "none" : picked ? "tint" : "pane", dash: out, dim: out ? .5 : false });
      if (picked) g.text("er" + i, X(i), ty - th / 2 - 11, ["xóa", "erase"], { size: 14, c: "red", bold: true });
      if (out) g.text("o" + i, X(i), by + bh * .2, name[by1], { size: 14, c: who[by1], bold: true });
      if (st.bits && !out) for (let b = 0; b < bits; b++) { const on = v >> bits - 1 - b & 1; g.box(`b${i}-${b}`, X(i), by + b * bh, c * .72, bh - 4, { t: String(on), size: 16, r: 3, c: on ? "g2" : "line", fill: on ? "tint" : "none", ink: on ? "ink" : "soft", bold: !!on }); }
      if (st.after && !out) { const y = by + bits * bh + 36; g.box("a" + i, X(i), y, c, side ? 34 : 28, { t: String(x ^ v), size: 18, r: 14, c: bad ? "red" : "g4", fill: bad ? "tint" : "none", on: bad, bold: bad }); if (bad) g.text("bad" + i, X(i), y + (side ? 29 : 25), ["thua", "loses"], { size: 14, c: "red", bold: true }); }
    });
    if (st.bits) {
      const last = by + (bits - 1) * bh + bh / 2;
      for (let b = 0; b < bits; b++) g.text("w" + b, x0 - 13, by + b * bh, String(1 << bits - 1 - b), { size: 14 });
      g.line("sep", X(m) - pitch / 2 - gap / 2, ty - th / 2, X(m) - pitch / 2 - gap / 2, last, { c: "line", w: 2 });
      g.text("xl", X(m), ty - th / 2 - 11, "XOR", { size: 15, c: "g3", bold: true });
      g.box("x", X(m), ty, c, th, { t: String(x), size: side ? 26 : 21, c: "g3", fill: "tint", on: true });
      for (let b = 0; b < bits; b++) { const on = x >> bits - 1 - b & 1; g.box("xb" + b, X(m), by + b * bh, c * .72, bh - 4, { t: String(on), size: 16, r: 3, c: on ? "g3" : "line", fill: on ? "tint" : "none", ink: on ? "ink" : "soft", bold: !!on }); }
    }
    const cy = by + bits * bh + 8;
    if (st.after) g.text("cap", mid, cy - 6, ["XOR còn lại nếu xóa số ở trên", "XOR left if you erase the number above"], { size: 14, c: "g4", bold: true });
    if (st.pairs) for (let q = 0; q + 1 < m; q += 2) g.box("pair" + q, (X(q) + X(q + 1)) / 2, cy + 18, pitch * 2 - 8, 32, { t: `${T[q]} ^ ${T[q]} = 0`, size: side ? 18 : 15, c: "g3", fill: "tint" });
    if (panel) {
      const lx = x0 + pitch * (m + 1) + gap + 40;
      g.text("lh", lx, ty - th / 2 - 11, ["các lượt đã đi", "moves so far"], { size: 15, a: "start" });
      if (!st.log.length) g.text("l0", lx, ty + 6, ["(chưa có)", "(none yet)"], { size: 15, a: "start" });
      st.log.forEach(([p, v, y], q) => g.text("l" + q + "m", lx, ty + 6 + q * 28, [`${name[p]} xóa ${v}, XOR còn ${y}`, `${name[p]} erases ${v}, XOR ${y}`], { size: 16, a: "start", c: who[p], bold: true }));
    }
    g.text("floor", 0, by + bits * bh + 60, "");
  },
};
