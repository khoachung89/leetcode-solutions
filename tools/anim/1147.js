const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1147, Longest Chunked Palindrome Decomposition. The shortest equal pieces are peeled off both ends again and again, two pieces at a time, until the middle is left. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a greedy two pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["mecocaphecome"] },
    split: { name: ["Đoạn dài chẻ được", "A long piece splits"], input: ["abaxaba"] },
    whole: { name: ["Không cắt được", "No cut possible"], input: ["lantern"] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), w = () => Array.from({ length: 1 + R(3) }, () => "abc"[R(3)]).join(""), a = Array.from({ length: 1 + R(3) }, w); return [(a.join("") + (R(3) ? w() : "") + [...a].reverse().join("")).slice(0, 14)]; },
  code: [
    "i, j = 0, len(text); chunks = 0",
    "while i < j:",
    "    length = 1",
    "    while 2 * length <= j - i and",
    "          text[i:i+length] != text[j-length:j]:",
    "        length += 1",
    "    if 2 * length > j - i: return chunks + 1",
    "    chunks += 2",
    "    i += length; j -= length",
    "return chunks",
  ],

  record([str]) {
    const n = str.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, big = (x) => x < 1e6 ? String(x) : null;
    const pairs = [], tries = []; let i = 0, j = n, answer = 0;
    while (i < j) { let L = 1; const same = () => str.slice(i, i + L) === str.slice(j - L, j); while (2 * L <= j - i && !same()) { tries.push({ i, j, L, ok: false, pairs: pairs.length }); L++; } if (2 * L > j - i) { tries.push({ i, j, middle: true, pairs: pairs.length }); answer++; break; } tries.push({ i, j, L, ok: true, pairs: pairs.length + 1 }); pairs.push([i, j - L, L]); i += L; j -= L; answer += 2; }
    if (n <= 40) { const memo = new Map(), f = (a, b) => { if (a >= b) return 0; const k = a * 100 + b; if (memo.has(k)) return memo.get(k); let best = 1; for (let L = 1; 2 * L <= b - a; L++) if (str.slice(a, a + L) === str.slice(b - L, b)) best = Math.max(best, 2 + f(a + L, b - L)); memo.set(k, best); return best; }; if (f(0, n) !== answer) throw new Error("trying every matching pair gives " + f(0, n)); }
    const mid = i < j ? [i, j] : null, P = pairs.length, cuts = [...pairs.map(([a, , L]) => str.slice(a, a + L)), ...(mid ? [str.slice(i, j)] : []), ...pairs.map(([a, , L]) => str.slice(a, a + L)).reverse()], shown = cuts.length <= 12 ? cuts.join(" · ") : cuts.slice(0, 12).join(" · ") + " · …", all = { pairs: P, mid, count: answer }, ways = big(2 ** (n - 1));

    push(0, ["Cắt một chuỗi thành nhiều đoạn", "Cut a string into pieces"], [`Chuỗi có <b>${n} chữ</b>.`, `The string has <b>${s(n, "letter", "letters")}</b>.`], { pairs: 0 });
    push(0, ["Đoạn đầu giống đoạn cuối", "First piece equals last piece"], [`Đoạn đầu phải giống đoạn cuối, đoạn hai giống đoạn áp cuối, cứ thế. Cần <b>nhiều đoạn nhất</b>, ở đây là <b>${answer}</b>.`, `The first piece must equal the last, the second the one before last, and so on. We want the <b>most pieces</b>, here <b>${answer}</b>.`], all);
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], [ways ? `Giữa hai chữ cạnh nhau đều có thể cắt hoặc không, nên có <b>${ways} cách</b>. Thêm một chữ là <b>gấp đôi</b>.` : "Giữa hai chữ cạnh nhau đều có thể cắt hoặc không. Thêm một chữ là số cách <b>gấp đôi</b>.", ways ? `Between any two letters we may cut or not, which makes <b>${s(+ways, "way", "ways")}</b>. One more letter <b>doubles</b> that.` : "Between any two letters we may cut or not. One more letter <b>doubles</b> the number of ways."], { pairs: 0 });
    push(2, ["Bóc từ hai đầu, lấy đoạn ngắn nhất", "Peel both ends, shortest first"], ["Nếu một cặp dài khớp nhau mà bên trong có cặp ngắn hơn, cặp dài <b>chẻ được thành nhiều đoạn hơn</b>. Nên cứ khớp là <b>cắt ngay</b>.", "If a long pair matches but a shorter pair matches too, the long one <b>splits into more pieces</b>. So <b>cut at the first match</b>."], { pairs: 0, lines: [0, 1] });
    tries.slice(0, 16).forEach((t) => { const { L } = t, a = str.slice(t.i, t.i + L), b = str.slice(t.j - L, t.j), now = 2 * t.pairs;
      if (t.middle) push(2, ["Phần giữa là một đoạn", "The middle is one piece"], [`<b>${str.slice(t.i, t.j)}</b> không còn cặp nào khớp, nên để nguyên: thêm <b>1 đoạn</b>.`, `Nothing in <b>${str.slice(t.i, t.j)}</b> matches at both ends, so keep it whole: <b>1 more piece</b>.`], { pairs: t.pairs, mid: [t.i, t.j], count: now + 1, lines: [6] });
      else push(2, t.ok ? [`${a} = ${b}: cắt hai đoạn`, `${a} = ${b}: cut two pieces`] : [`${a} khác ${b}`, `${a} is not ${b}`], t.ok ? [`Hai đầu <b>khớp nhau</b>, được thêm 2 đoạn. ${t.i + L < t.j - L ? "Làm tiếp với phần ở giữa." : "Không còn gì ở giữa."}`, `Both ends <b>match</b>, so 2 more pieces. ${t.i + L < t.j - L ? "Go on with what is between." : "Nothing is left between."}`] : [`${L === 1 ? "Một chữ" : `${L} chữ`} ở hai đầu <b>chưa khớp</b>. ${2 * (L + 1) <= t.j - t.i ? "Lấy dài thêm một chữ." : "Không thể lấy dài hơn nữa."}`, `${L === 1 ? "One letter" : `${L} letters`} at each end <b>do not match</b>. ${2 * (L + 1) <= t.j - t.i ? "Take one letter more." : "They cannot grow any longer."}`], { pairs: t.pairs, win: [t.i, t.j - L, L, t.ok], count: now, lines: t.ok ? [4, 7, 8] : [3, 4, 5] }); });
    if (tries.length > 16) push(2, ["Làm tiếp tới giữa chuỗi", "On to the middle"], ["Phần còn lại làm <b>y như vậy</b>.", "The rest works <b>the same way</b>."], { ...all, lines: [1] });
    push(3, [`Kết quả: ${answer} đoạn`, `Result: ${s(answer, "piece", "pieces")}`], [`<b>${shown}</b>`, `<b>${shown}</b>`], { ...all, lines: [mid ? 6 : 9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần so hai đoạn mất O(n): thời gian <b>O(n²)</b>. Chuỗi tối đa 1000 chữ nên vẫn nhanh, còn mã băm trượt đưa về <b>O(n)</b>.", "Each comparison takes O(n): <b>O(n²)</b> time, fast enough for 1000 letters. A rolling hash brings it to <b>O(n)</b>."], all);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tham lam đúng khi chọn sớm <b>không làm mất cơ hội nào</b>. Ở đây cắt ngắn nhất luôn tốt vì đoạn dài hơn <b>chứa sẵn</b> đoạn ngắn ở hai đầu.", "Greedy works when an early choice <b>loses nothing</b>. The shortest cut is safe because any longer match <b>already contains</b> it at both ends."], all);
    return { answer, steps, str, n, pairs };
  },

  draw(st, g, { str, n, pairs }) {
    const { W } = g, side = W > 640, cx = W / 2, w = Math.min(side ? 58 : 44, (W - 6) / n), X = (i) => cx + (i - (n - 1) / 2) * w, tone = ["g0", "g3", "g4", "g2"], Y = 78, own = {}, win = st.win;
    g.text("floor", 0, 236, "");
    pairs.slice(0, st.pairs).forEach(([a, b, L], k) => { for (let q = 0; q < L; q++) own[a + q] = own[b + q] = tone[k % 4]; });
    const hot = (i) => win && ((i >= win[0] && i < win[0] + win[2]) || (i >= win[1] && i < win[1] + win[2])), M = st.mid, col = (i) => hot(i) && !win[3] ? "red" : own[i] || (M && i >= M[0] && i < M[1] ? "g1" : "ink");
    [...str].forEach((ch, i) => g.box("c" + i, X(i), Y, w - 4, 42, { t: ch, size: Math.min(21, w * 0.7), bold: !!own[i] || hot(i), c: col(i), fill: own[i] || hot(i) || (M && i >= M[0] && i < M[1]) ? "tint" : "pane", on: hot(i) }));
    pairs.slice(0, st.pairs).forEach(([a, b, L], k) => { const c = tone[k % 4], l = (a + a + L - 1) / 2, r = (b + b + L - 1) / 2, d = 38 + 0; g.line("a" + k, X(l), Y - 24, X(r), Y - 24, { c, w: 2, bend: Math.max(8, 46 - k * 14) }); for (const [key, s0] of [["l", a], ["r", b]]) { g.line(key + k, X(s0) - w / 2 + 4, Y + 30, X(s0 + L - 1) + w / 2 - 4, Y + 30, { c, w: 4 }); } });
    if (M) g.line("m", X(M[0]) - w / 2 + 4, Y + 30, X(M[1] - 1) + w / 2 - 4, Y + 30, { c: "g1", w: 4 });
    if (win) { const [a, b, L, ok] = win, x = str.slice(a, a + L), y = str.slice(b, b + L), bw = Math.min(W / 2 - 24, Math.max(52, L * 13 + 24)), c = ok ? "g2" : "red"; g.box("wa", cx - 20 - bw / 2, Y + 78, bw, 38, { t: x, size: 18, bold: true, c, fill: "tint" }); g.box("wb", cx + 20 + bw / 2, Y + 78, bw, 38, { t: y, size: 18, bold: true, c, fill: "tint" }); g.text("we", cx, Y + 78, ok ? "=" : "≠", { size: 22, bold: true, c }); }
    if (st.count !== undefined) g.text("ct", cx, Y + 124, [`Số đoạn: ${st.count}`, `Pieces: ${st.count}`], { size: 18, bold: true, c: "g2" });
  },
};
