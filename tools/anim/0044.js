const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 44, Wildcard Matching. Lines tie each pattern character to the text it covers, and the last star stretches by one letter after every mismatch. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a greedy matching visualizer.",
  limit: 34,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcabczde", "*abc??e"] },
    two: { name: ["Hai dấu sao", "Two stars"], input: ["adceb", "*a*b"] },
    no: { name: ["Không khớp", "No match"], input: ["acdcb", "a*c?b"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)];
    return [Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => pick("ab")).join(""), Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => pick("ab?*")).join("")];
  },
  code: [
    "i = j = 0; star = -1; mark = 0",
    "while i < len(s):",
    '    if j < len(p) and p[j] in ("?", s[i]):',
    "        i += 1; j += 1",
    '    elif j < len(p) and p[j] == "*":',
    "        star, mark = j, i; j += 1",
    "    elif star != -1:",
    "        mark += 1; i, j = mark, star + 1",
    "    else:",
    "        return False",
    'while j < len(p) and p[j] == "*": j += 1',
    "return j == len(p)",
  ],

  record([s, p]) {
    const m = s.length, n = p.length, steps = [], q = (x) => x ? `<b>${x}</b>` : null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, s, p, links: [], ...extra });
    // Table answer, to verify the recorded run.
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
    dp[0][0] = true;
    for (let a = 0; a <= m; a++) for (let b = 1; b <= n; b++) dp[a][b] = p[b - 1] === "*" ? dp[a][b - 1] || a > 0 && dp[a - 1][b] : a > 0 && (p[b - 1] === "?" || p[b - 1] === s[a - 1]) && dp[a - 1][b - 1];

    push(0, ["Mẫu có phủ hết chuỗi không?", "Does the pattern cover the text?"], [`Chuỗi s = ${q(s) || "rỗng"}, mẫu p = ${q(p) || "rỗng"}. Mẫu phải khớp <b>toàn bộ</b> chuỗi.`, `Text s = ${q(s) || "empty"}, pattern p = ${q(p) || "empty"}. The pattern must match the <b>whole</b> text.`]);
    push(0, ["Hai ký tự đặc biệt", "Two special characters"], ["Dấu <b>?</b> thay cho đúng một ký tự. Dấu <b>*</b> thay cho một đoạn bất kỳ, kể cả đoạn rỗng. Khác bài 10, dấu * ở đây <b>đứng một mình</b>.", "A <b>?</b> stands for exactly one character. A <b>*</b> stands for any run, even an empty one. Unlike problem 10, the * here <b>stands alone</b>."], { special: true });

    const toy = { s: "aab", p: "*ab" };
    push(1, ["Dấu * nên ăn mấy chữ?", "How much should * eat?"], ["Thử s = <b>aab</b>, p = <b>*ab</b>. Nếu * không ăn gì: a khớp a, rồi b gặp a. <b>Hỏng</b>.", "Try s = <b>aab</b>, p = <b>*ab</b>. If * eats nothing: a fits a, then b meets a. <b>That fails</b>."], { ...toy, links: [[0, 1], [1, 2, "bad"]] });
    push(1, ["Ăn hết thì cũng hỏng", "Eating everything fails too"], ["Nếu * ăn cả ba chữ thì a và b trong mẫu <b>không còn gì để khớp</b>.", "If * eats all three letters, the a and b of the pattern <b>have nothing left</b>."], { ...toy, links: [[0, 0], [1, 0], [2, 0]], lost: [1, 2] });
    push(1, ["Thử mọi cách chia thì quá nhiều", "Trying every split is too much"], ["Ăn một chữ thì đúng. Nhưng thử mọi cách chia cho <b>nhiều dấu *</b> thì số cách tăng vọt. Bảng quy hoạch động chạy được nhưng tốn O(m·n) bộ nhớ.", "Eating one letter works. But with <b>several stars</b> the number of splits explodes. A dynamic programming table works, at the price of O(m·n) memory."], { ...toy, links: [[0, 0], [1, 1], [2, 2]] });

    let i = 0, j = 0, star = -1, mark = 0, from = 0, links = [], ok = true;
    const now = (extra) => ({ i, j, star, links: links.map((x) => [...x]), run: true, ...extra });
    push(2, ["Chỉ cần nhớ dấu * gần nhất", "Remember only the last star"], ["Cho * ăn <b>0 chữ trước</b>. Khi vướng, quay lại dấu * gần nhất và cho nó ăn <b>thêm một chữ</b>. i đi trên s, j đi trên p.", "Let * eat <b>nothing at first</b>. On a mismatch, go back to the latest star and let it eat <b>one more letter</b>. i walks on s, j on p."], now({ lines: [0] }));
    while (i < m) {
      if (j < n && (p[j] === "?" || p[j] === s[i])) {
        const a = i, b = j;
        links.push([i, j]); i++; j++;
        push(2, p[b] === "?" ? [`? nhận ${s[a]}`, `? takes ${s[a]}`] : [`${s[a]} khớp ${p[b]}`, `${s[a]} fits ${p[b]}`], p[b] === "?" ? [`Dấu ? nhận chữ nào cũng được. Cả hai cùng tiến một bước.`, `A ? accepts any letter. Both pointers move on.`] : [`Hai ký tự giống nhau. Cả hai cùng tiến một bước.`, `The two characters are equal. Both pointers move on.`], now({ hot: [a, b], lines: [1, 2, 3] }));
      } else if (j < n && p[j] === "*") {
        const again = star >= 0;
        star = j; mark = from = i; j++;
        push(2, ["Gặp dấu *", "A star"], [`Ghi nhớ chỗ này, tạm cho * ăn <b>0 chữ</b>, rồi đi tiếp trên mẫu.${again ? " Dấu * trước đó không cần xét lại nữa." : ""}`, `Remember this spot, let * eat <b>nothing</b> for now, and move on in the pattern.${again ? " The earlier star never needs another look." : ""}`], now({ hot: [null, star], lines: [1, 4, 5] }));
      } else if (star >= 0) {
        const a = i, b = j;
        push(2, j < n ? [`Vướng: ${s[a]} khác ${p[b]}`, `Mismatch: ${s[a]} is not ${p[b]}`] : ["Vướng: hết mẫu mà còn chữ", "Mismatch: pattern used up"], j < n ? [`${s[a]} không khớp ${p[b]}. Chưa vội kết luận sai: vẫn còn dấu * để dựa vào.`, `${s[a]} does not fit ${p[b]}. No need to give up: there is still a star to fall back on.`] : [`Chuỗi còn ${s.slice(a)} mà mẫu đã hết. Vẫn còn dấu * để dựa vào.`, `${s.slice(a)} is left over but the pattern has ended. There is still a star to fall back on.`], now({ bad: [a, b], lines: [1, 6] }));
        mark++; i = mark; j = star + 1;
        links = links.filter(([, y]) => y < star);
        for (let x = from; x < mark; x++) links.push([x, star]);
        push(2, [`Dấu * ăn thêm ${s[mark - 1]}`, `The star eats ${s[mark - 1]} too`], [`Giờ * giữ “<b>${s.slice(from, mark)}</b>”. Đưa i về vị trí ${i}, đưa j về ngay sau dấu *, rồi thử lại.`, `Now * holds “<b>${s.slice(from, mark)}</b>”. Put i back at ${i} and j right after the star, then try again.`], now({ hot: [mark - 1, star], lines: [7] }));
      } else {
        ok = false;
        push(2, j < n ? [`${s[i]} khác ${p[j]}, và không có dấu *`, `${s[i]} is not ${p[j]}, and no star`] : ["Hết mẫu, và không có dấu *", "Pattern used up, and no star"], ["Không có dấu * nào để quay lại, nên chắc chắn <b>không khớp</b>.", "There is no star to go back to, so this is certainly <b>no match</b>."], now({ bad: [i, j], lines: [1, 8, 9] }));
        break;
      }
    }
    if (ok) {
      const a = j;
      while (j < n && p[j] === "*") j++;
      ok = j === n;
      push(2, ["Chuỗi đã hết", "The text is used up"], a === n ? ["Mẫu cũng vừa hết: <b>khớp</b>.", "The pattern has just ended too: a <b>match</b>."] : ok ? ["Phần mẫu còn lại chỉ toàn dấu *, mỗi dấu nhận đoạn rỗng: <b>khớp</b>.", "Only stars remain in the pattern, and each can be empty: a <b>match</b>."] : [`Mẫu còn “${p.slice(j)}” chưa khớp với chữ nào: <b>không khớp</b>.`, `The pattern still has “${p.slice(j)}” with nothing to match: <b>no match</b>.`], now({ lost: ok ? [] : [...Array(n - j).keys()].map((x) => x + j), lines: [10, 11] }));
    }
    if (ok !== dp[m][n]) throw new Error("recorded run differs from the table answer");
    const look = { links: links.map((x) => [...x]), run: true, end: true };
    push(3, ok ? ["Kết quả: khớp", "Result: match"] : ["Kết quả: không khớp", "Result: no match"], ok ? ["Mọi chữ của chuỗi đều được một ký tự trong mẫu nhận. Các đường nối cho thấy ai nhận chữ nào.", "Every letter of the text is taken by some pattern character. The lines show who takes what."] : ["Dấu * gần nhất đã thử mọi độ dài mà vẫn không phủ hết được, hoặc không có dấu * nào để thử.", "The last star tried every length and still could not cover the text, or there was no star to try."], look);
    push(3, ["Vì sao chỉ cần dấu * cuối?", "Why is the last star enough?"], ["Khi đã tới dấu * sau, phần mẫu trước nó đã khớp xong. Chữ thừa nào mà dấu * trước có thể ăn, <b>dấu * sau cũng ăn được</b>.", "Once we reach a later star, the pattern before it is already matched. Any extra letters an earlier star could eat, <b>the later one can eat as well</b>."], look);
    push(3, ["Chi phí", "Cost"], ["Bộ nhớ <b>O(1)</b>. Thời gian xấu nhất O(m·n) khi phải thử lại nhiều lần, nhưng thường gần <b>O(m + n)</b>.", "<b>O(1)</b> memory. The worst case is O(m·n) time with many retries, but it is usually close to <b>O(m + n)</b>."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quay lui không phải lúc nào cũng cần nhớ hết. Nếu lựa chọn mới <b>làm được mọi thứ</b> lựa chọn cũ làm được, chỉ cần nhớ cái mới nhất.", "Backtracking does not always need the full history. If the newest choice <b>can do all</b> the older ones could, remember only the newest."], look);
    return { m, n, answer: ok, steps };
  },

  draw(st, g, { m, n }) {
    const { W } = g, S = st.s, P = st.p, wide = Math.max(m, n, 3) + 1.6, pitch = Math.min(64, (W - 4) / wide), c = pitch - Math.max(4, pitch * .1), size = Math.min(28, c * .54);
    const x0 = (W - pitch * wide) / 2 + pitch * 1.1, row = (len) => x0 + (Math.max(m, n, 3) - len) / 2 * pitch, sx = (k) => row(S.length) + (k + .5) * pitch - pitch * .3, px = (k) => row(P.length) + (k + .5) * pitch - pitch * .3, y1 = 64, y2 = y1 + c + 84;
    g.text("ls", sx(0) - pitch * .5 - 16, y1, "s", { size: 19, bold: true, c: "ink" });
    g.text("lp", px(0) - pitch * .5 - 16, y2, "p", { size: 19, bold: true, c: "ink" });
    const colorOf = (k) => P[k] === "*" ? "g1" : P[k] === "?" ? "g3" : "g0";
    const seen = {};
    for (const [a, b, bad] of st.links) {
      if (!bad) seen[a] = colorOf(b);
      g.line(`l${a}`, px(b), y2 - c / 2 - 3, sx(a), y1 + c / 2 + 3, { c: bad ? "red" : colorOf(b), w: st.hot?.[0] === a ? 5 : 3, dash: !!bad });
    }
    if (st.bad && st.bad[0] < S.length && st.bad[1] < P.length) g.line("badline", px(st.bad[1]), y2 - c / 2 - 3, sx(st.bad[0]), y1 + c / 2 + 3, { c: "red", w: 3, dash: true });
    [...S].forEach((ch, k) => {
      const bad = st.bad?.[0] === k || st.links.some(([a, , x]) => x && a === k);
      g.box("s" + k, sx(k), y1, c, c, { t: ch, size, c: bad ? "red" : seen[k] || "line", fill: seen[k] || bad ? "tint" : "pane", on: bad || st.hot?.[0] === k, pop: st.hot?.[0] === k });
    });
    [...P].forEach((ch, k) => {
      const lost = st.lost?.includes(k), bad = st.bad?.[1] === k || lost || st.links.some(([, b, x]) => x && b === k), used = st.links.some(([, b, x]) => b === k && !x), special = st.special && "?*".includes(ch), last = st.star === k;
      g.box("p" + k, px(k), y2, c, c, { t: ch, size, c: bad ? "red" : used || special || last ? colorOf(k) : "line", fill: used || special || bad || last ? "tint" : "pane", on: bad || st.hot?.[1] === k || last });
      if (st.special && "?*".includes(ch)) g.text("cap" + k, px(k), y2 + c / 2 + 18, ch === "?" ? "1" : "0…n", { c: colorOf(k), bold: true, size: 15 });
    });
    if (st.run && !st.end) {
      g.tag("i", st.i < S.length ? sx(st.i) : sx(S.length - 1) + pitch, y1 - c / 2 - 3, y1 - c / 2 - 24, "i");
      g.tag("j", st.j < P.length ? px(st.j) : px(P.length - 1) + pitch, y2 + c / 2 + 3, y2 + c / 2 + 26, "j");
      if (st.star >= 0) g.text("star", Math.max(50, px(st.star)), y2 + c / 2 + 48, ["dấu * đang nhớ", "remembered star"], { c: "g1", bold: true, size: 14 });
    }
    g.text("floor", 0, y2 + c / 2 + 48, "");
  },
};
