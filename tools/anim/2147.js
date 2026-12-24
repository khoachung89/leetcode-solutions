const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2147, Number of Ways to Divide a Long Corridor. Seats are taken two at a time, and between one pair and the next the divider may stand on either side of any plant. Viewers play, pause, step or scrub, switch language, change speed and try random corridors. It reads like a counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["SSPPSPSPSS"] },
    lc: { name: ["Bảy ô", "Seven cells"], input: ["SSPPSPS"] },
    odd: { name: ["Số ghế lẻ", "An odd number"], input: ["SPSPS"] },
  },
  random() { const n = 7 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, () => (Math.random() < 0.55 ? "S" : "P")).join("")]; },
  code: [
    ["ghế = 0;  cây = 0;  cách = 1", "seats = 0;  plants = 0;  ways = 1"],
    ["gặp ghế: ghế += 1", "a seat: seats += 1"],
    ["    ghế thứ 3, 5, 7, …: cách ×= cây + 1", "    the 3rd, 5th, 7th, …: ways ×= plants + 1"],
    ["    cây = 0", "    plants = 0"],
    ["gặp cây, khi đã đủ cặp ghế: cây += 1", "a plant, after a complete pair: plants += 1"],
    ["số ghế bằng 0 hoặc lẻ: return 0", "seats are 0 or odd: return 0"],
    ["return cách", "return ways"],
  ],

  record([s]) {
    const M = 1e9 + 7, n = s.length, small = n <= 12, log = []; let seats = 0, pl = 0, ways = 1, last = -1; const mul = (a, b) => Number((BigInt(a) * BigInt(b)) % BigInt(M)); for (let i = 0; i < n; i++) { if (s[i] === "S") { seats++; if (seats >= 3 && seats % 2) { const o = ways; ways = mul(ways, pl + 1); if (small) log.push({ a: last, b: i, pl, o, w: ways, q: (seats - 1) / 2 }); } pl = 0; last = i; } else if (seats && seats % 2 === 0) pl++; } const ok = seats > 0 && seats % 2 === 0, ans = ok ? ways : 0, P = []; for (let i = 0; i < n && small; i++) if (s[i] === "S") P.push(i);
    if (n <= 12) { const D = Array(n + 1).fill(0); D[0] = 1; for (let i = 0; i < n; i++) { let c = 0; for (let j = i; j < n; j++) { if (s[j] === "S") c++; if (c === 2) D[j + 1] += D[i]; } } if (D[n] !== ans) throw new Error("trying every cut disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), S = small ? { pr: 0, g: 0 } : {};
    push(0, ["Chia hành lang thành phòng", "Divide the corridor"], ["Hành lang có <b>ghế (S)</b> và <b>cây (P)</b>. Đặt vách ngăn sao cho mỗi phòng có <b>đúng hai ghế</b>, cây bao nhiêu cũng được. Có mấy cách đặt?", "The corridor holds <b>seats (S)</b> and <b>plants (P)</b>. Place dividers so each section has <b>exactly two seats</b> and any number of plants. How many ways?"], S);
    push(1, ["Thử đặt từng vách?", "Try every divider?"], ["Giữa hai ô nào cũng có thể có vách hoặc không: với 100\u00a0000 ô, số cách thử <b>không đếm nổi</b>.", "Between any two cells there may be a divider or not: with 100,000 cells that is <b>beyond counting</b>."], S);
    push(2, ["Ghế nào đi với ghế nào đã rõ", "The pairs are already decided"], ok ? ["Đi từ trái sang, ghế 1 với 2, ghế 3 với 4, và cứ thế: <b>không có lựa chọn nào khác</b>. Chỉ còn chọn chỗ đặt vách <b>giữa hai cặp</b>.", "From the left, seat 1 goes with 2, seat 3 with 4 and so on: <b>there is no other choice</b>. What is left is where to put the divider <b>between two pairs</b>."] : [`Hai ghế một phòng, mà có <b>${f(seats)} ghế</b>: ${seats ? "luôn thừa ra một ghế" : "không ghép được phòng nào"}.`, `Two seats per section, but there ${seats === 1 ? "is <b>1 seat</b>" : `are <b>${e(seats)} seats</b>`}: ${seats ? "one is always left over" : "no section can be formed"}.`], { ...S, pr: small ? 9 : undefined, lines: ok ? [0, 1] : [1, 5] });
    if (small && ok) { if (log.length) log.forEach((l) => push(2, [`Giữa cặp ${l.q} và cặp ${l.q + 1}`, `Between pairs ${l.q} and ${l.q + 1}`], l.pl ? [`Có ${l.pl} cây ở giữa, nên vách có <b>${l.pl + 1} chỗ đứng</b>. Chọn độc lập với các vách khác nên <b>nhân</b>.`, `${l.pl} ${l.pl === 1 ? "plant lies" : "plants lie"} between, giving the divider <b>${l.pl + 1} places</b>. It is independent of the others, so <b>multiply</b>.`] : ["Hai cặp sát nhau: vách chỉ có <b>một chỗ đứng</b>.", "The pairs touch: the divider has <b>just one place</b>."], { pr: 9, g: l.q, calc: [{ t: `${l.o} × ${l.pl + 1} = ${l.w}`, c: "g2" }], lines: [2, 3, 4] })); else push(2, ["Chỉ có một cặp", "Only one pair"], ["Không cần vách nào: <b>một cách</b> duy nhất.", "No divider is needed: <b>exactly one way</b>."], { pr: 9, g: 0, lines: [1] }); }
    else if (ok) push(2, ["Nhân qua từng khoảng", "Multiply across the gaps"], ["Mỗi khoảng giữa hai cặp có <b>số cây cộng 1</b> chỗ đặt vách.", "Each gap between pairs offers <b>plants plus 1</b> places."], { lines: [2, 3, 4] });
    const F = small ? { pr: 9, g: ok ? 99 : 0, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], ok ? (log.length > 1 ? [`Nhân số chỗ của các vách: <b>${log.map((l) => l.pl + 1).join(" × ")} = ${ans}</b>.`, `Multiply the places: <b>${log.map((l) => l.pl + 1).join(" × ")} = ${ans}</b>.`] : small ? [`Tất cả có <b>${ans} cách</b>.`, `In all, <b>${ans} ${ans === 1 ? "way" : "ways"}</b>.`] : ["Lấy phần dư cho <b>1\u00a0000\u00a0000\u00a0007</b>.", "Taken modulo <b>1,000,000,007</b>."]) : ["<b>Không chia được</b>.", "<b>No division works</b>."], { ...F, lines: [ok ? 6 : 5] });
    push(3, ["Chi phí", "Cost"], ["<b>Một lượt</b> đi dọc hành lang, nhớ ba con số.", "<b>One pass</b> along the corridor, remembering three numbers."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm phần <b>bị ép buộc</b> trước. Các lựa chọn còn lại mà không dính nhau thì chỉ việc <b>nhân</b>.", "First find what is <b>forced</b>. If the remaining choices do not affect each other, just <b>multiply</b>."], F);
    return { answer: ans, steps, s, n, P, log, ok, small };
  },

  draw(st, g, { s, n, P, log, ok, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`hành lang ${n} ô`, `a corridor of ${n} cells`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(64, (W - 6) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y = 62, C = ["g0", "g1", "g3", "g4"], pi = {}; P.forEach((p, i) => (pi[p] = Math.floor(i / 2))); [...s].forEach((c, i) => { const seat = c === "S", k = pi[i], odd = !ok && seat && i === P.at(-1); g.box("c" + i, X(i), y, u - 8, 40, { t: c, size: 18, bold: true, c: seat ? (st.pr ? (odd ? "red" : C[k % 4]) : "g0") : "g2", fill: seat && st.pr ? "tint" : seat ? "pane" : "none", dash: !seat, on: odd && st.pr > 0, r: 6 }); }); if (st.pr && ok) for (let i = 0; i + 1 < P.length; i += 2) g.line("p" + i, X(P[i]), y + 30, X(P[i + 1]), y + 30, { c: C[(i / 2) % 4], w: 4 }); log.forEach((l) => { if (!ok || !(st.g === l.q || st.g === 99)) return; for (let j = l.a; j < l.b; j++) { const x = x0 + (j + 1) * u; g.line(`d${l.q}-${j}`, x, y - 36, x, y + 24, { c: "red", w: 3, dash: l.pl > 0, layer: 2 }); } g.text("k" + l.q, (X(l.a) + X(l.b)) / 2, y + 52, `× ${l.pl + 1}`, { size: 17, bold: true, c: "red" }); });
    g.text("cap", W / 2, y + 86, st.g ? ["vạch đỏ: các chỗ có thể đặt vách", "red lines: possible places for a divider"] : ["S: ghế; P: cây", "S: seat; P: plant"], { size: 14 }); g.text("floor", 0, y + 100, "");
  },
};
