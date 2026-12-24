const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3579, Minimum Steps to Convert String with Operations. Cut the word into pieces with a dp over prefixes; a piece costs its wrong letters minus the mirror pairs that one swap repairs, with or without a reversal. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a string cutting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cbaeaed", "abeadae"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcdef", "fedabc"] },
    ex: { name: ["Ví dụ 4 thao tác", "Four operations"], input: ["abceded", "baecfef"] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 2), L = () => "abcd"[Math.floor(Math.random() * 4)], a = Array.from({ length: n }, L), b = [...a], j = Math.floor(Math.random() * (n - 2)), r = b.splice(j, 3).reverse(); b.splice(j, 0, ...r); for (let t = 0; t < 2; t++) { const x = Math.floor(Math.random() * n), y = Math.floor(Math.random() * n); [b[x], b[y]] = [b[y], b[x]]; } b[Math.floor(Math.random() * n)] = L();
    return [a.join(""), b.join("")];
  },
  code: [
    ["def fix(a, b):        # chỉ thay và đổi chỗ", "def fix(a, b):        # replace and swap only"],
    ["    wrong = số vị trí a[t] != b[t]", "    wrong = positions with a[t] != b[t]"],
    ["    pairs = số cặp (x→y) đi với (y→x)", "    pairs = matches of (x→y) with (y→x)"],
    "    return wrong - pairs",
    "dp[0] = 0",
    ["for i in 1..n:  for j < i:     # đoạn cuối j..i-1", "for i in 1..n:  for j < i:     # last piece j..i-1"],
    ["    cost = min(fix(a, b), 1 + fix(đảo a, b))", "    cost = min(fix(a, b), 1 + fix(reversed a, b))"],
    "    dp[i] = min(dp[i], dp[j] + cost)",
  ],

  record([word1, word2]) {
    const n = word1.length, steps = [], es = (x) => (x === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const fix = (a, b) => { const op = [], wait = {}; let wrong = 0, pairs = 0; for (let t = 0; t < a.length; t++) { if (a[t] === b[t]) { op.push(0); continue; } wrong++; const w = wait[b[t] + a[t]]; if (w?.length) { const s = w.pop(); op[s] = [t]; op.push([s]); pairs++; } else { (wait[a[t] + b[t]] ||= []).push(t); op.push(1); } } return { c: wrong - pairs, op, rep: wrong - 2 * pairs, pairs }; };
    const piece = (j, i) => { const a = word1.slice(j, i), b = word2.slice(j, i), r = [...a].reverse().join(""), p = fix(a, b), q = fix(r, b); return q.c + 1 < p.c ? { j, i, rev: true, mid: r, ...q, c: q.c + 1 } : { j, i, rev: false, mid: a, ...p }; };
    const dp = [0], best = [null], cand = [null]; for (let i = 1; i <= n; i++) { let b = null, m = 1e9; const c = []; for (let j = 0; j < i; j++) { const s = piece(j, i), v = dp[j] + s.c; c.push(v); if (v < m) { m = v; b = s; } } dp.push(m); best.push(b); cand.push(c); } const answer = dp[n];
    if (n <= 9) { const cost = (a, b) => { const c = {}; let w = 0, p = 0; for (let t = 0; t < a.length; t++) if (a[t] !== b[t]) { w++; c[a[t] + b[t]] = (c[a[t] + b[t]] || 0) + 1; } for (const k in c) if (k[0] < k[1]) p += Math.min(c[k], c[k[1] + k[0]] || 0); return w - p; }; let m = 1e9; for (let s = 0; s < 1 << (n - 1); s++) { let j = 0, t = 0; for (let i = 1; i <= n; i++) if (i === n || s >> (i - 1) & 1) { const a = word1.slice(j, i), b = word2.slice(j, i); t += Math.min(cost(a, b), 1 + cost([...a].reverse(), b)); j = i; } m = Math.min(m, t); } if (m !== answer) throw new Error("the dp differs from trying every way to cut"); }
    const cuts = (i) => { const s = []; for (; i > 0; i = best[i].j) s.unshift(best[i]); return s; }, all = cuts(n), pic = n <= 8, whole = piece(0, n), bad = whole.c !== answer;
    const how = (s) => { const v = [], e = []; if (s.rev) { v.push("đảo đoạn (1)"); e.push("reverse (1)"); } if (s.pairs) { v.push(`${s.pairs} lần đổi chỗ`); e.push(`${s.pairs} swap${es(s.pairs)}`); } if (s.rep) { v.push(`thay ${s.rep} chữ`); e.push(`${s.rep} replacement${es(s.rep)}`); } return v.length ? [v.join(", "), e.join(", ")] : ["khớp sẵn, không tốn gì", "already right, no cost"]; };

    push(0, ["Biến word1 thành word2", "Turn word1 into word2"], pic ? [`Biến <b>${word1}</b> thành <b>${word2}</b>. Được cắt word1 thành các đoạn liền nhau rồi sửa <b>riêng từng đoạn</b>.`, `Turn <b>${word1}</b> into <b>${word2}</b>. We may cut word1 into consecutive pieces and fix <b>each piece on its own</b>.`] : [`Hai từ dài ${n} chữ. Được cắt word1 thành các đoạn rồi sửa <b>riêng từng đoạn</b>.`, `Two words of ${n} letters. We may cut word1 into pieces and fix <b>each piece on its own</b>.`], {});
    push(0, ["Ba thao tác, mỗi cái giá 1", "Three operations, 1 each"], [`Trong một đoạn: <b>thay</b> một chữ, <b>đổi chỗ</b> hai chữ, <b>đảo</b> cả đoạn (nhiều nhất một lần). Ít nhất ở đây: <b>${answer}</b>.`, `Inside a piece: <b>replace</b> a letter, <b>swap</b> two letters, <b>reverse</b> the whole piece (at most once). The fewest here: <b>${answer}</b>.`], { segs: all });
    push(1, ["Để nguyên cả từ, khỏi cắt?", "Never cut the word?"], bad ? [`Coi cả từ là một đoạn thì tốt nhất là <b>${whole.c}</b>, mà đáp án là <b>${answer}</b>. Có phần muốn đảo, có phần không, nên cần <b>cắt</b>.`, `Treating the word as one piece gives <b>${whole.c}</b> at best, but the answer is <b>${answer}</b>. Some parts want a reversal and some don't, so we must <b>cut</b>.`] : ["Ở đây tình cờ đúng. Nhưng thường có phần muốn đảo, có phần không, nên cần <b>cắt</b>.", "It happens to work here. But often some parts want a reversal and some don't, so we must <b>cut</b>."], { segs: [whole], bad });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Từ 100 chữ có 99 chỗ cắt hoặc không, tức <b>2<sup>99</sup></b> cách. Không thể.", "A word of 100 letters has 99 places to cut or not, so <b>2<sup>99</sup></b> ways. Impossible."], {});
    push(2, ["Giá sửa một đoạn", "The price of one piece"], ["Mỗi chữ sai cần một lần thay. Riêng khi một chỗ cần <b>x → y</b> và chỗ khác cần <b>y → x</b>, một lần đổi chỗ sửa được <b>cả hai</b>. Vậy giá = số chữ sai − số cặp như thế.", "Each wrong letter needs one replacement. But when one place needs <b>x → y</b> and another needs <b>y → x</b>, a single swap repairs <b>both</b>. So the price is wrong letters − such pairs."], { segs: all.filter((s) => s.pairs).slice(0, 1), lines: [0, 1, 2, 3] });
    push(2, ["Đảo hay không đảo?", "Reverse or not?"], ["Thử cả hai: không đảo, hoặc trả thêm 1 để đảo rồi mới tính giá. Lấy cách rẻ hơn.", "Try both: leave it, or pay 1 to reverse and then count the price. Take the cheaper."], { segs: all.filter((s) => s.rev).slice(0, 1), lines: [6] });
    push(2, ["Chọn đoạn cuối", "Choose the last piece"], ["Gọi dp[i] là giá rẻ nhất cho <b>i chữ đầu</b>. Đoạn cuối bắt đầu ở j thì tốn <b>dp[j] + giá đoạn đó</b>; thử mọi j.", "Let dp[i] be the cheapest price for the <b>first i letters</b>. If the last piece starts at j we pay <b>dp[j] + its price</b>; try every j."], { up: 0, lines: [4, 5] });
    if (pic) for (let i = 1; i <= n; i++) { const s = best[i], h = how(s); push(2, [`${i} chữ đầu: dp[${i}] = ${dp[i]}`, `First ${i} letter${es(i)}: dp[${i}] = ${dp[i]}`], [`Đoạn cuối tốt nhất: <b>${word1.slice(s.j, i)}</b> thành <b>${word2.slice(s.j, i)}</b>: ${h[0]}. Tổng dp[${s.j}] + ${s.c} = ${dp[s.j]} + ${s.c} = <b>${dp[i]}</b>.`, `Best last piece: <b>${word1.slice(s.j, i)}</b> to <b>${word2.slice(s.j, i)}</b>: ${h[1]}. Total dp[${s.j}] + ${s.c} = ${dp[s.j]} + ${s.c} = <b>${dp[i]}</b>.`], { up: i, cand: cand[i], from: s.j, segs: [s], lines: [5, 6, 7] }); } else push(2, ["Điền bảng", "Fill the table"], [`Làm lần lượt cho 1, 2, …, ${n} chữ đầu.`, `Go through the first 1, 2, …, ${n} letters.`], { lines: [5, 6, 7] });
    const end = { segs: all, up: n, final: true }; push(3, ["Đáp án", "Answer"], [pic ? all.length === 1 ? `Để nguyên một đoạn, giá <b>${answer}</b>.` : `Cắt thành <b>${all.map((s) => word1.slice(s.j, s.i)).join(" | ")}</b>, giá ${all.map((s) => s.c).join(" + ")} = <b>${answer}</b>.` : `Cần ít nhất <b>${answer}</b> thao tác.`, pic ? all.length === 1 ? `Keep it as one piece, at <b>${answer}</b>.` : `Cut into <b>${all.map((s) => word1.slice(s.j, s.i)).join(" | ")}</b>, at ${all.map((s) => s.c).join(" + ")} = <b>${answer}</b>.` : `At least <b>${answer}</b> operation${es(answer)}.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Khoảng n² đoạn, mỗi đoạn đọc n chữ: <b>O(n³)</b>, với n = 100 chỉ chừng một triệu bước.", "About n² pieces, each reading up to n letters: <b>O(n³)</b>, roughly a million steps for n = 100."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Các đoạn sửa <b>độc lập</b> thì nghĩ tới: <b>dp theo đoạn cuối</b>, và tính riêng giá của một đoạn.", "When pieces are fixed <b>independently</b>, think of a <b>dp over the last piece</b> and price one piece separately."], end);
    return { word1, word2, n, dp, pic, answer, steps };
  },

  draw(st, g, { word1, word2, n, dp, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`hai từ dài ${n} chữ`, `two words of ${n} letters`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const lab = { a: "end", size: side ? 14 : 12.5, c: "soft" }, a = Math.min(52, (W - 72) / n), b = Math.min(36, a - 5), x0 = (W - n * a) / 2 + 20, X = (t) => x0 + (t + .5) * a, B = (j) => x0 + j * a, L = x0 - 8, y1 = 48, y2 = 118, y3 = 170, y4 = 258, y5 = 302, F = 330, segs = st.segs || [];
    g.text("r1", L, y1, "word1", lab); g.text("r3", L, y3, "word2", lab); if (segs.length) g.text("r2", L, y2, ["sửa", "fix"], lab);
    const inS = (t) => segs.find((s) => t >= s.j && t < s.i);
    segs.forEach((s) => { const w = (s.i - s.j) * a - 2, x = (B(s.j) + B(s.i)) / 2; g.box("s" + s.j, x, (y1 + y3) / 2, w, y3 - y1 + b + 12, { r: 10, dash: true, c: st.bad ? "red" : "g0", fill: "none", layer: 0 }); g.text("c" + s.j, x, y3 + b / 2 + 18, w > 60 ? [`giá ${s.c}`, `price ${s.c}`] : String(s.c), { size: 14, bold: true, c: st.bad ? "red" : "g0" }); if (s.rev) g.text("v" + s.j, x, 14, w > 60 ? ["đảo (1)", "reverse (1)"] : ["đảo", "flip"], { size: 13.5, bold: true, c: "g1" }); });
    for (let t = 0; t < n; t++) {
      const s = inS(t), dim = segs.length && !s ? .4 : 0; g.box("a" + t, X(t), y1, b, 32, { t: word1[t], size: 17, bold: true, r: 7, c: s?.rev ? "g1" : "ink", fill: s?.rev ? "tint" : "pane", dim, layer: 1 }); g.box("z" + t, X(t), y3, b, 32, { t: word2[t], size: 17, bold: true, r: 7, c: "ink", fill: "pane", dim, layer: 1 });
      if (s) { const o = s.op[t - s.j], c = o === 0 ? "g2" : o === 1 ? "red" : "g3"; g.box("m" + t, X(t), y2, b, 32, { t: s.mid[t - s.j], size: 17, bold: true, r: 7, c, fill: "tint", layer: 1 }); if (Array.isArray(o) && s.j + o[0] > t) { const u = s.j + o[0]; g.line("w" + t, X(t), y2 - 17, X(u), y2 - 17, { c: "g3", w: 2.4, bend: 16, arrow: false, layer: 2 }); } }
    }
    if (segs.length) g.text("key", W / 2, y3 + b / 2 + 40, ["xanh: đúng · đỏ: thay · tím: đổi chỗ", "green: right · red: replace · purple: swap"], { size: side ? 14 : 12.5, c: "soft" });
    if (st.up !== undefined) { g.text("r4", x0 - b / 2 - 3, y4, "dp", lab); for (let j = 0; j <= n; j++) { const ok = j <= st.up; g.box("d" + j, B(j), y4, b - 6, 28, { t: ok ? dp[j] : "", size: 15, bold: true, r: 6, c: !ok ? "line" : j === st.up ? "g2" : j === st.from ? "g0" : "soft", fill: ok && j === st.up ? "solid" : ok && j === st.from ? "tint" : "pane" }); } }
    if (st.cand) { g.text("r5", x0 - b / 2 - 3, y5, ["thử", "try"], lab); st.cand.forEach((v, j) => g.box("k" + j, B(j), y5, b - 8, 24, { t: v, size: 14, bold: true, r: 6, c: j === st.from ? "g2" : "soft", fill: j === st.from ? "tint" : "none", on: j === st.from })); }
    g.text("floor", 0, F, "");
  },
};
