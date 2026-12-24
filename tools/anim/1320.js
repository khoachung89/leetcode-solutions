const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1320, Minimum Distance to Type a Word Using Two Fingers. After each letter one finger is on that letter, so a table over the other finger's place finds the cheapest typing. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a keyboard and dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["LEMON"] },
    cake: { name: ["CAKE", "CAKE"], input: ["CAKE"] },
    same: { name: ["Hai chữ lặp lại", "Two letters repeating"], input: ["ZAZAZA"] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")]; },
  code: [
    ["dp = {CHƯA_ĐẶT: 0}      # ngón kia ở đâu -> tốn ít nhất", "dp = {FREE: 0}      # other finger's place -> least cost"],
    ["for prev, cur là hai chữ liền nhau của word:", "for prev, cur in neighbouring letters of word:"],
    "    nxt = {}",
    "    for o, cost in dp.items():",
    ["        nxt[o] = min(nxt[o], cost + dist(prev, cur))    # ngón vừa gõ đi tiếp", "        nxt[o] = min(nxt[o], cost + dist(prev, cur))    # same finger"],
    ["        nxt[prev] = min(nxt[prev], cost + dist(o, cur)) # ngón kia đi", "        nxt[prev] = min(nxt[prev], cost + dist(o, cur)) # other finger"],
    "    dp = nxt",
    "return min(dp.values())",
  ],

  record([word]) {
    const n = word.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), F = "*";
    const at = (c) => c.charCodeAt(0) - 65, dist = (a, b) => (a === F ? 0 : Math.abs(Math.floor(at(a) / 6) - Math.floor(at(b) / 6)) + Math.abs((at(a) % 6) - (at(b) % 6)));
    const rows = [{ [F]: 0 }], how = [{}]; for (let i = 1; i < n; i++) { const a = word[i - 1], b = word[i], z = {}, h = {}; for (const [o, c] of Object.entries(rows[i - 1])) { const s = c + dist(a, b); if (!(z[o] <= s)) { z[o] = s; h[o] = [o, false]; } const t = c + dist(o, b); if (!(z[a] <= t)) { z[a] = t; h[a] = [o, true]; } } rows.push(z); how.push(h); }
    const last = rows[n - 1], ans = Math.min(...Object.values(last)); let o = Object.keys(last).find((x) => last[x] === ans); const endO = o, sw = []; for (let i = n - 1; i > 0; i--) { const [p, s] = how[i][o]; sw[i] = s; o = p; }
    const best = [0]; for (let i = 1; i < n; i++) best[i] = sw[i] ? 1 - best[i - 1] : best[i - 1];
    const costs = (as) => { const p = [F, F]; return as.map((f, i) => { const c = dist(p[f], word[i]); p[f] = word[i]; return c; }); }, sum = (a) => a.reduce((x, y) => x + y, 0), gr = [], pos = [F, F]; for (const c of word) { const f = pos[0] === F ? 0 : pos[1] === F ? (c === pos[0] ? 0 : 1) : dist(pos[1], c) < dist(pos[0], c) ? 1 : 0; gr.push(f); pos[f] = c; } const gc = sum(costs(gr));
    if (sum(costs(best)) !== ans) throw new Error("the shown typing does not cost the answer"); if (n <= 12) { let b = Infinity; for (let m = 0; m < 1 << n; m++) b = Math.min(b, sum(costs([...word].map((_, i) => (m >> i) & 1)))); if (b !== ans) throw new Error(`trying every split gives ${b}, not ${ans}`); }

    push(0, ["Gõ bằng hai ngón", "Type with two fingers"], [`Gõ <b>${n > 12 ? "từ này" : word}</b> trên bàn phím 6 cột. Dời ngón từ phím này sang phím kia tốn <b>số ô ngang + số ô dọc</b>. Đặt ngón lần đầu thì miễn phí. Tốn ít nhất bao nhiêu?`, `Type <b>${n > 12 ? "this word" : word}</b> on a keyboard 6 keys wide. Moving a finger costs <b>keys across + keys down</b>. Placing it the first time is free. What is the least total?`], { typed: 0 });
    push(1, ["Lấy ngón gần hơn?", "Use the nearer finger?"], gc > ans ? [`Lần nào cũng dùng <b>ngón đang gần hơn</b> thì tốn <b>${gc}</b>. Đỡ được lúc này nhưng ngón kia lại <b>đứng sai chỗ</b> về sau.`, `Always using <b>the nearer finger</b> costs <b>${gc}</b>. It saves now but leaves the other finger <b>in the wrong place</b> later.`] : [`Lần nào cũng dùng <b>ngón đang gần hơn</b> thì ở đây tốn ${gc}, may là tốt nhất. Với từ khác, cách này <b>có thể thua</b>.`, `Always using <b>the nearer finger</b> costs ${gc} here, which happens to be best. On other words it <b>can lose</b>.`], n <= 8 ? { lanes: gr, typed: n, bad: gc > ans } : { typed: n });
    push(2, ["Cần nhớ những gì?", "What must be remembered?"], [`Gõ xong một chữ thì <b>một ngón đang ở đúng chữ đó</b>. Chỉ cần nhớ <b>ngón kia ở đâu</b> và tốn ít nhất bao nhiêu. Sau chữ ${word[0]}, ngón kia chưa đặt.`, `After typing a letter, <b>one finger is on that letter</b>. Only <b>the other finger's place</b> and its least cost matter. After ${word[0]}, the other one is not placed yet.`], { typed: 1, i: 0, cur: word[0], lines: [0] });
    if (n <= 7) for (let i = 1; i < n; i++) { const a = word[i - 1], b = word[i], d = dist(a, b), old = rows[i - 1], src = Object.keys(old).reduce((x, y) => (old[y] + dist(y, b) < old[x] + dist(x, b) ? y : x)), t = old[src] + dist(src, b), kept = Object.keys(old);
      push(2, [`${a} rồi tới ${b}`, `From ${a} to ${b}`], [`Ngón ở ${a} đi tiếp: <b>ô nào cũng thêm ${d}</b>. Hoặc ngón kia gõ ${b}, còn ngón này <b>ở lại ${a}</b>: rẻ nhất khi ${src === F ? "nó <b>chưa đặt</b>" : `nó đang ở <b>${src}</b>`}.`, `The finger on ${a} moves on: <b>every cell gains ${d}</b>. Or the other one types ${b} and this one <b>stays on ${a}</b>: cheapest when it ${src === F ? "is <b>not placed yet</b>" : `was on <b>${src}</b>`}.`], { typed: i + 1, i, prev: a, cur: b, src, others: kept, calc: [{ t: [`đi tiếp: + ${d}`, `moves on: + ${d}`], c: "g0" }, { t: [`ở lại ${a}: ${old[src]} + ${dist(src, b)} = ${t}`, `stays on ${a}: ${old[src]} + ${dist(src, b)} = ${t}`], c: "g1" }], lines: [1, 2, 3, 4, 5, 6] }); }
    if (n <= 7 && n > 1) push(2, ["Lấy ô nhỏ nhất", "Take the smallest cell"], [`Gõ xong cả từ thì ngón kia ở đâu cũng được. Ô nhỏ nhất là <b>${ans}</b>.`, `Once the word is typed, the other finger may be anywhere. The smallest cell is <b>${ans}</b>.`], { typed: n, i: n - 1, cur: word[n - 1], pick: endO, lines: [7] });
    const E = n <= 8 ? { lanes: best, typed: n } : { typed: n };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], n <= 8 ? [`Chia chữ cho hai ngón như hình, tổng quãng đường là <b>${ans}</b>.`, `Shared between two fingers as shown, the total distance is <b>${ans}</b>.`] : [`Quãng đường ít nhất là <b>${ans}</b>.`, `The least distance is <b>${ans}</b>.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ chỉ cập nhật tối đa 27 ô, nên từ dài n tốn <b>27 × n bước</b>. Thử hết cách chia thì tới <b>2ⁿ</b>.", "Each letter updates at most 27 cells, so a word of n letters takes <b>27 × n steps</b>. Trying every split takes <b>2ⁿ</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Có hai thứ cùng di chuyển? Thường <b>một thứ đã biết chỗ</b> nhờ bước vừa làm, nên chỉ cần nhớ <b>thứ còn lại</b>.", "Two things moving at once? Often <b>one's place is known</b> from the last move, so you only track <b>the other one</b>."], E);
    return { answer: ans, steps, word, n, rows, best, costs };
  },

  draw(st, g, { word, n, rows, costs }) {
    const { W } = g, side = W > 640, F = "*", N = Math.min(n, 8), kw = side ? 62 : 50, kh = 27, x0 = W / 2 - kw * 3, ww = Math.min(44, (W - 8) / N), top = 46, lane = st.lanes, cs = ["g0", "g1"];
    for (let k = 0; k < N; k++) { const f = lane && lane[k]; g.box("w" + k, W / 2 + (k - (N - 1) / 2) * ww, 17, ww - 6, 30, { t: word[k], size: 18, bold: true, c: lane ? cs[f] : k === st.typed - 1 ? "g1" : k === st.typed - 2 && st.prev ? "g0" : "soft", fill: lane || (k < st.typed && st.typed - k < (st.prev ? 3 : 2)) ? "tint" : "pane", dim: !lane && st.typed > 0 && k >= st.typed, r: 4 }); }
    for (let p = 0; p < 26; p++) { const c = String.fromCharCode(65 + p), lf = lane ? lane[[...word].lastIndexOf(c)] : undefined, both = lane && word.includes(c), cur = st.cur === c, prev = st.prev === c, oth = st.others?.includes(c); g.box("k" + p, x0 + ((p % 6) + 0.5) * kw, top + (Math.floor(p / 6) + 0.5) * kh, kw - 5, kh - 4, { t: c, size: 16, bold: cur || prev || !!oth || !!both, c: cur ? "g1" : prev ? "g0" : both ? cs[lf] : oth ? "g3" : "soft", fill: cur || prev || oth || both ? "tint" : "pane", on: cur || prev, r: 4 }); }
    const y0 = top + 5 * kh + 18;
    if (lane) { const cc = costs(lane); [0, 1].forEach((f) => { const y = y0 + 14 + f * 44; g.text("ln" + f, side ? W / 2 - (N * ww) / 2 - 96 : 0, y, [`ngón ${f + 1}`, `finger ${f + 1}`], { size: 14, a: "start", c: cs[f], bold: true }); const lx = side ? W / 2 - ((N - 1) * ww) / 2 : 74, lw = side ? ww : (W - 74 - 20) / Math.max(1, N - 1); const ks = [...Array(N).keys()].filter((k) => lane[k] === f); ks.forEach((k, q) => { g.box("l" + k, lx + k * lw, y, 28, 28, { t: word[k], size: 16, bold: true, c: cs[f], fill: "tint", r: 4 }); if (q) { const p = ks[q - 1]; const xa = lx + p * lw + 16, xb = lx + k * lw - 16; g.text("lc" + k, (xa + xb) / 2, y - 10, String(cc[k]), { size: 14, bold: true, c: cs[f] }); g.line("ll" + k, xa, y + 4, xb, y + 4, { c: cs[f], w: 2 }); } }); }); }
    else if (st.i !== undefined && n <= 7) { const cols = [F, ...new Set(word)].filter((c) => rows.some((r) => r[c] !== undefined)), lab = side ? 210 : 82, cw = Math.min(56, (W - lab) / cols.length), xl = side ? W / 2 - (lab + cols.length * cw) / 2 : 0, X = (k) => xl + lab + (k + 0.5) * cw, rs = st.prev ? [st.i - 1, st.i] : [st.i];
      g.text("tl", xl, y0, side ? ["ngón kia đang ở", "other finger is on"] : ["ngón kia ở", "other on"], { size: 14, a: "start" }); cols.forEach((c, k) => g.text("tc" + k, X(k), y0, c === F ? ["chưa", "none"] : c, { size: c === F ? 14 : 16, bold: true, c: c === st.prev ? "g0" : undefined }));
      rs.forEach((r, q) => { const y = y0 + 32 + q * 36, now = r === st.i; g.text("tr" + q, xl, y, [`gõ xong ${word[r]}`, `after ${word[r]}`], { size: 14, a: "start", bold: now }); cols.forEach((c, k) => { const v = rows[r][c], from = !now && c === st.src, nw = now && c === st.prev, pk = st.pick === c; g.box(`t${q}_${k}`, X(k), y, cw - 6, 29, { t: v === undefined ? "–" : String(v), size: 17, bold: true, c: pk ? "g2" : from || nw ? "g1" : v === undefined ? "soft" : "g0", fill: v === undefined ? "none" : "tint", on: from || nw || pk, dim: v === undefined, r: 4 }); }); }); }
    g.text("floor", 0, y0 + 88, "");
  },
};
